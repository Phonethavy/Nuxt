const API_BASE_URL = import.meta.env.NUXT_PUBLIC_API_URL || 'https://backend-motorbike-production.up.railway.app';

export const API_PATHS = {
BASE_URL: API_BASE_URL,
 // ✅ Stats
GET_FAGS: () => `${API_BASE_URL}/api/faqs`,
 // ✅ Function History (Admin)
 GET_ALL_FUNCTION_HISTORY: () => `${API_BASE_URL}/function/history`,
};

export default API_PATHS;