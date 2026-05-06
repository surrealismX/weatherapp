/*konfiguruje Redux store, łączy reducers (jednostki i ulubione) i eksportuje typy RootState oraz AppDispatch*/
import { configureStore } from "@reduxjs/toolkit";
import unitsReducer from "./unitsSlice";
import favoritesReducer from "./favoritesSlice";


export const store = configureStore({
  reducer: {
    settings: unitsReducer, 
    favorites: favoritesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;