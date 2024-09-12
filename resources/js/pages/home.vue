<template>
    <!-- Carousel for slider images -->
    <div class="d-flex pt-4 flex-wrap">
        <div class="col-lg-7 px-2 mb-md-0 mb-2 col-sm-12 col-12">
            <a-carousel arrows autoplay>
                <template #prevArrow>
                    <div class="custom-slick-arrow"
                        style="left: 10px; z-index: 1; padding-right: 5px; padding-top: 5px;">
                        <left-circle-outlined />
                    </div>
                </template>
                <template #nextArrow>
                    <div class="custom-slick-arrow" style="right: 40px; padding-left: 5px; padding-top: 5px;">
                        <right-circle-outlined />
                    </div>
                </template>
                <!-- Dynamically loaded carousel images -->
                <div v-for="(image, index) in sliderImages" :key="index">
                    <router-link :to="index === 0 ? '/all_product' : '/weekend-sale'">
                        <div class="position-relative" style="height: 630px; object-fit: cover;">
                            <img :src="image.url" class="w-100 h-100 rounded" alt="..." />
                            <div
                                class="category-text d-flex flex-column justify-content-start position-absolute top-0 start-0">
                                <button v-if="image.text" class="custom-button h3 mb-0">{{ image.text }}</button>
                                <h1 v-if="image.offer" class="offer" style="font-weight: bolder;">{{ image.offer }}</h1>
                            </div>
                        </div>
                    </router-link>
                </div>
            </a-carousel>
        </div>

        <!-- Category images displayed below carousel -->
        <div
            class="col-lg-5 col-12 pe-md-2 ps-md-0 px-2 h-auto gy-2 row-gap-2 d-flex flex-column justify-content-between">
            <!-- Display only the first two category images in front of the slider -->
            <div class="d-flex flex-column">
                <div v-for="(image, index) in categoryImages.slice(0, 2)" :key="index"
                    class="image-container h-50 position-relative cursor-pointer mb-2"
                    @click="showSubCategories(image.category)">
                    <div style="height: 310px; object-fit: cover;">
                        <img :src="image.url" class="w-100 h-100 rounded" alt="..." />
                    </div>
                    <div class="category-text position-absolute top-0 start-0">
                        <button class="custom-button2 h5">{{ image.category }}</button>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Additional category images displayed below the above section -->
    <div class="d-flex flex-wrap mt-3">
        <div class="col-12">
            <div class="d-flex flex-wrap justify-content-between">
                <!-- Display remaining category images -->
                <div v-for="(image, index) in categoryImages.slice(2)" :key="index"
                    class="image-container col-lg-4 col-md-6 col-12 mb-3" @click="showSubCategories(image.category)">
                    <div class="position-relative"
                        style="height: 305px; object-fit: cover; margin-left: 5px; margin-right: 5px;">
                     <img :src="image.url" class="w-100 h-100 rounded" alt="..." />


                        <div class="category-text position-absolute top-0 start-0">
                            <button class="custom-button h5">{{ image.category }}</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Shop by Categories Section -->
    <div class="container my-0">
        <div class="row g-2" style="margin-top: -90px;">
            <div style="text-align: center">
                <hr style="border-top: 3px solid #A61B38; width: 10%; display: inline-block; margin: 7px 10px;" />
                <h3 class="text-center font" style="display: inline-block">Shop by Categories</h3>
                <hr style="border-top: 3px solid #A61B38; width: 10%; display: inline-block; margin: 7px 10px;" />
            </div>
            <div v-if="!loading" class="col-md-3 px-2 col-sm-6 col-12 text-center"
                v-for="category in filteredCategories" :key="category.id">
                <div class="border shadow-sm">
                    <router-link :to="`/sub-categories/${category.id}/${slugify(category.cat_name)}`"
                        class="text-dark text-decoration-none">
                        <div class="image-box">
                            <a class="d-flex h-100 justify-content-center position-relative">
                                <img class="px-4 w-100" :src="'https://admin.mrfurnitureusa.com/assets/images/category/' + category.cat_image" alt=""
                                    style="mix-blend-mode: multiply;" />
                                <div class="image-overlay">
                                    <div class="star"></div>
                                </div>
                            </a>
                        </div>
                        <p class="mt-3 text-dark text-decoration-none" style="cursor: pointer;">
                            {{ category.cat_name }}
                        </p>
                    </router-link>
                </div>
            </div>

        </div>

        <!-- New Product Section -->
        <div class="mt-4 mb-4">
            <div style="text-align: center">
                <hr style="border-top: 3px solid #A61B38; width: 20%; display: inline-block; margin: 7px 10px;" />
                <h2 class="text-center font" style="display: inline-block">New Product</h2>
                <hr style="border-top: 3px solid #A61B38; width: 20%; display: inline-block; margin: 7px 10px;" />
            </div>
            <div class="row">
                <div v-if="loading" class="text-center">
                    <div class="spinner-border furniture-text-color" style="margin-top: 80px; margin-bottom: 80px;">
                    </div>
                </div>
                <div v-if="!loading" class="col-lg-3 col-md-6 col-sm-6 col-12 animated fadeIn mt-4"
                    v-for="(product, index) in products.slice(0, 12)" :key="product.id">
                    <div class="card h-100">
                        <!-- New Arrival Badge -->

                        <div v-if="isNewArrival(product)" class="new-arrival-badge">
                            New Arrival
                        </div>
                        <div class="card d-flex shadow-sm flex-column justify-content-between h-100" @click="
                            showDetail(
                                product.sub_category.main_category.id,
                                product.sub_category.main_category.cat_name,
                                product.cat_id,
                                product.sub_category.cat_name,
                                product.id,
                                product.title
                            )
                            ">
                            <div class="d-flex flex-column">
                                <div class="position-relative options-container fx-item-zoom-in border-bottom"
                                    style="height: 200px; overflow: hidden;">
                                    <img class="img-fluid rounded-top options-item h-100 w-100"
                                        :src="'https://admin.mrfurnitureusa.com/' + product.image" style="object-fit: fill;" alt="Product Image" />
                                    <div class="options-overlay bg-black-75 p-1">
                                        <div class="options-overlay-content">
                                            <button class="color-bt w-100 bi bi-eye">Quick View</button>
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
                                <span class="fw-bold discount-label" style="font-size: 13px; margin-top: 3px;"
                                    v-if="product.p_price && product.p_sale_price && product.p_price > 0">
                                    {{ parseInt(((parseFloat(product.p_price) - parseFloat(product.p_sale_price)) /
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
</template>


<script>
import { LeftCircleOutlined, RightCircleOutlined } from '@ant-design/icons-vue';
import axios from 'axios';
import DOMPurify from 'dompurify';

export default {
    data() {
        return {
            products: [],
            categories: [],
            images: [],
            sliderImages: [],
            categoryImages: [],
            loading: true,
        };
    },
    computed: {
        filteredCategories() {
            return this.categories.filter(category => category.cat_name.toLowerCase() !== 'clearance center');
        }
    },
    mounted() {
        this.fetchImages();
        this.showProduct();
        this.showCategory();
    },
    methods: {
        sanitizeDescription(description) {
            return DOMPurify.sanitize(description, { ALLOWED_TAGS: [] });
        },

        fetchImages() {
    axios.get("https://admin.mrfurnitureusa.com/api/home-images")
        .then(response => {
            const images = response.data;

            // Ensure the image URL is fully qualified
            this.sliderImages = images
                .filter(image => image.type === 'slider')
                .sort((a, b) => a.order - b.order)
                .map(image => ({
                    ...image,
                    url: image.url.startsWith('http') ? image.url : `https://admin.mrfurnitureusa.com/${image.url}`
                }));

            this.categoryImages = images
                .filter(image => image.type === 'category_image')
                .sort((a, b) => a.order - b.order)
                .map(image => ({
                    ...image,
                    url: image.url.startsWith('http') ? image.url : `https://admin.mrfurnitureusa.com/${image.url}`,
                    category: this.getCategoryNameFromOrder(image.order)
                }));
        })
        .catch(error => {
            console.error(error);
        })
        .finally(() => {
            this.loading = false;
        });
},


        getCategoryNameFromOrder(order) {
            const categories = {
                1: 'LIVING ROOM',
                2: 'Dining Room',
                3: 'Office',
                4: 'Mattress',
                5: 'Bedroom'


            };
            return categories[order] || 'Unknown';
        },

        showCategory() {
            axios.get('https://admin.mrfurnitureusa.com/api/Category')
                .then(response => {
                    this.categories = response.data;
                })
                .catch(error => {
                    console.error(error);
                });
        },
        isNewArrival(product) {
            const createdAt = new Date(product.created_at);
            const today = new Date();
            const diffTime = Math.abs(today - createdAt);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            return diffDays <= 3;
        },
        showProduct() {
            axios.get('https://admin.mrfurnitureusa.com/api/products?type=home&limit=12')
                .then(response => {
                    this.products = response.data;
                })
                .catch(error => {
                    console.error(error);
                })
                .finally(() => {
                    this.loading = false;
                });
        },

        showSubCategories(categoryName) {
            axios.get(`https://admin.mrfurnitureusa.com/api/categories/name/${categoryName}`)
                .then(response => {
                    const categoryId = response.data.id;
                    const slugifiedName = this.slugify(categoryName);
                    this.$router.push(`/sub-categories/${categoryId}/${slugifiedName}`);
                })
                .catch(error => {
                    console.error('Error fetching category ID:', error);
                });
        },

        showDetail(mainCategoryId, mainCategoryName, subCategoryId, subCategoryName, productId, productName) {
            // Clear family parts before navigation
            this.familyParts = [];

            const slugifiedProductName = this.slugify(productName);
            const slugifiedCategoryName = this.slugify(mainCategoryName);
            this.$router.push(`/product-detail/${mainCategoryId}/${slugifiedCategoryName}/${subCategoryId}/${subCategoryName}/${productId}/${slugifiedProductName}`);
        },

        slugify(text) {
            return text.toString().toLowerCase().trim().replace(/[\s\W-]+/g, '-').replace(/^-+|-+$/g, '');
        }
    },
    components: {
        LeftCircleOutlined,
        RightCircleOutlined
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

.image-box {
    position: relative;
    overflow: hidden;
    border-radius: 8px;
}

.image-box img {
    transition: transform 0.3s ease, filter 0.3s ease;
    width: 100%;
    height: auto;
    object-fit: cover;
}

.image-box:hover img {
    transform: scale(1.1);

}

.image-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;

    opacity: 0;
    transition: opacity 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
}

.image-box:hover .image-overlay {
    opacity: 1;
}

.image-overlay-text {
    color: white;
    font-size: 1.5rem;
    font-weight: bold;
}









.image-container {
    position: relative;
    overflow: hidden;
    border-radius: 8px;
}

.image-container img {
    transition: transform 0.3s, filter 0.3s;
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.image-container:hover img {
    transform: scale(1.1);
    filter: brightness(0.7);
}

.image-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.3s;
}

.image-container:hover .image-overlay {
    opacity: 1;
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
    height: 25px;
}

.slick-slider .slick-next::before,
.slick-slider .slick-prev::before {
    font-family: "Font Awesome 5 Free";
    font-weight: 600;
    font-size: 28px;
    padding: 3px 5px;
    line-height: 28px;
    color: #BC1F40;
    background: rgba(255, 255, 255, 0.6);
    -webkit-text-fill-color: #BC1F40;
    border: 2px solid #BC1F40;
    border-radius: 50px;
}

.image-container {
    position: relative;
    cursor: pointer;
    height: 400px;
}

.category-text {
    position: absolute;
    margin-top: 20px;
    margin-left: 10px;
    padding: 10px;
}

.offer {
    color: #faff00;
    margin-top: 10px;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
    font-size: calc(14px + 1vh);
}

.cursor-pointer {
    cursor: pointer;
}

.custom-button {
    background-color: rgba(7, 7, 7, 0.7);
    color: #fff;
    border: none;
    border-radius: 4px;
    padding: 6px 10px;
    font-size: calc(12px + 1vh);
}

.custom-button2 {
    background-color: rgba(7, 7, 7, 0.7);
    color: #fff;
    border: none;
    border-radius: 4px;
    font-size: calc(12px + 1vh);
    padding: 6px 10px;
}
</style>
