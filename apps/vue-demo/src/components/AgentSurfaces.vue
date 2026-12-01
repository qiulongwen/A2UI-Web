<script setup lang="ts">
import { onBeforeUnmount, onMounted, shallowRef } from 'vue';
import type { MessageProcessor, SurfaceModel } from '@a2ui/web_core/v1_0';
import type { BasicCatalogComponent } from '../session/agent-session';
import A2uiSurface from './A2uiSurface.vue';

const props = defineProps<{
  processor: MessageProcessor<BasicCatalogComponent>;
}>();

const surfaces = shallowRef<SurfaceModel<BasicCatalogComponent>[]>([]);

function sync(): void {
  surfaces.value = Array.from(props.processor.getSurfaces().values());
}

onMounted(() => {
  const created = props.processor.onSurfaceCreated(() => {
    sync();
  });
  const deleted = props.processor.onSurfaceDeleted(() => {
    sync();
  });
  sync();
  onBeforeUnmount(() => {
    created.unsubscribe();
    deleted.unsubscribe();
  });
});
</script>

<template>
  <div class="a2ui-surfaces">
    <A2uiSurface v-for="surface in surfaces" :key="surface.id" :surface="surface" />
    <p v-if="surfaces.length === 0" class="a2ui-pending" data-testid="surfaces-empty">
      No surface yet.
    </p>
  </div>
</template>
