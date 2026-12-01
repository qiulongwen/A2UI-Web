<script setup lang="ts">
import { computed, toRef } from 'vue';
import type { ComponentNode } from '@a2ui/web_core/v1_0';
import { childNodes } from '../../renderer/read-props';
import { useResolvedProps } from '../../renderer/use-resolved-props';
import CatalogNode from '../CatalogNode.vue';

const props = defineProps<{ node: ComponentNode }>();
const fields = useResolvedProps(toRef(props, 'node'));
const child = computed(() => childNodes(fields.value.child)[0]);
</script>

<template>
  <article class="a2ui-card" :data-component-id="node.componentId">
    <CatalogNode v-if="child" :node="child" />
  </article>
</template>
