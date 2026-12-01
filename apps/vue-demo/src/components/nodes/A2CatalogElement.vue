<script setup lang="ts">
import { computed, onBeforeUnmount, shallowRef, toRef, watch } from 'vue';
import {
  isWebComponentImplementation,
  registerUniversalElement,
  type ComponentNode,
} from '@a2ui/web_core/v1_0';

interface A2uiHostElement extends HTMLElement {
  node?: ComponentNode;
}

const props = defineProps<{ node: ComponentNode }>();
const anchor = shallowRef<HTMLElement | null>(null);
const node = toRef(props, 'node');

const tagName = computed((): string | undefined => {
  const impl = node.value.impl;
  if (!impl || !isWebComponentImplementation(impl)) {
    return undefined;
  }
  registerUniversalElement(impl);
  return impl.tagName;
});

function paint(): void {
  const host = anchor.value;
  const tag = tagName.value;
  if (!host || !tag) {
    host?.replaceChildren();
    return;
  }
  const current = host.firstElementChild;
  const element: HTMLElement =
    current instanceof HTMLElement && current.tagName.toLowerCase() === tag
      ? current
      : document.createElement(tag);
  if (element !== current) {
    host.replaceChildren(element);
  }
  const customElement: A2uiHostElement = element;
  if (customElement.node !== node.value) {
    customElement.node = node.value;
  }
}

watch([anchor, node, tagName], paint);

onBeforeUnmount(() => {
  anchor.value?.replaceChildren();
});
</script>

<template>
  <div v-if="tagName" ref="anchor" class="a2ui-catalog-element" :data-tag="tagName" />
  <p v-else class="a2ui-pending" :data-component-id="node.componentId">
    {{ node.isPlaceholder ? 'Loading…' : node.type }}
  </p>
</template>
