import { apiFetch } from "./api";

export const getAllShows = () => {
    return apiFetch("/shows");
};

export const searchShows = (query) => {
    return apiFetch(`/search/shows?q=${query}`);
};

export const getShowDetail = (id) => {
    return apiFetch(`/shows/${id}`);
};

export const getCast = (id) => {
    return apiFetch(`/shows/${id}/cast`);
}
