import { onBeforeUnmount, shallowRef, watch, type Ref, type ShallowRef } from 'vue';
import { effect, getValue, type ComponentNode, type NodeProps } from '@a2ui/web_core/v1_0';

/** Copy a node's resolved props into a Vue ref whenever the node signal changes. */
export function useResolvedProps(node: Ref<ComponentNode>): ShallowRef<NodeProps> {
  const props = shallowRef<NodeProps>({});
  let stopEffect: (() => void) | undefined;

  function bind(next: ComponentNode): void {
    stopEffect?.();
    stopEffect = effect(() => {
      props.value = getValue(next.props);
    });
  }

  watch(node, bind, { immediate: true });

  onBeforeUnmount(() => {
    stopEffect?.();
    stopEffect = undefined;
  });

  return props;
}
