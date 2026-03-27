import { createContext, useState, useEffect } from "react";

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    //buscamos el token guardado
    const token = localStorage.getItem("token");

    //si no no hay token seteamos false
    setIsAuthenticated(!!token);
    //carga de datos se pone false
    setIsLoading(false);
  });

  //recibimos el token como parametro
  const login = (token: string) => {
    //guardamos el token
    localStorage.setItem("token", token);
    //confirmamos autenticacion
    setIsAuthenticated(true);
  };

  const logout = () => {
    //removemos el token
    localStorage.removeItem("token");
    //dejamos de estar autenticados
    setIsAuthenticated(false);
  };

  //retornamos un nuevo componente con las funciones  y  valores definidos
  return (
    <AuthContext.Provider value={{ isAuthenticated, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
