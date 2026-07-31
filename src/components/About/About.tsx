import { motion } from "framer-motion";
import { FaCode, FaProjectDiagram, FaBriefcase, FaUsers } from "react-icons/fa";

import "./About.css";

import profile from "../../assets/js.jpg";


const stats = [
    {
        icon:<FaBriefcase/>,
        value:"4+",
        label:"Years Experience"
    },

    {
        icon:<FaProjectDiagram/>,
        value:"5+",
        label:"Projects Completed"
    },

    {
        icon:<FaCode/>,
        value:"10+",
        label:"Technologies"
    },

    {
        icon:<FaUsers/>,
        value:"100%",
        label:"Commitment"
    }
];



export default function About(){

return (

<section id="about">


<div className="section_title">

<p>Get To Know Me</p>

<h2>
About Me
</h2>

</div>



<div className="about_container">


{/* IMAGE */}

<motion.div

className="about_image"

initial={{
opacity:0,
x:-80
}}

whileInView={{
opacity:1,
x:0
}}

transition={{
duration:.8
}}

viewport={{
once:true
}}

>


<img 
src={profile}
alt="Ebenezer"
/>


</motion.div>





{/* CONTENT */}

<motion.div

className="about_content"

initial={{
opacity:0,
x:80
}}

whileInView={{
opacity:1,
x:0
}}

transition={{
duration:.8
}}

viewport={{
once:true
}}

>


<h3>

Full Stack Developer building scalable digital solutions

</h3>


<p>

I'm a Full Stack Developer passionate about creating
modern web applications that solve real business problems.

My experience covers frontend development with React,
TypeScript and Tailwind CSS, as well as backend systems
using NestJS, GraphQL, PostgreSQL and REST APIs.

</p>



<p>

I have worked on enterprise applications including
HR Management Systems, Payroll platforms, Attendance
solutions, Asset Management systems and other
business automation tools.

</p>



<div className="stats">


{
stats.map((item,index)=>(


<motion.div

className="stat_card"

key={index}

whileHover={{
y:-10
}}

>


<div className="stat_icon">

{item.icon}

</div>


<h3>
{item.value}
</h3>


<p>
{item.label}
</p>


</motion.div>


))

}


</div>



<a 
href="#contact"
className="about_button"
>

Let's Work Together

</a>


</motion.div>



</div>


</section>

)

}