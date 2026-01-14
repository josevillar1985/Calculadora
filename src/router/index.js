import Vue from "vue";
import VueRouter from "vue-router";
import HomeView from "../views/HomeView.vue";
import HoroscopeView from "../views/HoroscopeView.vue";

Vue.use(VueRouter);

const routes = [
  {
    path: "/",
    name: "home",
    component: HomeView
  },
  {
    path: "/horoscope/:sign",
    name: "horoscope",
    component: HoroscopeView
  }
];

const router = new VueRouter({
  mode: "history",
  routes
});

export default router;
