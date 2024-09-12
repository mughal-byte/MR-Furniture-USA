import { createStore } from 'vuex';

export default createStore({
    state: {
        cart: [],
        cartTotal: 0,
        favorites: [],
    },
    mutations: {
        initialiseStore(state) {
            const storedCart = localStorage.getItem('cart');
            const storedCartTotal = localStorage.getItem('cartTotal');
            const storedFavorites = localStorage.getItem('favorites');
            state.cart = storedCart ? JSON.parse(storedCart) : [];
            state.cartTotal = storedCartTotal ? parseFloat(storedCartTotal) : 0;
            state.favorites = storedFavorites ? JSON.parse(storedFavorites) : [];
        },
        addOrRemoveItem(state, payload) {
            console.log(payload);
            if (payload.toAdd) {
                state.cart.push(payload.product);
            } else {
                state.cart = state.cart.filter(obj => obj.id !== payload.product.id);
            }
            state.cartTotal = state.cart.reduce((accumulator, object) => {
                return accumulator + object.price * object.qty;
            }, 0);
            console.log(state.cart);
            localStorage.setItem('cart', JSON.stringify(state.cart));
            localStorage.setItem('cartTotal', state.cartTotal.toString());
        },
        updateCart(state, payload) {
            console.log(payload);
            const existProductKey = state.cart.findIndex(item => item.id == payload.product.id);
            // console.log(existProductKey);
            state.cart[existProductKey] = payload.product;
            // if (payload.toAdd) {
            //     state.cart.push(payload.product);
            // } else {
            //     state.cart = state.cart.filter(obj => obj.id !== payload.product.id);
            // }
            state.cartTotal = state.cart.reduce((accumulator, object) => {
                return accumulator + object.price * object.qty;
            }, 0);
            localStorage.setItem('cart', JSON.stringify(state.cart));
            localStorage.setItem('cartTotal', state.cartTotal.toString());
        },
        addToFavorites(state, product) {
            state.favorites.push(product);
            localStorage.setItem('favorites', JSON.stringify(state.favorites));
        },
        removeFromFavorites(state, product) {
            state.favorites = state.favorites.filter(obj => obj.id !== product.id);
            localStorage.setItem('favorites', JSON.stringify(state.favorites));
        },
        toggleFavorite(state, product) {
            const index = state.favorites.findIndex(p => p.id === product.id);
            if (index === -1) {
                state.favorites.push(product);
            } else {
                state.favorites.splice(index, 1);
            }
            localStorage.setItem('favorites', JSON.stringify(state.favorites));
        }

    },

    actions: {
        toggleFavorite({ commit }, { product, mainCategory, subCategory }) {
            // Include mainCategory and subCategory when adding to favorites
            const productWithCategory = {
                ...product,
                mainCategory,
                subCategory
            };
            commit('toggleFavorite', productWithCategory);
        },
        // Other actions
    },
    modules: {},
    getters: {
        isFavorite: (state) => (product) => {
            return state.favorites.some(p => p.id === product.id);
        }
    }
});








