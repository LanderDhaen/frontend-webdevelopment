import {
  createContext,
  useState,
  useCallback,
  useMemo,
  useContext,
  useEffect,
} from "react";
import useSWRMutation from "swr/mutation";
import * as api from "../api";
import useSWR from "swr";

const JWT_TOKEN_KEY = "jwtToken";
const USER_ID_KEY = "lesgever_id";
const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem(JWT_TOKEN_KEY));
  const [id, setId] = useState(localStorage.getItem(USER_ID_KEY));
  const [ready, setReady] = useState(false);
  const [isAuthed, setIsAuthed] = useState(false);

  useEffect(() => {
    api.setAuthToken(token);
    setIsAuthed(Boolean(token));
    setReady(true);
  }, [token]);

  const {
    isMutating: loading,
    error,
    trigger: doLogin,
  } = useSWRMutation("lesgevers/login", api.post);

  const {
    data: lesgever,
    error: errorLesgever,
    isLoading: isLoadingLesgever,
  } = useSWR(id ? ["lesgevers", id] : null, api.getByID);

  const login = useCallback(
    async (email, password) => {
      try {
        const { token, lesgever_id } = await doLogin({
          email,
          password,
        });

        setToken(token);
        setId(lesgever_id);

        localStorage.setItem(JWT_TOKEN_KEY, token);
        localStorage.setItem(USER_ID_KEY, lesgever_id);

        return true;
      } catch (error) {
        console.error(error);
        return false;
      }
    },
    [doLogin]
  );

  const logout = useCallback(() => {
    setToken(null);
    setId(null);

    localStorage.removeItem(JWT_TOKEN_KEY);
    localStorage.removeItem(USER_ID_KEY);
  }, []);

  const value = useMemo(
    () => ({
      token,
      lesgever,
      id,
      error,
      isAuthed,
      ready,
      loading,
      login,
      logout,
    }),
    [token, lesgever, id, error, isAuthed, ready, loading, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
