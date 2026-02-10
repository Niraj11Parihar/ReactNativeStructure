import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    data: null,
    isAuthenticated: false,
};

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        login: (state, action) => {
            state.data = action.payload;
            state.isAuthenticated = true;
        },
        logout: (state) => {
            state.data = null;
            state.isAuthenticated = false;
        },
        updateProfile: (state, action) => {
            state.data = { ...state.data, ...action.payload };
        },
    },
});

export const { login, logout, updateProfile } = userSlice.actions;
export default userSlice.reducer;
