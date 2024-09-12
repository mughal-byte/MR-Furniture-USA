<template>
    <div>
        <div class="container py-md-4 py-2">
            <nav aria-label="breadcrumb" class="d-flex">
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
                        {{ capitaliazeFirstLetter($route.params.subCategoryName) }}
                    </li>
                </ol>
                <div class="d-flex justify-content-end align-items-center ms-auto" style="margin-top: -10px;">
                    <div class="input-group">
                        <span class="input-group-text">Sort:</span>
                        <select id="sortFilter" class="form-select custom-select" v-model="selectedSort"
                            @change="applySort" style="box-shadow: none;">
                            <option value="default">Default</option>
                            <option value="priceAsc">Price Low to High</option>
                            <option value="priceDesc">Price High to Low</option>
                            <option value="dateDesc">Newest to Oldest</option>
                            <option value="dateAsc">Oldest to Newest</option>
                        </select>
                    </div>
                </div>




            </nav>

            <!-- Filter Section -->

            <hr style="margin-top: 10px;">
        </div>
        <div class="container">
            <div class="row">
                <div class="col-lg-3 col-md-6 animated fadeIn mb-4" v-for="(product, index) in products"
                    :key="product.id">
                    <div class="card h-100">
                        <!-- New Arrival Badge -->
                        <div v-if="isNewArrival(product)" class="new-arrival-badge">
                            New Arrival
                        </div>
                        <div @click="showProductDetail(product.id, product.title)"
                            class="position-relative options-container fx-item-zoom-in border-bottom"
                            style="height: 200px;overflow: hidden;">
                            <img class="img-fluid options-item rounded-top h-100 w-100" :src="'https://admin.mrfurnitureusa.com/' + product.image"
                                style="object-fit: fill;" alt="Product Image" />
                            <div class="options-overlay bg-black-75 p-1">
                                <div class="options-overlay-content">
                                    <button @click="showProductDetail(product.id, product.title)"
                                        class="color-bt w-100 bi bi-eye">
                                        Quick View
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div class="d-flex justify-content-between align-items-center">
                            <h5 class="text-left p-1 mt-2 product-name">{{ product.title }}</h5>
                            <div @click="toggleFavorite(product)">
                                <i class="heart-icon" :class="{
                                    'fas fa-heart p-2 fs-3 furniture-text-color': isFavorite(product),
                                    'far fa-heart p-2 fs-3 furniture-text-color': !isFavorite(product),
                                }"></i>
                            </div>
                        </div>
                        <div class="d-flex justify-content-between px-2 ">
                            <span class="rating mt-4">
                                <i class="bi bi-star-fill text-warning"></i>
                                <i class="bi bi-star-fill text-warning"></i>
                                <i class="bi bi-star-fill text-warning"></i>
                                <i class="bi bi-star-fill text-warning"></i>
                                <i class="bi bi-star-fill text-warning"></i>
                            </span>
                            <div style="margin-top: 25px;">
                                <span class="fw-bold discount-label" style="font-size: 13px;"
                                    v-if="product.p_price && product.p_sale_price && product.p_price > 0">
                                    {{ Math.round(((parseFloat(product.p_price) - parseFloat(product.p_sale_price)) /
                                        parseFloat(product.p_price)) * 100) }}% OFF
                                </span>
                            </div>
                            <div class="text-right" style="margin-top: 0px;">
                                <span class="text-muted">
                                    <del>$ {{ parseInt(product.p_price) }}</del>
                                </span>
                                <p class="product-price">$ {{ parseInt(product.p_sale_price) }}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="text-center mt-2 mb-4">
                <button v-if="hasMore" @click="loadMore" :disabled="isLoading" class="btn-load-more">
                    <span v-if="!isLoading" class="btn-text">Load More Products</span>
                    <span v-else class="loader"></span>
                </button>
            </div>
            <div v-if="subCategoryDesc" class="justify-content-center w-100">
                <p v-html="subCategoryDesc"></p>
            </div>
        </div>
    </div>
</template>

<script>
import axios from "axios";
import { toast } from "vue3-toastify";
import "vue3-toastify/dist/index.css";

export default {
    data() {
        return {
            products: [],
            subCategoryDesc: '',
            currentPage: 1,
            perPage: 16,
            hasMore: true,
            isLoading: false,
            selectedSort: 'default', // Default sorting option
        };
    },
    created() {
        this.fetchProductListing();
    },
    methods: {
        capitaliazeFirstLetter(name) {
            return name
                .split("-")
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join("-");
        },
        isNewArrival(product) {
            const createdAt = new Date(product.created_at);
            const today = new Date();
            const diffTime = Math.abs(today - createdAt);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            return diffDays <= 3;
        },
        fetchProductListing() {
            this.isLoading = true;
            axios
                .get(`https://admin.mrfurnitureusa.com/api/product-listings/${this.$route.params.mainCategoryId}/${this.$route.params.subCategoryId}`, {
                    params: {
                        page: this.currentPage,
                        perPage: this.perPage,
                        sort: this.selectedSort,
                    }
                })
                .then((response) => {
                    this.products = this.currentPage === 1 ? response.data.products : [...this.products, ...response.data.products];
                    this.subCategoryDesc = response.data.subCategory.cat_desc;
                    this.hasMore = response.data.hasMore;
                })
                .catch((error) => {
                    console.error(error);
                })
                .finally(() => {
                    this.isLoading = false;
                });
        },
        loadMore() {
            if (this.hasMore) {
                this.currentPage++;
                this.fetchProductListing();
            }
        },
        applySort() {
            // Reset the products list and pagination when a new sort is applied
            this.currentPage = 1;
            this.products = [];
            this.fetchProductListing();
        },
        showProductDetail(productId, productName) {
            const mainCategoryId = this.$route.params.mainCategoryId;
            const mainCategoryName = this.$route.params.mainCategoryName;
            const subCategoryId = this.$route.params.subCategoryId;
            const subCategoryName = this.$route.params.subCategoryName;
            const slugifiedProductName = this.slugify(productName);

            this.$router.push(
                `/product-detail/${mainCategoryId}/${mainCategoryName}/${subCategoryId}/${subCategoryName}/${productId}/${slugifiedProductName}`
            );
        },
        slugify(text) {
            return text
                .toString()
                .toLowerCase()
                .trim()
                .replace(/&/g, "-and")
                .replace(/[\s\W-]+/g, "-");
        },
        toggleFavorite(product) {
            const {
                mainCategoryId,
                mainCategoryName,
                subCategoryId,
                subCategoryName,
            } = this.$route.params;

            this.$store.dispatch("toggleFavorite", {
                product,
                mainCategory: { id: mainCategoryId, name: mainCategoryName },
                subCategory: { id: subCategoryId, name: subCategoryName },
            });

            const isFavorite = this.$store.getters.isFavorite(product);
            if (isFavorite) {
                toast.success("Product added into wishlist");
            } else {
                toast.success("Product removed from wishlist");
            }
        },
    },
    computed: {
        isFavorite() {
            return (product) => this.$store.getters.isFavorite(product);
        },
    },
};

</script>


<style scoped>
.custom-select {
    border: 1px solid #ced4da;
    border-radius: 0.375rem;
    transition: border-color 0.2s ease-in-out;
}

.custom-select:focus {
    border-color: #ced4da;

}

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

.btn-load-more {
    position: relative;
    background-color: #812337;
    color: #fff;
    border: none;
    padding: 12px 24px;
    font-size: 16px;
    font-weight: bold;
    border-radius: 4px;
    cursor: pointer;
    overflow: hidden;
    transition: background-color 0.3s ease, transform 0.3s ease;
    box-shadow: 0 0 10px #c64864;
}

.btn-load-more:hover {
    background-color: #c64864;
    transform: scale(1.05);
}

.btn-text {
    display: inline-block;
    transition: opacity 0.3s ease;
}



.btn-load-more.loading .btn-spinner {
    opacity: 1;
    /* Show the spinner only when loading */
}

@keyframes spin {
    0% {
        transform: translate(-50%, -50%) rotate(0deg);
    }

    100% {
        transform: translate(-50%, -50%) rotate(360deg);
    }
}

@keyframes glow {
    0% {
        box-shadow: 0 0 10px #812337;
    }

    50% {
        box-shadow: 0 0 20px #c64864;
    }

    100% {
        box-shadow: 0 0 10px #812337;
    }
}

.btn-load-more:hover {
    animation: glow 1.5s infinite;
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

.product-price {
    color: rgb(45, 44, 44);
}
</style>
