

const Product = () => {
    const[showdata,setshowdata]=useState('')



    const handlechange=(e)=>{
     
        setshowdata=(e.target.value)
    }
  return (
  <>
  <div>
    <input type="text" onChange={handlechange} />
     <input type="text" onChange={handlechange} />
      <input type="text" onChange={handlechange} />
      <button onClick={handleclick}>Buy</button>
  </div>
  </>
  )
}

export default Product