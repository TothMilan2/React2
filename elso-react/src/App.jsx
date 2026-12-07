// import {Header} from '../src/components/Header'
// import {Footer} from '../src/components/Footer'
// import {StudentList} from '../src/components/StudentList'


// function App(){
//   return(
//     <>
//     <Header/>
//     <StudentList>
//     </StudentList>
//     <Footer></Footer>
//     </>

//   )
// }


// export default App;

// import './App.css'

// function StudentList({ name, className, ar, processzor, gpu, style}) {
//   return (
//     <>
//       <div className="card">
//         <h1>{name}</h1>
//         <h3>{className}</h3>
//         <p>Ár: {ar}</p>
//         <p>Processzor gyártója: {processzor}</p>
//         <p>Videókártya gyártója: {gpu}</p>
//       </div>
    
//     </>
    
//   )
// }




// export default function Student() {
//   return (
//     <>
//       <StudentList
//         name="Dell"
//         className={"Dell"}
//         ar={"150000"}
//         processzor={"intel"}
//         gpu={"nvidia"}
//       >

//       </StudentList>
//       <StudentList
//         name="Asus"
//         className={"Asus"}
//         ar={"123000"}
//         processzor={"intel"}
//         gpu={"amd"}
//       >

//       </StudentList>
//       <StudentList
//         name="Lenovo"
//         className={"Lenovo"}
//         ar={"160000"}
//         processzor={"amd"}
//         gpu={"nvidia"}
//       >

//       </StudentList>
//     </>

//   )
// }


import {Status} from './components/UserStatus'

export default function App({status}){
  return(
    <>
       <Status status={true}></Status>
    </>
  )
}