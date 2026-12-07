export function Student({name, present}){
    return(
        <>
            <p {present ? "✅" : "❌"}></p>
        </>

    )
}