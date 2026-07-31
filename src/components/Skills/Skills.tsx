import { motion } from "framer-motion";

import {
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaGitAlt,
  FaFigma,
  FaDocker,
} from "react-icons/fa";

import {
  SiTypescript,
  SiTailwindcss,
  SiNestjs,
  SiGraphql,
  SiPostgresql,
  SiMongodb,
  SiJavascript,
  SiNextdotjs
} from "react-icons/si";


import "./Skills.css";



const skills = [

{
 title:"Frontend Development",

 items:[
  {
   name:"React",
   level:95,
   icon:<FaReact/>
  },

  {
   name:"TypeScript",
   level:90,
   icon:<SiTypescript/>
  },

  {
   name:"JavaScript",
   level:92,
   icon:<SiJavascript/>
  },

  {
   name:"Tailwind CSS",
   level:90,
   icon:<SiTailwindcss/>
  },

  {
   name:"Next.js",
   level:80,
   icon:<SiNextdotjs/>
  }
 ]

},



{
 title:"Backend Development",

 items:[

 {
  name:"NestJS",
  level:90,
  icon:<SiNestjs/>
 },


 {
  name:"GraphQL",
  level:85,
  icon:<SiGraphql/>
 },


 {
  name:"PostgreSQL",
  level:85,
  icon:<SiPostgresql/>
 },


 {
  name:"MongoDB",
  level:75,
  icon:<SiMongodb/>
 },


 {
  name:"Node.js",
  level:85,
  icon:<FaNodeJs/>
 }

 ]

},



{
 title:"Tools & Design",

 items:[

 {
  name:"Git",
  level:90,
  icon:<FaGitAlt/>
 },


 {
  name:"Docker",
  level:75,
  icon:<FaDocker/>
 },


 {
  name:"Figma",
  level:85,
  icon:<FaFigma/>
 },


 {
  name:"Database Design",
  level:85,
  icon:<FaDatabase/>
 }

 ]

}

];




export default function Skills(){

return (

<section id="skills">


<div className="section_title">

<p>
My Technical Skills
</p>

<h2>
Skills & Experience
</h2>

</div>




<div className="skills_container">


{
skills.map((category,index)=>(


<motion.div

className="skill_category"

key={index}

initial={{
opacity:0,
y:50
}}

whileInView={{
opacity:1,
y:0
}}

transition={{
duration:.5,
delay:index*.2
}}

viewport={{
once:true
}}

>


<h3>
{category.title}
</h3>



<div className="skill_list">


{
category.items.map((skill,i)=>(


<div 
className="skill"
key={i}
>


<div className="skill_header">


<div className="skill_name">

<span>
{skill.icon}
</span>

<p>
{skill.name}
</p>

</div>


<span>
{skill.level}%
</span>


</div>




<div className="progress">


<motion.div

className="progress_bar"

initial={{
width:0
}}

whileInView={{
width:`${skill.level}%`
}}

transition={{
duration:1
}}

viewport={{
once:true
}}

/>


</div>



</div>


))

}


</div>


</motion.div>


))

}



</div>


</section>


)

}