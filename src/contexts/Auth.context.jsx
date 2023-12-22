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
const USER_ROLES_KEY = "roles";
const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem(JWT_TOKEN_KEY));
  const [id, setId] = useState(localStorage.getItem(USER_ID_KEY));
  const [roles, setRoles] = useState(localStorage.getItem(USER_ROLES_KEY));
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

  const login = useCallback(
    async (email, password) => {
      try {
        const { token, lesgever_id, roles } = await doLogin({
          email,
          password,
        });

        setToken(token);
        setId(lesgever_id);
        setRoles(roles);

        localStorage.setItem(JWT_TOKEN_KEY, token);
        localStorage.setItem(USER_ID_KEY, lesgever_id);
        localStorage.setItem(USER_ROLES_KEY, roles);

        return true;
      } catch (error) {
        console.error(error);
        return false;
      }
    },
    [doLogin]
  );

  const checkRoles = useCallback(
    (allowedRoles) => {
      if (!isAuthed) {
        return false;
      }

      return allowedRoles.some((rol) => roles.includes(rol));
    },
    [isAuthed]
  );

  const logout = useCallback(() => {
    setToken(null);
    setId(null);
    setRoles(null);

    localStorage.removeItem(JWT_TOKEN_KEY);
    localStorage.removeItem(USER_ID_KEY);
    localStorage.removeItem(USER_ROLES_KEY);
  }, []);

  const value = useMemo(
    () => ({
      token,
      id,
      error,
      isAuthed,
      ready,
      loading,
      roles,
      checkRoles,
      login,
      logout,
    }),
    [
      token,
      id,
      error,
      isAuthed,
      ready,
      loading,
      roles,
      checkRoles,
      login,
      logout,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
