import axios from 'axios';

const restClient = axios.create({
    baseURL: 'https://api.yourapp.com',
    timeout: 10000,
});

// Interceptor to add Auth Token automatically
restClient.interceptors.request.use(async (config) => {
    // const token = await getToken(); // From storage/Redux - Implement getToken logic
    const token = null; // Placeholder for actual token retrieval
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export default restClient;
