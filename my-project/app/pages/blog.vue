<template>
    <div>
    <NavBav />
    <BlogArticleHeader />
    <BlogContentArea />
    <BlogRelatedPosts />
    <BlogAppFooter />


    </div>
</template>

<script setup>
import NavBav from '~/components/index/NavBav.vue';
import BlogArticleHeader from '~/components/ิblog/ArticleHeader.vue';
import BlogContentArea from '~/components/ิblog/ContentArea.vue';
import BlogRelatedPosts from '~/components/ิblog/RelatedPosts.vue';
import BlogAppFooter from '~/components/AppFooter.vue';
</script>