import React, { createContext, useReducer, useEffect, useRef } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const searchReducer = (state, action) => {
	switch (action.type) {
		case "SET_HISTORY":
			return { ...state, history: action.payload };
		case "ADD_TO_HISTORY":
			const filtered = state.history.filter((h) => h !== action.payload);
			const updated = [action.payload, ...filtered].slice(0, 5);
			return { ...state, history: updated };
		case "CLEAR_HISTORY":
			return { ...state, history: [] };
		default:
			return state;
	}
};

export const SearchContext = createContext();

export const SearchProvider = ({ children }) => {
	const [state, dispatch] = useReducer(searchReducer, { history: [] });
	const isInitialMount = useRef(true);

	useEffect(() => {
		const loadHistory = async () => {
			try {
				const saved = await AsyncStorage.getItem("search_history");
				if (saved) {
					dispatch({
						type: "SET_HISTORY",
						payload: JSON.parse(saved),
					});
				}
			} catch (e) {
				console.error("Gagal load history", e);
			}
		};
		loadHistory();
	}, []);

	useEffect(() => {
		if (isInitialMount.current) {
			isInitialMount.current = false;
		} else {
			AsyncStorage.setItem(
				"search_history",
				JSON.stringify(state.history)
			).catch((err) => console.error("Gagal save history", err));
		}
	}, [state.history]);

	const saveSearch = (term) => {
		if (term?.trim()) {
			dispatch({ type: "ADD_TO_HISTORY", payload: term.trim() });
		}
	};

	const deleteHistory = () => dispatch({ type: "CLEAR_HISTORY" });
    
	return (
		<SearchContext.Provider
			value={{
				history: state.history,
				saveSearch,
				deleteHistory,
			}}
		>
			{children}
		</SearchContext.Provider>
	);
};
