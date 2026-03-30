import WelcomeBack from "./WelcomeBack.tsx";

type WelcomeProps = {
    isLoggedIn: boolean;

};



export default function Welcome({ isLoggedIn }:WelcomeProps) {




    return(
        <>
            {/*{isLoggedIn ? <WelcomeBack/> : <LoginComponent/>}*/}
            {isLoggedIn && <WelcomeBack/>}

            {/*OR OPERATOR*/}

        </>

    )

}