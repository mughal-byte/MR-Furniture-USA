<template>
    <div class="container">
        <div class="row">
            <div class="col-md-3">
                <left-side-component></left-side-component>
            </div>
            <div class="col-md-9 p-0">
                <div class="card my-2">
                    <div class="card-body">
                        <div class="h3 p-2">Favorite Items</div>
                        <hr>
                        <div class="bg-tertiary p-2" v-if="favoriteProducts != ''">
                            <div v-for="product in favoriteProducts" :key="product.id" class="row bg-white">
                                <div class="col-md-2 p-0">
                                    <img :src="product.image" class="img-fluid product-image" :alt="product.name" />
                                </div>
                                <div class="col-md-5">
                                    <h5 class="">{{ product.title }}</h5>
                                    <p>{{ product.p_desc.slice(0, 100) + "..." }}</p>
                                </div>
                                <div class="col-md-1">
                                    <h5 class="furniture-text-color d-flex">${{ product.p_sale_price }}</h5>
                                </div>
                                <div class="col-md-4">
                                    <div class="d-flex justify-content-end mt-md-5">
                                        <div class="">
                                            <i @click="toggleFavorite(product)" class="fa fa-heart border rounded mx-2 p-2 fs-3 furniture-text-color"></i>
                                        </div class="">
                                        <button class="color-btn" @click="showDetail(product)">Add to Cart</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div v-else class="d-flex py-5 justify-content-center align-items-center">
                            <a-empty>
                                <template #desription>
                                    <div>
                                        No Favorite Items Found.
                                    </div>
                                </template>
                            </a-empty>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { toast } from "vue3-toastify";
import "vue3-toastify/dist/index.css";
export default {
    computed: {
        favoriteProducts() {
            return this.$store.state.favorites;
        },
    },
    methods: {
        showDetail(product) {
            const { id: productId, title: productName, mainCategory, subCategory } = product;

            if (mainCategory && subCategory) {
                const { id: mainCategoryId, name: mainCategoryName } = mainCategory;
                const { id: subCategoryId, name: subCategoryName } = subCategory;

                this.$router.push({
                    name: 'productDetail',
                    params: {
                        mainCategoryId,
                        mainCategoryName,
                        subCategoryId,
                        subCategoryName,
                        productId,
                        productName
                    }
                });
            } else {
                console.error("Main category or subcategory is undefined.");
            }
        },
     toggleFavorite(product) {
            const {
                mainCategoryId,
                mainCategoryName,
                subCategoryId,
                subCategoryName,
            } = this.$route.params;

            const isCurrentlyFavorite = this.$store.getters.isFavorite(product);
            this.$store.dispatch("toggleFavorite", {
                product,
                mainCategory: { id: mainCategoryId, name: mainCategoryName },
                subCategory: { id: subCategoryId, name: subCategoryName },
            });

            if (isCurrentlyFavorite) {
                 toast.success("Product removed from whislist");
            } else {
                 toast.success("Product added into whislist");
            }
        },
    }

};
</script>

<style scoped>
.bg-tertiary {
    background-color: #fcfcfc;
}

.product-image {
    background-color: #f2e9eb;
    border-radius: 4px;
}
</style>
