<template>
    <div class="container">
        <div class="row my-4">
            <h6 class="mb-3">Payment</h6>
            <p class="m-0">Order is in queue, please enter card details to proceed with payment.</p>
            <hr>
            <div class="col-md-7 h-100">
                <div class="card">
                    <div class="card-body">
                        <img style="height: 70px; width: 145px; float: right; margin-top: -20px;"
                            src="/assets/images/abcd.png" class="ms-auto rounded" />
                        <h4>Payment Details </h4>

                        <hr>
                        <form @submit.prevent="submitPaymentForm" id="payment-form" class="w-100 mt-2">
                            <div class="rounded">
                                <div class="form-group mb-3">
                                    <label>Card Holder Name</label>
                                    <a-input type="text" size="large" class="border" v-model:value="card_holder_name"
                                        placeholder="Jhon Emy" />
                                </div>
                                <div class="form-group d-flex flex-wrap mb-3">
                                    <div class="col-8 pe-1 ps-0">
                                        <label>Card Number</label>
                                        <input-mask type="text" class="form-control border" v-model="card_number"
                                            mask="9999-9999-9999-9999" placeholder="0000-0000-0000-0000" />
                                    </div>
                                    <div class="col-4 pl-1 pe-0">
                                        <label>Card CVV</label>
                                        <input-mask type="text" class="form-control border" v-model="cvv" mask="999"
                                            placeholder="cvv" />
                                    </div>
                                </div>
                                <div class="form-group d-flex flex-wrap mb-3">
                                    <div class="col-6 pe-1 ps-md-0">
                                        <label>Card Exp Month</label>
                                        <input-mask type="text" class="form-control border" v-model="exp_month"
                                            mask="99" placeholder="1 - 12" />
                                    </div>
                                    <div class="col-6 ps-1 pe-md-0">
                                        <label>Card Exp Year</label>
                                        <input-mask type="text" class="form-control border" v-model="exp_year"
                                            mask="9999" placeholder="Exp Year" />
                                    </div>
                                </div>
                                <a-button html-type="submit" size="large"
                                    :disabled="processing || !validateOrderProcess" :loading="processing" type="primary"
                                    class="w-100">PAY $ {{
                                        parseFloat(order?.payable_amount).toFixed(2) }}</a-button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            <div class="col-md-5 h-100">
                <div class="card">
                    <div class="card-body" v-if="order">
                        <h6>ORDER SUMMARY</h6>
                        <div class="order-summary">
                            <span>Order ID: </span><span>{{ order_id }}</span>
                        </div>
                        <hr>
                        <div class="d-flex justify-content-between">
                            <div class="h6">Products</div>
                            <div class="h6">Subtotal</div>
                        </div>
                        <div class="d-flex justify-content-between" v-for="(item, index) in order.order_details">
                            <div>
                                <div class="small my-1 bit-light-color fw-medium" :key="item.id">
                                    {{ index + 1 }}. {{ item.title && item.title.length > 30 ? item.title.slice(0, 30) +
                                        '...' : item.title }}
                                </div>
                            </div>
                            <div class="text-end">
                                <div class="small my-1 bit-light-color text-nowrap">
                                    ${{ item.amount }} X {{ item.qty }} = <b>${{ item.total_amount }}</b>
                                </div>
                            </div>
                        </div>
                        <hr />
                        <div class="d-flex flex-column justify-content-between">
                            <div>
                                <div class="h6 mt-0">Shipping</div>
                            </div>
                            <div class="mt-2">
                                <div class="radio-container bit-light-color my-2 d-flex justify-content-between align-items-center"
                                    v-if="order.delivery_type == 'home_delivery'">
                                    <span class="fw-medium">Delivery Charges: </span> <b>$149</b>
                                </div>
                                <div v-else>
                                    <span class="fw-medium">Delivery Charges: </span> <b>$0</b>
                                </div>
                            </div>
                        </div>
                        <hr />
                        <div class="d-flex justify-content-between">
                            <div>
                                <div class="h6">Sub Total</div>
                            </div>
                            <div class="">
                                <div class="main-color fw-bold" style="color: #812337;">${{ order.payable_amount }}
                                </div>
                            </div>
                        </div>
                        <hr />
                        <div class="radio-container bit-light-color my-2 d-flex align-items-center justify-content-between"
                            v-if="order.delivery_type == 'home_delivery'">
                            <span class="fw-medium">Payment Method</span>
                            <a-tag color="green">Credit Card</a-tag>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
import axios from "axios";
import { toast } from "vue3-toastify";
import "vue3-toastify/dist/index.css";
import { mapState } from "vuex";
// import { getAuth } from "firebase/auth";

// firebase.initializeApp(firebaseConfig);
// const auth = getAuth();

export default {
    computed: {
        ...mapState(["cart"]),
        validateOrderProcess() {
            return (
                this.card_holder_name != '' &&
                this.card_number != '' &&
                this.cvv != '' &&
                this.exp_month != '' &&
                this.exp_year != ''
            );
        }
    },
    data() {
        return {
            order: null,
            stripe: null,
            card: null,
            card_holder_name: '',

            card_number: '',
            cvv: '',
            exp_month: '',
            exp_year: '',
            processing: false,
            order_id: ''
        };
    },
    mounted() {
        this.stripe = Stripe.setPublishableKey('pk_live_51PW0KQ060usPfdSOfRDG0nQKmHOK3kURDaAXsRxWfeCW6YWoHVGtV6Z9wcFiLZ3ft6Jo4VqgXxjtaxLx69BCTObk00szQngBuH');
        this.fetchOrder();
        // this.stripe = Stripe.setPublishableKey('pk_test_51NauQ9JedozBR1vnIRV80IXLs4CoFmOrZ45mDU1FjBZiteOURJEZXsBDByHNJqUMrqsJAknVjoXkoqHCW8oRO91P005bJaYSNa');
        // this.fetchOrder();
    },
    created() {
        this.order_id = this.$route.params.order_id;
    },
    watch: {
        '$route.params.order_id': {
            immediate: true,
            handler(newValue) {
                this.order_id = newValue;
            }
        }
    },
    methods: {

        fetchOrder() {
            axios
                .get(`https://admin.mrfurnitureusa.com/api/show-Order/${this.$route.params.order_id}`)
                .then((response) => {
                    this.order = response.data.Order;
                })
                .catch((error) => {
                    console.log(error);
                });
        },
        async submitPaymentForm() {
            this.processing = true;
            Stripe.card.createToken({
                number: this.card_number.replace(/-/g, ''),
                cvc: this.cvv,
                exp_month: this.exp_month,
                exp_year: this.exp_year
            }, (status, response) => {
                this.handlerForStripe(status, response);
            });
        },

        handlerForStripe(status, response) {
            if (response.error) {
                this.processing = false;
                toast.error(response.error.message);
            } else {
                this.stripeTokenHandler(response.id);
                // this.processing = false;
            }
        },

        stripeTokenHandler(token) {
            this.processing = true;
            axios
                .post("https://admin.mrfurnitureusa.com/api/order-payment", {
                    order_id: this.order.order_unique_id,
                    card_holder_name: this.card_holder_name,
                    card_number: this.card_number.replace(/-/g, ''),
                    stripeToken: token,
                    cvv: this.cvv,
                    exp_month: this.exp_month,
                    exp_year: this.exp_year,
                })
                .then((response) => {
                    if (response.data.status == 200) {
                        toast.success("Payment Done Successfully.");
                        setTimeout(() => {
                            this.$router.push(`/confirm-checkout/${this.$route.params.order_id}`)
                        }, 1000);
                    } else {
                        toast.error(response.data.message);
                    }
                })
                .catch((error) => {
                    toast.error("Something went wrong. Please try again!");
                    console.error(error);
                }).finally(() => {
                    this.processing = false;
                });
        },
    },
};
</script>
<style scoped>
.order-summary {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.main-color-bg {
    background-color: #812337;
}

input:focus {
    box-shadow: none;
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
</style>
