import { configureStore } from "@reduxjs/toolkit";
import { educationApi } from "../services/educationApi"; // RTK Query

const store = configureStore({
  reducer: {
    [educationApi.reducerPath]: educationApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(educationApi.middleware),
});

export default store;
