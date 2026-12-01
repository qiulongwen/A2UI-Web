<script setup lang="ts">
import { computed, toRef } from 'vue';
import type { ComponentNode } from '@a2ui/web_core/v1_0';
import { childNodes, isNodeAction } from '../../renderer/read-props';
import { useResolvedProps } from '../../renderer/use-resolved-props';
import CatalogNode from '../CatalogNode.vue';

const props = defineProps<{ node: ComponentNode }>();
const fields = useResolvedProps(toRef(props, 'node'));

const variant = computed(() => {
  const value = fields.value.variant;
  if (value === 'primary' || value === 'borderless') {
    return value;
  }
  return 'default';
});
const disabled = computed(() => fields.value.isValid === false);
const child = computed(() => childNodes(fields.value.child)[0]);

function onClick(): void {
  const action = fields.value.action;
  if (disabled.value || !isNodeAction(action)) {
    return;
  }
  void action();
}
</script>

<template>
  <button
    type="button"
    class="a2ui-button"
    :class="`a2ui-button-${variant}`"
    :data-component-id="node.componentId"
    :disabled="disabled"
    @click="onClick"
  >
    <CatalogNode v-if="child" :node="child" />
  </button>
</template>
