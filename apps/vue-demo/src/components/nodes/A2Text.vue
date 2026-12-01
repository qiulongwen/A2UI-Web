<script setup lang="ts">
import { computed, toRef } from 'vue';
import type { ComponentNode } from '@a2ui/web_core/v1_0';
import { readString } from '../../renderer/read-props';
import { useResolvedProps } from '../../renderer/use-resolved-props';

const props = defineProps<{ node: ComponentNode }>();
const fields = useResolvedProps(toRef(props, 'node'));

const text = computed(() => readString(fields.value.text));
const variant = computed(() =>
  fields.value.variant === 'caption' ? 'caption' : 'body',
);
</script>

<template>
  <span
    class="a2ui-text"
    :class="{ 'a2ui-text-caption': variant === 'caption' }"
    :data-component-id="node.componentId"
  >
    {{ text }}
  </span>
</template>
