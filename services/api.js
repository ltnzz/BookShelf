import Constants from "expo-constants";

const BASE_URL = Constants.expoConfig.extra.BASE_API_URL;

export const apiFetch = async (endpoint) => {
    try {
        const res = await fetch(`${BASE_URL}${endpoint}`);

        if (!res.ok) {
            throw new Error("API error");
        }

        return await res.json();
    } catch (err) {
        throw err;
    }
};
