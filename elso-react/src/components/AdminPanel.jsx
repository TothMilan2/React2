import {Admin} from './components/Admin'
import {ControlPanel} from './components/ControlPanel'


export function Admin(isAdmin){
   if(isAdmin){
    return(
        <>
            <ControlPanel/>
            <Admin/>
        </>
    )
   }
   else{
    return <h1>Nincs jogosultság</h1>
   }
}