<script setup lang="ts">
import { computed, toRef } from 'vue';
import type { ComponentNode } from '@a2ui/web_core/v1_0';
import { childNodes } from '../../renderer/read-props';
import { useResolvedProps } from '../../renderer/use-resolved-props';
import CatalogNode from '../CatalogNode.vue';

const JUSTIFY: Record<string, string> = {
  start: 'flex-start',
  center: 'center',
  end: 'flex-end',
  spaceBetween: 'space-between',
  spaceAround: 'space-around',
  spaceEvenly: 'space-evenly',
  stretch: 'stretch',
};

const ALIGN: Record<string, string> = {
  start: 'flex-start',
  center: 'center',
  end: 'flex-end',
  stretch: 'stretch',
};

const props = defineProps<{ node: ComponentNode }>();
const fields = useResolvedProps(toRef(props, 'node'));
const children = computed(() => childNodes(fields.value.children));

const layoutStyle = computed(() => {
  const justify = fields.value.justify;
  const align = fields.value.align;
  return {
    justifyContent: typeof justify === 'string' ? (JUSTIFY[justify] ?? 'flex-start') : 'flex-start',
    alignItems: typeof align === 'string' ? (ALIGN[align] ?? 'stretch') : 'stretch',
  };
});
</script>

<template>
  <div class="a2ui-column" :data-component-id="node.componentId" :style="layoutStyle">
    <CatalogNode v-for="child in children" :key="child.id" :node="child" />
  </div>
</template>
