<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import AgentSurfaces from './components/AgentSurfaces.vue';
import { AgentSession } from './session/agent-session';
import { DEMO_SURFACE_ID } from './session/fixture';

const session = new AgentSession();
const actionText = ref('');
const errorText = ref('');
const boundName = ref('');

let stopAction = (): void => {};
let stopError = (): void => {};
let stopModel = (): void => {};

onMounted(() => {
  stopAction = session.onActionSent((request) => {
    actionText.value = JSON.stringify(request.message, null, 2);
  });
  stopError = session.onError((message) => {
    errorText.value = message;
  });
  session.loadFixture();

  const surface = session.processor.getSurface(DEMO_SURFACE_ID);
  if (!surface) {
    return;
  }
  const subscription = surface.dataModel.subscribe<string>('/customerName', (value) => {
    boundName.value = value ?? '';
  });
  boundName.value = subscription.value ?? '';
  stopModel = () => {
    subscription.unsubscribe();
  };
});

onBeforeUnmount(() => {
  stopAction();
  stopError();
  stopModel();
  session.dispose();
});
</script>

<template>
  <main class="page">
    <header class="page-header">
      <h1>A2UI v1.0 Vue client</h1>
      <p>
        This page plays a local fixture (createSurface, updateComponents, updateDataModel).
        Editing the name writes the surface data model. Confirm order sends the action through
        the stubbed transport.
      </p>
    </header>

    <p v-if="errorText" class="page-error" data-testid="processor-error">{{ errorText }}</p>

    <AgentSurfaces :processor="session.processor" />

    <p class="bound-name" data-testid="bound-name">Customer name: {{ boundName }}</p>

    <section class="action-panel" data-testid="action-panel">
      <h2>Action payload</h2>
      <p v-if="!actionText" data-testid="action-empty">No action yet.</p>
      <pre v-else data-testid="action-payload">{{ actionText }}</pre>
    </section>
  </main>
</template>
