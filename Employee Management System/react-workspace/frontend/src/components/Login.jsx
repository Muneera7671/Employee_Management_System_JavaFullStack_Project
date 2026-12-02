import AuthService from "../services/AuthService";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Login()
{
    const [user, setUser] = useState({username:"", password:""});
    const [error,setError] = useState("");
    const navigate = useNavigate();


    const handleSubmit = (e)=>
    {
        e.preventDefault();
        
        AuthService.login(user).then(res=>{
            if(res.data == true)
            {
                localStorage.setItem("logged",true);
                navigate("/");
            }
            else
            {
                setError("Invalid username or password");
            }
        })
    }

    return(
        <div className="container mt-5 pt-5">
           <div className="card  p-5 w-50 offset-3">
                <h3 className="text-center"> Login Here </h3>
                <form onSubmit={handleSubmit}>   
                <label className="my-3"> UserName: </label>
                <input type="text" name="username" className="form-control" 
                    autoComplete="off"
                    value={user.username}
                    onChange={(e)=> setUser({...user,username:e.target.value})} required/>

                <label className="my-3"> Password: </label>
                <input type="password" name="password" className="form-control"
                value={user.password}
                onChange={(e)=> setUser({...user,password:e.target.value})} required/>

                {error && <small className="text-center text-danger"> {error}</small>}

                <input type="submit" className="btn btn-primary w-100 mt-5" value="Login" />
                </form> 
           </div>
        </div>
    )
}
export default Login;