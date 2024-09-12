<template>
    <div class="container">
        <div class="d-flex justify-content-between align-items-center py-3">
            <h3 class="fw-bold mb-0">Weekend sale</h3>
            <div class="d-flex align-items-center">
                <div class="input-group">
                    <span class="input-group-text">Sort:</span>
                    <select id="sortFilter" class="form-select custom-select" v-model="selectedSort"
                        @change="fetchfridaysale" style="box-shadow: none;">
                        <option value="default">Default</option>
                        <option value="priceAsc">Price Low to High</option>
                        <option value="priceDesc">Price High to Low</option>
                        <option value="dateDesc">Newest to Oldest</option>
                        <option value="dateAsc">Oldest to Newest</option>
                    </select>
                </div>
            </div>
        </div>
        <div class="col-12" style="">
            <p>Join us for an exclusive Weekend sale event in Frederick, near Home Depot, Maryland! Discover unbeatable
                discounts and deals on a wide range of products. Whether you're shopping for electronics, home goods,
                fashion, or more, our Weekend sale has something for everyone. Don't miss out on these limited-time
                offers. Visit us today and enjoy fantastic savings close to home. Your favorite brands and must-have
                items are all available at incredible prices. Shop now at Frederick, near Home Depot, MD!</p>
        </div>
        <div v-if="loading" class="text-center mt-4">
            <p>Loading Weekend sale products...</p>
        </div>
        <div v-else>
            <div class="row mb-4" v-for="(product, index) in fridaysale" :key="product.id" style="cursor: pointer">
                <div class="col-md-3"
                    @click.stop="showDetail(product.mainCategoryId, product.mainCategoryName, product.catId, product.subCategoryName, product.id, product.title)">
                    <div class="border position-relative options-container w-100 fx-item-zoom-in">
                        <div style="height: 230px;" class="w-100 d-flex justify-content-center">
                            <img :src="product.image" class="h-100" style="object-fit: cover;" alt="" />
                            <div class="options-overlay bg-black-75">
                                <div class="options-overlay-content">
                                    <button class="color-bt bi bi-eye">&nbsp; Quick View</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-md-8"
                    @click="showDetail(product.mainCategoryId, product.mainCategoryName, product.catId, product.subCategoryName, product.id, product.title)">
                    <h4 class="mt-2">
                        <b>{{ product.title }}</b>
                    </h4>
                    <p>
                    <p
                        v-html="(product.p_desc && (product.p_desc.length > 200 ? product.p_desc.slice(0, 200) + '...' : product.p_desc))">
                    </p>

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
            <div v-if="fridaysale.length === 0" class="text-center mt-4">
                <p>No clearance products available.</p>
            </div>
        </div>
    </div>
</template>

<script>
import axios from 'axios';
export default {
    data() {
        return {
            fridaysale: [],
            loading: true,
            selectedSort: 'default'
        };
    },
    created() {
        this.fetchfridaysale();
    },
    methods: {
        truncateDescription(description) {
            if (description.length > 200) {
                return description.substring(0, 200) + '...';
            }
            return description;
        },

        fetchfridaysale() {
    axios.get('https://admin.mrfurnitureusa.com/api/friday-sale', {
        params: {
            sort: this.selectedSort
        }
    })
    .then(response => {
        console.log('Response from API:', response.data);

        // Ensure image URLs are fully qualified
        this.fridaysale = response.data.map(product => ({
            ...product,
            image: product.image.startsWith('http') ? product.image : `https://admin.mrfurnitureusa.com/${product.image}`
        }));
    })
    .catch(error => {
        console.error('Error fetching Friday sale products:', error);
    })
    .finally(() => {
        this.loading = false;
    });
},

        showDetail(
    mainCategoryId,
    mainCategoryName,
    subCategoryId,
    subCategoryName,
    productId,
    productName
) {
    if (!mainCategoryId || !mainCategoryName || !productId || !productName) {
        console.error('Missing required parameter(s) in showDetail method:', {
            mainCategoryId,
            mainCategoryName,
            subCategoryId,
            subCategoryName,
            productId,
            productName,
        });
        return;
    }
    const validSubCategoryId = subCategoryId || 'default-category-id';
    const slugifiedProductName = this.slugify(productName);
    const slugifiedCategoryName = this.slugify(mainCategoryName);

    this.$router.push(
        `/product-detail/${mainCategoryId}/${slugifiedCategoryName}/${validSubCategoryId}/${subCategoryName}/${productId}/${slugifiedProductName}`
    );
},


        slugify(text) {
            console.log(text);
            return (
                text
                    .toString()
                    .toLowerCase()
                    .trim()

                    .replace(/[\s\W-]+/g, "-")
                    .replace(/^-+|-+$/g, "")
            );
        },
    }
}
</script>

<style scoped>
.discount-label {
    background-color: #812337;
    color: white;
    padding: 2px 5px;
    border-radius: 3px;
    line-height: 1.8;
    height: 29px;
}

.custom-select {
    border: 1px solid #ced4da;
    border-radius: 0.375rem;
    transition: border-color 0.2s ease-in-out;
}

.custom-select:focus {
    border-color: #ced4da;

}

.options-container {
    position: relative;
    z-index: 1;
}

.options-overlay {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: rgba(0, 0, 0, 0.75);
    opacity: 0;
    transition: opacity 0.3s;
}

.col-md-3:hover .options-overlay {
    opacity: 1;
}

.options-container:hover .options-overlay {
    opacity: 1;
}

.color-bt {
    background-color: #A61B38;
    border: none;
    color: white;
    padding: 0.5em 1em;
    cursor: pointer;
    position: absolute;
    bottom: 0px;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
}


.furniture-text-color {
    color: #A61B38;
}
</style>
