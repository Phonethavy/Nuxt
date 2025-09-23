<template>
  <div class="min-h-screen bg-white">
    <NavBar />
    <HeroSearch />
    <Categories />
    <BrandsRow />
    <ListingsGrid />
  </div>
</template>

<script setup>
import NavBar from '/components/NavBar.vue'
import HeroSearch from '/components/HeroSearch.vue'
import Categories from '/components/Categories.vue'
import BrandsRow from '/components/BrandsRow.vue'
import ListingsGrid from '/components/ListingsGrid.vue'
</script>
