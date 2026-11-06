

const Login = () => {
  return (
    <>
    <div className="bg-red-300 border  w-100  ">
        <div className="">Login</div>
        <div>
            <form className="flex justify-center">
                <input type="text" placeholder="Enter ur Mail" />
                <input type="text" placeholder="Enter ur Password" />
                {/* <Button classname='bg-blue-300 Rounded'>Submmit</Button> */}
            </form>
        </div>
    </div>
    </>
  )
}

export default Login