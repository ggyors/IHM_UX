import './assets/main.css';

import {createApp, nextTick} from 'vue';
import { createPinia } from 'pinia';
import App from '@/App.vue';
import router from '@/router/Index';
import VueDatePicker from '@vuepic/vue-datepicker';
import '@vuepic/vue-datepicker/dist/main.css';
import posthogPlugin from "./plugins/posthog"

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);
app.use(posthogPlugin);
app.component('vue3-datepicker', VueDatePicker);
app.mount('#app');

router.afterEach((to,from,failure) => {
  if(!failure){
    nextTick(() => {
      app.config.globalProperties.$posthog.capture('$pageview', {path: to.fullPath});
    });
  }
});
