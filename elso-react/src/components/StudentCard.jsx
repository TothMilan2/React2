export function StudentCard({name,github})
{
  return(
  <>
    <h1>{github ? `Github: ${name}` : "Nincs Github profil"}</h1>
  </>
  )
} 