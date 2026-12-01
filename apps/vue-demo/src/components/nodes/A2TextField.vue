<script setup lang="ts">
import { computed, toRef } from 'vue';
import type { ComponentNode } from '@a2ui/web_core/v1_0';
import { isWritableBinding, readString, writeBinding } from '../../renderer/read-props';
import { useResolvedProps } from '../../renderer/use-resolved-props';

const props = defineProps<{ node: ComponentNode }>();
const fields = useResolvedProps(toRef(props, 'node'));

const label = computed(() => readString(fields.value.label));
const text = computed(() => readString(fields.value.value));
const placeholder = computed(() => readString(fields.value.placeholder));
const writable = computed(() => isWritableBinding(fields.value.value));

function onInput(event: Event): void {
  const target = event.target;
  if (!(target instanceof HTMLInputElement)) {
    return;
  }
  writeBinding(fields.value.value, target.value);
}
</script>

<template>
  <label class="a2ui-field" :data-component-id="node.componentId">
    <span v-if="label" class="a2ui-field-label">{{ label }}</span>
    <input
      class="a2ui-input"
      type="text"
      autocomplete="off"
      :value="text"
      :placeholder="placeholder || undefined"
      :readonly="!writable"
      @input="onInput"
    />
  </label>
</template>
