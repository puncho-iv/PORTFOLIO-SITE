import { motion } from "framer-motion";

import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaWhatsapp
} from "react-icons/fa";

import "./Contact.css";


const contacts = [

{
icon:<FaEnvelope/>,
title:"Email",
value:"ebenezerclottey95@yahoo.co.uk",
link:"mailto:ebenezerclottey95@yahoo.co.uk"
},


{
icon:<FaLinkedin/>,
title:"LinkedIn",
value:"https://www.linkedin.com/in/omaniclottey/",
link:"#"
},


{
icon:<FaGithub/>,
title:"Github",
value:"https://github.com/puncho-iv",
link:"#"
},


{
icon:<FaWhatsapp/>,
title:"WhatsApp",
value:"Chat With Me",
link:"https://web.whatsapp.com/"
}

];



export default function Contact(){

return (

<section id="contact">


<div className="section_title">

<p>
Get In Touch
</p>

<h2>
Contact Me
</h2>

</div>



<div className="contact_container">



<motion.div

className="contact_info"

initial={{
opacity:0,
x:-50
}}

whileInView={{
opacity:1,
x:0
}}

viewport={{
once:true
}}

>


<h3>
Let's build something amazing
</h3>


<p>

Have a project idea, business system,
or software requirement?

Let's discuss how I can help.

</p>



<div className="contact_cards">


{
contacts.map((item,index)=>(


<a

key={index}

href={item.link}

target="_blank"

className="contact_card"

>


<div className="contact_icon">
  {item.icon}
</div>

<div className="contact_text">

<h4>
{item.title}
</h4>

<p>
{item.value}
</p>

</div>

</a>


))

}


</div>


</motion.div>





<motion.form

className="contact_form"

initial={{
opacity:0,
x:50
}}

whileInView={{
opacity:1,
x:0
}}

viewport={{
once:true
}}

>


<input

type="text"

placeholder="Your Name"

/>



<input

type="email"

placeholder="Your Email"

/>



<input

type="text"

placeholder="Subject"

/>



<textarea

placeholder="Your Message"

/>



<button>

Send Message

</button>


</motion.form>



</div>


</section>

)

}