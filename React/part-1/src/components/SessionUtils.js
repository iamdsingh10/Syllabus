import { useEffect } from "react";
import { useSessionContext } from "./UserSessionContext";
import { useNavigate } from "react-router-dom";

export function useSession(){

    const {userDetails} = useSessionContext();
    const navigate = useNavigate();

    return {
        ifSessionExist: (redirectTo)=> {
            if(userDetails){
                navigate(redirectTo)
            }
        },
        ifSessionDoesnotExist : (redirectTo)=>{
            if(!userDetails){
                navigate(redirectTo)
            }
        }
    }
}