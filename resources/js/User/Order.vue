<template>
    <div class="container">
        <div class="row">
            <div class="col-md-3">
                <left-side-component></left-side-component>
            </div>
            <div class="col-md-9 p-0">
                <div class="card my-2 shadow-sm">
                    <div class="card-body">
                        <div class="h3 p-2">Orders</div>
                        <hr>
                        <div class="d-flex border-bottom justify-content-between">
                            <div class="p-2">
                                <button type="button" class="mx-1 color-btn">All ({{ orders.length }})</button>
                                <button type="button" class="mx-1 Mr_furniture_btn">Pending</button>
                                <button type="button" class="mx-1 Mr_furniture_btn">Ready to ship</button>
                                <button type="button" class="mx-1 Mr_furniture_btn">Shipped</button>
                                <button type="button" class="mx-1 Mr_furniture_btn">Delivered</button>
                                <button type="button" class="mx-1 Mr_furniture_btn">Returned</button>
                            </div>
                            <div class="p-2">
                                <i class="fa-solid fa-sliders fs-2 furniture-text-color"></i>
                            </div>
                        </div>
                        <div class="bg-tertiary p-2">
                            <table class="table table-responsive text-nowrap">
                                <thead>
                                    <tr>
                                        <th>Order ID</th>
                                        <th>Date</th>
                                        <th>Total</th>
                                        <th>Payment</th>
                                        <th>Order Status</th>
                                        <!-- <th>Action</th> -->
                                    </tr>
                                </thead>
                                <tbody v-if="order != ''">
                                    <tr v-for="order in orders" :key="order.id" style="margin-top: 1rem">
                                        <td>
                                            <b># {{ order.order_unique_id.slice(0, 7) }}</b>
                                        </td>

                                        <td>
                                            <div class="text-secondary">
                                                {{ new Date(order.created_at).toLocaleDateString() }}
                                            </div>
                                        </td>
                                        <td>
                                            <span v-if="order.order_details && order.order_details.length > 0">
                                                ${{ order.order_details[0].amount }}</span>
                                        </td>
                                        <td>
                                            <div class="text-secondary">{{ order.payment_type }}</div>
                                        </td>
                                        <td>
                                            <a-tag v-if="order.status == 'completed'" color="green">Completed</a-tag>
                                            <a-tag v-else color="orange">Pending</a-tag>
                                        </td>
                                    </tr>
                                </tbody>
                                <tbody>
                                    <tr>
                                        <td colspan="6">
                                            <a-empty>
                                                <template #description>
                                                    <div>
                                                        No Orders Found.
                                                    </div>
                                                </template>
                                            </a-empty>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import axios from "axios";

export default {
    data() {
        return {
            orders: [],
            dropdownVisible: null,
            token: localStorage.getItem('authToken'),
        };
    },
    methods: {
        toggleDropdown(orderId) {
            this.dropdownVisible = this.dropdownVisible === orderId ? null : orderId;
        },
        fetchOrders() {
            axios
                .get("https://admin.mrfurnitureusa.com/api/show-Orders", {
                    headers: {
                        Authorization: `Bearer ${this.token}`
                    }
                })
                .then((response) => {
                    this.orders = response.data.Orders;
                })
                .catch((error) => {
                    console.error("Error fetching orders:", error);
                });
        },
        orderStatusClass(status) {
            return {
                "deliver-btn": status === "Processing",
                "proccing-btn": status === "Pending",
                "canclle-btn": status === "Cancelled",
            };
        },
        deleteOrder(orderId) {
            if (confirm("Are you sure you want to delete this order?")) {
                axios
                    .delete(`/api/orderDelete/${orderId}`)
                    .then((response) => {
                        this.orders = this.orders.filter((order) => order.id !== orderId);
                    })
                    .catch((error) => {
                        console.log("There was an error deleting the order!", error);
                    });
            }
        },
    },
    created() {
        this.fetchOrders();
        document.addEventListener("click", this.handleClickOutside);
    },
    beforeDestroy() {
        document.removeEventListener("click", this.handleClickOutside);
    },
};
</script>

<style scoped>
.bg-tertiary {
    background-color: #fcfcfc;
}

.product-image {
    background-color: #f2e9eb;
}

.proccing-btn {
    background-color: #fff0b9;
    color: #f89424;
}

.deliver-btn {
    background-color: #e7fffb;
    color: #4ad1c9;
}

.canclle-btn {
    background-color: #ffe4e4;
    color: #ff0000;
}

.three-dots {
    cursor: pointer;
    font-size: 25px;
}

.dropdown-menu {
    display: block;
    position: absolute;
    background: white;
    border: 1px solid #ccc;
    padding: 10px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
}

.dropdown-item {
    display: block;
    padding: 5px 10px;
    cursor: pointer;
    text-decoration: none;
}

.dropdown-item:hover {
    background-color: #f0f0f0;
}

table,
tbody,
tr,
td {
    padding: 20px 10px;
}
</style>
