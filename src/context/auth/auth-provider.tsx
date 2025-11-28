import { useState, type ReactNode } from "react";
import { AuthContext } from "./auth-context";
import type { User } from "../../interfaces/user.interface";

interface Props {
    children: ReactNode;
}

const AuthProvider=({children}:Props)=>{
    const [user,setUser]=useState <User | null> (null);

    const login=()=>{
        setUser ({
            name:"Usuario de prueba",
            email: "test@test.com"
        });
    };

    const logout=()=>{
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{user,login,logout}}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;

