<template>
    <div>
        <header class="section page-header">
            <nav class="navbar navbar-expand-lg navbar-light bg-light">
                <div class="container">
                    <router-link :to="'/'" class="navbar-brand">
                        <img src='https://admin.mrfurnitureusa.com/assets/images/mrfurniturelogo.png' alt="" width="120" />
                    </router-link>
                    <form class="col-md-7 mx-auto col-6 py-1" @submit.prevent="navigateToSearch">
                        <div class="input-group mx-auto" style="outline: 1px solid #812337; border-radius: 4px">
                            <span class="input-group-text" id="basic-addon1" style="background-color: #ffff"><i
                                    class="fa fa-search" style="color: #666666"></i></span>
                            <input type="text" class="no-outline form-control" placeholder="Find anything here"
                                aria-label="Username" aria-describedby="basic-addon1" style="border-left: none"
                                v-model="searchQuery" />
                        </div>
                    </form>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                        data-bs-target="#navbarTogglerDemo02" aria-controls="navbarTogglerDemo02" aria-expanded="false"
                        aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div :class="{ collapse: isCollapsed, 'navbar-collapse': true }" id="navbarTogglerDemo02">
                        <div class="rd-navbar-main-element justify-content-end py-md-0 py-2">
                            <div v-if="loggedIn">
                                <router-link :to="'/my-profile'" class="text-dark text-decoration-none">
                                    <span class="p-2"><i class="fa fa-user-circle" aria-hidden="true"></i> {{ firstName
                                        }}</span></router-link>
                            </div>
                            <div v-else>
                                <a href="#" class="text-dark text-decoration-none" data-bs-toggle="modal"
                                    data-bs-target="#loginModal">
                                    <span class="count sc-cart"><i class="fa fa-sign-in" aria-hidden="true"></i>
                                        Login</span>
                                </a>
                            </div>
                        </div>
                        <div class="align-items-center py-md-0 py-2">
                            <div class="rd-navbar-main-element position-relative">
                                <div class="rd-navbar-basket-wrap">
                                    <a href="#" class="d-flex text-dark text-decoration-none align-items-center"
                                        data-bs-toggle="dropdown" aria-expanded="false">
                                        <span class="d-lg-block d-none px-1 text-muted">|</span>
                                        <i class="fa fa-shopping-cart fs-4 px-2 position-relative">
                                            <span
                                                class="badge bg-danger position-absolute top-0 translate-middle rounded-circle"
                                                style="font-size: 0.5rem">
                                                {{ $store.state.cart.length }}
                                            </span>
                                            <span v-if="$store.state.cart.length > 1"></span>
                                        </i>
                                    </a>
                                    <div @click.prevent
                                        class="dropdown-menu cart-dropdown dropdown-menu-lg-end dropdown-menu-md-start pt-3 px-2 mt-3"
                                        style="width: 350px">
                                        <div class="row align-items-center">
                                            <div class="col text-start p-0 ms-3">
                                                <h6 class="mb-0">My Cart ({{ $store.state.cart.length }})</h6>
                                            </div>
                                            <div class="col text-end me-3 p-0">
                                                <button type="button" class="btn-close" style="font-size: 12px;"
                                                    aria-label="Close" data-bs-dismiss="dropdown"></button>
                                            </div>
                                        </div>
                                        <!-- Your cart content goes here -->
                                        <hr />
                                        <div v-if="$store.state.cart.length > 0">
                                            <div class="row d-flex align-items-center justify-content-start mb-4"
                                                v-for="item in $store.state.cart" :key="item.id">
                                                <div class="col-4">
                                                    <img :src="'https://admin.mrfurnitureusa.com/' + item.image"
                                                        alt="Mprove-3-front-view-1024x576 1.png" class="w-100 border" />
                                                </div>
                                                <div class="col-6 px-0">
                                                    <b><small>{{ item.title && item.title.length > 25 ?
                                                        item.title.slice(0, 25) + '...' : item.title }}</small></b>
                                                    <span class="customcolor d-flex text-nowrap small"><span
                                                            class="text-dark fw-medium">$ {{ item.p_sale_price
                                                            }} X {{ item.qty }} </span>
                                                        <div class="ms-1"> = <strong>$ {{
                                                            calculateSingleProductSubTotal(item, item.qty)
                                                                }}</strong></div>
                                                    </span>
                                                </div>
                                                <div class="col-2" style="margin-top: -30px;">
                                                    <i style="color:#812337" class="far h4 fa-fw fa-times-circle"
                                                        @click="removeItem(item)" aria-hidden="true"></i>
                                                </div>
                                            </div>
                                        </div>
                                        <div v-else class="p-3 d-flex justify-content-center">
                                            <a-empty>
                                                <template #description>
                                                    <div>
                                                        Cart Items Not Found.
                                                    </div>
                                                </template>
                                            </a-empty>
                                        </div>
                                        <hr />
                                        <div class="row mx-0 my-2">
                                            <div class="col px-0">
                                                <strong>Sub Total</strong>
                                            </div>
                                            <div class="col-auto"></div>
                                            <div class="col text-end">
                                                <strong class="customcolor">${{
                                                    parseFloat(calculateSubTotal()).toFixed(2) }}</strong>
                                            </div>
                                        </div>
                                        <a-button block size="large" @click="$router.push('/cart')">View
                                            Cart</a-button>
                                        <a-button @click="$router.push('/checkout')" class="mt-2" type="primary" block
                                            size="large" id="">Check Out</a-button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- </div> -->
                </div>
            </nav>
        </header>
        <div class="w-100 py-3 border-bottom " style="margin-left: -18px;">
    <div class="d-flex scroll w-100 text-nowrap container justify-content-start" style="overflow-x: auto;">
        <div class="py-2 mx-4" style="color: #4d4d4d" v-for="category in filteredCategories" :key="category.id"
            @click="showSubCategories(category.id, category.cat_name)">
            <b style="cursor: pointer;">{{ category.cat_name }}</b>
        </div>
                <div style="text-decoration: none; color: #4d4d4d;">
                    <div class="p-2 ">
                        <button class="batn" style="cursor: pointer; margin-left: 172%;" @click="$router.push('/clearance-center')"><img
                    src="https://admin.mrfurnitureusa.com/assets/images/cls.png"
                    alt=""
                    width="20"
                    class=""
                   />CLEARANCE CENTER</button>

                    </div>
                </div>



            </div>

        </div>
        <!-- Login Modal -->
        <div class="modal fade" id="loginModal" tabindex="-1" aria-labelledby="loginModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-dialog-fromright modal-x" role="document">
                <div class="px-3 modal-content modal-x">
                    <div class="d-flex justify-content-end mt-4 mx-3">
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <form>
                        <div class="modal-body col-12 mx-auto text-center">
                            <h2 class="modal-title pb-1" id="loginModalLabel" v-if="loginMode"><b>Login</b></h2>
                            <h3 class="modal-title pb-1" id="loginModalLabel" v-if="forgotPasswordMode"><b>Forget Password</b></h3>
                            <h3 class="modal-title pb-1" id="loginModalLabel" v-if="!loginMode & !forgotPasswordMode"><b>Sign up</b></h3>
                            <span>Sign in to MR. Furniture USA or
                                <a @click="toggleMode" class="customcolor" style="cursor: pointer"><u>{{ loginMode ?
                                    "create an account" : "login" }}</u></a></span>
                            <!-- <form v-if="loginMode" @submit.prevent="signIn"> -->
                            <div v-if="loginMode">
                                <form @submit.prevent="login">
                                    <div class="my-3">
                                        <a-input size="large" type="email" class="w-100 customcolorbg" id="username"
                                            placeholder="Enter your Email" v-model:value="email"
                                            autocomplete="current-email" />
                                    </div>
                                    <div class="my-3">
                                        <a-input size="large" type="password" class="w-100 customcolorbg"
                                            id="userpassword" placeholder="Enter your Password" v-model:value="password"
                                            autocomplete="current-password" />
                                    </div>
                                    <a-button html-type="submit" type="primary" block size="large" :loading="loading">
                                        <span class="text-white">Continue</span>
                                    </a-button>
                                    <a @click="toggleForgotPassword" class="customcolor"
                                        style="cursor: pointer; display: block; margin-top: 10px;">
                                        <u>Forgot Password?</u>
                                    </a>
                                </form>
                            </div>
                            <div v-else>
                                <form v-if="!verificationCodeSent && !isVerified && !forgotPasswordMode"
                                    @submit.prevent="sendVerificationCode">
                                    <div class="my-3">
                                        <a-input type="email" size="large" class="w-100 customcolorbg" name="email"
                                            placeholder="Enter your email" v-model:value="email"
                                            autocomplete="current-email" />
                                    </div>
                                    <a-button html-type="submit" type="primary" size="large" block :loading="loading">
                                        <span class="text-white"> Continue</span>
                                    </a-button>
                                </form>

                                <!-- Form for verifying the code -->
                                <form v-if="verificationCodeSent && !isVerified && !forgotPasswordMode"
                                    @submit.prevent="verifyCode">
                                    <div class="my-3">
                                        <a-input type="text" class="w-100 customcolorbg" name="code"
                                            placeholder="Enter verification code" v-model:value="verificationCode" />
                                    </div>
                                    <a-button html-type="submit" type="primary" size="large" block :loading="loading">
                                        <span class="text-white">Verify</span>
                                    </a-button>
                                </form>

                                <form v-if="isVerified && !forgotPasswordMode" @submit.prevent="submitUserDetail">
                                    <div class="my-3">
                                        <a-input type="text" class="w-100 customcolorbg" name="first_name"
                                            placeholder="Enter your First Name" v-model:value="firstName" />
                                    </div>
                                    <div class="my-3">
                                        <a-input type="text" class="w-100 customcolorbg" name="last_name"
                                            placeholder="Enter your Last Name" v-model:value="lastName" />
                                    </div>
                                    <div class="my-3">
                                        <a-input type="email" class="w-100 customcolorbg" id="useremail"
                                            placeholder="Enter your email" v-model:value="email"
                                            autocomplete="current-email" readonly />
                                    </div>
                                    <div class="my-3">
                                        <a-input type="password" class="w-100 customcolorbg" id="userpassword"
                                            placeholder="Enter your Password" v-model:value="password"
                                            autocomplete="current-password" />
                                    </div>
                                    <div class="my-3">
                                        <a-input type="text" class="w-100 customcolorbg" name="company"
                                            placeholder="Enter your company" v-model:value="company" />
                                    </div>
                                    <div class="my-3">
                                        <a-input type="text" class="w-100 customcolorbg" name="billing_address"
                                            placeholder="Enter your Address" v-model:value="address" />
                                    </div>
                                    <div class="my-3">
                                        <a-input type="text" class="w-100 customcolorbg" name="city"
                                            placeholder="Enter you￼r city" v-model:value="city" />
                                    </div>
                                    <div class="my-3">
                                        <a-input type="text" class="w-100 customcolorbg" name="state"
                                            placeholder="Enter your state" v-model:value="state" />
                                    </div>
                                    <div class="my-3">
                                        <a-input type="text" class="w-100 customcolorbg" name="country"
                                            placeholder="Enter your country" v-model:value="country" />
                                    </div>
                                    <div class="my-3">
                                        <a-input type="number" class="w-100 customcolorbg" name="phone_number"
                                            placeholder="Enter your phone number" v-model:value="phoneNumber" />
                                    </div>
                                    <a-button html-type="submit" type="primary" size="large" block :loading="loading">
                                        <span class="text-white">Submit</span>
                                    </a-button>
                                </form>

                                <!-- Forms for Forgot Password -->
                                <div v-if="forgotPasswordMode">
                                    <form v-if="!forgotPasswordCodeSent && !forgotPasswordVerified"
                                        @submit.prevent="sendForgotPasswordCode">
                                        <div class="my-3">
                                            <a-input type="email" size="large" class="w-100 customcolorbg" name="email"
                                                placeholder="Enter your email" v-model:value="email"
                                                autocomplete="current-email" />
                                        </div>
                                        <a-button html-type="submit" type="primary" size="large" block
                                            :loading="loading">
                                            <span class="text-white"> Send Code</span>
                                        </a-button>
                                    </form>

                                    <!-- Form for verifying the forgot password code -->
                                    <form v-if="forgotPasswordCodeSent && !forgotPasswordVerified"
                                        @submit.prevent="verifyForgotPasswordCode">
                                        <div class="my-3">
                                            <a-input type="text" class="w-100 customcolorbg" name="code"
                                                placeholder="Enter verification code"
                                                v-model:value="forgotPasswordCode" />
                                        </div>
                                        <a-button html-type="submit" type="primary" size="large" block
                                            :loading="loading">
                                            <span class="text-white">Verify Code</span>
                                        </a-button>
                                    </form>

                                    <!-- Form for changing the password -->
                                    <form v-if="forgotPasswordVerified" @submit.prevent="changePassword">
                                        <div class="my-3">
                                            <a-input type="password" class="w-100 customcolorbg" name="password"
                                                placeholder="Enter your new Password" v-model:value="newPassword" />
                                        </div>
                                        <div class="my-3">
                                            <a-input type="password" class="w-100 customcolorbg"
                                                name="password_confirmation" placeholder="Confirm your new Password"
                                                v-model:value="confirmPassword" />
                                        </div>
                                        <a-button html-type="submit" type="primary" size="large" block
                                            :loading="loading">
                                            <span class="text-white">Change Password</span>
                                        </a-button>
                                    </form>

                                </div>
                                </div>
                                <!-- <div class="row my-2">
                <div class="col">
                  <hr />
                </div>
                <div class="col-auto">or</div>
                <div class="col">
                  <hr />
                </div>
              </div> -->
                                <!-- Social login buttons -->
                                <!-- <div class="social-login-buttons">
                <button
                  href="#"
                  class="border w-100 d-flex align-items-center justify-content-start"
                >
                  <img
                    src="/assets/images/Facebook logo.png"
                    alt="Facebook"
                    width="20"
                    class="m-2"
                  />
                  <span class="d-flex w-100 justify-content-center"
                    >Continue with Facebook</span
                  >
                </button>
                <button
                  class="border w-100 my-3 d-flex align-items-center justify-content-start"
                  id="login-with-google"
                  @click="googleLogin"
                >
                  <img
                    src="/assets/images/google-icon-1 logo.png"
                    alt="Google"
                    width="20"
                    class="m-2"
                  />
                  <span class="d-flex w-100 justify-content-center me-4"
                    >Continue with Google</span
                  >
                </button>
                <button
                  href="#"
                  class="border w-100 d-flex align-items-center justify-content-start"
                >
                  <img
                    src="/assets/images/appple.png"
                    alt="Apple"
                    width="20"
                    class="my-2 ms-2 me-4"
                  />
                  <span class="d-flex w-100 justify-content-center me-5"
                    >Continue with Apple</span
                  >
                </button>
              </div> -->
                                <!-- Check box -->
                                <!-- <div class="my-2 d-flex justify-content-center align-items-center" id="checkBoxContainer">
                                <input type="checkbox" class="form-check-input me-2" id="checkBox" />
                                <label class="form-check-label mt-1" for="  <div class="w-100 py-3 border-bottom">
        <div class="d-flex scroll w-100 text-nowrap container justify-content-around" style="overflow-x: auto;">
            <div class="p-2" style="color: #4d4d4d" v-for="category in filteredCategories" :key="category.id"
                @click="showSubCategories(category.id, category.cat_name)">
                <b style="cursor: pointer; margin-left: -80px;">{{ category.cat_name }}</b>
            </div>
        </div>
    </div>checkBox">
                                    Stay signed in</label>
                            </div>
                            <div>
                                <span> Using a public or shared device?</span><br />
                                <span>Unchecked to protect your account.</span><br />
                                <a href="#" class="customcolor"><u>Learn more</u></a>
                            </div> -->
                            </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</template>
<script>

// import { initializeApp } from "firebase/app";
// import { getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
// import { auth } from "./firebaseConfig";
import axios from "axios";
import { toast } from "vue3-toastify";
import "vue3-toastify/dist/index.css";
import { mapState } from "vuex";
export default {
    // props: ['categories'],
    computed: {
        filteredCategories() {
            return this.categories.filter(category => category.is_at_home != 0);
        },

        ...mapState(["cart"]),
        iconClass() {
            return this.isCollapsed ? "fa fa-bars p-2" : "fa fa-times p-2";
        },
        // isHomePage() {
        //   return this.$route.path === "/";
        // },
    },
    data() {
        return {
            isCollapsed: true,
            loading: false,
            categories: [],
            activeCategoryId: null,
            loggedIn: false,
            email: "",
            password: "",
            firstName: "",
            lastName: "",
            phoneNumber: "",
            company: "",
            city: "",
            state: "",
            country: "",
            address: "",
            loginMode: true,
            verificationCodeSent: false,
            verificationCode: "",
            searchQuery: "",
            isVerified: false,
            forgotPasswordMode: false,
            forgotPasswordCodeSent: false,
            forgotPasswordVerified: false,
            email: '',
            forgotPasswordCode: '',
            newPassword: '',
            confirmPassword: '',
        };
    },
    created() {
        // this.initializeFirebase();
        this.showCategory();
        this.checkLocalStorage();
        const user = JSON.parse(localStorage.getItem("user"));
        const token = localStorage.getItem("authToken");
        console.log(token);
        if (user && token) {
            this.loggedIn = true;
            this.firstName = user.first_name;
        } else {
            this.loggedIn = false;
        }
    },

    mounted() {
        // if (this.isHomePage) {
        this.showCategory();
        // }
    },

    methods: {
        toggleCollapes() {
            this.isCollapsed = !this.isCollapsed;
        },
        navigateToSearch() {
            if (this.searchQuery) {
                this.$router.push({ path: "/search", query: { query: this.searchQuery } });
            }
        },
        showCategory() {
            axios
                .get("https://admin.mrfurnitureusa.com/api/Category")
                .then((response) => {
                    this.categories = response.data;
                    console.log(response);
                })
                .catch((error) => {
                    console.error(error);
                });
        },
        showSubCategories(categoryId, mainCategoryName) {
            const slugifiedMainCategoryName = this.slugify(mainCategoryName);
            console.log("Category Id:", categoryId);
            console.log("Category Name:", mainCategoryName);
            this.$router.push(
                `/sub-categories/${categoryId}/${encodeURIComponent(slugifiedMainCategoryName)}`
            );
            this.activeCategoryId = categoryId;
        },
        slugify(text) {
            return text
                .toString()
                .toLowerCase()
                .replace(/[\s\W-]+/g, "-")
                .replace(/^-+|-+$/g, "");
        },

        // initializeFirebase() {
        //   const firebaseConfig = {
        //     apiKey: "AIzaSyCFE4UcURaNzkr-hEDx9Iu0OJq0zKRg5A0",
        //     authDomain: "mrfurnitureproject.firebaseapp.com",
        //     projectId: "mrfurnitureproject",
        //     storageBucket: "mrfurnitureproject.appspot.com",
        //     messagingSenderId: "845043742167",
        //     appId: "1:845043742167:web:a7ff9142afb5b45be44792",
        //     measurementId: "G-6GD8KPF6X8",
        //   };

        //   firebase.initializeApp(firebaseConfig);
        // },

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
        removeItem(item) {
            this.$store.commit("addOrRemoveItem", { product: item, toAdd: false });
        },
        toggleMode() {
            this.loginMode = !this.loginMode;
        },
        toggleForgotPassword() {
            this.forgotPasswordMode = true;
            this.loginMode = false;
        },
        sendForgotPasswordCode() {
    this.loading = true;
    axios.post('https://admin.mrfurnitureusa.com/api/forgot-password', { email: this.email })
        .then(response => {
            this.loading = false;
            toast.success("Code sent to your email. Kindly check it.");
            this.forgotPasswordCodeSent = true;
        })
        .catch(error => {
            this.loading = false;
            if (error.response && error.response.status === 404) {
                toast.error("User not registered. Please check your email.");
            } else {
                toast.error("An error occurred. Please try again.");
                console.error(error);
            }
        });
},

        verifyForgotPasswordCode() {
            this.loading = true;
            axios.post('https://admin.mrfurnitureusa.com/api/verify-reset-code', {
                email: this.email,
                token: this.forgotPasswordCode
            })
                .then(response => {
                    this.loading = false;
                    this.forgotPasswordVerified = true;
                    toast.success("Verification done kindly change password");

                })
                .catch(error => {
                    this.loading = false;
                    console.error(error);
                });
        },
        changePassword() {
            this.loading = true;
            axios.post('https://admin.mrfurnitureusa.com/api/reset-password', {
                email: this.email,
                password: this.newPassword,
                password_confirmation: this.confirmPassword
            })
                .then(response => {
                    this.loading = false;
                    this.resetForgotPasswordForm();
                    toast.success("Password changed successfully!!.");
                })
                .catch(error => {
                    this.loading = false;
                    console.error(error);
                });
        }
        ,
        resetForgotPasswordForm() {
            this.forgotPasswordMode = false;
            this.forgotPasswordCodeSent = false;
            this.forgotPasswordVerified = false;
            this.loginMode = true;
            this.newPassword = "";
            this.email = "";
        },
        // signIn() {
        //   const auth = getAuth();

        //   signInWithEmailAndPassword(auth, this.email, this.password)
        //     .then((userCredential) => {
        //       const user = userCredential.user;
        //       const token = userCredential.user.accessToken;
        //       toast.success("You are successfully logged in.");
        //       window.location.reload();
        //     })
        //     .catch((error) => {
        //       toast.error("Invalid Credential. Please try again!", error);
        //     });
        // },
        // sendCode() {
        //   this.errorMessage = "";

        //   // Check if phoneNumber is a valid string
        //   if (typeof this.phoneNumber !== "string" || this.phoneNumber.trim() === "") {
        //     this.errorMessage = "Please enter a valid phone number.";
        //     $("#error").text(this.errorMessage);
        //     $("#error").show();
        //     return; // Exit the function early if phoneNumber is invalid
        //   }
        //   const appVerifier = new firebase.auth.RecaptchaVerifier("recaptcha-container");
        //   firebase
        //     .auth()
        //     .signInWithPhoneNumber(this.phoneNumber.trim(), appVerifier)
        //     .then((confirmationResult) => {
        //       this.confirmationResult = confirmationResult;
        //       toast.success("Code Sent Successfully.");
        //       // $("#sentMessage").text("Message Sent Successfully!");
        //       // $("#sentMessage").show();
        //     })
        //     .catch((error) => {
        //       this.errorMessage = error.message;
        //       if (!this.confirmationResult) {
        //         toast.error("Something went wrong");
        //         console.log(this.confirmationResult);
        //       }
        //       // $("#error").text(this.errorMessage);
        //       // $("#error").show();
        //     });
        //   m;
        // },
        // verifyCode() {
        //   this.errorMessage = "";
        //   const code = this.verificationCode;

        //   if (!code) {
        //     this.errorMessage = "Please enter the verification code.";
        //     toast.warning("Please resend code!");
        //     // $("#error").text(this.errorMessage);
        //     // $("#error").show();
        //     return;
        //   }
        //   this.confirmationResult
        //     .confirm(code)
        //     .then((result) => {
        //       const user = result.user;
        //       toast.success("Your verification has been Successfull.");
        //       window.location.reload();
        //       // $("#successMessage").tex  t("Your Verification has been Successful!");
        //       // $("#successMessage").show();
        //     })
        //     .catch((error) => {
        //       this.errorMessage = error.message;
        //       toast.error("Something went wrong.");
        //       // $("#error").text(this.errorMessage);
        //       // $("#error").show();
        //     });
        // },
        // logout() {
        //   const auth = getAuth();
        //   signOut(auth)
        //     .then(() => {
        //       localStorage.removeItem("token");
        //       localStorage.removeItem("user");
        //       this.loggedIn = false;
        //       toast.success("You are logged out.");
        //       window.location.reload();
        //     })
        //     .catch((error) => {
        //       console.error("Error siging out:", error);
        //     });
        // },
        // checkLocalStorage() {
        //   const storedToken = localStorage.getItem("token");
        //   const storedUser = localStorage.getItem("user");
        //   if (storedToken && storedUser) {
        //     console.log("Token:", "Token stored successfully in localStorage.");
        //     console.log("user:", "User data stored successfully in localStorage.");
        //     this.loggedIn = true;
        //   } else {
        //     console.log("Token And User data not stored in localStorage.");
        //   }
        // },

        async login() {
            this.loading = true;
            try {
                const response = await axios.post("https://admin.mrfurnitureusa.com/api/login", {
                    email: this.email,
                    password: this.password,
                });

                if (response.data.token && response.data.user) {
                    console.log("login User", response);
                    toast.success("Logged in Successfully");
                    localStorage.setItem("authToken", response.data.token);
                    localStorage.setItem("user", JSON.stringify(response.data.user));
                    $("#loginModal").modal("hide");
                    this.loggedIn = false;
                    window.location.reload();
                } else {
                    throw new Error("Invalid response from server");
                }
            } catch (error) {
                let errorMessage =
                    error.response && error.response.data && error.response.data.message
                        ? error.response.data.message
                        : error.message;
                toast.error("Login Failed: " + errorMessage);
            } finally {
                this.loading = false;
            }
        },
        checkLocalStorage() {
            const storedToken = localStorage.getItem("authToken");
            const storedUser = localStorage.getItem("user");
            if (storedToken && storedUser) {
                console.log("Token:", "Token stored successfully in localStorage.");
                console.log("user:", "User data stored successfully in localStorage.");
                this.loggedIn = true;
            } else {
                console.log("Token And User data not stored in localStorage.");
            }
        },

        async sendVerificationCode() {
            this.loading = true;
            try {
                const response = await axios.post("https://admin.mrfurnitureusa.com/api/sendVerificationCode", {
                    email: this.email,
                });
                console.log("Verification code sent", response);
                this.verificationCodeSent = true; // Update this line to make sure the variable is set
                toast.success("Verification code sent successfully. Check your email.");
            } catch (error) {
                console.error(
                    "Error sending verification code:",
                    error.response ? error.response.data : error.message
                );
                toast.error("An error occurred while sending the verification code.");
            } finally {
                this.loading = false;
            }
        },
        async verifyCode() {
            this.loading = true;
            try {
                const response = await axios.post("https://admin.mrfurnitureusa.com/api/verifyCode", {
                    email: this.email,
                    code: this.verificationCode,
                });
                console.log("Verification successful", response.data);
                if (response.data.success) {
                    toast.success("Email verified successfully.");
                    this.isVerified = true;
                } else {
                    toast.error(response.data.message);
                }
                // Add additional logic if needed after successful verification
            } catch (error) {
                console.error(
                    "Error verifying code:",
                    error.response ? error.response.data : error.message
                );
                toast.error("An error occurred while verifying the code.");
            } finally {
                this.loading = false;
            }
        },
        async submitUserDetail() {
            this.loading = true;
            try {
                const response = await axios.post("https://admin.mrfurnitureusa.com/api/store-user-details", {
                    email: this.email,
                    password: this.password,
                    first_name: this.firstName,
                    last_name: this.lastName,
                    company: this.company,
                    billing_address: this.address,
                    city: this.city,
                    state: this.state,
                    country: this.country,
                    phone_number: this.phoneNumber,
                });

                // Check if the response indicates success and contains user data
                if (response.data.success && response.data.user) {
                    if (response.data.token) {
                        localStorage.setItem("authToken", response.data.token);
                    }
                    localStorage.setItem("user", JSON.stringify(response.data.user));
                    this.loggedIn = true;
                    window.location.reload();
                    toast.success("User Data stored successfully.");
                } else {
                    throw new Error("User creation failed.");
                }
            } catch (error) {
                console.error(
                    "Error saving user detail:",
                    error.response ? error.response.data : error.message
                );
                toast.error("An error occurred while saving user details.");
            } finally {
                this.loading = false;
            }
        },

        // async signup() {
        //   try {
        //     const response = await axios.post("/api/register", {
        //       first_name: this.firstName,
        //       last_name: this.lastName,
        //       email: this.email,
        //       password: this.password,
        //     });
        //     console.log("Registered User", response);
        //     toast.success("Registered Successfully");
        //     localStorage.setItem("authToken", response.data.token);
        //     localStorage.setItem("user", JSON.stringify(response.data.user));
        //     this.loggedIn = true;
        //     window.location.reload();
        //   } catch (error) {
        //     let errorMessage =
        //       error.response && error.response.data && error.response.data.errors
        //         ? Object.values(error.response.data.errors).flat().join(" ")
        //         : error.message;
        //     toast.error("Registration Failed: " + errorMessage);
        //   }
        // },
        // async logout() {
        //   try {
        //     const token = localStorage.getItem("authToken");
        //     if (!token) {
        //       toast.error("You are not authenticated.");
        //       return;
        //     }
        //     await axios.post(
        //       "/api/logout",
        //       {},
        //       {
        //         headers: {
        //           Authorization: `Bearer ${token}`,
        //         },
        //       }
        //     );
        //     localStorage.removeItem("authToken");
        //     localStorage.removeItem("user");
        //     toast.success("Logged Out Successfully");
        //     this.loggedIn = false;
        //   } catch (error) {
        //     let errorMessage =
        //       error.response && error.response.data && error.response.data.message
        //         ? error.response.data.message
        //         : error.message;
        //     toast.error("Log out Failed" + errorMessage);
        //   }
        // },
    },
};
</script>
<style>
* {
    font-family: "Montserrat", sans-serif;
}

.collapse {
    display: none;
}

.collapse.show {
    display: block;
}

.page-header {
    background-color: #f8f8f8;
}

.no-outline:focus {
    outline: none;
    box-shadow: none;
    border-color: transparent;
}

.customcolor {
    color: #812337;
}

.customcolorbg {
    background-color: #ebebeb;
}

.rd-navbar-main-element {
    display: inline-flex;
    margin-right: 10px;
}

.rd-navbar-main-element:first-child {
    flex-grow: 1;
}

.suggestions-list {
    border: 1px solid #812337;
    border-radius: 4px;
    list-style: none;
    padding: 0;
    margin: 0;
    max-height: 200px;
    overflow-y: auto;
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    background: #fff;
    z-index: 1000;
}

.suggestions-list li {
    padding: 10px;
    cursor: pointer;
}

.suggestions-list li:hover {
    background-color: #f0f0f0;
}


.qe {
    border: 1px solid #812337;
    color: #812337;
}

.batn {
    height: 40px;
    background-color: green;
    color: white;
    margin-top: -10px;
    border-radius: 5px;
    border: 2px solid green;
    font-weight: 600;
}

.qe:hover {
    background-color: #812337;
    color: white;
}
</style>
