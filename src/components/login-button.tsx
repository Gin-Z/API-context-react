import { useAuth } from "../hooks/use-auth";

const LoginButton = () =>{
    const { login } = useAuth();
    return(
        <button
            className="btn btn-outline-dark"
            onClick={login}
        >
            Login
        </button>
    );
};
export default LoginButton;