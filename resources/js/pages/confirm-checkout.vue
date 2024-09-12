<template>
    <div class="container my-4">
        <div class="">
            <h4>CheckOut <i class="fa fa-check tick-icon"></i></h4>
            <p>Thank you. Your order has been received.</p>
        </div>
        <div v-if="orderInfo">
            <div class="d-flex ord-detail px-0 py-4 justify-content-between flex-wrap bit-light-color">
                <div class="d-none d-md-block border-left border-dark"></div>
                <div class="border-right">
                    <div>Order Details:</div>
                    <!-- {{ orderInfo }} -->
                    <div v-if="orderInfo">
                        <div># {{ orderInfo.order_unique_id }}</div>
                    </div>
                </div>
                <div class="btw-border d-none d-md-block"></div>
                <div class="border-right">
                    <div>Date</div>
                    <div>{{ getCurrentDate() }}</div>
                </div>
                <div class="btw-border d-none d-md-block"></div>
                <div class="border-right">
                    <div>Email</div>
                    <div v-if="orderInfo">
                        <div>{{ orderInfo.user.email }}</div>
                    </div>
                </div>
                <div class="btw-border d-none d-md-block"></div>
                <div class="border-right">
                    <div>Total</div>

                    <div>$ {{ orderInfo.payable_amount }}</div>
                </div>
                <div class="btw-border d-none d-md-block"></div>
                <div class="border-right">
                    <div>Payment method:</div>
                    <div v-if="orderInfo">
                        <div>{{ orderInfo.payment_type }}</div>
                    </div>
                </div>
                <div class="d-none d-md-block border-right border-dark"></div>
            </div>
            <div class="mt-3">
                <h5>Order Details</h5>
                <hr>
                <table class="table mt-3 table-bordered">
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Amount</th>
                            <th>Qty</th>
                            <th>Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="(detail, index) in orderInfo.order_details">
                            <td>{{ index+1 }}. <span class="fw-medium">{{ detail.title }}</span></td>
                            <td>${{ detail.amount }}</td>
                            <td>{{ detail.qty }}</td>
                            <td>${{ detail.total_amount }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div class="row">
                <div class="col-md-6 col-6 my-2">Subtotal</div>
                <div class="col-md-6 col-6 bit-light-color my-2">${{ orderInfo.total_amounts }}</div>
                <div class="col-md-6 col-6 bit-light-color my-2">Shipping:</div>
                <div class="col-md-6 col-6 bit-light-color my-2">$ {{ orderInfo.delivery_amount }}</div>
                <div class="col-md-6 col-6 bit-light-color my-2">Total:</div>
                <div class="col-md-6 col-6 bit-light-color my-2">$ {{ orderInfo.payable_amount }}</div>
            </div>
            <div class="row">
                <div class="col-md-6 col-6 my-2">
                    <span class="fw-medium">BILLING ADDRESS</span>
                    <div class="bit-light-color my-2">
                        <!-- {{ orderInfo }} -->
                        <div class="bit-light-color my-2">
                            {{ orderInfo.user.billing_address }}
                        </div>
                        <div class="bit-light-color my-2">{{ orderInfo.user.state }}</div>
                        <div class="bit-light-color my-2">{{ orderInfo.user.country }}</div>
                        <div class="bit-light-color my-2">
                            {{ orderInfo.user.phone_number }}
                        </div>
                        <div class="bit-light-color my-2">{{ orderInfo.user.email }}</div>
                    </div>
                </div>
                <div class="col-md-6 col-6 my-2">
                    <span class="fw-medium">SHIPPING ADDRESS</span>
                    <div class="bit-light-color my-2">{{ orderInfo.user.first_name }}</div>
                    <div class="bit-light-color my-2">
                        {{ orderInfo.user.billing_address }}
                    </div>
                    <div class="bit-light-color my-2">{{ orderInfo.user.state }}</div>
                    <div class="bit-light-color my-2">{{ orderInfo.user.country }}</div>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
import axios from "axios";
import { mapState } from "vuex";

export default {
    computed: {
        ...mapState(["cart"]),
    },
    data() {
        return {
            orderInfo: null,
            products: [],
        };
    },
    created() {
        this.fetchOrderInfo();
    },
    methods: {
        fetchOrderInfo() {
            const orderUid = this.$route.params.order_unique_id;
            if (!orderUid) {
                console.error("Order Unique ID is undefined");
                return;
            }

            console.log("Order Unique ID:", orderUid);

            axios
                .get(`https://admin.mrfurnitureusa.com/api/show-Order/${orderUid}`)
                .then((response) => {
                    this.orderInfo = response.data.Order;
                })
                .catch((error) => {
                    console.error(error);
                });
        },
        getCurrentDate(date) {
            const currentDate = new Date(date);
            return currentDate.toLocaleDateString();
        },
    },
};
</script>
<style scoped>
.tick-icon {
    color: green;
    font-size: 25px;
    margin-left: 10px;
}

.ord-detail {
    display: flex;
    border: 1px dotted hsl(0, 0%, 64%);
    flex-wrap: wrap;
    flex: 1 0 auto;
}

.btw-border {
    border-left: 1px dotted #a2a2a2;
}
</style>
