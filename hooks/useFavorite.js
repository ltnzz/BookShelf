import { useContext } from "react";
import { FavoriteContext } from "../context/favorite.context";

export const useFavorite = () => {
    return useContext(FavoriteContext);
}