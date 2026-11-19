import { useState } from "react"


const Todo = () => {

    const [showdata, setshowdata] = useState('');
    const [data, setdata] = useState([])
    const[edit,setedit]=useState(null)

    const handlevalue = (e) => {

        setshowdata(e.target.value)
    }

    const handleadd = () => {

        if (showdata==''){
            alert('please fill the blank')
            return
        }



        
        const copy =  [...data] 
        copy.push(showdata)

        setdata(copy)

        setshowdata("")


        
    }

    const handleEdit=(e,i)=>{
        setshowdata(e)
        setedit(i)


    }

    const handleDelete=(id)=>{
          
   const copy=[...data]
        setdata(copy.filter((e,i)=>(i !==id&&e)))

    }

    const handleupdate=()=>{
        setdata((p)=>[...p].map((e,i)=>(i==edit?showdata:e)))
        setshowdata('')
        setedit(null)
    }
    


    return (
        <>
            <div className=" bg-blue-200 h-400">

                <div className="flex justify-center p-10">
                    <input value={showdata} onChange={handlevalue} className="bourded-black bg-red-100 p-5 " type="text" />
                    {edit==null?<button onClick={handleadd}  className="bg-yellow-400 text-white p-2 rounded">Add Todo</button>:<button onClick={handleupdate} className="bg-yellow-400 text-white p-2 rounded">update value</button>}
                </div>

                <div className="flex gap-5 items-center ">
                    {data.map((e, i) => (
                        <div className="bg-blue-400 w-50  flex flex-col gap-5 items-center justify-center m-20 p-20 rounded" key={i}>
                            <p className="bg-white p-1 w-40 flex justify-center rounded mb-5 ">{e}</p>
                            <button onClick={()=>handleEdit(e,i)} className="bg-red-700 text-white p-1 w-20 rounded ">Edit</button>
                            <button onClick={()=>handleDelete(i)} className="bg-green-700 text-white p-1 w-20 rounded ">Delete</button>
                        </div>
                    ))}
                </div>
            </div>


        </>
    )


}

export default Todo