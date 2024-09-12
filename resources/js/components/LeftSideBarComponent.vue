<template>
    <div class="d-flex w-100 justify-content-between align-items-center">
        <button class="navbar-toggler d-md-none mt-3" type="button" data-bs-toggle="offcanvas"
        data-bs-target="#offcanvasExample"
        aria-controls="offcanvasExample">
            <span class="navbar-toggler-icon"><i :class="iconClass"></i></span>
        </button>
    </div>
    <div class="fixed-left scroll border-end d-none d-md-block">
        <div class="left-side">
            <nav class="navbar navbar-expand-lg">
                <div class="container-fluid">
                    <!-- Button to toggle offcanvas -->
                    <div class="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul class="navbar-nav w-100 flex-column me-auto mb-2 mb-lg-0">
                            <li class="nav-items w-100 mb-2">
                                <router-link :to="'/my-profile'"
                                    :class="{ 'active-link': $route.path === '/my-profile' }" class="nav-link w-100 d-flex align-items-center"><i
                                        class="far fa-user fs-4 p-2" aria-hidden="true"></i>
                                    <span class="p-2">My Profile</span></router-link>
                            </li>
                            <li class="nav-items w-100 mb-2">
                                <router-link :to="'/my-orders'" :class="{ 'active-link': $route.path === '/my-orders' }"
                                    class="nav-link w-100 d-flex align-items-center">
                                    <i class="fa fa-shopping-cart fs-4 p-2" aria-hidden="true"></i>
                                    <span class="p-2">My Orders</span></router-link>
                            </li>
                            <li class="nav-items w-100 mb-2">
                                <router-link :to="'/my-favorites'"
                                    :class="{ 'active-link': $route.path === '/my-favorites' }" class="nav-link w-100 d-flex align-items-center">
                                    <i class="far fa-heart fs-4 p-2" aria-hidden="true"></i>
                                    <span class="p-2">Favorite Items</span></router-link>
                            </li>
                            <li class="nav-items w-100 mb-2" @click="logout" style="cursor: pointer">
                                <div class="nav-link w-100 d-flex align-items-center">
                                    <i class="fa-solid fa-arrow-right-from-bracket fs-4 p-2"></i>
                                    <span class="p-2">Logout</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </div>
    </div>
    <!-- offcansive -->
    <div class="offcanvas offcanvas-start" tabindex="-1" id="offcanvasExample" aria-labelledby="offcanvasExampleLabel">
        <div class="offcanvas-header">
            <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div class="offcanvas-body">
            <ul class="navbar-nav flex-column me-auto mb-2 mb-lg-0">
                <li class="nav-items">
                    <router-link :to="'/my-profile'" :class="{ 'active-link': $route.path === '/my-profile' }"
                        class="nav-link"><i class="far fa-user fs-3 p-2" aria-hidden="true"></i>
                        <span class="p-2">My Profile</span></router-link>
                </li>
                <li class="nav-items">
                    <router-link :to="'/my-orders'" :class="{ 'active-link': $route.path === '/my-orders' }"
                        class="nav-link">
                        <i class="fa fa-shopping-cart fs-3 p-2" aria-hidden="true"></i>
                        <span class="p-2">My Orders</span></router-link>
                </li>
                <li class="nav-items">
                    <router-link :to="'/my-favorites'" :class="{ 'active-link': $route.path === '/my-favorites' }"
                        class="nav-link">
                        <i class="far fa-heart fs-3 p-2" aria-hidden="true"></i>
                        <span class="p-2">My Favorites</span></router-link>
                </li>
                <li class="nav-items" @click="logout" style="cursor: pointer">
                    <div class="nav-link">
                        <i class="fa-solid fa-arrow-right-from-bracket fs-3 p-2"></i>
                        <span class="p-2">Logout</span>
                    </div>
                </li>
            </ul>
        </div>
    </div>
</template>

<script>
import { defineComponent } from "vue";

import { toast } from "vue3-toastify";
import "vue3-toastify/dist/index.css";
import axios from "axios";
export default defineComponent({
    data: () => ({
        isCollapsed: true,
        offcanvas: null,
    }),
    computed: {
        iconClass() {
            return this.isCollapsed ? "fa fa-bars border p-2" : "fa fa-times border p-2";
        },
    },
    // mounted() {
    //     // Initialize offcanvas
    //     this.offcanvas = new bootstrap.Offcanvas(
    //         document.getElementById("offcanvasExample")
    //     );
    // },
    methods: {
        // toggleOffcanvas() {
        //     if (this.isCollapsed) {
        //         // If offcanvas is collapsed, show it
        //         this.offcanvas.show();
        //     } else {
        //         // If offcanvas is expanded, hide it
        //         this.offcanvas.hide();
        //     }
        //     // Toggle the collapsed state
        //     this.isCollapsed = !this.isCollapsed;
        // },
        async logout() {
            try {
                const token = localStorage.getItem("authToken");
                if (!token) {
                    // If there's no token, the user is not authenticated
                    toast.error("You are not authenticated.");
                    return;
                }
                await axios.post(
                    "https://admin.mrfurnitureusa.com/api/logout",
                    {},
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );
                localStorage.removeItem("authToken");
                localStorage.removeItem("user");
                localStorage.removeItem("profilePic");

                // Show a success message
                toast.success("Logged Out Successfully", {
        duration: 1000
    });
                this.loggedIn = false;
                setTimeout(() => {
        window.location.href = '/';
    }, 1000);
            } catch (error) {
                // Handle any errors that occur during the logout process
                let errorMessage =
                    error.response && error.response.data && error.response.data.message
                        ? error.response.data.message
                        : error.message;
                toast.error("Logout Failed: " + errorMessage);
            }
        },
    },
});
</script>

<style>
.left-side {
    height: 200%;
    overflow-y: auto;
}

.fixed-left {
    position: sticky;
    top: 0;
    height: 100vh;
    overflow-y: auto;
}

.nav-link:hover {
    background-color: #A61B38;
    border-radius: 4px;
}

.nav-link:hover span,
.nav-link:hover i {
    color: #fff !important;
}

.active-link {
    background-color: #A61B38;
    color: #fff !important;
    border-radius: 4px;
}

.active-link span,
.active-link i {
    color: #fff !important;
}

@media (max-width: 767.98px) {
    .fixed-left {
        display: none;
    }
}
</style>
