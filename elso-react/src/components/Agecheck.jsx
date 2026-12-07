export function Agecheck({age}){
    return(
        <>
         <p>Belépés {age>18 ? "Engedélyezve" : "Megtagadva"} </p>
        
        </>
       
    )
}