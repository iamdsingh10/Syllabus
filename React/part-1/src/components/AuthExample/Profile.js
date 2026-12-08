import { useNavigate } from "react-router-dom";
import { useSessionContext } from "../UserSessionContext"
import { useEffect } from "react";
import { useSession } from "../SessionUtils";

export function Profile(){

    const {userDetails} = useSessionContext();
   // const navigate = useNavigate();
   const {ifSessionDoesnotExist} = useSession();
   //if anyone is directly coming to profile directly using url then he have to go back to home  --securing the session
    useEffect(()=>{
ifSessionDoesnotExist('/')
        // if(!userDetails){
        //     alert('seems like you are no logged in taking to home')
        //     navigate('/')
        // }
    },[])
    return <>
    Profile
    </>
}

//local storage: 