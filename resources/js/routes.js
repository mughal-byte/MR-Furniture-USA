import { createWebHistory, createRouter } from 'vue-router';

const routes = [
    {
        path: '/',
        name: 'home',
        component: () => import('./pages/home.vue'),
    },
    {
        path: '/sub-categories/:id/:mainCategoryName',
        name: 'subcategories',
        component: () => import('./pages/subCategory.vue'),
    },

    {
        path: '/product-listing/:mainCategoryId/:mainCategoryName/:subCategoryId/:subCategoryName',
        name: 'productListing',
        component: () => import('./pages/product-listing.vue'),
    },
    {
        path: '/product-detail/:mainCategoryId/:mainCategoryName/:subCategoryId/:subCategoryName/:productId/:productName',
        name: 'productDetail',
        component: () => import('./pages/product-detail.vue'),
    },
    {
        path: '/cart',
        name: 'view-cart',
        component: () => import('./pages/cart.vue'),
    },
    {
        path: '/ai',
        name: 'ai',
        component: () => import('./pages/ai.vue'),
        meta: { hideFooter: true }
    },
    {
        path: '/blog',
        name: 'blog',
        component: () => import('./pages/blog.vue'),
    },
    {
        path: '/blog-details/:id',
        name: 'blog-details',
        component: () => import('./pages/blog-details.vue'),
        props: true
    },
    {
        path: '/weekend-sale',
        name: 'weekend_sale',
        component: () => import('./pages/weekend_sale.vue'),
    },
    {
        path: '/return-police',
        name: 'return-police',
        component: () => import('./pages/return-police.vue'),
    },
    {
        path: '/checkout',
        name: 'checkout',
        component: () => import('./pages/checkout.vue'),
    },
    {
        path: '/product-compare/:mainCategoryId/:mainCategoryName/:subCategoryId/:subCategoryName/:productId/:productName',
        name: 'product-compare',
        component: () => import('./pages/product-compare.vue'),
    },
    {
        path: '/payment/:order_id',
        name: 'payment',
        component: () => import('./pages/payment.vue'),
    },
    {
        path: '/confirm-checkout/:order_unique_id',
        name: 'confirm',
        component: () => import('./pages/confirm-checkout.vue'),
    },
    {
        path: '/search',
        name: 'search',
        component: () => import('./pages/search.vue'),
    },
    {
        path: '/all-products',
        name: 'all-products',
        component: () => import('./pages/all-products.vue'),
    },
    {
        path: '/my-profile',
        name: 'profile',
        component: () => import('./User/profile.vue'),
        meta: { hideFooter: true }
    },
    {
        path: '/clearance-center',
        name: 'clearance-center',
        component: () => import('./pages/clearance-center.vue'),

    },
    {
        path: "/my-orders",
        name: "orders",
        component: () => import('./User/Order.vue'),
        meta: { hideFooter: true }
    },
    {
        path: '/my-favorites',
        name: 'favorites',
        component: () => import('./User/favorites.vue'),
        meta: { hideFooter: true },
    },
    // Wildcard route to redirect to the specified URL on 404 error
    {
        path: '/:catchAll(.*)', // Match any URL
        redirect: '/all-products'
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes: routes
});

export default router;
