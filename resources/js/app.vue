<template>
    <div>
        <a-config-provider :theme="{
            token: {
                colorPrimary: '#A61b38',
                borderRadius: `4px`,
            },
        }">
        </a-config-provider>
        <header-component></header-component>

        <router-view></router-view>

        <footer-component v-if="!hideFooter"></footer-component>
    </div>
</template>
<script>
export default {
    computed: {
        hideFooter() {
            return this.$route.meta.hideFooter || false;
        },
    },
    mounted() {
        setTimeout(() => {
            this.fetchSeoDetail();
        }, 1000);
        this.$watch(() => this.$route,
            () => {
                setTimeout(() => {
                    this.fetchSeoDetail();
                }, 200);
            })
    },
    methods: {
        fetchSeoDetail() {
            const url = window.location.protocol + '' + '//' + window.location.host + '' + this.$route.fullPath;
            axios.post('https://admin.mrfurnitureusa.com/api/fetch-seo-detail', {
                url_path: url
            }).then(res => {
                const seoObject = res.data.object;
                let title = document.getElementById('meta_title');
                let keywords = document.getElementById('meta_keywords');
                let description = document.getElementById('meta_description');
                title.innerText = seoObject.title;
                keywords.setAttribute('content', seoObject.keywords);
                description.setAttribute('content', seoObject.desc);
            }).catch(err => {
                console.log(err);
            })
        }
    },
};
</script>
<style></style>


