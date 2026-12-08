import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSessionContext } from "../UserSessionContext";
import { useSession } from "../SessionUtils";

function doLogin(data){
    return fetch('http://localhost:5000/login',{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
            'Accept':'application/json'
        },
        body:JSON.stringify(data)
    }).then(res=>res.json())
}


export function LoginForm(){
    const [data,setData] = useState({
        email:"",
        password:""});

        const {setUserDetails} = useSessionContext();
        const navigate = useNavigate();
    return<>
    <form action="#" method="POST" onSubmit={(e)=>{
        e.preventDefault()
       doLogin(data)
       .then(data => {
        if(data.success){
            localStorage.setItem('session', data.sessionId)
                        navigate('/profile')
             setUserDetails({
                name: data.name,
                email: 'someemail@gmail.com'
             })
            return
        }
        alert('login failed')
       })
    }}>
        <div>
            <label>email:</label>
            <input type='text' placeholder="email"
            value={data.email}
            onChange={(e)=>{setData(data=>({...data,
                email:e.target.value
            }))}}/>     
        </div>
        <div>
            <label>password:</label>
            <input type='text' placeholder="password"
            value={data.password}
            onChange={(e)=>{setData(data=>({...data,
                password:e.target.value
            }))}}/>     
        </div>
        <div>
            <button>Sign in</button>
        </div>
    </form>
    </>
}

export function Login(){
const {userDetails} = useSessionContext();
//const navigate = useNavigate();
const {ifSessionExist} = useSession();

    useEffect(()=>{
        ifSessionExist('/profile')
        // if(userDetails){
        //     alert("seems like you are logged in. taking to profile");
        //     navigate('/profile')
        // }
    },[])
return<>
<LoginForm/>
</>
    
}