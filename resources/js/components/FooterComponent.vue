<template>
    <footer class="footer-classic text-white" style="background-color: #4F4F4F;">
        <div class="footer-classic-body pt-4">
            <div class="container">
                <div class="row justify-content-xl-between">
                    <div class="col-sm-6 col-lg-4">
                        <h4 class="footer-classic-title text-white">About us</h4>
                        <ul class="list-unstyled contacts-creative">
                            <li class="rd-nav-item py-3">
                                <div class="row align-items-center">
                                    <div class="col-auto">
                                        <i class="fas fa-map-marker-alt text-white"></i>
                                    </div>
                                    <div class="col">
                                        <a class="text-white" href="#">
                                            1301 West Patrick St #132 (next to<br>Home Depot) Frederick, MD 21702
                                        </a>
                                    </div>
                                </div>
                            </li>
                            <li class="rd-nav-item pb-3">
                                <div class="row align-items-center">
                                    <div class="col-auto">
                                        <i class="fas fa-phone text-white"></i>
                                    </div>
                                    <div class="col">
                                        <a class="text-white" href="#">
                                            Hotline Support: +1 (240) 755-2623
                                        </a>
                                    </div>
                                </div>
                            </li>
                            <li class="rd-nav-item">
                                <div class="row align-items-center">
                                    <div class="col-auto">
                                        <i class="far fa-envelope text-white"></i>
                                    </div>
                                    <div class="col">
                                        <a class="text-white" href="#">
                                            info@mrfurnitureusa.com
                                        </a>
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <div class="col-lg-2 col-sm-3">
                        <h4 class="footer-classic-title text-white">Quick Links</h4>
                        <ul class="list-unstyled contacts-creative">
                            <li class="rd-nav-item pb-3 py-3">
                                <a class="text-white" href="#">Compare Product</a>
                            </li>
                            <li class="rd-nav-item pb-3">
                                <a class="text-white" href="#">My Wishlist</a>
                            </li>
                            <li class="rd-nav-item pb-3">
                                <span class="text-white" style="cursor: pointer;"
                                    @click="$router.push('/blog')">Blogs</span>
                            </li>


                            <li class="rd-nav-item pb-3">
                                <span class="text-white" style="cursor: pointer;"
                                    @click="$router.push('/return-police')">Return Police</span>
                            </li>
                        </ul>
                    </div>
                    <div class="col-lg-2 col-sm-3">
                        <h4 class="footer-classic-title text-white">Products</h4>
                        <ul class="list-unstyled contacts-creative mt-4">
                            <li v-for="category in filteredCategories" :key="category.id" class="rd-nav-item pb-3">
                                <a class="text-white" :href="getCategoryLink(category.id, category.cat_name)">
                                    {{ category.cat_name }}
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div class="col-sm-6 col-lg-4 col-xl-3">
                        <h4 class="footer-classic-title text-white">Sign up for emails</h4>
                        <ul class="list-unstyled contacts-creative">
                            <li class="rd-nav-item py-3">
                                <a class="text-white" href="#">Enjoy 15% off* your first order when sign up to our
                                    newsletter</a>
                            </li>
                            <li class="rd-nav-item pb-3">
                                <div class="input-group">
                                    <input type="search" class="form-control" placeholder="Your email address"
                                        v-model="email" style="font-size: 12px; border-radius: 0;">
                                    <button type="button" class="btn text-light" @click="subscribe"
                                        style="background-color: #812337; border-radius: 0;">Subscribe</button>
                                </div>
                            </li>
                            <li class="rd-nav-item">
                                <a class="text-white me-4" href="https://www.facebook.com/mrfurnitureusa">
                                    <i class="fab fa-facebook-f text-white"></i>
                                </a>
                                <a class="text-white me-4" href="https://www.youtube.com/@MrFurnitureUSA/">
                                    <i class="fab fa-youtube text-white"></i>
                                </a>
                                <a class="text-white" href="https://www.instagram.com/mr.furniture_usa5/">
                                    <i class="fab fa-instagram text-white"></i>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <hr>
            </div>
        </div>
        <div class="footer-classic-panel pb-3">
            <div class="container">
                <div class="row row-10 align-items-center justify-content-sm-between">
                    <div class="col-md-auto">
                        <p class="rights">
                            <span class="text-white">&copy; </span>
                            <span class="copyright-year text-white" id="year-range"></span> - All Rights Reserved. |
                            Privacy Policy
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </footer>


</template>
<script>
import { toast } from "vue3-toastify";
import "vue3-toastify/dist/index.css";
import axios from 'axios';

export default {
    data() {
        return {
            email: '',
            categories: [],
            filterNames: ['Pillows', 'Desk', 'Entertainment', 'Outdoor', 'Accessories'] // List of categories to display
        };
    },
    mounted() {
        this.fetchCategories();
        this.updateYearRange();
    },
    methods: {
        subscribe() {
            // Send subscription request to Laravel backend
            axios.post('https://admin.mrfurnitureusa.com/api/subscribe', {
                email: this.email
            })
                .then(response => {
                    // Handle success, e.g., show a success message
                    toast.success('Subscription successful');
                })
                .catch(error => {
                    // Handle error, e.g., show an error message
                    toast.error('Subscription failed');
                });
        },
        fetchCategories() {
            axios.get('https://admin.mrfurnitureusa.com/api/Category')
                .then(response => {
                    this.categories = response.data;
                })
                .catch(error => {
                    console.error('Error fetching categories:', error);
                });
        },
        slugify(text) {
            return text.toString().toLowerCase().trim().replace(/[\s\W-]+/g, '-').replace(/^-+|-+$/g, '');
        },
        getCategoryLink(categoryId, categoryName) {
            const slugifiedName = this.slugify(categoryName);
            return `/sub-categories/${categoryId}/${slugifiedName}`;
        },
        updateYearRange() {
            const currentYear = new Date().getFullYear();
            const nextYear = currentYear + 1;
            document.getElementById('year-range').textContent = `${currentYear} - ${nextYear}`;
        }
    },
    computed: {
        filteredCategories() {
            return this.categories.filter(category => this.filterNames.includes(category.cat_name));
        }
    }
}
</script>


<style scoped>
.rd-nav-item a {
    text-decoration: none;
    /* Remove text decoration */
}
</style>
