<script setup lang="ts">
import type { ComponentNode } from '@a2ui/web_core/v1_0';
import A2Button from './nodes/A2Button.vue';
import A2Card from './nodes/A2Card.vue';
import A2CatalogElement from './nodes/A2CatalogElement.vue';
import A2ChoicePicker from './nodes/A2ChoicePicker.vue';
import A2Column from './nodes/A2Column.vue';
import A2Text from './nodes/A2Text.vue';
import A2TextField from './nodes/A2TextField.vue';

defineProps<{ node: ComponentNode }>();
</script>

<template>
  <A2Text v-if="node.type === 'Text'" :node="node" />
  <A2Column v-else-if="node.type === 'Column'" :node="node" />
  <A2Card v-else-if="node.type === 'Card'" :node="node" />
  <A2TextField v-else-if="node.type === 'TextField'" :node="node" />
  <A2ChoicePicker v-else-if="node.type === 'ChoicePicker'" :node="node" />
  <A2Button v-else-if="node.type === 'Button'" :node="node" />
  <A2CatalogElement v-else :node="node" />
</template>
