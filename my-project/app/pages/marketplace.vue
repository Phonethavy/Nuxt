<template>
    <NavBav />

    <div class="bg-gray-50 min-h-screen">
        <div class="container mx-auto px-4 py-8">

            <h1 class="text-3xl font-bold text-gray-900 mb-6 border-l-4 border-orange-500 pl-3">
                ค้นหารถถูกใจ | ซื้อ-ขาย มอเตอร์ไซค์
            </h1>

            <div class="grid grid-cols-1 lg:grid-cols-5 xl:grid-cols-5 gap-6">

                <div class="lg:col-span-1">
                    <MarketplaceSidebarFilter />
                </div>

                <div class="lg:col-span-4">
                    <div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">

                        <MarketplaceProductCard v-for="i in 10" :key="i" :product="getMockProduct(i)" />


                    </div>

                    <div class="flex justify-center mt-12">
                        <button
                            class="px-6 py-3 bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-800 transition">
                            ดูสินค้าเพิ่มเติม
                        </button>
                    </div>
                </div>
            </div>

        </div>
    </div>
    <AppFooter />
</template>

<script setup>
// ต้องทำการ Import SidebarFilter ที่นี่
import NavBav from '~/components/index/NavBav.vue';
import MarketplaceSidebarFilter from '~/components/Marketplace/SidebarFilter.vue';
import MarketplaceProductCard from '~/components/Marketplace/ProductCard.vue';
import AppFooter from '~/components/AppFooter.vue';

// ... (ส่วน getMockProduct() เหมือนเดิม)
const getMockProduct = (index) => ({
    id: index,
    title: index % 3 === 0 ? 'Honda PCX 160 ABS' : 'Yamaha X-MAX 300',
    price: index % 3 === 0 ? '89,000' : '159,000',
    monthly: index % 3 === 0 ? '3,335' : '5,900',
    isVip: index % 2 === 0,
    location: 'กรุงเทพมหานคร - บางแค',
    year: 'ปี 2024',
});
</script>