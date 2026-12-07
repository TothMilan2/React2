export function Status({status}){
    
    let kiiras=""
        
            if(status){
                kiiras="Online"
            }
            else{
                kiiras="Offline"
            }
    
    return(
        <>
            <p>{kiiras}</p>
        </>
    )

}