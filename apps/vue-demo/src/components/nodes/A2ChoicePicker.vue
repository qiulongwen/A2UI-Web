<script setup lang="ts">
import { computed, toRef } from 'vue';
import type { ComponentNode } from '@a2ui/web_core/v1_0';
import { isWritableBinding, readChoiceOptions, readString, readStringList, writeBinding } from '../../renderer/read-props';
import { useResolvedProps } from '../../renderer/use-resolved-props';

const props = defineProps<{ node: ComponentNode }>();
const fields = useResolvedProps(toRef(props, 'node'));

const label = computed(() => readString(fields.value.label));
const options = computed(() => readChoiceOptions(fields.value.options));
const selected = computed(() => readStringList(fields.value.value));
const multiple = computed(() => fields.value.variant === 'multipleSelection');
const writable = computed(() => isWritableBinding(fields.value.value));

function onChange(event: Event): void {
  const target = event.target;
  if (!(target instanceof HTMLInputElement) || !writable.value) {
    return;
  }
  if (multiple.value) {
    const next = new Set(selected.value);
    if (target.checked) {
      next.add(target.value);
    } else {
      next.delete(target.value);
    }
    writeBinding(fields.value.value, [...next]);
    return;
  }
  writeBinding(fields.value.value, [target.value]);
}
</script>

<template>
  <fieldset class="a2ui-choice" :data-component-id="node.componentId">
    <legend v-if="label">{{ label }}</legend>
    <label v-for="option in options" :key="option.value" class="a2ui-choice-option">
      <input
        :type="multiple ? 'checkbox' : 'radio'"
        :name="node.id"
        :value="option.value"
        :checked="selected.includes(option.value)"
        :disabled="!writable"
        @change="onChange"
      />
      <span>{{ option.label }}</span>
    </label>
  </fieldset>
</template>
