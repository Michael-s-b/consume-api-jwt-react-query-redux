import axios from "axios";
import { store } from "../store/store";
const axiosInstance = axios.create({
	baseURL: "https://dummyjson.com/",
	// withCredentials: true // backend mal configurado, ocorre problema de cors
});
axiosInstance.interceptors.request.use((config) => {
	config.headers.Authorization = store.getState().auth.accessToken;
	return config;
});
export default axiosInstance;
