<template>
    <div class="container" v-if="product">
        <div class="container py-md-4 py-2">
            <nav aria-label="breadcrumb">
                <ol class="breadcrumb">
                    <li class="breadcrumb-item h5">
                        <router-link :to="'/'" class="ACE-text-color-4 text-dark">Home</router-link>
                    </li>
                    <li class="breadcrumb-item active h5" aria-current="page">
                        <router-link
                            :to="'/sub-categories/' + $route.params.mainCategoryId + '/' + $route.params.mainCategoryName"
                            class="ACE-text-color-4 text-dark">
                            {{ capitaliazeFirstLetter($route.params.mainCategoryName) }}
                        </router-link>
                    </li>
                    <li class="breadcrumb-item active h5" aria-current="page">
                        <router-link
                            :to="'/product-listing/' + $route.params.mainCategoryId + '/' + $route.params.mainCategoryName + '/' + $route.params.subCategoryId + '/' + $route.params.subCategoryName"
                            class="ACE-text-color-4 text-dark">
                            {{ capitaliazeFirstLetter($route.params.subCategoryName) }}
                        </router-link>
                    </li>
                    <li class="breadcrumb-item active h5" aria-current="page">
                        {{ capitaliazeFirstLetter(product.title) }}
                    </li>
                </ol>
            </nav>
            <hr>
        </div>
        <div class="row" v-if="product">
            <div class="col-md-6">
                <div class="image-zoom-container border p-2">
                    <!-- Main product image with zoom effect -->
                    <img :src="mainImage" alt="Main Product Image" class="main-image w-100 h-100" id="mainImage">
                </div>
                <!-- Carousel for additional images -->
                <div>
                    <carousel-image v-if="product.get_images && product.get_images.length > 0" :showIndicators="false"
                        :value="product.get_images" :numVisible="6" :numScroll="1" class="my-carousel">
                        <template #item="{ data }">
                            <!-- Carousel item with click event to update main image -->
                            <div class="carousel-item d-flex justify-content-center border border-surface-200 dark:border-surface-700 rounded m-2 p-2"
                                style="height: 75px; width: 75px; cursor: pointer;"
                                @click="updateMainImage('https://admin.mrfurnitureusa.com/assets/images/products/' + data.p_image)">
                                <div class="image-container h-100 d-flex justify-content-center align-items-center"
                                    style="width: 100%;">
                                    <!-- Carousel image -->
                                    <img :src="'https://admin.mrfurnitureusa.com/assets/images/products/' + data.p_image" alt=""
                                        class="carousel-image w-100 h-full rounded" />
                                </div>
                            </div>
                        </template>
                    </carousel-image>

                </div>
            </div>
            <div class="col-md-6">
                <h2 style="font-weight: bold;">{{ product.title }}</h2>
                <strong>SKU: {{ product.p_sku }}</strong>
                <p>
                    <strong>
                        <del class="customcolor">${{ product.p_price }}</del>
                    </strong>
                </p>

                <br>
                <div style="margin-top: -32px;">
                    <span class="h1" style="font-weight:bolder;font-size:70px;color:#BC1F40;">
                        ${{ product.p_sale_price }} <button type="button" class="btn customcolor-bg2  "
                            @click="showOfferModal = true">Place Your
                            Offer</button> </span>
                </div>

                <div class="">
                    <span class="h6 fw-bold   discount-label2">
                        You save
                        <label for="">{{ discountPercentage }}%</label>
                    </span>
                </div>



                <div class="col-md-6">
                    <div class="d-flex align-items-center mt-3">
                        <span class="text-warning">
                            <!-- Star Rating -->
                            <p v-for="n in 5" :key="n" class="fas fa-star"
                                :class="{ 'text-warning': n <= Math.round('5'), 'deselect': n > Math.round(averageRating) }">
                            </p>
                        </span>
                        <p class="font-weight-bold mx-2 mt-2">
                            {{ '5' }}
                            <strong class="mx-1"><u>{{ '10' }} Reviews</u></strong>
                        </p>
                    </div>
                </div>


                <span class="customcolor">5 to 15 days delivery</span>
                <br>

                <span class="customcolor">Finance Option available</span>
                <div class="container mt-3 d-flex">
                    <button v-if="!checkProductAddedInCart(product)" type="button"
                        class="col-4 btn customcolor-bg w-50 text-light" style="margin-left:-12px;"
                        @click="addToCart()">Add to Cart
                        <i :class="toAdd ? 'bi bi-cart' : 'bi bi-cart-check'" class="text-white"></i>
                    </button>
                    <cartAddOrRemove v-else :product="checkProductAddedInCart(product)"
                        @removeFromCart="updateToAddStatus" />
                    <button type="button" class="col-4 btn customcolor-bg w-50 text-light ms-2"
                        style="margin-left:-12px;" @click="compareProduct(product)">
                        Compare
                        <i style="font-size:14px;" class="fa-solid fa-code-compare"></i>
                    </button>
                </div>

                <!-- Sale Price and Place Your Offer Button -->


                <!-- Place Your Offer Modal -->
                <div v-if="showOfferModal" class="modal fade show d-block" tabindex="-1" role="dialog">
                    <div class="modal-dialog modal-dialog-centered custom-modal-width" role="document">
                        <div class="modal-content">
                            <div class="modal-header">
                                <img src="https://admin.mrfurnitureusa.com/assets/images/mrfurniturelogo.png" alt="" style="width: 90px;">

                                <button type="button" class="close rounded customcolor-bg text-light"
                                    @click="showOfferModal = false">
                                    <span>&times;</span>
                                </button>
                            </div>
                            <div class="modal-body d-flex flex-column flex-lg-row">
                                <div class="image-container">
                                    <h4 class="">Place Your Offer</h4>
                                    <img :src="mainImage" alt="Promo Image" class="promo-image" width="600px">
                                    <div class="">
                                        <h5 style="margin-top: 10px;">Need Help?</h5>
                                        <p>If you have any questions or need assistance with any offers, please contact
                                            our sales
                                            agent for
                                            support.</p>
                                        <p><a href="mailto:info@mrfurnitureusa.com"
                                                class="btn btn-success rounded">Contact Sales
                                                Agent</a></p>
                                    </div>
                                </div>
                                <div class="form-container">




                                    <!-- Add this in your <head> or include it in your main CSS file -->
                                    <!-- Add this in your <head> or include it in your main CSS file -->
                                    <link rel="stylesheet"
                                        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">


                                    <form @submit.prevent="submitOffer" style="margin-top: 17px;">
                                        <input type="hidden" v-model="offer.productId">

                                        <div class="form-group">
                                            <label for="name">Name</label>
                                            <div class="input-group">
                                                <div class="input-group-prepend">
                                                    <span class="input-group-text"><i class="fas fa-user"></i></span>
                                                </div>
                                                <input type="text" class="form-control" id="name" v-model="offer.name"
                                                    placeholder="Enter your name" required>
                                            </div>
                                        </div>

                                        <div class="form-group">
                                            <label for="price">Offer Price</label>
                                            <div class="input-group">
                                                <div class="input-group-prepend">
                                                    <span class="input-group-text"><i
                                                            class="fas fa-dollar-sign"></i></span>
                                                </div>
                                                <input type="number" class="form-control" id="price"
                                                    v-model="offer.price" placeholder="Enter the price" required>
                                            </div>
                                        </div>

                                        <div class="form-group">
                                            <label for="email">Email Address</label>
                                            <div class="input-group">
                                                <div class="input-group-prepend">
                                                    <span class="input-group-text"><i
                                                            class="fas fa-envelope"></i></span>
                                                </div>
                                                <input type="email" class="form-control" id="email"
                                                    v-model="offer.email" placeholder="Enter your email" required>
                                            </div>
                                        </div>

                                        <div class="form-group">
                                            <label for="contactNumber">Mobile Phone Number</label>
                                            <div class="input-group">
                                                <div class="input-group-prepend">
                                                    <span class="input-group-text"><i class="fas fa-phone"></i></span>
                                                </div>
                                                <input type="text" class="form-control" id="contactNumber"
                                                    v-model="offer.contact_number" placeholder="Enter your phone number"
                                                    required>
                                            </div>
                                        </div>

                                        <div class="form-group">
                                            <label for="contactTime">Best Time to Contact</label>
                                            <input type="datetime-local" class="form-control" id="contactTime"
                                                v-model="offer.contact_time" required>
                                        </div>

                                        <button type="submit" class="w-100 btn customcolor-bg text-light ">Place Your
                                            Offer</button>
                                    </form>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div v-if="showOfferModal" class="modal-backdrop fade show custom-backdrop"></div>


            </div>
        </div>
        <h3 v-if="familyParts && familyParts.length > 0" style="color: #812337;">Family Products</h3>
        <div v-if="familyParts && familyParts.length > 0" class="row">
            <div v-for="(part, index) in familyParts" :key="index" class="col-4 mb-4">
                <div class="card h-100 w-100" @click="swapMainProductWithFamilyPart(part)">
                    <div class="card-body d-flex">
                        <div style="height: 90px; width: 90px;">
                            <img :src="'https://admin.mrfurnitureusa.com/' + part.product.image" alt="Product Image"
                                class="img-fluid w-100 h-100 rounded">
                        </div>
                        <div class="px-2">
                            <p class="card-title fs-6 fw-bold " style="color: #812337;">{{ part.product.title.length >
                                20 ?
                                part.product.title.slice(0, 20) + '...' : part.product.title }}</p>
                            <p class="m-0"><span class="">Price:</span> <del>${{ part.product.p_price }}</del><span
                                    class="m-0">&nbsp; &nbsp;&nbsp;&nbsp;<span class="">Available Qty:</span> {{
                                        part.product.qty }}</span></p>
                            <p class="m-0"><span class="">Sale Price:</span> <b style="color: #812337;">${{
                                part.product.p_sale_price }}</b></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="container mt-4">
            <div class="row">
                <div class="col-md-12">
                    <div>
                        <ul class="nav nav-tabs" id="productTabs" role="tablist">
                            <li class="nav-item" role="presentation">
                                <button class="nav-link border-bottom border-0"
                                    :class="{ 'active border-danger text-danger': activeTab === 'details' }"
                                    id="details-tab" @click="setActiveTab('details')" data-bs-toggle="tab"
                                    data-bs-target="#details" type="button" role="tab" aria-controls="details"
                                    :aria-selected="activeTab === 'details'">
                                    Details
                                </button>
                            </li>
                            <li class="nav-item" role="presentation">
                                <button class="nav-link border-bottom border-0"
                                    :class="{ 'active border-danger text-danger': activeTab === 'reviews' }"
                                    id="reviews-tab" @click="setActiveTab('reviews')" data-bs-toggle="tab"
                                    data-bs-target="#reviews" type="button" role="tab" aria-controls="reviews"
                                    :aria-selected="activeTab === 'reviews'">
                                    Reviews
                                </button>
                            </li>
                        </ul>

                        <div class="tab-content" id="productTabsContent">
                            <div class="tab-pane fade" :class="{ 'show active': activeTab === 'details' }" id="details"
                                role="tabpanel" aria-labelledby="details-tab">
                                <div class="row mt-4">
                                    <div class="col-md-8 mb-5">
                                        <span v-if="product">
                                            {{ sanitizeDescription(product.p_desc) }}
                                        </span>
                                        <div v-else>
                                            <a-empty></a-empty>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="tab-pane fade" :class="{ 'show active': activeTab === 'reviews' }" id="reviews"
                                role="tabpanel" aria-labelledby="reviews-tab">
                                <div class="container mt-4">
                                    <div class="row">
                                        <!-- Button to Write Review -->
                                        <div class="offset-9 col-3" v-if="reviews.length === 0">
                                            <button class="btn customcolor-bg text-light"
                                                @click="isReviewModalVisible = true">Write Review</button>
                                        </div>

                                        <!-- Reviews Section -->
                                        <div class="col-8" v-else="reviews.length > 0">
                                            <div v-for="review in displayedReviews" :key="review.id"
                                                class="review-container">
                                                <div class="review-header">
                                                    <img :src="'https://admin.mrfurnitureusa.com/' + review.reviewer_image" alt="Reviewer Image"
                                                        class="reviewer-image">
                                                    <div class="reviewer-info">
                                                        <h6>{{ review.reviewer_name }}</h6>
                                                        <div class="review-stats">
                                                            <span>{{ review.review_count }}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="review-rating">
                                                    <span v-for="n in 5" :key="n" class="fas fa-star"
                                                        :class="{ 'text-warning': n <= review.rating }"></span>
                                                    <span class="review-date">{{ formatDate(review.created_at) }}</span>
                                                </div>
                                                <div class="review-content">
                                                    <p v-html="review.review_comments"></p>
                                                </div>
                                                <hr>
                                            </div>
                                            <div class="text-center">
                                                <span v-if="reviews.length > 3 && !showAllReviews"
                                                    @click="toggleReviews" style="color: #812337; cursor: pointer;">
                                                    ------- Show More -------
                                                </span>
                                                <span v-if="showAllReviews" @click="toggleReviews"
                                                    style="color: #812337; cursor: pointer;">
                                                    ------- Show Less -------
                                                </span>
                                            </div>
                                        </div>


                                        <!-- Average Rating Section -->
                                        <div class="col-4 text-center" v-if="reviews.length > 0">
                                            <h3>Average Rating</h3>
                                            <div class="average-rating">
                                                <span>
                                                    <span v-for="n in 5" :key="n" class="fas fa-star"
                                                        :class="{ 'text-warning': n <= averageRating }"></span>
                                                    <br class="d-sm-block d-lg-none px-1 text-muted">
                                                    {{ averageRating }} out of 5
                                                </span>
                                                <p>Based on {{ totalReviews }} reviews</p>
                                            </div>
                                            <button class="btn customcolor-bg text-light"
                                                @click="isReviewModalVisible = true">Write Review</button>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div v-if="isReviewModalVisible" class="modal fade show" tabindex="-1" aria-labelledby="reviewModalLabel"
            aria-modal="true" role="dialog" style="display: block;">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="reviewModalLabel">Write a Review</h5>
                        <button type="button" class="btn-close" @click="isReviewModalVisible = false" aria-label="Close"
                            style="background-color: #812337; color: white;"></button>
                    </div>
                    <div class="modal-body">
                        <form @submit.prevent="submitReview">
                            <div class="mb-3">
                                <label for="reviewText" class="form-label">Your Review</label>
                                <textarea id="reviewText" class="form-control" v-model="reviewText" rows="4"
                                    required></textarea>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Rating</label>
                                <div>
                                    <span v-for="n in 5" :key="n" class="fas fa-star"
                                        :class="{ 'text-warning': n <= reviewRating, 'text-light': n > reviewRating }"
                                        @click="setReviewRating(n)"
                                        style="cursor: pointer; text-shadow: 1px 1px 2px #000; "></span>
                                </div>
                            </div>
                            <div class="mb-3">
                                <label for="reviewImage" class="form-label">Upload an Image</label>
                                <input type="file" id="reviewImage" class="form-control" @change="handleImageUpload">
                            </div>
                            <input type="hidden" :value="reviewer_name" name="reviewer_name">
                            <input type="hidden" v-model="productId" name="product_id">
                            <button type="submit" class="btn customcolor-bg text-light">Submit Review</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
        <!-- Backdrop for Modal -->
        <div v-if="isReviewModalVisible" class="modal-backdrop fade show"></div>

        <div class="row mt-4">
            <div class="col-12">
                <h3>Related Products</h3>
                <hr>
                <div class="row my-4">
                    <div v-if="loading" class="text-center">
                        <div class="spinner-border furniture-text-color" style="margin-top:80px; margin-bottom:80px;">
                        </div>
                    </div>
                    <div v-if="!loading" class="col-lg-3 col-md-6 col-sm-6 col-12 animated fadeIn mt-4"
                        v-for="(product, index) in relatedProducts.slice(0, 12)" :key="product.id">
                        <div class="card h-100">
                            <!-- New Arrival Badge -->
                            <div v-if="isNewArrival(product)" class="new-arrival-badge">
                                New Arrival
                            </div>
                            <div class="card shadow-sm d-flex flex-column justify-content-between h-100"
                                @click="showDetail(product)">
                                <div class="d-flex flex-column">
                                    <div class="position-relative options-container fx-item-zoom-in border-bottom"
                                        style="height: 200px;overflow: hidden;">
                                        <img class="img-fluid options-item rounded-top h-100 w-100"
                                            :src="'https://admin.mrfurnitureusa.com/' + product.image" style="object-fit: fill;" alt="Product Image" />
                                        <div class="options-overlay bg-black-75 p-1">
                                            <div class="options-overlay-content">
                                                <button class="color-bt w-100 bi bi-eye">
                                                    Quick View
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <h5 class="text-left p-1 mt-2 product-name">
                                            {{ product.title.length > 23 ? product.title.substring(0, 23) + '...' :
                                                product.title }}
                                        </h5>
                                    </div>
                                </div>
                                <div class="d-flex justify-content-between px-2">
                                    <span class="rating">
                                        <i class="bi bi-star-fill text-warning"></i>
                                        <i class="bi bi-star-fill text-warning"></i>
                                        <i class="bi bi-star-fill text-warning"></i>
                                        <i class="bi bi-star-fill text-warning"></i>
                                        <i class="bi bi-star-fill text-warning"></i>
                                    </span>
                                    <span class="fw-bold discount-label" style="font-size: 13px;"
                                        v-if="product.p_price && product.p_sale_price && product.p_price > 0">
                                        {{ Math.round(((parseFloat(product.p_price) - parseFloat(product.p_sale_price))
                                            /
                                        parseFloat(product.p_price)) * 100) }}% OFF
                                    </span>
                                    <div class="text-right" style="margin-top: -22px;">
                                        <span class="text-muted">
                                            <del>$ {{ parseInt(product.p_price) }}</del>
                                        </span>
                                        <p class="product-price">$ {{ parseInt(product.p_sale_price) }}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>


    </div>
</template>
<script>
import { nextTick } from 'vue';
import cartAddOrRemove from '../components/cartAddOrRemove.vue';
import axios from 'axios';
import { toast } from 'vue3-toastify';
import 'vue3-toastify/dist/index.css';
import DOMPurify from 'dompurify';

export default {
    components: {
        cartAddOrRemove,
    },
    data() {
        return {
            isReviewModalVisible: false,
            reviewRating: 0,
            activeTab: 'details',
            showAllReviews: false,
            showOfferModal: false,
            reviewer_name: '',
            productId: this.$route.params.productId,
            offer: {
                productId: this.$route.params.productId, // Assuming product ID is passed in the route parameters
                name: '',
                price: '',
                email: '',
                contact_number: '', // Ensure this is initialized
                contact_time: ''
            },
            reviews: [],
            totalReviews: 0,
            averageRating: 0,
            showAllReviews: false,
            showReview: true,

            mainImage: '',
            products: [],
            product: null,
            relatedProducts: [],
            showReview: true,
            qty: 1,
            toAdd: true,
            loading: true,
            familyParts: [],
        };
    },
    computed: {
        displayedReviews() {
            return this.showAllReviews ? this.reviews : this.reviews.slice(0, 3);
        },

        discountPercentage() {
            const pPrice = this.product.p_price;
            const pSalePrice = this.product.p_sale_price;
            if (pPrice > 0) {
                return ((pPrice - pSalePrice) / pPrice * 100).toFixed(0);
            }
            return 0;
        },
        productId() {
            return this.$route.params.id;
        },
    },

    mounted() {
        console.log('mounted hook called');

        // Retrieve user data from local storage
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        this.reviewer_name = `${user.first_name} ${user.last_name}`;

        // Log the reviewer name to ensure it's being set correctly
        console.log('Reviewer Name:', this.reviewer_name);

        // Log all user data
        console.log('User Data:', user);
        this.$watch(() => this.$route, () => {
            window.scroll(0, 0);
            this.fetchProductDetail();
            this.showRelatedProduct();
        });
        this.fetchProductDetail();
        this.showRelatedProduct();
        this.addImageZoomEffect();
        this.fetchFamilyParts();
    },
    async created() {
        const productId = this.$route.params.productId;
        await this.fetchReviews(productId);
    },
    methods: {
        toggleReviews() {
            this.showAllReviews = !this.showAllReviews;
        },
        setReviewRating(n) {
            this.reviewRating = n;
        },
        setActiveTab(tab) {
            this.activeTab = tab;
        },
        props: {
            showReview: Boolean,
            reviews: Array,
            averageRating: Number,
            totalReviews: Number
        },
        handleImageUpload(event) {
            this.reviewImage = event.target.files[0];
        },
        submitReview() {
            // Check if auth_token exists in local storage
            const authToken = localStorage.getItem('authToken');

            if (authToken) {
                // Proceed with submitting the review
                const formData = new FormData();
                formData.append('review_comments', this.reviewText);
                formData.append('rating', this.reviewRating);
                formData.append('reviewer_name', this.reviewer_name);
                formData.append('pro_id', this.productId);
                formData.append('reviewer_image', this.reviewImage);

                axios.post('https://admin.mrfurnitureusa.com/api/reviews', formData, {
                    headers: {
                        'Authorization': `Bearer ${authToken}`
                    }
                })
                    .then(response => {
                        // handle success
                        toast.success('Thank you for your review');
                        this.isReviewModalVisible = false;
                        this.resetReviewForm();
                    })
                    .catch(error => {
                        // handle error
                    });
            } else {
                // Show toast message to login first
                toast.error('Kindly login first to submit a review.');

                this.isReviewModalVisible = false;
                this.resetReviewForm();
            }
        },
        resetReviewForm() {
            this.reviewRating = 0;
            this.reviewText = '';
            this.reviewer_name = '';
            this.reviewImage = null;
        },
        closeReviewModal() {
            this.isReviewModalVisible = false;
            this.resetReviewForm();
        },


        async fetchReviews(productId) {
            try {
                const response = await fetch(`https://admin.mrfurnitureusa.com/api/reviews/product/${productId}`);
                const data = await response.json();
                this.reviews = data;
                this.totalReviews = data.length;

                // Calculate average rating
                if (this.totalReviews > 0) {
                    const totalRating = data.reduce((sum, review) => sum + review.rating, 0);
                    this.averageRating = (totalRating / this.totalReviews).toFixed(2);
                }
            } catch (error) {
                console.error('Error fetching reviews:', error);
            }
        },
        async submitOffer() {
            try {
                await axios.post('https://admin.mrfurnitureusa.com/offers', this.offer);
                toast.success('Offer submitted successfully!');
                await new Promise(resolve => setTimeout(resolve, 1000)); // Wait for 1 second

                this.resetOfferForm(); // Reset form fields
            } catch (error) {
                console.log(error);
            }
        },
        resetOfferForm() {
            this.showOfferModal = false,
                this.offer = {
                    productId: '',
                    name: '',
                    price: '',
                    email: '',
                    contactTime: ''
                };
        },
        sanitizeDescription(description) {
            return DOMPurify.sanitize(description, { ALLOWED_TAGS: [] });
        },
        updateMainImage(imageUrl) {
            this.mainImage = imageUrl;
            this.addImageZoomEffect(); // Re-apply zoom effect when main image changes
        },
        showDetail(product) {
            const mainCategoryId = this.$route.params.mainCategoryId;
            const mainCategoryName = this.$route.params.mainCategoryName;
            const subCategoryId = this.$route.params.subCategoryId;
            const subCategoryName = this.$route.params.subCategoryName;
            const slugifiedProductName = this.slugify(product.title);
            this.productId = product.id;
            this.fetchReviews(this.productId);
            this.$router.push(`/product-detail/${mainCategoryId}/${mainCategoryName}/${subCategoryId}/${subCategoryName}/${product.id}/${slugifiedProductName}`);
        },
        slugify(text) {
            return text.toString().toLowerCase().replace(/\s+/g, '-').replace(/[^\w\-]+/g, '').replace(/\-\-+/g, '-').replace(/^-+/, '').replace(/-+$/, '');
        },
        fetchProductDetail() {
            const mainCategoryId = this.$route.params.mainCategoryId;
            const subCategoryId = this.$route.params.subCategoryId;
            const productId = this.$route.params.productId;
            axios.get(`https://admin.mrfurnitureusa.com/api/product/${mainCategoryId}/${subCategoryId}/${productId}`)
                .then(response => {
                    this.product = response.data.product;
                    this.mainImage = 'https://admin.mrfurnitureusa.com/' + this.product.image;
                    this.addImageZoomEffect(); // Apply zoom effect after fetching product details
                    this.fetchFamilyParts();
                    this.showRelatedProduct();  // Fetch family parts after product details are loaded
                    this.injectSchemaOrgJsonLd(); // Inject Schema.org structured data
                })
                .catch(error => {
                    console.log(error);
                });
        },
        fetchFamilyParts() {
            if (this.product && this.product.p_sku) {
                axios.get(`https://admin.mrfurnitureusa.com/api/product/family-parts/${this.product.p_sku}`)
                    .then(response => {
                        this.familyParts = response.data.familyParts;
                    })
                    .catch(error => {
                        console.error('Error fetching family parts:', error);
                        toast.error('Failed to fetch family parts. Please try again later.');
                    });
            }
        },
        swapMainProductWithFamilyPart(familyPart) {
            const mainProduct = this.product;
            const newMainProduct = familyPart.product;
            const newFamilyParts = this.familyParts.filter(part => part.product.id !== newMainProduct.id);
            newFamilyParts.push({ product: mainProduct });

            this.product = newMainProduct;
            this.familyParts = newFamilyParts;
            this.mainImage = 'https://admin.mrfurnitureusa.com/' + newMainProduct.image;
            this.addImageZoomEffect();
        },
        compareProduct(product) {
            const mainCategoryId = this.$route.params.mainCategoryId;
            const subCategoryId = this.$route.params.subCategoryId;
            const productId = product.id;

            axios.get(`https://admin.mrfurnitureusa.com/api/product/${mainCategoryId}/${subCategoryId}/${productId}`)
                .then(response => {
                    const productDetails = response.data.product;
                    const slugifiedMainCategoryName = this.slugify(this.$route.params.mainCategoryName);
                    const slugifiedSubCategoryName = this.slugify(this.$route.params.subCategoryName);
                    const slugifiedProductName = this.slugify(productDetails.title);

                    this.$router.push({
                        name: 'product-compare',
                        params: {
                            mainCategoryId: mainCategoryId,
                            mainCategoryName: slugifiedMainCategoryName,
                            subCategoryId: subCategoryId,
                            subCategoryName: slugifiedSubCategoryName,
                            productId: productDetails.id,
                            productName: slugifiedProductName
                        }
                    });
                })
                .catch(error => {
                    console.log(error);
                });
        },
        capitaliazeFirstLetter(name) {
            return name.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join("-");
        },
        checkProductAddedInCart(product) {
            if (this.$store.state.cart) {
                let cartItems = this.$store.state.cart;
                const item = cartItems.find(item => item.id === product.id);
                return item || null;
            }
            return null;
        },
        showRelatedProduct() {
            if (!this.product) {
                console.warn('No product available to show related products.');
                return;
            }

            const mainProductId = this.product.id;
            const mainProductCatId = this.product.cat_id;
            const mainProductSubCatId = this.product.sub_category ? this.product.sub_category.id : null;

            console.log('Fetching related products for Main Product ID:', mainProductId, 'with Cat ID:', mainProductCatId);

            axios.get(`https://admin.mrfurnitureusa.com/api/product-listingss/${mainProductCatId}/${mainProductSubCatId}`)
                .then(response => {
                    console.log('API Response:', response);

                    if (!response.data || !Array.isArray(response.data.products)) {
                        console.error('Unexpected API response format:', response.data);
                        this.relatedProducts = [];
                        this.loading = false;
                        return;
                    }

                    let filteredProducts = response.data.products.filter(product => product.id !== mainProductId);

                    console.log('Filtered Products:', filteredProducts);

                    if (filteredProducts.length === 0) {
                        console.warn('No related products found for Cat ID:', mainProductCatId, 'and Sub Cat ID:', mainProductSubCatId);
                    }

                    this.relatedProducts = filteredProducts;
                    this.loading = false;
                })
                .catch(error => {
                    console.error('Error while fetching related products:', error);
                    this.loading = false;
                });
        },




        addToCart() {
            if (this.product) {
                this.product.qty = 1;
                this.$store.commit("addOrRemoveItem", { product: this.product, toAdd: true });
                toast.success("Item Added To Cart", {
                    autoClose: 1000,
                    className: "red-toast",
                });
            } else {
                console.error("Product is null");
            }
        },
        updateToAddStatus() {
            this.toAdd = true;
        },
        slugify(text) {
            return text.toString().toLowerCase().trim().replace(/[\s\W-]+/g, "-").replace(/^-+|-+$/g, "");
        },
        isNewArrival(product) {
            const createdAt = new Date(product.created_at);
            const today = new Date();
            const diffTime = Math.abs(today - createdAt);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            return diffDays <= 3;
        },
        addImageZoomEffect() {
            nextTick(() => {
                const imageContainer = document.querySelector('.image-zoom-container');
                const image = document.querySelector('.main-image');

                if (imageContainer && image) {
                    imageContainer.addEventListener('mousemove', (e) => {
                        const { left, top, width, height } = imageContainer.getBoundingClientRect();
                        const x = ((e.pageX - left) / width) * 100;
                        const y = ((e.pageY - top) / height) * 100;
                        image.style.transformOrigin = `${x}% ${y}%`;
                        image.style.transform = 'scale(1.9)';
                    });

                    imageContainer.addEventListener('mouseleave', () => {
                        image.style.transform = 'scale(1)';
                        image.style.transformOrigin = 'center center';
                    });
                }
            });
        },
        formatDate(dateString) {
            const options = { year: 'numeric', month: 'short', day: 'numeric' };
            return new Date(dateString).toLocaleDateString(undefined, options);
        },
        injectSchemaOrgJsonLd() {
            if (this.product) {
                const structuredData = {
                    "@context": "https://schema.org/",
                    "@type": "Product",
                    "name": this.product.title,
                    "image": this.product.image,
                    "description": this.product.p_desc,
                    "sku": this.product.p_sku,
                    "offers": {
                        "@type": "Offer",
                        "url": window.location.href,
                        "priceCurrency": "USD",
                        "price": this.product.p_sale_price,
                        "availability": "https://schema.org/InStock",
                        "itemCondition": "https://schema.org/NewCondition"
                    }
                };

                const script = document.createElement('script');
                script.type = 'application/ld+json';
                script.text = JSON.stringify(structuredData);
                document.head.appendChild(script);
            }
        }
    }
};
</script>

<style scoped>
.new-arrival-badge {
    position: absolute;
    top: 0;
    left: 0;
    background-color: #812337;
    color: #fff;
    padding: 5px 10px;
    font-size: 12px;
    z-index: 999;
    border-radius: 3px;
}

.text-dark {
    color: white;
}

.text-warning {
    color: gold;
}

.review-rating {
    display: flex;
    align-items: center;
}

.fas.fa-star {
    color: white;
    /* Default star color */
}

.fas.fa-star.text-warning {
    color: #ffc107;
    /* Color for active stars (e.g., yellow) */
}

.review-container {



    font-family: Arial, sans-serif;
}

.review-header {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
}

.reviewer-image {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    margin-right: 10px;
}

.reviewer-info h6 {
    margin: 0;
}

.review-stats {
    font-size: 0.9em;
    color: #555;
}

.review-rating {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
}

.review-rating .fas {
    margin-right: 5px;
}

.text-warning {
    color: #ffc107;
}

.review-date {
    margin-left: 10px;
    font-size: 0.9em;
    color: #555555;
}

.review-content {
    font-size: 1em;
    color: #333;
}

.review-content p {
    margin: 0;
}

.average-rating {
    margin: 20px 0;
}

.input-group .input-group-text {
    background-color: #f8f9fa;
    /* Adjust background color as needed */
    border: 1px solid #ced4da;
    /* Adjust border color as needed */
    border-radius: 0.25rem;
    /* Optional: Adjust border radius for a rounded look */
    padding: 0.55rem 0.77rem;
    /* Adjust padding for better alignment */
    font-size: 1.2rem;
    /* Adjust font size of icons */
}

.input-group .form-control {
    border-left: 0;
    /* Remove left border to make it seamless with the icon */
}

.input-group .form-control::placeholder {
    color: #6c757d;
    /* Optional: Adjust placeholder color */
}

.form-control:focus {
    box-shadow: none;
    /* Remove input shadow on focus */
    border-color: #812337;
    /* Set border color on focus */
}

.form-control:focus+.input-group-text,
.form-control:focus~.input-group-prepend .input-group-text {
    border-color: #812337;
    /* Set border color of the icon on focus */
}

.custom-modal-width {
    width: 90%;
    /* Adjust this value to increase the width of the modal */
    max-width: 1000px;
    /* Ensure the modal does not become too wide */
    margin: auto;
}

.image-container {
    flex: 3;
    justify-content: center;
    align-items: center;
}

.promo-image {
    max-width: 100%;
    height: auto;
    border-radius: 8px;
}

.form-container {
    flex: 2;
    padding: 10px;
    overflow-y: auto;
    /* Ensure the form content is scrollable if it overflows */
}

.form-container h5 {
    font-size: 1.25rem;
    margin-bottom: 1rem;
}

.form-container p {
    font-size: 0.875rem;
    margin-bottom: 1.5rem;
}

.form-group {
    margin-bottom: 1rem;
}

.input-group-text {
    background-color: transparent;
}

.customcolor-bg {
    background-color: #812337;
}

.customcolor-bg:hover {
    background-color: #c64864;
}


.discount-label {
    background-color: #812337;
    /* Dark brown color */
    color: white;
    /* Text color */
    padding: 2px 5px;
    /* Adjust padding as needed */
    border-radius: 3px;
    /* Rounded corners */
    line-height: 1.8;
    height: 29px;
    /* Adjust line height to control background height */
}

.discount-label2 {
    background-color: #812337;
    /* Dark brown color */
    color: white;
    /* Text color */
    padding: 8px 5px;
    /* Adjust padding as needed */
    border-radius: 3px;
    /* Rounded corners */
    line-height: 1.8;
    /* Adjust line height to control background height */
}

.image-zoom-container {
    height: fit-content;
    overflow: hidden;
    position: relative;
}

.main-image {
    width: 100%;
    transition: transform 0.3s ease;
    cursor: grab;
}

.main-image:hover {
    transform: scale(1.5);
}

.customcolor {
    color: #727272;
}

.customcolor2 {
    color: #812337;
}

.customcolor-bg {
    background-color: #812337;
}

.customcolor-bg2 {
    background-color: green;
    color: white;
    font-size: 15px;
}

.deselect {
    color: #D9D9D9;
}

.column-with-border {
    border-right: 1px solid #D9D9D9;
    /* Set border color for vertical line */
    padding-right: 15px;
    /* Adjust padding as needed */
}

.review-box {
    background-color: #D9D9D9;
    width: 100px;
}

.bg-danger1 {
    background-color: #812337;
    height: 20px;
    width: 80px;
    margin-right: 5px;
}

.bg-danger2 {
    background-color: #812337;
    height: 20px;
    width: 26px;
    margin-right: 5px;
}

.bg-danger3 {
    background-color: #812337;
    height: 20px;
    width: 15px;
    margin-right: 5px;
}

.bg-danger4 {
    background-color: #812337;
    height: 20px;
    width: 3px;
    margin-right: 5px;
}

.bg-danger5 {
    background-color: #812337;
    height: 20px;
    width: 1px;
    margin-right: 5px;
}

.btn-col button {
    width: 200px;
    margin-bottom: 10px;
    border-radius: 0;
}

.re {
    background-color: #812337;
    color: white;
}

.qe {
    border: 1px solid black;
    color: black;
}

.qe:hover {
    background-color: #812337;
    color: white;
}

.product-image {
    cursor: pointer
}
</style>
