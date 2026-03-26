import UserInfo from "../molecules/UserInfo"

export default function Header(){
    return(
        <header className="flex justify-between items-center p-4 bg-red-950 shadow">
            <h1 className="text-xl font-bold">Admin panel</h1>

            <UserInfo 
            name="Daniel"
            avatar="/avatar.png"
            />
        </header>
    )
}