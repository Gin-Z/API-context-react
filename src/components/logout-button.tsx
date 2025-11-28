import { useAuth } from "../hooks/use-auth";

const LogoutButton =() =>{
    const {logout}=useAuth();

    return (
        <button
            className="btn btn-outline-danger"
            onClick={logout}
            >
            Logout
        </button>
    )
}
export default LogoutButton;