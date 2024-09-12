import './bootstrap';
import { createApp } from 'vue';
import App from './app.vue';
import router from './routes';
import store from './store';
// import { initializeApp } from "firebase/app";
// import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { toast } from "vue3-toastify";
import 'vue3-toastify/dist/index.css';

import Antd from 'ant-design-vue';
import 'ant-design-vue/dist/reset.css';
import PrimeVue from 'primevue/config';
import mitt from 'mitt';
const app = createApp(App);

// const firebaseConfig = {
//     apiKey: "AIzaSyCFE4UcURaNzkr-hEDx9Iu0OJq0zKRg5A0",
//     authDomain: "mrfurnitureproject.firebaseapp.com",
//     projectId: "mrfurnitureproject",
//     storageBucket: "mrfurnitureproject.appspot.com",
//     messagingSenderId: "845043742167",
//     appId: "1:845043742167:web:a7ff9142afb5b45be44792",
//     measurementId: "G-6GD8KPF6X8"
// };

// Initialize Firebase
// const firebaseApp = initializeApp(firebaseConfig);
// const auth = getAuth();

// auth.onAuthStateChanged((user) => {
//     if (user) {
//         // console.log('User signed in:', user);
//         localStorage.setItem('user', JSON.stringify(user));
//         user.getIdToken().then((token) => {
//             // console.log('Token:', token);
//             localStorage.setItem('token', token);
//         }).catch((error) => {
//             console.error('Error fetching token:', error);
//         });
//     } else {
//         console.log('User signed out');
//         localStorage.removeItem('user');
//         localStorage.removeItem('token');
//     }
// });
// Listen for changes in authentication state
// document.addEventListener('DOMContentLoaded', function () {
//     const auth = getAuth();
//     const provider = new GoogleAuthProvider();

//     const loginWithGoogleButton = document.getElementById('login-with-google');

//     loginWithGoogleButton.addEventListener('click', (event) => {
//         event.preventDefault(); // Prevent default form submission behavior

//         // console.log('Google login function called');
//         signInWithPopup(auth, provider)
//             .then((result) => {
//                 const credential = GoogleAuthProvider.credentialFromResult(result);
//                 const token = credential.accessToken;
//                 const user = result.user;
//                 toast.success('You are Successfully logged in.');
//                 window.location.reload();
//             }).catch((error) => {
//                 const errorCode = error.code;
//                 const errorMessage = error.message;
//                 const email = error.customData.email;
//                 const credential = GoogleAuthProvider.credentialFromError(error);
//                 toast.error('Something went wrong.please try again!');
//             });
//     });
// });
app.config.globalProperties.emitter = mitt();

import '../css/prime.css';                // Icons

import ExampleComponent from './components/ExampleComponent.vue';
app.component('example-component', ExampleComponent);
import HeaderComponent from './components/HeaderComponent.vue';
app.component('header-component', HeaderComponent);
import FooterComponent from './components/FooterComponent.vue';
app.component('footer-component', FooterComponent);
import LeftSideBarComponent from './components/LeftSideBarComponent.vue';
app.component('left-side-component', LeftSideBarComponent);
import InputMask from 'primevue/inputmask';
app.component('input-mask', InputMask);
import Carousel from 'primevue/carousel';
app.component('carousel-image', Carousel);
import Image from 'primevue/image';
app.component('vue-image', Image);

import Dropdown from 'primevue/dropdown';
app.component('Dropdown', Dropdown);
store.commit('initialiseStore');

app.use(Antd);
app.use(router);
app.use(store);
app.use(PrimeVue);
app.mount('#app');
