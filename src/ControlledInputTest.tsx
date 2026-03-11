import {type ChangeEvent, useState} from "react";

type ProfileData ={
    userName: string,
    bio:string,
    role: string
}



export default function ProfileCard(){


    const [profile, setProfile] = useState<ProfileData>({
        userName: "",
        bio:"",
        role: "Developer"
    })


    const handleChange = (e:ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>)=>{
        const {name, value} = e.target
        setProfile((prev)=>({...prev,[name]:value}))
    }



    return(
        <>
            <div>
                <h2>Profile</h2>
                {/*Form*/}

                <form>
                    <input
                        name={"userName"}
                        placeholder={"Enter your name"}
                        onChange={handleChange}
                        value={profile.userName}
                    />
                    <textarea
                        name={"bio"}
                        placeholder={"Enter your bio"}
                        onChange={handleChange}
                        value={profile.bio}
                    />
                    <select name={"role"}
                            onChange={handleChange}
                            value={profile.role}
                    >
                        <option value={"developer"}>developer</option>
                        <option value={"designer"}>designer</option>
                        <option value={"student"}>student</option>
                    </select>

                    <input type={"submit"}/>
                </form>

            </div>


            {/*Preview*/}
            <div style={{border: "2px solid black", padding:"15px", width:"40%"}}>
                <h3>{profile.userName || "This is a default name"}</h3>
                <p>{profile.bio || "This is a default bio"}</p>
                <p>{profile.role}</p>

            </div>


        </>
    )
}