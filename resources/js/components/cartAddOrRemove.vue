<template>
    <div>
        <div v-if="product" class="row border btn-group me-1">
            <div class="col-4 btn btn-light" @click="addOrRemove(-1)" :class="{ disabled: loading }">
                <span>
                    <strong>-</strong>
                </span>
            </div>
            <div class="col-4 mt-2">
                <h5 class="ps-1 pe-4">{{ displayQty }}</h5>
            </div>
            <div class="col-4 btn btn-light" @click="addOrRemove(1)" :class="{ disabled: loading }">
                <span>
                    <strong>+</strong>
                </span>
            </div>
        </div>
    </div>
</template>

<script>
import { toast } from "vue3-toastify";
import "vue3-toastify/dist/index.css";

export default {
    name: "cartAddOrRemove",
    props: ["product"],
    data() {
        return {
            loading: false,
        };
    },
    computed: {
        displayQty() {
            return this.product && this.product.qty
                ? this.product.qty < 1
                    ? 1
                    : this.product.qty
                : 1;
        },
    },
    methods: {
        async addOrRemove(number) {
            try {
                this.loading = true;
                let product = { ...this.product }; // Create a copy of the product

                if (number === 1) {
                    if (product.qty < 100) {
                        product.qty += 1;
                        await this.$store.commit("updateCart", { product });
                        toast.success("Cart updated", { autoClose: 1000 });
                    } else {
                        toast.warn("You reached the limit", { autoClose: 3000 });
                    }
                }

                if (number === -1) {
                    if (product.qty > 1) {
                        product.qty -= 1;
                        await this.$store.commit("updateCart", { product });
                        toast.success("Cart updated", { autoClose: 1000 });
                    } else {
                        await this.$store.commit("addOrRemoveItem", {
                            product,
                            toAdd: false,
                        });
                        this.$emit("removeFromCart"); // Emit event when item is removed from cart
                        toast.success("Item removed from cart successfully!", { autoClose: 3000 });
                    }
                }
            } finally {
                this.loading = false;
            }
        },
    },
};
</script>

<style scoped></style>
