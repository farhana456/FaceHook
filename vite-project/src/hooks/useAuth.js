import {useContext,useDebugValue} from "react";
import { AuthContext } from "../context"; 

export const useAuth = () => {
    const {auth} = useContext(AuthContext);
    useDebugValue(auth,auth => auth?.user? "User Logged in":"User Logged out");
    return useContext(AuthContext)
}
// import { useContext, useDebugValue } from "react";
// import { AuthContext } from "../context"; 

// export const useAuth = () => {
//     const context = useContext(AuthContext); // একবারই context পড়া
//     const { auth } = context || {}; // null/undefined safety

//     useDebugValue(auth, (auth) =>
//         auth?.user ? "User Logged in" : "User Logged out"
//     );

//     return context;
// };
