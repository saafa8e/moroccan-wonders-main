import { useSelector, useDispatch } from "react-redux";
import { loginStart, loginSuccess, loginFailure, logout } from "../store/authSlice";

/**
 * Custom hook for authentication
 * @returns {Object} - { user, isAuthenticated, loading, error, login, logoutUser }
 */
const useAuth = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated, loading, error } = useSelector(
    (state) => state.auth
  );

  const login = async (email, password) => {
    dispatch(loginStart());

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Simple validation
      if (email && password.length >= 6) {
        const userData = {
          id: 1,
          email,
          name: email.split("@")[0],
        };
        dispatch(loginSuccess(userData));
        return { success: true };
      } else {
        throw new Error("Invalid credentials");
      }
    } catch (err) {
      dispatch(loginFailure(err.message));
      return { success: false, error: err.message };
    }
  };

  const logoutUser = () => {
    dispatch(logout());
  };

  return {
    user,
    isAuthenticated,
    loading,
    error,
    login,
    logoutUser,
  };
};

export default useAuth;
