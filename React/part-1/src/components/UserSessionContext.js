import { useState, useContext } from "react";
import React from "react";
import {useEffect} from "react";

const UserSessionContext = React.createContext();





function getUserSessionDetails(){
    const sessionId = localStorage.getItem('session');
    return new Promise((resolve,reject)=>{
        //if user never logged in
        if(!sessionId){
            reject(new Error('user not logged in'))
        }

    return fetch(`https://localhost:5000/get-current-user?sessionID=${sessionId}`,)
    .then(res=>res.json())
    .then(data=>{
        if(data.userDetails){
            resolve(data.userDetails)
            return
        }
        reject(new Error('User not Logged in'))
    })
    .catch(err=>{
        reject(err)
    })
})
}



export function UserSessionContextProvider({children}){

const [userDetails, setUserDetails] = useState(null);
const [isUserLoaded, setIsUserLoaded] = useState(false);


    // to get the user session we need to make api call 
    useEffect(()=>{
        getUserSessionDetails()
        .then(userDetails =>{
            setIsUserLoaded(true)
            setUserDetails(userDetails)
        })
    }, [])
    return <>
    <UserSessionContext.Provider value={{userDetails,
        setUserDetails: (name,email)=>{
            setUserDetails({
                name,
                email
            })
        }
    }}>
{ isUserLoaded ? children : 'Loading...'}
    </UserSessionContext.Provider>
    </>
}


export  const useSessionContext = () => useContext(UserSessionContext);


