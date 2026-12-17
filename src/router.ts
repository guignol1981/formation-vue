import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/bidon',
            name: 'hello-world',
            component: () => import('./components/HelloWorld.vue'),
        },
    ],
});

export default router;
