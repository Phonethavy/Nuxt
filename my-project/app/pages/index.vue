<template>
  <div class="min-h-screen bg-white">
    <NavBav />
    <HeroSearch />
    <Categories />
    <BrandsRow />
    <ListingsGrid />
    <AppFooter />
  </div>
</template>

<script setup>
import NavBav from '~/components/index/NavBav.vue';
import HeroSearch from '~/components/index/HeroSearch.vue';
import Categories from '~/components/index/Categories.vue';
import BrandsRow from '~/components/index/BrandsRow.vue';
import ListingsGrid from '~/components/index/ListingsGrid.vue';
import AppFooter from '~/components/AppFooter.vue';
</script>