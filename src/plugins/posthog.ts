import posthog from "posthog-js";

export default {
  install(app) {
    app.config.globalProperties.$posthog = posthog.init(
      "phc_jG3uoSpKjq8y2sfR0wlOKdydPYsQNUwDgziD3PVl0RG",
    {
            api_host : "https://eu.i.posthog.com",
            capture_pageview : false,
            persistence: "memory",
           }
    );
  },
};
