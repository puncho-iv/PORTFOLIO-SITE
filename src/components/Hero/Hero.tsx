import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";
import "./Hero.css"
import resume from "../../assets/EBENEZER OMANI CLOTTEY CV-1.pdf"

import laptop from "../../assets/laptop.png";


export default function Hero() {


return (

<section id="home" className="hero">


<div className="hero_background"></div>


<div className="hero_container">


{/* LEFT CONTENT */}

<motion.div

className="hero_content"

initial={{
opacity:0,
x:-80
}}

animate={{
opacity:1,
x:0
}}

transition={{
duration:0.8
}}

>


<p className="hello">
Hello, I'm
</p>


<h1>
Ebenezer Omani Clottey
</h1>


<h2>

<TypeAnimation

sequence={[

"Full Stack Developer",
1500,

"React Developer",
1500,

"NestJS Developer",
1500,

"Software Engineer",
1500

]}

speed={50}

repeat={Infinity}

/>

</h2>



<p className="hero_description">

I build modern, scalable web applications
using React, TypeScript, NestJS, GraphQL
and PostgreSQL.

</p>



<div className="hero_buttons">


<a
href={resume}
download
className="btn primary"
>
Download CV
</a>



<a
href="#contact"
className="btn secondary"
>
Let's Talk
</a>


</div>



<div className="socials">


<a href="https://github.com"
target="_blank">

<FaGithub/>

</a>


<a href="https://linkedin.com"
target="_blank">

<FaLinkedin/>

</a>


<a href="mailto:your@email.com">

<FaEnvelope/>

</a>


</div>



</motion.div>





{/* IMAGE */}


<motion.div

className="hero_image"

initial={{
opacity:0,
scale:.7
}}

animate={{
opacity:1,
scale:1
}}

transition={{
duration:1
}}

>


<div className="glow"></div>


<img

src={laptop}

alt="developer"

/>


</motion.div>




</div>



<motion.a

href="#about"

className="scroll"

animate={{
y:[0,10,0]
}}

transition={{
repeat:Infinity,
duration:1.5
}}

>

Scroll Down

</motion.a>



</section>


)

}