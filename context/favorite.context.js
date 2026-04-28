import React, { createContext, useReducer, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const FavoriteContext = createContext();

const favoriteReducer = (state, action) => {
	switch (action.type) {
		case "SET_FAVORITES":
			return { ...state, favorites: action.payload };
		case "ADD_FAVORITE":
			return {
				...state,
				favorites: [...state.favorites, action.payload],
			};
		case "REMOVE_FAVORITE":
			return {
				...state,
				favorites: state.favorites.filter(
					(fav) => fav.id !== action.payload
				),
			};
		default:
			return state;
	}
};

export const FavoriteProvider = ({ children }) => {
	const [state, dispatch] = useReducer(favoriteReducer, { favorites: [] });

	useEffect(() => {
		const loadFavorites = async () => {
			try {
				const saved = await AsyncStorage.getItem("user_favorites");
				if (saved) {
					dispatch({
						type: "SET_FAVORITES",
						payload: JSON.parse(saved),
					});
				}
			} catch (err) {
				console.error("Gagal load favorites:", err);
			}
		};
		loadFavorites();
	}, []);

	useEffect(() => {
		const saveFavorites = async () => {
			try {
				await AsyncStorage.setItem(
					"user_favorites",
					JSON.stringify(state.favorites)
				);
			} catch (err) {
				console.error("Gagal save favorites:", err);
			}
		};
		saveFavorites();
	}, [state.favorites]);

	const addFavorite = (item) =>
		dispatch({ type: "ADD_FAVORITE", payload: item });
	const removeFavorite = (id) =>
		dispatch({ type: "REMOVE_FAVORITE", payload: id });
	const isFavorite = (id) => state.favorites.some((fav) => fav.id === id);

	return (
		<FavoriteContext.Provider
			value={{
				favorites: state.favorites,
				addFavorite,
				removeFavorite,
				isFavorite,
			}}
		>
			{children}
		</FavoriteContext.Provider>
	);
};
