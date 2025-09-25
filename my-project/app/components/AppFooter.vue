<template>
  <footer class="bg-gray-900 text-gray-300 mt-16 pt-12 pb-6">
    <div class="container mx-auto px-6 grid grid-cols-2 md:grid-cols-5 gap-10">
      
      <div class="col-span-2 md:col-span-2 space-y-4">
        <NuxtLink to="/" class="flex items-center space-x-2">
          <span class="text-3xl font-extrabold text-white">Roddonjai</span>
          <span class="text-xs font-semibold text-orange-500">เพื่อนรู้ใจรถมือสอง</span>
        </NuxtLink>
        <p class="text-sm text-gray-400 mt-3">
          Roddonjai เป็นแพลตฟอร์มซื้อขายรถยนต์ ที่ให้ความสำคัญทั้งด้านคุณภาพและราคา.
        </p>
        
        <ul class="space-y-3 text-sm pt-4">
          <li class="flex items-center">
            <svg class="w-5 h-5 mr-3 text-orange-400" fill="currentColor" viewBox="0 0 20 20"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884zM18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path></svg>
            <a href="mailto:info@roddonjai.com" class="hover:text-white transition">info@roddonjai.com</a>
          </li>
          <li class="flex items-center">
            <svg class="w-5 h-5 mr-3 text-orange-400" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h14a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V3zm2 2h12v10H4V5z"></path></svg>
            <span>02-XXX-XXXX</span>
          </li>
        </ul>
      </div>

      <div>
        <h4 class="text-xl font-bold text-white mb-5 border-b border-gray-700 pb-2">บริการของเรา</h4>
        <ul class="space-y-3 text-sm">
          <li><NuxtLink to="/marketplace" class="hover:text-orange-400 transition">ซื้อ - ขายรถยนต์</NuxtLink></li>
          <li><NuxtLink to="/marketplace" class="hover:text-orange-400 transition">ซื้อ - ขายมอเตอร์ไซค์</NuxtLink></li>
          <li><NuxtLink to="/car-inspection" class="hover:text-orange-400 transition">ตรวจสอบ 274 จุด</NuxtLink></li>
          <li><NuxtLink to="/pricing" class="hover:text-orange-400 transition">แพ็กเกจลงขาย</NuxtLink></li>
        </ul>
      </div>

      <div>
        <h4 class="text-xl font-bold text-white mb-5 border-b border-gray-700 pb-2">ข้อมูลบริษัท</h4>
        <ul class="space-y-3 text-sm">
          <li><NuxtLink to="/about" class="hover:text-orange-400 transition">เกี่ยวกับ Roddonjai</NuxtLink></li>
          <li><NuxtLink to="/contact" class="hover:text-orange-400 transition">ติดต่อเรา</NuxtLink></li>
          <li><NuxtLink to="/terms" class="hover:text-orange-400 transition">ข้อกำหนดและเงื่อนไข</NuxtLink></li>
          <li><NuxtLink to="/privacy" class="hover:text-orange-400 transition">นโยบายความเป็นส่วนตัว</NuxtLink></li>
        </ul>
      </div>

      <div>
        <h4 class="text-xl font-bold text-white mb-5 border-b border-gray-700 pb-2">ติดตามเรา</h4>
        <div class="flex space-x-4 mb-6">
          <a href="#" target="_blank" class="w-9 h-9 flex items-center justify-center rounded-full bg-gray-700 hover:bg-orange-500 transition-colors duration-300">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.015 4.85.071 1.17.067 1.765.253 2.193.424.423.176.786.417 1.13.76.344.344.585.707.76 1.13.17.428.356 1.023.424 2.193.056 1.266.071 1.646.071 4.85s-.015 3.584-.071 4.85c-.067 1.17-.253 1.765-.424 2.193-.176.423-.417.786-.76 1.13-.344.344-.707.585-1.13.76-.428.17-1.023.356-2.193.424-1.266.056-1.646.071-4.85.071s-3.584-.015-4.85-.071c-1.17-.067-1.765-.253-2.193-.424-.423-.176-.786-.417-1.13-.76-.344-.344-.585-.707-.76-1.13-.17-.428-.356-1.023-.424-2.193-.056-1.266-.071-1.646-.071-4.85s.015-3.584.071-4.85c.067-1.17.253-1.765.424-2.193.176-.423.417-.786.76-1.13.344-.344.707-.585 1.13-.76.428-.17 1.023-.356 2.193-.424C8.416 2.178 8.796 2.163 12 2.163zm0 3.868c-2.43 0-2.736.01-3.692.053-.94.043-1.428.212-1.714.326-.282.112-.495.26-.69.455-.195.195-.343.408-.455.69-.114.286-.283.774-.326 1.714-.043.956-.053 1.262-.053 3.692s.01 2.736.053 3.692c.043.94.212 1.428.326 1.714.112.282.26.495.455.69.195.195.408.343.69.455.286.114.774.283 1.714.326.956.043 1.262.053 3.692.053s2.736-.01 3.692-.053c.94-.043 1.428-.212 1.714-.326.282-.112.495-.26.69-.455.195-.195.343-.408.455-.69.114-.286.283-.774.326-1.714.043-.956.053-1.262.053-3.692s-.01-2.736-.053-3.692c-.043-.94-.212-1.428-.326-1.714-.112-.282-.26-.495-.455-.69-.195-.195-.408-.343-.69-.455-.286-.114-.774-.283-1.714-.326-.956-.043-1.262-.053-3.692-.053zm0 2.272c2.15 0 3.89 1.74 3.89 3.89s-1.74 3.89-3.89 3.89-3.89-1.74-3.89-3.89 1.74-3.89 3.89-3.89zm0 2.272c.983 0 1.782.799 1.782 1.782s-.799 1.782-1.782 1.782-1.782-.799-1.782-1.782.799-1.782 1.782-1.782zm4.332-2.903c0-.498-.404-.902-.902-.902s-.902.404-.902.902.404.902.902.902.902-.404.902-.902z"/></svg>
          </a>
          <a href="#" target="_blank" class="w-9 h-9 flex items-center justify-center rounded-full bg-gray-700 hover:bg-orange-500 transition-colors duration-300">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm2.5 13.5h-5c-.828 0-1.5-.672-1.5-1.5V10c0-.828.672-1.5 1.5-1.5h5c.828 0 1.5.672 1.5 1.5v2c0 .828-.672 1.5-1.5 1.5zm-5-3.5h5V10h-5v2zm8.5 2.5c0 .276-.224.5-.5.5s-.5-.224-.5-.5v-4c0-.276.224-.5.5-.5s.5.224.5.5v4z"/></svg>
          </a>
          <a href="#" target="_blank" class="w-9 h-9 flex items-center justify-center rounded-full bg-gray-700 hover:bg-orange-500 transition-colors duration-300">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.5 12.5L10 16V8l6.5 4.5z"/></svg>
          </a>
        </div>
      </div>

    </div>
    
    <div class="container mx-auto px-6 mt-8 pt-6 border-t border-gray-700">
        <div class="flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500">
            <p>&copy; 2025 Roddonjai. All rights reserved.</p>
            <p class="mt-2 sm:mt-0">
                พัฒนาโดย <a href="#" class="hover:text-orange-400">NextGenDev Studio</a>
            </p>
        </div>
    </div>
  </footer>
</template>