<template>
    <NavBav />

    <div class="bg-gray-50 min-h-screen py-16">
        <div class="container mx-auto px-4">

            <PricingHeader />

            <div class="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 items-end">

                <PricingCard tier="เริ่มต้น (Basic)" price="ฟรี" description="สำหรับผู้ขายที่ต้องการลงประกาศอย่างง่าย"
                    :features="['ลงประกาศ 1 คัน', 'มีรูปภาพ 10 รูป', 'ไม่ติดป้ายพิเศษ', 'จำกัดระยะเวลา 30 วัน']"
                    buttonText="ลงทะเบียนฟรี" isRecommended="false" />

                <PricingCard tier="แนะนำ (Standard)" price="990" unit="บาท / ครั้ง"
                    description="แพ็กเกจยอดนิยม เพิ่มโอกาสในการขายรถของคุณ"
                    :features="['ลงประกาศ 3 คัน', 'มีรูปภาพ 20 รูป', 'ติดป้าย ' + 'ขายด่วน', 'ระยะเวลา 90 วัน', 'ได้รับการโปรโมท 1 ครั้ง']"
                    buttonText="เลือกแพ็กเกจนี้" isRecommended="true" />

                <PricingCard tier="พรีเมียม (Premium)" price="1,990" unit="บาท / ครั้ง"
                    description="ทางเลือกที่ดีที่สุด เพื่อให้รถของคุณโดดเด่นกว่าใคร"
                    :features="['ลงประกาศไม่จำกัด', 'รูปภาพไม่จำกัด', 'ติดป้าย ' + 'สุดพรีเมียม', 'ประกาศถาวร', 'โปรโมททุกสัปดาห์', 'บริการตรวจสภาพรถฟรี']"
                    buttonText="อัปเกรดเป็นพรีเมียม" isRecommended="false" />

            </div>

            <p class="text-center text-sm text-gray-500 mt-12">
                * ราคาทั้งหมดเป็นราคารวมภาษีมูลค่าเพิ่มแล้ว
            </p>

        </div>
    </div>
    <AppFooter />
</template>

<script setup>
import NavBav from '~/components/index/NavBav.vue';
import PricingHeader from '~/components/Pricing/Header.vue';
import PricingCard from '~/components/Pricing/Card.vue';
import AppFooter from '~/components/AppFooter.vue';

// ข้อมูลแพ็กเกจถูกส่งผ่าน props ไปยัง PricingCard
</script>