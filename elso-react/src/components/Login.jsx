export function Login({isLoggedIn}){
    return(
        <p>{isLoggedIn ? "Üdvözlünk" : "Kérlek jelentkezz be!"}</p>
    )
}