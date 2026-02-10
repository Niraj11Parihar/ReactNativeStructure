import { useSelector, useDispatch } from 'react-redux';
import { login, logout } from '../store/slices/userSlice';

export const useAuth = () => {
    const dispatch = useDispatch();
    const { data, isAuthenticated } = useSelector((state) => state.user);

    const signIn = (userData) => {
        dispatch(login(userData));
    };

    const signOut = () => {
        dispatch(logout());
    };

    return {
        user: data,
        isAuthenticated,
        signIn,
        signOut,
    };
};
