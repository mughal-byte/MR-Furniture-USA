<template>
    <div class="container">
        <div class="row">
            <h5 class="my-3">Shoping Cart</h5>
            <hr>
            <div class="col-md-8">
                <div class="card">
                    <div class="card-body p-2">
                        <div class="scroll rounded table-responsive text-nowrap" style="max-height: 320px; overflow-y: auto">
                            <table class="table">
                                <thead>
                                    <tr>
                                        <th scope="col">Product</th>
                                        <th scope="col">Price</th>
                                        <th scope="col">Quantity</th>
                                        <th scope="col">Total</th>
                                        <th scope="col">Action</th>
                                    </tr>
                                </thead>
                                <tbody v-if="$store.state.cart.length > 0">
                                    <tr v-for="item in $store.state.cart" :key="item.id">
                                        <!-- {{ item }} -->
                                        <td class="align-middle text-wrap">
                                            <img :src="'/' + item.image" alt=""
                                                style="max-width: 85px; max-height: 75px" />
                                            <span class="fw-medium text-warp" style="margin-left: 10px">
                                                {{
                                                    item.title && item.title.length > 15
                                                        ? item.title.slice(0, 15) + "..."
                                                        : item.title || ""
                                                }}
                                            </span>
                                        </td>
                                        <td class="align-middle main-color">$ {{ item.p_sale_price }}</td>
                                        <td class="align-middle quantity-cell">
                                            <div style="width: 100px;"
                                                class="border rounded d-flex justify-content-between align-items-center">
                                                <button type="button" class="minus-btn rounded-start"
                                                    :class="loading ? 'disabled' : ''" @click="addOrRemove(item, -1)">
                                                    -
                                                </button>
                                                <span class="quantity">{{ item.qty }}</span>
                                                <button type="button" class="plus-btn rounded-end"
                                                    :class="loading ? 'disabled' : ''" @click="addOrRemove(item, 1)">
                                                    +
                                                </button>
                                            </div>
                                        </td>
                                        <td class="align-middle main-color fw-medium">$ {{
                                            calculateSingleProductSubTotal(item,
                                            item.qty) }}</td>
                                        <td class="align-middle text-center">
                                            <i class="fa fa-trash-alt text-danger cursor-pointer" @click="removeItem(item)"></i>
                                        </td>
                                    </tr>
                                </tbody>
                                <tbody v-else>
                                    <tr>
                                        <td colspan="5" class="py-5">
                                            <a-empty>
                                                <template #description>
                                                    <div>
                                                        No Cart Item Found.
                                                    </div>
                                                </template>
                                            </a-empty>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div class="row mt-3 justify-content-between">
                            <div class="col-12 col-md-6 mb-3 mb-md-0">
                                <!-- <div class="input-wrapper d-flex align-items-center">
                                    <input type="text" placeholder="Coupon Code"
                                        class="py-2 form-control border-none shadow-none" />
                                    <span class="apply-code py-2 pe-3 d-flex align-items-center">Apply Code</span>
                                </div> -->
                            </div>
                            <div class="col-6 col-md-3 mb-3 mb-md-0 d-flex justify-content-md-end">
                                <a-button type="primary" :disabled="$store.state.cart == ''" class="w-100" size="large"
                                    @click="cartEmpty">
                                    <span>Empty Cart</span> <i class="fa fa-trash ms-2" aria-hidden="true"></i>
                                </a-button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <!-- Cart -->
            <div class="col-md-4">
                <div class="card">
                    <div class="card-body">
                        <h4 class="mb-0">Cart</h4>
                        <hr>
                        <div class="d-flex justify-content-between">
                            <div class="fw-medium">Subtotal</div>
                            <b class="">${{ parseFloat(calculateSubTotal()).toFixed(2) }}</b>
                        </div>
                        <hr />
                        <div class="d-flex justify-content-between">
                            <div class="fw-medium">Shipping</div>
                            <div class="">
                                <div class="radio-container">
                                    <input type="radio" value="home_delivery" v-model="delivery_type" id="flatRate" name="shippingMethod" class="custom-radio" />
                                    <label for="flatRate" class="radio-label ms-1">Flat Shipping
                                        rate:
                                        $149</label>
                                </div>
                                <div class="my-2">
                                    <input type="radio" v-model="delivery_type" value="self_pickup" id="flatRate" name="shippingMethod"
                                        class="custom-radio" checked />
                                    <span> Self Pickup at Store: $0 <br />
                                        <!-- <small style="color: #aaaaaa; font-size: 12px">
                                            <span class="ms-4">Shipping options will be <br />
                                                <span class="ms-4">updated during checkout.</span></span>
                                        </small> -->

                                        <div style="color: #5c5c5c">
                                            <i class="fa-solid fa-truck-fast"></i> Calculate shipping
                                        </div>
                                    </span>
                                </div>
                            </div>
                        </div>
                        <hr />
                        <div class="d-flex justify-content-between my-3 mb-4">
                            <div class="fw-medium">Total</div>
                            <b class="" v-if="delivery_type == 'self_pickup'">
    {{ parseFloat(calculateSubTotal()).toFixed(2) }} + $0 = ${{ calculateTotal() }}
</b>
<b class="" v-else>
    ${{ parseFloat(calculateSubTotal()).toFixed(2) }} + ${{ parseFloat(delivery_amount).toFixed(2) }} = ${{ calculateTotal() }}
</b>

                        </div>
                        <a-button :disabled="$store.state.cart == ''" @click="proceedToCheckout" type="primary" block
                            size="large">
                            <span>PROCEED TO CHECKOUT</span>
                        </a-button>
                    </div>
                </div>
            </div>
        </div>
        <!-- Products -->
        <h5 class="mt-5 mb-3">Related Products</h5>
        <hr>
        <div class="row mb-5">
            <div class="col-lg-3 col-md-6 col-sm-6 col-12 animated fadeIn mt-4" v-for="product in relatedProducts"
                :key="product.id">
                <div class="card shadow-sm d-flex flex-column justify-content-between h-100" @click="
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
                            style="height: 200px;overflow: hidden;">
                            <img class="img-fluid options-item rounded-top h-100 w-100" :src="'/' + product.image"
                                style="object-fit: fill;" alt="Product Image" />
                            <div class="options-overlay bg-black-75 p-1">
                                <div class="options-overlay-content">
                                    <button class="color-bt w-100 bi bi-eye">
                                        Quick View
                                    </button>
                                    <!-- <button class="color-bt w-100 h-0">+ Add to Cart</button> -->
                                </div>
                            </div>
                        </div>
                        <div>
                            <h5 class="text-left p-1 mt-2 product-name">{{ product.title }}</h5>
                            <p class="p-2" style="font-size: 10px">
                                {{ product.p_desc && product.p_desc.length > 200 ? product.p_desc.slice(0, 200)
                                    + '...' : product.p_desc }}
                            </p>
                        </div>
                    </div>
                    <div class="d-flex px-2">
                        <span class="rating">
                            <i class="bi bi-star-fill text-warning"></i>
                            <i class="bi bi-star-fill text-warning"></i>
                            <i class="bi bi-star-fill text-warning"></i>
                            <i class="bi bi-star-fill text-warning"></i>
                            <i class="bi bi-star-fill text-warning"></i>
                        </span>
                        <p class="text-right product-price">$ {{ product.p_sale_price }}</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
import { mapState } from "vuex";
import { toast } from "vue3-toastify";
import "vue3-toastify/dist/index.css";
export default {
    computed: {
        ...mapState(["cart"]),
    },
    data() {
        return {
            loading: true,
            relatedProducts: [],
            item: null,
            delivery_type: 'self_pickup',
            delivery_amount: 0,
        };
    },
    watch: {
        delivery_type(){
            if (this.delivery_type == 'home_delivery') {
                this.delivery_amount = 149;
            } else {
                this.delivery_amount = 149;
            }
        }
    },
    mounted() {
        this.showRelatedProduct();
    },
    methods: {
        calculateSubTotal() {
            return this.cart.reduce(
                (subtotal, item) => {
                    const price = item.p_sale_price.replace(/,/g, '');
                    return (subtotal + (parseFloat(price || 0) * item.qty))
                },
                0
            );
        },
        calculateSingleProductSubTotal(product, qty) {
            const price = product.p_sale_price.replace(/,/g, '');
            return parseFloat(parseFloat(price) * qty).toFixed(2);
        },
        async addOrRemove(item, number) {
            this.loading = true;
            if (number === 1) {
                if (item.qty < 100) {
                    item.qty++;
                    await this.$store.commit("updateCart", { product: item });
                    toast.success("Cart Updated Successfully!", {
                        autoClose: 1000,
                    });
                } else {
                    toast.warning("You reached the limit", {
                        autoClose: 3000,
                    });
                }
            }
            if (number === -1) {
                if (item.qty > 1) {
                    item.qty--;
                    await this.$store.commit("updateCart", { product: item });
                    toast.success("Cart Updated Successfully!", {
                        autoClose: 1000,
                    });
                } else {
                    toast.warning("You reached the limit", {
                        autoClose: 3000,
                    });
                }
            }
            this.loading = false;
        },
        removeItem(item) {
            this.$store.commit("addOrRemoveItem", { product: item, toAdd: false });
        },
        cartEmpty() {
            this.cart.forEach((item) => {
                this.removeItem(item);
            });
        },
        // updateCart() {
        //   this.cart.forEach((item) => {
        //     item.qty++;
        //   });
        // },
        calculateTotal() {
    const subTotal = this.calculateSubTotal();
    const deliveryAmount = this.delivery_type === 'self_pickup' ? 0 : this.delivery_amount;
    return parseFloat(subTotal + deliveryAmount).toFixed(2);
},

        showRelatedProduct() {
            axios
                .get("https://admin.mrfurnitureusa.com/api/products?type=home")
                .then((response) => {
                    this.relatedProducts = response.data;
                })
                .catch((error) => {
                    console.error(error);
                });
        },
        showDetail(productId) {
            console.log("product Id:", productId);
            this.$router.push("/product-detail/" + productId);
        },
        proceedToCheckout() {
            this.$router.push(`/checkout?delivery_type=${this.delivery_type}&delivery_amount=${this.delivery_amount}`);
        },
    },
};
</script>
<style>
.required {
    color: red;
}

.main-color {
    color: #812337;
}

.main-color-bg {
    background-color: #812337 !important;
}

.light-color {
    color: #c3c3c3;
}

.light-bg {
    background-color: #b9b9b9 !important;
}

.input-wrapper {
    position: relative;
    display: inline-block;
}

.input-wrapper input[type="text"] {
    padding-right: 100px;
    box-shadow: none;
    outline: none;
}

.apply-code {
    padding: 7px;
    position: absolute;
    top: 0;
    right: 1px;
    border-radius: 5px;
    cursor: pointer;
}

.no-outline:focus {
    box-shadow: none;
    border-color: none;
}

.minus-btn,
.plus-btn {
    padding: 5px 10px;
    border: none;
    background-color: rgb(236, 245, 247);
    cursor: pointer;
}

.quantity {
    padding: 0 10px;
}

.product-imgs {
    /* max-width: 260px; */
    max-height: 200px;
}

.cursor-pointer {
    cursor: pointer;
}

.fa-trash-alt {
    color: #757373;
}

.cursor-pointer:hover {
    color: #812337;
}

.bit-light-color {
    color: #626262;
}

.payment-radio {
    appearance: none;
    background-color: #fff;
    border-radius: 50%;
    width: 16px;
    height: 16px;
    border: 2px solid #aaa;
    cursor: pointer;
    position: relative;
}

.payment-radio:checked::before {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 8px;
    height: 8px;
    background-color: #812337;
    border-radius: 50%;
}

.payment-radio:hover {
    border-color: #812337;
}

.payment-radio:active {
    border-color: #812337;
}

.payment-radio:focus {
    outline: none;
    border-color: #812337;
}

.custom-radio {
    appearance: none;
    background-color: #fff;
    border-radius: 50%;
    width: 16px;
    height: 16px;
    border: 2px solid #aaa;
    cursor: pointer;
    position: relative;
}

.custom-radio:checked::before {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 8px;
    height: 8px;
    background-color: #812337;
    border-radius: 50%;
}

.custom-radio:hover {
    border-color: #812337;
}

.custom-radio:active {
    border-color: #812337;
}

.custom-radio:focus {
    outline: none;
    border-color: #812337;
}

.furniture-product {
    cursor: pointer;
}
</style>
