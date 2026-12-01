<script setup lang="ts">
import { onBeforeUnmount, shallowRef, watch } from 'vue';
import {
  NodeResolver,
  effect,
  getValue,
  type ComponentNode,
  type SurfaceModel,
} from '@a2ui/web_core/v1_0';
import type { BasicCatalogComponent } from '../session/agent-session';
import CatalogNode from './CatalogNode.vue';

const props = defineProps<{
  surface: SurfaceModel<BasicCatalogComponent>;
}>();

const rootNode = shallowRef<ComponentNode | undefined>(undefined);
let resolver: NodeResolver | undefined;
let stopEffect: (() => void) | undefined;

function bind(surface: SurfaceModel<BasicCatalogComponent>): void {
  stopEffect?.();
  resolver?.dispose();
  const next = new NodeResolver(surface);
  resolver = next;
  stopEffect = effect(() => {
    rootNode.value = getValue(next.rootNode);
  });
}

watch(() => props.surface, bind, { immediate: true });

onBeforeUnmount(() => {
  stopEffect?.();
  stopEffect = undefined;
  resolver?.dispose();
  resolver = undefined;
});
</script>

<template>
  <section class="a2ui-surface" :data-surface-id="surface.id" data-testid="a2ui-surface">
    <CatalogNode v-if="rootNode" :node="rootNode" />
    <p v-else class="a2ui-pending">Waiting for root…</p>
  </section>
</template>
