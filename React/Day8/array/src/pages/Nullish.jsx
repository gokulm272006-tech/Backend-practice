

const Nullish = () => {

 const obj={Name:'gopal',Age:0,City:null,Phone:undefined}
    
  return (
   <>
  <div>
    <p>{obj.Name}</p>
     <p>{obj.Age}</p>
      <p>{obj.City??'nul'}</p>
       <p>{obj.Phone??'error'}</p>
  </div>


   
   </>
  )
}

export default Nullish