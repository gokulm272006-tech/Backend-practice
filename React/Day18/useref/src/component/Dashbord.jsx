import { useRef } from "react"


const Dashbord = () => {


const homeref=useRef(null)
const aboutref=useRef()
const contactref=useRef()
const helpref=useRef()


 const handleclick=(data)=>{
  
    data.current.scrollIntoView({
        behavior:'smooth'
    })
 }


  return (
    <>
    <div>
        <nav  className="bg-blue-900 text-white flex justify-between p-2 fixed w-340 ">
            <div>
                logo
            </div>
            <div className="flex gap-10 mx-5">
                <button onClick={()=>handleclick(homeref)} >Home</button>
                <button onClick={()=>handleclick(aboutref)}>About</button>
                <button  onClick={()=>handleclick(contactref)}>contact</button>
                <button  onClick={()=>handleclick(helpref)}>help</button>
            </div>
        </nav>
    </div>

    <section>
        <div ref={homeref} className="">
            <h1 className="p-2 mt-10">home</h1>
            <p>Good morning. I am a Full Stack Developer and Technical Trainer with hands-on experience in React.js, Node.js, Express.js, MongoDB, SQL and JavaScript.

Currently, I am working at SLA Institute, where I train students in full stack development through practical, project-based learning.

Along with training, I have worked on real-time projects, including SIVELS Finance and SSK ERP. My responsibilities include frontend development, API integration, authentication, debugging and business workflow implementation.

My strengths are problem-solving, quick learning and technical communication.

I am looking for an opportunity where I can utilize my development experience, contribute to real-world projects and grow professionally.

Thank you.
            </p>
        </div>

     

        <div ref={aboutref} className=" m-3">
            <h1 className="p-2">About</h1>
            <p>Good morning. I am a Full Stack Developer and Technical Trainer with hands-on experience in React.js, Node.js, Express.js, MongoDB, SQL and JavaScript.

Currently, I am working at SLA Institute, where I train students in full stack development through practical, project-based learning.

Along with training, I have worked on real-time projects, including SIVELS Finance and SSK ERP. My responsibilities include frontend development, API integration, authentication, debugging and business workflow implementation.

My strengths are problem-solving, quick learning and technical communication.

I am looking for an opportunity where I can utilize my development experience, contribute to real-world projects and grow professionally.

Thank you.
            </p>
        </div>

        <div ref={contactref} className="m-3">
            <h1 className="p-2">Contact</h1>
            <p>Good morning. I am a Full Stack Developer and Technical Trainer with hands-on experience in React.js, Node.js, Express.js, MongoDB, SQL and JavaScript.

Currently, I am working at SLA Institute, where I train students in full stack development through practical, project-based learning.

Along with training, I have worked on real-time projects, including SIVELS Finance and SSK ERP. My responsibilities include frontend development, API integration, authentication, debugging and business workflow implementation.

My strengths are problem-solving, quick learning and technical communication.

I am looking for an opportunity where I can utilize my development experience, contribute to real-world projects and grow professionally.

Thank you.
            </p>
        </div>

        <div ref={helpref} className=" m-3">
            <h1 className="p-2">Help</h1>
            <p>Good morning. I am a Full Stack Developer and Technical Trainer with hands-on experience in React.js, Node.js, Express.js, MongoDB, SQL and JavaScript.

Currently, I am working at SLA Institute, where I train students in full stack development through practical, project-based learning.

Along with training, I have worked on real-time projects, including SIVELS Finance and SSK ERP. My responsibilities include frontend development, API integration, authentication, debugging and business workflow implementation.

My strengths are problem-solving, quick learning and technical communication.

I am looking for an opportunity where I can utilize my development experience, contribute to real-world projects and grow professionally.

Thank you.
            </p>
        </div>
    </section>
    </>
  )
}

export default Dashbord