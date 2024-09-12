<template>
    <div class="container mt-5 blog-detail-container">
      <h1 v-if="blog.title">{{ blog.title }}</h1>
      <p v-html="blog.short_seo_desc"></p>
      <img v-if="blog.image" :src="getImageUrl(blog.image)" alt="Blog Image" class="img-fluid my-4">
      <p class="mt-3" v-html="blog.description"></p>
      <p v-if="!blog.title">Loading...</p> <!-- Display loading message while data is being fetched -->

      <!-- Latest Blogs Section -->
      <div class="latest-blogs mt-5">
        <h2>Latest Blogs</h2>
        <div class="row">
          <div class="col-md-4 mb-4" v-for="latestBlog in latestBlogs" :key="latestBlog.id">
            <a :href="getBlogUrl(latestBlog)" class="card-link">
              <div class="card">
                <img :src="getImageUrl(latestBlog.image)" class="card-img-top" alt="Latest Blog Image">
                <div class="card-body">
                  <h5 class="card-title">{{ latestBlog.title }}</h5>
                  <p class="card-text" v-html="latestBlog.short_seo_desc"></p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  </template>

  <script>
  import axios from 'axios';

  export default {
    props: ['id'],
    data() {
      return {
        blog: {},
        latestBlogs: [] // Data property for latest blogs
      };
    },
    mounted() {
      this.fetchBlogDetail();
    },
    methods: {
      fetchBlogDetail() {
        axios.get(`https://admin.mrfurnitureusa.com/api/blogs`)
          .then(response => {
            const blogs = response.data;
            this.blog = blogs.find(blog => blog.id === parseInt(this.id)); // Find the current blog
            this.latestBlogs = this.getLatestBlogs(blogs); // Get latest blogs from the list
          })
          .catch(error => {
            console.error('Error fetching blog detail:', error);
          });
      },
      getLatestBlogs(blogs) {
        // Assuming blogs is an array and you want the 3 most recent ones excluding the current blog
        return blogs
          .filter(blog => blog.id !== this.blog.id) // Exclude the current blog
          .sort((a, b) => new Date(b.created_at) - new Date(a.created_at)) // Sort by creation date descending
          .slice(0, 3); // Get the top 3 latest blogs
      },
      formatDate(date) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(date).toLocaleDateString(undefined, options);
      },
      getImageUrl(image) {
        return `https://admin.mrfurnitureusa.com/assets/images/blogs/${image}`;
      },
      getBlogUrl(blog) {
        return `https://admin.mrfurnitureusa.com/blog-details/${blog.id}`;
      }
    }
  };
  </script>

  <style scoped>
  .blog-detail-container {
    margin-top: 30px;
  }
  .latest-blogs {
    margin-top: 30px;
  }
  .latest-blogs .card {
    border: 1px solid #ddd;
    transition: transform 0.3s;
  }
  .latest-blogs .card:hover {
    transform: scale(1.05);
  }
  .latest-blogs .card-img-top {
    height: 180px;
    object-fit: cover;
  }
  .card-link {
    text-decoration: none;
    color: inherit;
  }
  </style>
