import { createApp } from 'vue';
import App from './App.vue';
import { isA2uiCustomElement } from './renderer/custom-elements';
import './styles.css';

const app = createApp(App);
app.config.compilerOptions.isCustomElement = isA2uiCustomElement;
app.mount('#app');
