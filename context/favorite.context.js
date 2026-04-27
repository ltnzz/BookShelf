import { createContext, useReducer, useContext } from "react";

const initialState = {
    favorites: [],
};

const favoriteReducer = (state, action) => {
    switch (action.type) {
        case "ADD_FAVORITE":
            if (state.favorites.some((item) => item.id === action.payload.id)) {
                return state;
            }
            return {
                ...state,
                favorites: [...state.favorites, action.payload],
            };

        case "REMOVE_FAVORITE":
            return {
                ...state,
                favorites: state.favorites.filter(
                    (item) => item.id !== action.payload.id
                ),
            };

        default:
            return state;
    }
};

export const FavoriteContext = createContext();

export const FavoriteProvider = ({ children }) => {
    const [state, dispatch] = useReducer(favoriteReducer, initialState);

    const addFavorite = (movie) => {
        dispatch({ type: "ADD_FAVORITE", payload: movie });
    };

    const removeFavorite = (id) => {
        dispatch({ type: "REMOVE_FAVORITE", payload: { id } });
    };

    const isFavorite = (id) => {
        return state.favorites.some((item) => item.id === id);
    };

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