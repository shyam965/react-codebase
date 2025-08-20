
// import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
//     productDetials: [],
// };

// export const productSlice = createSlice({
//     name: "product",
//     initialState,
//     reducers: {
//         setProductDetails: (state, action) => {
//             state.productDetials = action.payload;
//         },
//     },
// });

// export const { setProductDetails } = productSlice.actions;
// export default productSlice.reducer;



// src/store/slices/productSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: [],
  loading: false,
  error: null,
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProductDetails(state, action) {
      state.data = action.payload;
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
    },
  },
});

export const { setProductDetails, setLoading, setError } = productSlice.actions;

export default productSlice.reducer;
