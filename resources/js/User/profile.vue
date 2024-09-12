<template>
    <div class="container">
        <div class="row">
            <div class="col-md-3">
                <left-side-component></left-side-component>
            </div>
            <div class="col-md-9 px-0">
                <form @submit.prevent="updateProfile" class="card my-2 shadow border">
                    <div class="card-body">
                        <div class="h3 p-2">Personal Informations</div>
                        <hr>
                        <div class="bg-tertiary p-2" v-if="user">
                            <div class="d-flex align-items-start">
                                <div class="d-flex flex-column align-items-center">
                                    <img :src="profilePic.includes('remove') ? (user?.image ? user?.image : 'https://admin.mrfurnitureusa.com/assets/images/images-removebg-preview.png') : profilePic"
                                        class="img-fluid rounded-circle border" style="height: 100px;width:100px"
                                        alt="" />
                                    <div class="mt-3">
                                        <a-button html-type="button" type="primary" @click="$refs.fileInput.click()"><i class="fa fa-upload me-1" aria-hidden="true"></i> Upload New</a-button>
                                        <!-- <label for="fileInput" class="color-btn mt-3">Upload New</label> -->
                                        <input id="fileInput" ref="fileInput" type="file" style="display: none" accept="image/*"
                                            @change="uploadImage" />
                                    </div>
                                </div>
                                <div class="p-2 d-flex flex-column">
                                    <span class="fw-medium"><i class="fa fa-fw fa-user" aria-hidden="true"></i> {{ user?.first_name }} {{ user?.last_name }}</span>
                                    <span><i class="fa fa-fw fa-envelope" aria-hidden="true"></i> {{ user?.email }}</span>
                                    <span><i class="fa fa-fw fa-phone" aria-hidden="true"></i> {{ user?.phone_number ?? 'NA' }}</span>
                                    <div class="d-flex align-items-center">
                                        <div class="me-1">
                                            <i class="fa fa-fw fa-map-marker-alt" aria-hidden="true"></i>
                                        </div>
                                        <div>
                                            <span>{{ user?.country }}, {{ user?.state }}, {{ user?.city }}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <hr />
                            <div class="bg-tertiary border p-2">
                                <form class="row mb-2">
                                    <div class="col-md-6">
                                        <!-- {{ user }} -->
                                        <label for="first_name" class="form-label">First Name </label>
                                        <a-input type="text" name="first_name" size="large"
                                            v-model:value="user.first_name" :placeholder="user.first_name" />
                                    </div>
                                    <div class="col-md-6">
                                        <label for="last_name" class="form-label">Last Name</label>
                                        <a-input type="text" name="last_name" size="large"
                                            v-model:value="user.last_name" :placeholder="user.last_name" />
                                    </div>
                                </form>
                            </div>
                        </div>
                        <div class="px-2">
                            <div class="h4 mt-3">Contact Informations</div>
                            <hr>
                            <div class="bg-tertiary border p-2">
                                <form class="row mb-2">
                                    <div class="col-md-6 mt-2">
                                        <label for="phone_number" class="form-label">Phone Number </label>
                                        <a-input type="number" name="phone_number" size="large" v-model:value="user.phone_number" />
                                    </div>
                                    <div class="col-md-6 mt-2">
                                        <label for="email" class="form-label">Email Address <i class="fa fa-info-circle"
                                                title="Email cannot be update" aria-hidden="true"></i></label>
                                        <a-input disabled type="email" name="email" size="large"
                                            v-model:value="user.email" :placeholder="user.email" />
                                    </div>
                                    <div class="mb-3">
                                        <label for="country" class="form-label">Country <span
                                                class="text-danger">*</span></label>
                                        <a-select @search="handleSearch" show-search class="w-100"
                                            placeholder="Select Country" v-model:value="user.country"
                                            @change="fetchStates">
                                            <a-select-option v-for="country in countries" :key="country.name"
                                                :value="country.name">
                                                {{ country.name }}
                                            </a-select-option>
                                        </a-select>
                                    </div>
                                    <div class="mb-3">
                                        <label for="State" class="form-label">State <span
                                                class="text-danger">*</span></label>
                                        <a-select show-search name="state" class="w-100 rounded-0"
                                            v-model:value="user.state" @change="fetchCities">
                                            <a-select-option v-for="state in states" :key="state.name"
                                                :value="state.name">
                                                {{ state.name }}
                                            </a-select-option>
                                        </a-select>
                                    </div>
                                    <div class="mb-3">
                                        <label for=" City" class="form-label">City <span
                                                class="text-danger">*</span></label>
                                        <a-select show-search name="city" class="w-100 rounded-0"
                                            v-model:value="user.city">
                                            <a-select-option v-for="city in cities" :key="city.name" :value="city.name">
                                                {{ city.name }}
                                            </a-select-option>
                                        </a-select>
                                    </div>
                                </form>
                            </div>
                            <div class="float-end my-3">
                                <a-button size="large" html-type="submit" :loading="processing" type="primary">Update
                                    Profile</a-button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>
<script>
import { toast } from "vue3-toastify";
import "vue3-toastify/dist/index.css";
export default {
    data() {
        return {
            user: "",
            profilePic: "",
            token: localStorage.getItem('authToken'),
            processing: false,
            countries: [],
            states: [],
            cities: []
        };
    },
    mounted() {
        const user = JSON.parse(localStorage.getItem("user"));
        if (user) {
            this.user = user;
        }
        this.fetchCountries();
    },
    created() {
        this.user = JSON.parse(localStorage.getItem("user")) || {
            email: "Email",
            first_name: "userName",
        };
        this.profilePic =
            localStorage.getItem("profilePic") || "https://admin.mrfurnitureusa.com/assets/images/images-removebg-preview.png";
    },
    methods: {
        fetchCountries() {
            axios
                .get("https://admin.mrfurnitureusa.com/api/country")
                .then((response) => {
                    this.countries = response.data;
                })
                .catch((error) => {
                    console.log(error);
                });
        },
        fetchStates() {
            console.log("Selected country ID:", this.user.country);
            const selectedCountry = this.countries.find(
                (country) => country.name === this.user.country
            );

            if (selectedCountry && selectedCountry.states) {
                this.states = selectedCountry.states;
            } else {
                this.states = [];
            }
        },
        fetchCities() {
            if (this.user.state) {
                axios
                    .get(`https://admin.mrfurnitureusa.com/api/states/${this.user.country}/${this.user.state}/cities`)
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
        uploadImage(event) {
            const file = event.target.files[0];
            this.profilePic = URL.createObjectURL(file);
            const formData = new FormData();
            formData.append("image", file);

            axios
                .post("https://admin.mrfurnitureusa.com/api/upload-image", formData, {
                    headers: {
                        "Content-Type": "multipart/form-data",
                        Authorization: `Bearer ${this.token}`
                    },
                })
                .then((response) => {
                    toast.success("Image uploaded successfully!");
                    localStorage.setItem('user', JSON.stringify(response.data.user))
                })
                .catch((error) => {
                    console.error(error);
                    toast.error("Failed to upload image.");
                });
        },
        updateProfile() {
            this.processing = true;
            axios.post('https://admin.mrfurnitureusa.com/api/update-profile', this.user, {
                headers: {
                    Authorization: `Bearer ${this.token}`
                },
            }).then((response) => {
                if (response.data.status == 200) {
                    toast.success(response.data.message);
                    this.user = response.data.user;
                    localStorage.setItem("user", JSON.stringify(this.user));
                    this.emitter.emit('profileUpdated');
                } else {
                    toast.error(response.data.message);
                }
            }).catch((err) => {
                console.log(err);
            }).finally(() => {
                this.processing = false;
            })
        },
    },
};
</script>
<style scoped>
.bg-tertiary {
    background-color: #fcfcfc;
}

input:focus {
    box-shadow: none;
}
</style>
