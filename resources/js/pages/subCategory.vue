<template>
    <div class="container">
      <div class="container py-md-4 py-2">
        <nav aria-label="breadcrumb">
          <ol class="breadcrumb">
            <li class="breadcrumb-item h5">
              <router-link :to="'/'" class="ACE-text-color-4 text-dark">Home</router-link>
            </li>
            <li class="breadcrumb-item active h5" aria-current="page">
              {{ capitaliazeFirstLetter($route.params.mainCategoryName) }}
            </li>
          </ol>
        </nav>
        <hr>
      </div>
      <div>
        <h3 class="mx-2">{{ capitaliazeFirstLetter($route.params.mainCategoryName) }}</h3>
      </div>
      <div class="d-flex flex-wrap mb-5" v-if="subCategories.length">
        <div class="col-md-3 px-2 col-sm-6 col-12 text-center" v-for="category in subCategories" :key="category.id">
          <div class="border mb-3 shadow-sm">
            <router-link class="text-dark text-decoration-none" :to="`/product-listing/${$route.params.id}/${$route.params.mainCategoryName}/${category.id}/${slugify(category.cat_name)}`">
              <div class="image-box">
                <a class="d-flex justify-content-center h-100">
                  <img class="px-4 w-100" :src="'https://admin.mrfurnitureusa.com/assets/images/category/' + category.cat_image" alt="" style="mix-blend-mode: multiply;" />
                </a>
              </div>
              <p class="mt-3" style="cursor: pointer;">{{ category.cat_name }}</p>
            </router-link>
          </div>
        </div>
      </div>
      <div v-else class="text-center py-5 my-4">
        <a-empty>
          <template #description>
            <div>
              No Sub Categories Found
            </div>
          </template>
        </a-empty>
      </div>
      <div v-if="parentCategoryDesc" class="justify-content-center w-100">
        <p v-html="(parentCategoryDesc)"></p>
      </div>
    </div>
  </template>

  <script>
  import axios from "axios";

  export default {
    data() {
      return {
        subCategories: [],
        parentCategoryDesc: '',
      };
    },
    created() {
      this.fetchCategoryDetails();
    },
    watch: {
      $route(to, from) {
        if (to.params.id !== from.params.id) {
          this.fetchCategoryDetails();
        }
      }
    },
    methods: {
      capitaliazeFirstLetter(name) {
        return name
          .split("-")
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" ");
      },
      fetchCategoryDetails() {
        const categoryId = this.$route.params.id;
        axios
          .get("https://admin.mrfurnitureusa.com/api/subcategories/" + categoryId)
          .then((response) => {
            this.subCategories = response.data.subCategories;
            this.parentCategoryDesc = response.data.parentCategory.cat_desc;
          })
          .catch((error) => {
            console.error("Error fetching category details:", error);
          });
      },
      slugify(text) {
        return text
          .toString()
          .toLowerCase()
          .trim()
          .replace(/&/g, "-and")
          .replace(/[\s\W-]+/g, "-")
          .replace(/^-+|-+$/g, "");
      },
    },
  };
  </script>


<style scoped>
.card:hover {
    box-shadow: 0px 2px 20px 0px rgba(128, 128, 128, 0.479);
    transition: all ease-in-out 0.5s;
}

.card-text {
    color: #812337;
    position: absolute;
    bottom: 10px;
    left: 40%;
    font-size: 30px;
    text-align: center;
}

.card-text1 {
    color: #812337;
    bottom: -10px;
    font-size: 20px;
    text-align: center;
}

.card-img-top1 {
    height: 200px;
    width: 250px;
    padding-top: 10px;
    padding-left: 50px;
}
</style>
