import WelcomeBack from "./WelcomeBack.tsx";
import {useState} from "react";

type WelcomeProps = {
    isLoggedIn: boolean;

};



export default function Welcome({ isLoggedIn }:WelcomeProps) {

    const [isModalClicked, setIsModalClicked] = useState(false)

    const handleMore = ()=>{
        setIsModalClicked(prevState =>!prevState )
    }


    return(
        <>
            {/*{isLoggedIn ? <WelcomeBack/> : <LoginComponent/>}*/}
            {isLoggedIn && <WelcomeBack/>}

            {/*OR OPERATOR*/}
            {userProfile || <DefaultAvatar/>}

            <button onClick={handleMore}>More</button>
        </>

    )

}