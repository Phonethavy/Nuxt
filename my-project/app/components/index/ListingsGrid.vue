<template>
  <section class="max-w-6xl mx-auto mt-12 px-4 mb-20">
    <div class="flex items-center justify-between mb-6">
      <h4 class="text-xl font-semibold">รถมอเตอร์ไซค์มือสองมาใหม่</h4>
      <a class="text-sm text-gray-500">ดูทั้งหมด →</a>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
      <NuxtLink
        v-for="item in items.slice(0, 4)"
        :key="item.id"
        :to="`/product/${item.id}`"
        class="block"
      >
        <ListingCard v-bind="item" />
      </NuxtLink>
    </div>
  </section>
</template>

<script setup>
import ListingCard from './ListingCard.vue'

const items = [
  {
    id: 539730,
    title: 'Triumph SpeedTwin1200 MY2022 Euro5',
    location: 'กรุงเทพมหานคร - คลองตัน',
    price: '7,500,000 ฿',
    tagPrice: '369,000 ฿',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-6BSQ5ddMxZlKGRzbwZvjIBnLPw4N-Y3qqQ&s'
  },
  {
    id: 539731,
    title: 'Harley Davidson Sportster S ปี2022',
    location: 'กรุงเทพมหานคร - คลองตัน',
    price: '399,000 ฿',
    tagPrice: '7,500 ฿',
    img: 'https://d2bywgumb0o70j.cloudfront.net/2022/01/07/8cc95bf028989b786164ae6e281ac43c_d0bd59bd6e322342.jpg'
  },
  {
    id: 539732,
    title: 'HD Fatbob114 ปี2023',
    location: 'กรุงเทพมหานคร - ดินแดง',
    price: '759,000 ฿',
    tagPrice: 'n/a',
    img: 'https://space-cdn.smokybike.com/smokybike.com-prod/listings/539730/conversions/1000059853-large.jpg'
  },
  {
    id: 539733,
    title: 'Keeway GT270 ABS ปี2022',
    location: 'กรุงเทพมหานคร - บางกะปิ',
    price: '47,900 ฿',
    tagPrice: 'n/a',
    img: 'https://space-cdn.smokybike.com/smokybike.com-prod/listings/266417/conversions/79900-All-NEW-Keeway-GT270-ABS-%E0%B8%9B%E0%B8%B52022-%E0%B9%82%E0%B8%89%E0%B8%A1%E0%B9%83%E0%B8%AB%E0%B8%A1%E0%B9%88%E0%B8%A5%E0%B9%88%E0%B8%B2%E0%B8%AA%E0%B8%B8%E0%B8%94-%E0%B9%80%E0%B8%AD%E0%B8%81%E0%B8%AA%E0%B8%B2%E0%B8%A3%E0%B8%84%E0%B8%A3%E0%B8%9A%E0%B8%9E%E0%B8%A3%E0%B9%89%E0%B8%AD%E0%B8%A1%E0%B9%82%E0%B8%AD%E0%B8%99-large.jpg'
  }
]
</script>