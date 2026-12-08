import { Link, useNavigate } from "react-router-dom";
import { useSessionContext } from "../UserSessionContext";
import { useEffect } from "react";
import { useSession } from "../SessionUtils";

export function Home(){
    //this will only render when user detail will actually have value
    const {userDetails}= useSessionContext();
    //const navigate= useNavigate();
    const {ifSessionExist} = useSession();

    useEffect(()=>{
        console.log(userDetails);
        ifSessionExist('/profile');
        // if(userDetails){
        //     alert('seems like you are logged in. Taking to the profile')
        //     navigate('/profile')
        // }
    })
    return <>
    Hey! You are not logged in. Please <Link to="/login">Login</Link> to view your profile.
    </>
}