<template>
    <div class="container">
        <form @submit.prevent="submitOrder" class="row my-4">
            <h6 class="mb-3">CheckOut</h6>
            <hr>
            <div class="col-md-7 h-100">
                <div class="card">
                    <div class="card-body">
                        <h5 class="">BILLING DETAILS</h5>
                        <hr>
                        <div class="row mb-3 mt-3">
                            <div class="col-md-6">
                                <label for="first_name" class="form-label">First Name
                                    <span class="text-danger">*</span></label>
                                <a-input type="text" name="first_name" v-model:value="order.first_name" />
                            </div>
                            <div class="col-md-6">
                                <label for="last_name" class="form-label">Last Name
                                    <span class="text-danger">*</span></label>
                                <a-input type="text" name="last_name" v-model:value="order.last_name" />
                            </div>
                        </div>
                        <div class="mb-3">
                            <label for="email" class="form-label">Email address <span
                                    class="text-danger">*</span></label>
                            <a-input type="email" name="email" v-model:value="order.email"></a-input>
                        </div>

                        <div class="mb-3">
                            <label for="Phone" class="form-label">Phone <span class="text-danger">*</span></label>
                            <input type="text" name="phone_number"
                                class="w-100 form-control form-control-sm shadow-none n-input"
                                v-model="order.phone_number" @input="onInput" />
                        </div>

                        <div class="mb-3">
                            <label for="country" class="form-label">Country <span class="text-danger">*</span></label>
                            <a-select @search="handleSearch" show-search class="w-100" placeholder="Select Country"
                                v-model:value="order.country" @change="fetchStates">
                                <a-select-option v-for="country in filteredCountries" :key="country.name"
                                    :value="country.name">
                                    {{ country.name }}
                                </a-select-option>
                            </a-select>
                        </div>
                        <div class="mb-3">
                            <label for="State" class="form-label">State <span class="text-danger">*</span></label>
                            <a-select show-search name="state" class="w-100 rounded-0" v-model:value="order.state"
                                @change="fetchCities">
                                <a-select-option v-for="state in states" :key="state.name" :value="state.name">
                                    {{ state.name }}
                                </a-select-option>
                            </a-select>
                        </div>
                        <div class="mb-3">
                            <label for=" City" class="form-label">City <span class="text-danger">*</span></label>
                            <a-select show-search name="city" class="w-100 rounded-0" v-model:value="order.city">
                                <a-select-option v-for="city in cities" :key="city.name" :value="city.name">
                                    {{ city.name }}
                                </a-select-option>
                            </a-select>
                        </div>
                        <div class="mb-3">
                            <label for="Company" class="form-label">Company Name (Optional)</label>
                            <a-input type="text" name="company" v-model:value="order.company" />
                        </div>
                        <div class="mb-3">
                            <label for="address" class="form-label">Street address <span
                                    class="text-danger">*</span></label>
                            <a-textarea :rows="3" v-model:value="order.address"></a-textarea>
                        </div>
                        <div class="mb-3">
                            <label for="Postcode / ZIP" class="form-label">Postalcode / ZIP </label>
                            <a-input type="number" name="postal_code" v-model:value="order.postal_code" />
                        </div>
                        <!-- <div class="mb-3">
                            <a-checkbox v-model:checked="order.create_account">Create Account By This
                                Detail</a-checkbox>
                        </div> -->
                    </div>
                </div>
            </div>
            <div class="col-md-5 h-100 p-0">
                <div class="card">
                    <div class="card-body">
                        <h6>ORDER SUMMARY</h6>
                        <hr>
                        <div class="d-flex justify-content-between">
                            <div class="h6">Products</div>
                            <div class="h6">Subtotal</div>
                        </div>
                        <div class="d-flex justify-content-between" v-for="(item, index) in $store.state.cart">
                            <div>
                                <div class="small my-1 bit-light-color fw-medium" :key="item.id">
                                    {{ index + 1 }}. {{ item.title && item.title.length > 30 ? item.title.slice(0, 30) +
                                        '...' : item.title }}
                                </div>
                            </div>
                            <div class="text-end">
                                <div class="small my-1 bit-light-color text-nowrap">
                                    ${{ item.p_sale_price }} X {{ item.qty }} = <b>${{
                                        calculateSingleProductSubTotal(item,
                                            item.qty) }}</b>
                                </div>
                            </div>
                        </div>
                        <hr />


                        <div class="d-flex justify-content-between">
                            <div>
                                <div class="h6">Sub Total</div>
                            </div>
                            <div class="">
                                <div class="main-color fw-bold" style="color: #812337;">${{
                                    parseFloat(calculateSubTotal()).toFixed(2) }}</div>
                            </div>
                        </div>
                        <hr />
                        <div class="d-flex justify-content-between">
                            <div>
                                <div class="h6">GST Tax (6%)</div>
                            </div>
                            <div class="">
                                <div class="main-color fw-bold" style="color: #812337;">${{
                                    parseFloat(calculateGST()).toFixed(2) }}</div>
                            </div>
                        </div>
                        <hr />
                        <div class="d-flex flex-column justify-content-between">
                            <div>
                                <div class="h6 mt-0">Shipping</div>
                            </div>
                            <div class="mt-2">
                                <div class="radio-container">
                                    <input type="radio" value="home_delivery" v-model="order.delivery_type"
                                        id="flatRate1" name="flatRateGroup" class="custom-radio" />
                                    <label for="flatRate1" class="radio-label ms-1">Flat Shipping rate: $149</label>
                                </div>
                                <div class="radio-container my-2">
                                    <input type="radio" value="self_pickup" v-model="order.delivery_type" id="flatRate2"
                                        name="flatRateGroup" class="custom-radio" checked />
                                    <label for="flatRate2" class="radio-label ms-1">Self Pickup at Store: $0</label>
                                </div>
                            </div>
                        </div>
                        <hr />
                        <div class="d-flex justify-content-between">
                            <div>
                                <div class="h6">Total Amount</div>
                            </div>
                            <div class="">
                                <div class="main-color fw-bold" style="color: #812337;">${{
                                    parseFloat(calculateTotalAmount()).toFixed(2) }}</div>
                            </div>
                        </div>
                        <hr />
                        <span class="fw-medium">Payment Method</span>
                        <div class="radio-container bit-light-color my-2"
                            v-for="(paymentMethod, index) in paymentMethods" :key="index">
                            <input type="radio" :id="'paymentMethod' + index" name="payment_type" class="custom-radio"
                                v-model="order.payment_method" :value="paymentMethod.value" />
                            <label :for="'paymentMethod' + index" class="radio-label ms-1">
                                {{ paymentMethod.title }}</label>
                        </div>
                        <hr>
                        <span class="fw-medium">Terms & Conditions</span>
                        <div class="radio-container bit-light-color my-2">
                            <input type="checkbox" class="custom-radio" v-model="order.termAgreed" />
                            <label for="paypal" class="radio-label ms-1">
                                I agree with the
                                <a href="#" style="text-decoration: none">terms and conditions <span
                                        class="text-danger">*</span></a>
                            </label>
                        </div>
                        <!-- <div class="p-3 bit-light-color" style="background-color: #f0f0f0; font-size: 15px">
                            Lorem ipsum dolor sit amet consectetur. Mi sagittis nisi facilisi fringilla
                            tellus. Integer et tincidunt dictum feugiat nunc massa vitae. Tincidunt purus
                            donec turpis interdum. Nulla tortor justo aliquet accumsan posuere volutpat.
                            Nulla tortor justo aliquet. Nulla tortor justo aliquet accumsan posuere
                            volutpat. Nulla tortor volutpat. Lorem ipsum dolor sit amet consectetur.
                        </div> -->
                        <div>
                            <a-button :disabled="!validateOrderProcess || loading" :loading="loading" type="primary"
                                html-type="submit" block size="large" class="mt-3" @click="submitOrder">
                                PLACE ORDER
                            </a-button>

                        </div>
                    </div>
                </div>
            </div>
        </form>
    </div>
</template>
<script>
import axios from "axios";
import { toast } from "vue3-toastify";
import "vue3-toastify/dist/index.css";
import { mapState } from "vuex";

export default {
    computed: {
        ...mapState(["cart"]),
        validateOrderProcess() {
            return (
                this.order.first_name != '' &&
                this.order.last_name != '' &&
                this.order.country != '' &&
                this.order.address != '' &&
                this.order.city != '' &&
                this.order.state != '' &&
                this.order.phone_number != '' &&
                this.order.email != '' &&
                this.order.payment_method != '' &&
                this.order.termAgreed != '' &&
                this.order.postal_code != ''
            );
        }
    },
    data() {
        return {
            order: {
                order_unique_id: "",
                first_name: "",
                last_name: "",
                company: "",
                country: 'United States',
                address: "",
                city: "",
                state: "",
                postal_code: "",
                phone_number: '',
                email: "",
                payment_method: "credit_card",
                termAgreed: true,
                loading:true,
                loggedIn: false,
                delivery_type: '',
                delivery_amount: 0,
                create_account: true,
                postalCode: '',
                message: ''
            },
            countries: [],
            filteredCountries: [],
            states: [],
            cities: [],
            paymentMethods: [
                {
                    title: "Credit Card / Debit Card",
                    value: "credit_card",
                },
            ],
            order_detail: "",
            loading: false,
            showVerificationPrompt: false,
            verificationSent: false,
            verificationCode: '',
            sendingcode: false,
            verifying: false,
            postalCodes: [] // Add this line to store postal codes
        };
    },
    watch: {
        'order.delivery_type': {
            handler() {
                if (this.order.delivery_type == 'home_delivery') {
                    this.order.delivery_amount = 149
                } else {
                    this.order.delivery_amount = 0;
                }
            }
        },
        'order.country': function (newCountry, oldCountry) {
            // Fetch states whenever the country changes
            this.fetchStates();
        }
    },
    mounted() {
        this.fetchCountries();
        if (this.$route.query.delivery_type) {
            this.order.delivery_type = this.$route.query.delivery_type;
            this.order.delivery_amount = parseInt(this.$route.query.delivery_amount);
        }
        // Assuming 'user' is the stored JSON string
        const user = localStorage.getItem('user');
        if (user) {
            this.order.email = JSON.parse(user).email;
            this.order.phone_number = JSON.parse(user).phone_number;
            this.order.first_name = JSON.parse(user).first_name;
            this.order.last_name = JSON.parse(user).last_name;

            this.order.company = JSON.parse(user).company;
        }
    },
    methods: {
        onInput(event) {
            let input = event.target.value;
            let digitsOnly = input.replace(/\D/g, '');
            if (digitsOnly !== input) {
                this.order.phone_number = digitsOnly;
            }
        },
        fetchPostalCodes() {
            axios.get('https://admin.mrfurnitureusa.com/api/postal-codes')
                .then(response => {
                    console.log('Fetched postal codes:', response.data); // Log the fetched data to the console
                    this.postalCodes = response.data;
                })
                .catch(error => {
                    console.error('An error occurred while fetching postal codes:', error);
                });
        },
        handleSearch(evt) {
            const query = evt.toLowerCase();
            this.filteredCountries = this.countries.filter(country =>
                country.name.toLowerCase().includes(query)
            );
        },
        fetchCountries() {
            axios
                .get("https://admin.mrfurnitureusa.com/api/country")
                .then((response) => {
                    this.countries = response.data;
                    this.filteredCountries = this.countries;
                    const defaultCountry = this.countries.find(country => country.name === "United States");
                    if (defaultCountry) {
                        this.order.country = defaultCountry.name;
                        this.fetchStates();
                    }
                })
                .catch((error) => {
                    console.log(error);
                });
        },
        fetchStates() {
            console.log("Selected country:", this.order.country);
            const selectedCountry = this.countries.find(
                (country) => country.name === this.order.country
            );
            if (selectedCountry && selectedCountry.states) {
                this.states = selectedCountry.states;
            } else {
                this.states = [];
            }
            this.order.state = ''; // Clear state selection when country changes
            this.cities = []; // Clear cities when country changes
        },
        fetchCities() {
            if (this.order.state) {
                axios
                    .get(`https://admin.mrfurnitureusa.com/api/states/${this.order.country}/${this.order.state}/cities`)
                    .then((response) => {
                        this.cities = response.data.cities;
                    })
                    .catch((error) => {
                        console.error(error);
                    });
            } else {
                this.cities = [];
            }
        },
        calculateSubTotal() {
            return (this.cart.reduce(
                (subtotal, item) => {
                    const price = item.p_sale_price.replace(/,/g, '');
                    return (subtotal + (parseFloat(price || 0) * item.qty));
                },
                0
            )) + this.order.delivery_amount;
        },
        calculateSingleProductSubTotal(product, qty) {
            const price = product.p_sale_price.replace(/,/g, '');
            return parseFloat(parseFloat(price) * qty).toFixed(2);
        },
        calculateGST() {
            const gstAmount = this.cart.reduce((gst, item) => {
                const price = parseFloat(item.p_sale_price.replace(/,/g, ''));
                return gst + (price * item.qty * 0.06);
            }, 0);

            return gstAmount.toFixed(2);
        },

        calculateTotalAmount() {
            let shippingCost = this.order.delivery_type === "home_delivery" ? 0 : 0;  // Adjust shipping cost as needed
            const subtotal = this.calculateSubTotal();
            const gst = parseFloat(this.calculateGST());
            const totalAmount = subtotal + gst + shippingCost;

            return totalAmount.toFixed(2);
        },

        submitOrder() {
            this.loading = true;

            // Check if token exists in localStorage
            const token = localStorage.getItem('authToken');
            if (token) {
                // Token exists, skip email verification and proceed directly
                this.createOrder();
                return; // Exit the function early
            }

            // Token doesn't exist, perform email verification
            axios
                .post("https://admin.mrfurnitureusa.com/api/order/check-email", {
                    email: this.order.email,
                })
                .then((response) => {
                    if (response.data.verification_required) {
                        this.showVerificationPrompt = true;
                    } else {
                        // Check if user exists and initiate login
                        if (response.data.user_exists) {
                            // Implement the loginUser method to handle the login process
                            this.loginUser();
                        } else {
                            // User does not exist, proceed with creating the order
                            this.createOrder();
                        }
                    }
                })
                .catch((error) => {
                    toast.error("Something went wrong. Please try again!");
                    console.error(error);
                })
                .finally(() => {
                    this.loading = false; // Set loading to false after processing
                });
        },
        loginUser() {
            axios
                .post("https://admin.mrfurnitureusa.com/api/loginproduct", {
                    email: this.order.email,
                    // Include password if required by your backend
                })
                .then((response) => {
                    if (response.data.token) {
                        // Store the token securely (e.g., in localStorage or Vuex) for future API requests
                        localStorage.setItem('authToken', response.data.token);
                        localStorage.setItem("user", JSON.stringify(response.data.user));
                        // Optionally, store user details in Vuex or local storage for app-wide access
                        this.$store.commit('setUser', response.data.user);

                        // Proceed with creating the order after successful login
                        this.createOrder();
                        this.verifying = false;
                    } else {
                        toast.error(response.data.message || "Login failed. Please try again.");
                    }
                })
                .catch((error) => {
                    toast.error("Login failed. Please try again.");
                    console.error(error);
                });
        },
        verifyCode() {
            this.verifying = true;
            axios
                .post("https://admin.mrfurnitureusa.com/api/verify-code", {
                    email: this.order.email,
                    code: this.verificationCode,
                })
                .then((response) => {
                    if (response.data.message === "Verification successful.") {
                        this.loginUser(); // Proceed to log in the user upon successful verification
                    } else {
                        toast.error("Invalid verification code.");
                    }
                })
                .catch((error) => {
                    toast.error("Failed to verify code. Please try again.");
                    console.error(error);
                })
                .finally(() => {
                    this.verifying = false;
                });
        },
        sendVerificationCode() {
            this.sendingcode = true;
            axios
                .post("https://admin.mrfurnitureusa.com/api/order/send-verification-code", {
                    email: this.order.email,
                })
                .then(() => {
                    this.verificationSent = true;
                    this.showVerificationPrompt = false;
                    toast.info("Verification code sent to " + this.order.email);
                })
                .catch((error) => {
                    toast.error("Failed to send verification code.");
                    console.error(error);
                })
                .finally(() => {
                    this.sendingcode = false;
                });
        },
        cancelVerification() {
            console.log('function clicked');
            this.showVerificationPrompt = false;
            this.verificationSent = false;
            this.verificationCode = '';
            this.loading = false;
        },
        createOrder() {
            const existPostalCode = this.postalCodes.find(code => code.zipcode == this.order.postal_code);
            if (existPostalCode) {
                axios
                    .post("https://admin.mrfurnitureusa.com/api/order", {
                        order: this.order,
                        sub_total: this.calculateSubTotal() - this.order.delivery_amount,
                        total_amount: this.calculateTotalAmount(),
                        order_detail: this.$store.state.cart,
                    })
                    .then((response) => {
                        this.processOrderSuccess(response.data.order);
                    })
                    .catch((error) => {
                        toast.error("Something went wrong. Please try again!");
                        console.error(error);
                        this.loading = false;
                    });
            } else {
                toast.error("Service Not Available In This Area");
                this.loading = false;
            }
        },
        processOrderSuccess(order) {
            const orderUid = order.order_unique_id;
            toast.success("Order Placed Successfully!");

            // Save order information to localStorage
            localStorage.setItem("orderUid", orderUid);

            // Clear the cart and initialize store
            localStorage.removeItem("cart");
            this.$store.commit("initialiseStore");

            // Set loading to false
            this.loading = false;

            // Redirect to payment page after 2 seconds
            setTimeout(() => {
                // Use window.location to navigate to the payment page
                window.location.href = `/payment/${orderUid}`;
            }, 1000);
        },
    },
    created() {
        this.fetchPostalCodes(); // Fetch postal codes when the component is created
    }
};
</script>




<style scoped>
.modal {
    display: flex;
    align-items: flex-start;
    justify-content: center;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    z-index: 1000;
    padding-top: 50px;
}

.modal-content {
    background: #fff;
    border-radius: 5px;
    width: 400px;
    max-width: 100%;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.modal-header,
.modal-footer {
    padding: 1em;
    border-bottom: 1px solid #eee;
}

.modal-header {
    border-bottom: none;
    background: #f5f5f5;
}

.modal-body {
    padding: 1em;
}

.modal-footer {
    border-top: 1px solid #eee;
    display: flex;
    justify-content: flex-end;
}

.verification-input {
    padding: 0.5em;
    border: 1px solid #ccc;
    border-radius: 3px;
    width: 100%;
    max-width: 200px;
    outline: none;
}

.verification-input:focus {
    border-color: #a61b38;
}

.verification-input:invalid {
    border-color: #a61b38;
}

.close-icon {
    cursor: pointer;
    font-size: 25px;
    color: #888;
    margin-left: auto;
    margin-top: -10px;
}




.close-icon:hover {
    color: #000;

}

.btn-yes,
.btn-no,
.btn-verify {
    padding: 0.5em 1em;
    margin-left: 1em;
    border: none;
    border-radius: 3px;
    cursor: pointer;
}

.btn-yes {
    background: #4caf50;
    color: white;
}

.btn-no {
    background: #f44336;
    color: white;
}

.btn-verify {
    background: #2196f3;
    color: white;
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

.n-input:focus {
    border: 1px solid #812337;
}
</style>
