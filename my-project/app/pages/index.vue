<template>
  <div class="min-h-screen bg-white">
    <NavBav />
    <HeroSearch />
    <Categories />
    <BrandsRow />
    <ListingsGrid />
  </div>
</template>

<script setup>
import NavBav from '~/components/NavBav.vue';
import HeroSearch from '~/components/HeroSearch.vue';
import Categories from '~/components/Categories.vue';
import BrandsRow from '~/components/BrandsRow.vue';
import ListingsGrid from '~/components/ListingsGrid.vue';
</script>