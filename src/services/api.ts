import axios from "axios";

export const api = axios.create({
    baseURL: "https://api.senaisuico.com.br/v1",
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
    },
});

api.interceptors.request.use(
    (config) => {
        // const token = await AsyncStorage.getItem("@token");
        // if (token) config.headers.Authorization = `Bearer ${token}`;
        return config;
    },
    (error) => Promise.reject(error)
);

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            console.warn("Sessão expirada");
        }
        return Promise.reject(error);
    }
);