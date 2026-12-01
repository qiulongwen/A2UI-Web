import {
  ResolvedBinding,
  isComponentNode,
  isWritable,
  type ComponentNode,
  type NodeAction,
  type WritableBinding,
} from '@a2ui/web_core/v1_0';

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isWritableBinding(value: unknown): value is WritableBinding<unknown> {
  return value instanceof ResolvedBinding && isWritable(value);
}

export function readValue(value: unknown): unknown {
  if (value instanceof ResolvedBinding) {
    return value.value;
  }
  return value;
}

export function readString(value: unknown): string {
  const resolved = readValue(value);
  if (typeof resolved === 'string') {
    return resolved;
  }
  if (typeof resolved === 'number' || typeof resolved === 'boolean') {
    return String(resolved);
  }
  return '';
}

export function readStringList(value: unknown): string[] {
  const resolved = readValue(value);
  if (Array.isArray(resolved) && resolved.every((item) => typeof item === 'string')) {
    return resolved;
  }
  if (typeof resolved === 'string') {
    return [resolved];
  }
  return [];
}

export function writeBinding(value: unknown, next: unknown): void {
  if (isWritableBinding(value)) {
    value.set(next);
  }
}

export function childNodes(value: unknown): ComponentNode[] {
  if (isComponentNode(value)) {
    return [value];
  }
  if (!Array.isArray(value)) {
    return [];
  }
  return value.filter(isComponentNode);
}

export function isNodeAction(value: unknown): value is NodeAction {
  return typeof value === 'function';
}

export interface ChoiceOption {
  label: string;
  value: string;
}

export function readChoiceOptions(value: unknown): ChoiceOption[] {
  if (!Array.isArray(value)) {
    return [];
  }
  const options: ChoiceOption[] = [];
  for (const item of value) {
    if (!isRecord(item) || typeof item.value !== 'string') {
      continue;
    }
    const label = readString(item.label);
    options.push({ value: item.value, label: label || item.value });
  }
  return options;
}
