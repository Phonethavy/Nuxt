<template>
  <div class="bg-gray-50 min-h-screen">
    <div class="container mx-auto px-4 py-8">

      <div class="text-sm text-gray-500 mb-6">
        <NuxtLink to="/marketplace" class="hover:text-orange-600 transition">
          <span class="mr-1">←</span> กลับไปหน้าค้นหา
        </NuxtLink>
        / Honda PCX 160 ABS
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div class="lg:col-span-2 space-y-8">
          
          <DetailPageGallery />
          
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            
            <div class="bg-blue-700 text-white p-4 rounded-lg shadow-md">
                <p class="font-bold text-lg">ตรวจสอบ 274 จุดแล้ว</p>
                <p class="text-sm opacity-90">โดยผู้เชี่ยวชาญ Roddonjai</p>
            </div>
            
            <div class="bg-orange-500 text-white p-4 rounded-lg shadow-md">
                <p class="font-bold text-lg">รับประกัน 6 เดือน</p>
                <p class="text-sm opacity-90">เครื่องยนต์และเกียร์</p>
            </div>
            
            <div class="bg-green-600 text-white p-4 rounded-lg shadow-md">
                <p class="font-bold text-lg">เอกสารครบ พร้อมโอน</p>
                <p class="text-sm opacity-90">ดำเนินการรวดเร็ว</p>
            </div>
          </div>
          
          <DetailPageFeaturesTable />
          
        </div>
        
        <div class="lg:col-span-1 sticky top-8 h-fit">
          <DetailPageInfoSidebar />
        </div>
        
      </div>
      
    </div>
  </div>
    <DetailAppFooter />
</template>

<script setup>
import DetailPageGallery from '~/components/DetailPage/Gallery.vue';
import DetailPageInfoSidebar from '~/components/DetailPage/InfoSidebar.vue';
import DetailPageFeaturesTable from '~/components/DetailPage/FeaturesTable.vue';
import DetailAppFooter from '~/components/AppFooter.vue';
</script>