const CONFIG = {
    API_BASE_URL: 'http://localhost:5000/api',
    PAGE_SIZE: 10
};

if (typeof window !== 'undefined') {
    window.CONFIG = CONFIG;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CONFIG };
}
