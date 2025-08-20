
import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../slices/productSlice";
import authReducer from "../slices/authSlice";
import campaignReducer from "../slices/campaignSlice";


import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { combineReducers } from "redux";

const persistConfig = {
    key: "root",
    storage,
};

const rootReducer = combineReducers({

    product: productReducer,
    campaign:campaignReducer,
    auth: authReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
});

export const persistor = persistStore(store);
