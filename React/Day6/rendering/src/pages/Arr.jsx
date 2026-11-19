

const Arr = () => {
  const value=["Arun","Priya","Karthik","Divya","Sanjay"];
  return (
    <>
    <div>

      {value.map((e,i)=>(
      <p key={i}>{e}</p>
    ))}
    </div>
    </>
  )
}

export default Arr