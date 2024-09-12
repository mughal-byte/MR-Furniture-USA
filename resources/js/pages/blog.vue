<template>
    <div class="container blog-container">
      <div class="header-background">
        <img src="https://admin.mrfurnitureusa.com/assets/images/blog (1).jpg" alt="" height="450px" width="100%">
      </div>
      <div class="row mt-4">
        <div class="col-md-4 mb-4 mt-2" v-for="blog in blogs" :key="blog.id">
          <div class="card blog-card">
            <router-link :to="{ name: 'blog-details', params: { id: blog.id } }" style="text-decoration: none;">
            <img :src="getImageUrl(blog.image)" class="card-img-top" alt="Blog Image">
            <div class="card-body">
              <h5 class="card-title text-dark">{{ blog.title }}</h5>
              <p class="card-text text-dark" v-html="blog.description ? (blog.description.length > 200 ? blog.description.substring(0, 200) + '...' : blog.description) : ''"></p>

              <div class="blog-meta">
                <small class="text-muted"><i class="fas fa-calendar-alt"></i> {{ formatDate(blog.created_at) }}</small>
                <small class="text-muted"><i class="fas fa-user"></i> {{ blog.get_user.first_name }}</small>
              </div>
              <span class="btn mt-2 text-light" style="background-color: #812337;"> Read More</span>
            </div>


        </router-link>
          </div>
        </div>
      </div>
    </div>
  </template>

  <script>
  import axios from 'axios';

  export default {
    data() {
      return {
        blogs: []
      };
    },
    mounted() {
      this.fetchBlogs();
    },
    methods: {
      fetchBlogs() {
        axios.get('https://admin.mrfurnitureusa.com/api/blogs')
          .then(response => {
            this.blogs = response.data;
          })
          .catch(error => {
            console.error('Error fetching blogs:', error);
          });
      },
      formatDate(date) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(date).toLocaleDateString(undefined, options);
      },
      getImageUrl(image) {
        return `https://admin.mrfurnitureusa.com/assets/images/blogs/${image}`;
      }
    }
  };
  </script>

  <style scoped>

  .blog-container {
    margin-top: 30px;
  }
  .blog-card {
    border: 1px solid #ddd;
    border-radius: 5px;
    overflow: hidden;
  }
  .blog-card img {
    height: 200px;
    object-fit: cover;
  }
  .blog-meta {
    display: flex;
    justify-content: space-between;
    margin-top: 10px;
  }
  </style>
