<template>
    <div class="container mt-4" :key="index">
        <div class="h5 text-dark text-capitalize">{{ categories.length }} categories found</div>
        <hr>
        <div v-if="categories.length > 0" class="row px-2">
            <div class="col-md-3 px-2 col-sm-6 col-12 text-center" v-for="category in categories" :key="category.id">
                <div class="border shadow-sm">
                    <router-link class="text-dark text-decoration-none"
                        :to="`/product-listing/${category?.main_category?.id}/${category?.main_category?.cat_name}/${category?.id}/${slugify(category?.cat_name)}`">
                        <div class="image-box">
                            <a class="d-flex justify-content-center h-100">
                                <img class="px-4 w-100" :src="'/assets/images/category/' + category.cat_image" alt=""
                                    style="mix-blend-mode: multiply;" /></a>
                        </div>
                        <p class="mt-3" style="cursor: pointer;">{{ category.cat_name }}</p>
                    </router-link>
                </div>
            </div>
        </div>

        <div v-else class="py-5">
            <a-empty>
                <template #description>
                    <div>
                        No Categories Found.
                    </div>
                </template>
            </a-empty>
        </div>

        <div class="h5 mt-4 text-dark text-capitalize">{{ products.length }} products found</div>
        <hr>
        <div v-if="products.length > 0">
            <div class="row mt-5 mb-4" v-for="product in products" :key="product.id" style="cursor: pointer">
                <div class="col-md-3" @click="
                    showDetail(
                        product.sub_category.main_category.id,
                        product.sub_category.main_category.cat_name,
                        product.cat_id,
                        product.sub_category.cat_name,
                        product.id,
                        product.title
                    )
                    ">
                    <div class="border position-relative options-container w-100 fx-item-zoom-in">
                        <div style="height: 230px;" class="w-100 d-flex justify-content-center">
                            <img :src="'/' + product.image" class="h-100" style="object-fit: center;" alt="" />
                        </div>
                        <div class="options-overlay bg-black-75 p-1">
                            <div class="options-overlay-content">
                                <button class="color-bt w-100 bi bi-eye">Quick View</button>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-md-8" @click="
                    showDetail(
                        product.sub_category.main_category.id,
                        product.sub_category.main_category.cat_name,
                        product.cat_id,
                        product.sub_category.cat_name,
                        product.id,
                        product.title
                    )
                    ">
                    <h4 class="mt-2">
                        <b>{{ product.title }}</b>
                    </h4>

                    <p>
                        <p v-html="(product.p_desc && (product.p_desc.length > 200 ? product.p_desc.slice(0, 200) + '...' : product.p_desc))"></p>

                    </p>
                    <div class=" align-items-center">
                        <div class="h6 me-3  "><del>${{ product.p_price }}</del></div>
                        <div class="h3 me-3 furniture-text-color fw-bold">${{ product.p_sale_price }}</div>
                        <div style="margin-top: -4px;">
                            <span class="fw-bold discount-label" style="font-size: 15px;"
                                v-if="product.p_price && product.p_sale_price && product.p_price > 0">
                                {{ Math.round(((parseFloat(product.p_price) - parseFloat(product.p_sale_price)) /
                                parseFloat(product.p_price)) * 100) }}% OFF
                            </span>
                        </div>

                        <div class="">
                            <i class="fa fa-star me-1" style="color: #f79321"></i>
                            <i class="fa fa-star me-1" style="color: #f79321"></i>
                            <i class="fa fa-star me-1" style="color: #f79321"></i>
                            <i class="fa fa-star me-1" style="color: #f79321"></i>
                            <i class="fa fa-star me-1" style="color: #f79321"></i>
                            <span> 5.0</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div v-else class="py-5">
            <a-empty>
                <template #description>
                    <div>
                        No Products Found.
                    </div>
                </template>
            </a-empty>
        </div>
    </div>
</template>
<script>
import axios from "axios";
import DOMPurify from 'dompurify';
export default {
    data() {
        return {
            categories: [],
            loading: true,
            products: [],
            product: "",
            index: 0,
        };
    },
    mounted() {
        this.$watch(() => this.$route,
            () => this.showData())
        this.showData();
    },
    methods: {
        sanitizeDescription(description) {
            return DOMPurify.sanitize(description, { ALLOWED_TAGS: [] });
        },
        showData() {
            axios.post(`https://admin.mrfurnitureusa.com/api/search-products?query=${this.$route.query.query}`)
                .then((response) => {
                    this.categories = response.data.categories;
                    this.products = response.data.products;
                    this.index++;
                }).catch((err) => {
                    console.log(err);
                });
        },
        showSubCategories(categoryId, mainCategoryName) {
            console.log("Category Id:", categoryId);
            console.log("Category Name:", mainCategoryName);
            const slugifiedName = this.slugify(mainCategoryName);
            this.$router.push(`/sub-categories/${categoryId}/${slugifiedName}`);
        },
        showProductListing(id, mainCatName, subCategoryId, subCategoryName) {
            const mainCategoryId = id;
            const mainCategoryName = this.slugify(mainCatName);
            // const slugifiedMainCatName = this.slugify(mainCategoryName);
            const slugifiedSubCatName = this.slugify(subCategoryName);
            this.$router.push(
                `/product-listing/${mainCategoryId}/${mainCategoryName}/${subCategoryId}/${slugifiedSubCatName}`
            );
        },
        showDetail(
            mainCategoryId,
            mainCategoryName,
            subCategoryId,
            subCategoryName,
            productId,
            productName
        ) {
            const slugifiedProductName = this.slugify(productName);
            const slugifiedCategoryName = this.slugify(mainCategoryName);
            this.$router.push(
                `/product-detail/${mainCategoryId}/${slugifiedCategoryName}/${subCategoryId}/${subCategoryName}/${productId}/${slugifiedProductName}`
            );
        },
        slugify(text) {
            console.log(text);
            return (
                text
                    .toString() // Convert to string
                    .toLowerCase() // Convert to lowercase
                    .trim() // Remove whitespace from both sides
                    // .replace(/&/g, "-and-") // Replace & with 'and'
                    .replace(/[\s\W-]+/g, "-") // Replace spaces, non-word characters, and dashes with a single dash
                    .replace(/^-+|-+$/g, "")
            ); // Remove leading and trailing dashes
        },
    },
};
</script>
<style scoped>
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

.furniture-text-color {
    color: #A61B38;
}

.card:hover {
    box-shadow: 0px 2px 20px 0px rgba(128, 128, 128, 0.479);
    transition: all ease-in-out 0.5s;
}

.card-text {
    color: #812337;
    position: absolute;
    bottom: 10px;
    left: 40%;
    font-size: 30px;
    text-align: center;
}

.card-text1 {
    color: #812337;
    bottom: -10px;
    font-size: 20px;
    text-align: center;
}

.card-img-top1 {
    height: 200px;
    width: 250px;
    padding-top: 10px;
    padding-left: 50px;
}
</style>
