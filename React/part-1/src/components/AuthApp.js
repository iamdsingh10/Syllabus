import { BrowserRouter,Routes,Route } from "react-router-dom";
import { Home } from "./AuthExample/Home";
import { Login } from "./AuthExample/Login";
import { Profile } from "./AuthExample/Profile";
import { UserSessionContextProvider } from "./UserSessionContext";


function Layout({children}){
    return <div className="container-layout">
{children}
    </div>
}

export default function AuthApp(){
    return <Layout>
    <BrowserRouter>
    <UserSessionContextProvider>
<Routes>
        <Route path="/" element={<Home/>}/> {/*no need to login but if logged in should be directly sent to profile */}
        <Route path= "login" element={<Login/>}/> {/*if not logged in show me this page but if i am logged in should be sent to profile */} 
        <Route path="profile" element={<Profile/>}/> {/*if logged in show profile else redirect to home */}
    </Routes>
    </UserSessionContextProvider>
    
    </BrowserRouter>
    </Layout>
}