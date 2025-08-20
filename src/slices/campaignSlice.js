
import { createSlice } from "@reduxjs/toolkit";


const initialState={
    data:[],
    loading:false,
    error:null

}

const campaignSlice=createSlice({
    name:"camapigns",
    initialState,
    reducers:{
        setCampaigns(state,action){
            state.data=action.payload
        },
        setLoading(state, action) {
      state.loading = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
    },
    }
})

export const { setCampaigns, setLoading, setError } = campaignSlice.actions;

export default campaignSlice.reducer;