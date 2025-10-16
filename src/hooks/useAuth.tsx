import { AuthSession } from "@/models/auth";
import { authService, LoginParams } from "@/services/authService";
import { storedAuthToken } from "@/utils/authStored";
import { validateLogin } from "@/utils/authValidator";
import { createContext, useContext, useEffect, useMemo, useReducer, useState } from "react";

type AuthContextProps = {
  isAuthenticated: boolean;
  error?: string;
  isLoading?: boolean;
  login: (params: LoginParams) => void;
  logout: () => void;
};

type AuthProviderProps = {
  children: React.ReactNode;
};

type AuthState = {
  isAuthenticated: boolean;
  user: {
    id: string;
    email: string;
  } | null;
  error: string;
  isLoading: boolean;
};

type AuthActionType =
  | {
      type: "LOGIN";
      payload: Pick<AuthSession, "user"> & {
        error: string;
      };
    }
  | {
      type: "LOGOUT";
      payload: undefined;
    }
  | {
      type: "INITIALIZE";
      payload: {
        isLoading: boolean;
      };
    };

export const AuthContext = createContext<AuthContextProps | null>(null);

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  error: "",
  isLoading: true,
};

const authReducer = (state: AuthState, action: AuthActionType) => {
  switch (action.type) {
    case "INITIALIZE": {
      return {
        ...state,
        isLoading: action.payload.isLoading,
      };
    }
    case "LOGIN":
      return {
        ...state,
        isAuthenticated: !!action.payload?.user,
        user: action.payload?.user,
        error: action.payload.error,
        isLoading: false,
      };
    default:
      return state;
  }
};
export default function AuthProvider({ children }: AuthProviderProps) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const handleLogin = async (params: LoginParams) => {
    try {
      const error = validateLogin(params);
      if (error) {
        dispatch({
          type: "LOGIN",
          payload: {
            user: null,
            error,
          },
        });
        return;
      }
      const response = await authService.login(params);

      if (response.token) {
        storedAuthToken(response.token);
        dispatch({
          type: "LOGIN",
          payload: {
            user: response.user,
            error: "",
          },
        });
      }
    } catch (error) {
      dispatch({
        type: "LOGIN",
        payload: {
          user: null,
          error: (error as Error).message,
        },
      });
    }
  };

  const initialize = async () => {
    try {
      const profile = await authService.profile();
      if (profile) {
        dispatch({
          type: "LOGIN",
          payload: {
            user: profile.user,
            error: "",
          },
        });
      } else {
        dispatch({
          type: "INITIALIZE",
          payload: { isLoading: false },
        });
      }
    } catch (error) {
      dispatch({
        type: "LOGIN",
        payload: {
          user: null,
          error: (error as Error).message,
        },
      });
    }
  };

  const handleLogout = () => {};

  useEffect(() => {
    initialize();
  }, []);

  const value = useMemo(
    () => ({
      ...state,
      login: handleLogin,
      logout: handleLogout,
    }),
    [state]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuthContext = () => useContext(AuthContext) as AuthContextProps;
