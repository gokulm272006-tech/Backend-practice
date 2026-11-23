

const Localstore = () => {
  
   
    const [showdata, setshowdata] = useState('')
     const[data,setdata]=useState([])
   
   
     const handlevale = (e) => {
   
       setshowdata(e.target.value)
   
     }
   
     const handleAdd=()=>{
       const copy=[...data]
       copy.push(showdata)
       setdata(copy)
     }
   
     return (
       <>
   
         <div>
           <input type="text" value={showdata} onChange={handlevale} />
           {/* <p>{showdata}</p> */}
           <button onClick={handleAdd}>add</button>
           </div>
   
           <div>
             {data.map((e,i)=>(
               <div key={i}>
               <p>{e}</p>
               <button>edit</button>
               <button>delete</button>
               </div>
               
             ))}
             
           </div>
       </>
     )
   
}

export default Localstore