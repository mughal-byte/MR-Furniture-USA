<template>
    <div class="container">
        <h2 class="text-center mb-4">Product Compare</h2>
        <div class="row">
            <div class="col-md-3" v-for="(productSlot, index) in productSlots" :key="index">
                <div v-if="productSlot.selectedProduct">
                    <div class="card d-flex flex-column equal-height">
                        <div class="card-header d-flex justify-content-between align-items-center">
                            <p class="card-title fw-bold fs-6 color">{{ truncateTitle(productSlot.selectedProduct.title) }}</p>
                            <button @click="removeSelectedProduct(index)" class="btn btn-sm btn-danger">Remove</button>
                        </div>
                        <div class="card-body flex-grow-1">
                            <div style="height: fit-content;">
                                <img :src="'/' + productSlot.selectedProduct.image" alt="Product Image" class="img-fluid mb-3 h-100 w-100">
                            </div>
                            <button v-if="!checkProductAddedInCart(productSlot.selectedProduct)" type="button"
                                    class="col-4 btn customcolor-bg w-100 text-light mb-2"
                                    @click="addToCart(productSlot.selectedProduct, index)">Add to Cart
                                <i :class="productSlot.toAdd ? 'bi bi-cart' : 'bi bi-cart-check'" class="text-white"></i>
                            </button>
                            <cartAddOrRemove v-else :product="checkProductAddedInCart(productSlot.selectedProduct)"
                                             @removeFromCart="updateToAddStatus(index)"/>
                            <p class="card-text" style="margin-top: 5px;"><span class="fw-bold color">SKU:</span> {{ productSlot.selectedProduct.p_sku }}</p>
                            <p class="card-text" style="margin-top: -12px;"><span class="fw-bold color">Price:</span> ${{ productSlot.selectedProduct.p_price }}</p>
                            <p class="card-text" style="margin-top: -12px;"><span class="fw-bold color">Sale Price:</span> ${{ productSlot.selectedProduct.p_sale_price }}</p>
                            <p class="card-text"style="margin-top: -10px;" >
                                <span class="fw-bold color" >Description:</span>
                                {{ productSlot.isDescriptionExpanded ? productSlot.selectedProduct.p_desc : truncatedDescription(productSlot.selectedProduct.p_desc) }}

                            </p>
                        </div>
                    </div>
                </div>
                <div v-else>
                    <p class="mb-3">Select a product to compare:</p>
                    <input v-model="productSlot.searchQuery" @input="searchProduct(index)" placeholder="Search product..." class="form-control mb-3">
                    <ul v-if="productSlot.searchResults.length > 0" class="list-group">
                        <li v-for="result in productSlot.searchResults" :key="result.id" class="list-group-item clickable" @click="selectProduct(result, index)">
                            {{ truncateTitle(result.title) }}
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import axios from 'axios';
import cartAddOrRemove from '../components/cartAddOrRemove.vue';
import { toast } from 'vue3-toastify';
import 'vue3-toastify/dist/index.css';

export default {
    components: {
        cartAddOrRemove,
    },
    data() {
        return {
            productSlots: [
                { searchQuery: '', searchResults: [], selectedProduct: null, isDescriptionExpanded: false, toAdd: true },
                { searchQuery: '', searchResults: [], selectedProduct: null, isDescriptionExpanded: false, toAdd: true },
                { searchQuery: '', searchResults: [], selectedProduct: null, isDescriptionExpanded: false, toAdd: true },
                { searchQuery: '', searchResults: [], selectedProduct: null, isDescriptionExpanded: false, toAdd: true }
            ]
        };
    },
    computed: {
        mainCategoryId() {
            return this.$route.params.mainCategoryId;
        },
        subCategoryId() {
            return this.$route.params.subCategoryId;
        },
        productId() {
            return this.$route.params.productId;
        }
    },
    mounted() {
        this.fetchProductDetail();
    },
    methods: {
        fetchProductDetail() {
            const mainCategoryId = this.mainCategoryId;
            const subCategoryId = this.subCategoryId;
            const productId = this.productId;

            axios.get(`https://admin.mrfurnitureusa.com/api/product/${mainCategoryId}/${subCategoryId}/${productId}`)
                .then(response => {
                    this.productSlots[0].selectedProduct = response.data.product;
                })
                .catch(error => {
                    console.error(error);
                });
        },
        addToCart(product, index) {
            if (product) {
                product.qty = 1;
                this.$store.commit("addOrRemoveItem", { product: product, toAdd: true });
                toast.success("Item Added To Cart", {
                    autoClose: 1000,
                    className: "red-toast",
                });
                this.productSlots[index].toAdd = false;
            } else {
                console.error("Product is null");
            }
        },
        updateToAddStatus(index) {
            this.productSlots[index].toAdd = true;
        },
        checkProductAddedInCart(product) {
            if (this.$store.state.cart) {
                let cartItems = this.$store.state.cart;
                const item = cartItems.find(item => item.id === product.id);
                return item || null;
            }
            return null;
        },
        searchProduct(index) {
            const query = this.productSlots[index].searchQuery;
            if (query.length > 2) {
                axios.post(`https://admin.mrfurnitureusa.com/api/search-products?query=${query}`)
                    .then(response => {
                        this.productSlots[index].searchResults = response.data.products;
                    })
                    .catch(error => {
                        console.error('Error fetching products:', error);
                        this.productSlots[index].searchResults = [];
                    });
            } else {
                this.productSlots[index].searchResults = [];
            }
        },
        selectProduct(product, index) {
            this.productSlots[index].selectedProduct = product;
        },
        removeSelectedProduct(index) {
            this.productSlots[index].selectedProduct = null;
            this.productSlots[index].searchQuery = '';
            this.productSlots[index].searchResults = [];
        },
        truncateTitle(title) {
    if (!title) return '';
    const maxLength = 15; // Define the maximum number of characters allowed
    if (title.length > maxLength) {
        return title.substring(0, maxLength) + '...';
    }
    return title;
},

        truncatedDescription(description) {
            const words = description.split(' ');
            if (words.length > 20) {
                return words.slice(0, 20).join(' ') + '...';
            }
            return description;
        },
        shouldShowReadMore(description) {
            return description.split(' ').length > 25;
        },
        toggleDescription(index) {
            this.productSlots[index].isDescriptionExpanded = !this.productSlots[index].isDescriptionExpanded;
        }
    }
};
</script>


<style scoped>
*{
    font-family: "Montserrat", sans-serif;
}
.clickable {
    cursor: pointer;
}

.card-header {
    background-color: #f8f9fa;
    border-bottom: 1px solid #ddd;
}

.color {
    color: #812337;

}
.customcolor-bg {
    background-color: #812337;
}
.btn-danger {
    margin-left: auto;
}

.equal-height {
    display: flex;
    flex-direction: column;
    height: 620px;
    margin-bottom: 50px;
}
</style>
