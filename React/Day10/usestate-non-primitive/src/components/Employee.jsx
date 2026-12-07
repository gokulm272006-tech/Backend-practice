
import { useState } from "react";


const Employee = () => {

  const[toggle,settoggle]=useState(true)

const[showdata,setshowdata]=useState([
  { id: 1, name: "Arun", salary: 25000 },
  { id: 2, name: "Bala", salary: 45000 },
  { id: 3, name: "Kumar", salary: 60000 },
  { id: 4, name: "Vijay", salary: 35000 },
  { id: 5, name: "Priya", salary: 55000 }
])

// setshowdata()

const handleChange=()=>{
  
   settoggle(!toggle);

  
}
   const filteredData=toggle?showdata:showdata.filter((e)=>e.salary>40000)



  return (
    <>
    <div className="flex flex-col justifiy-center items-center">
      {filteredData.map((e,i)=>(
        <div key={i}>
          <h1>{e.name}</h1>
          <h1>{e.salary}</h1>
           
          
          </div>
         
      ))}
      <button className="bg-green-400 p-1 rounded" onClick={handleChange}>{toggle?'show':'hide'}</button>
      

      
    </div>
    </>
  )
}

export default Employee





// const Employee = () => {

//   const [showdata, setshowdata] = useState([
//     { id: 1, name: "Arun", salary: 25000 },
//     { id: 2, name: "Bala", salary: 45000 },
//     { id: 3, name: "Kumar", salary: 60000 },
//     { id: 4, name: "Vijay", salary: 35000 },
//     { id: 5, name: "Priya", salary: 55000 }
//   ]);

//   return (
//     <>
//       <div>
//         <h1>Employee Details</h1>

//         {showdata.map((e) => (
//           <div key={e.id}>
//             <h2>ID: {e.id}</h2>
//             <h2>Name: {e.name}</h2>
//             <h2>Salary: ₹{e.salary}</h2>
//             <hr />
//           </div>
//         ))}
//       </div>
//     </>
//   );
// };

// export default Employee;
