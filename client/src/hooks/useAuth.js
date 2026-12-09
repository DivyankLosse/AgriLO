import { useContext } from 'react';
import { AuthContext } from '../context/authObject';

export const useAuth = () => {
    return useContext(AuthContext);
};
