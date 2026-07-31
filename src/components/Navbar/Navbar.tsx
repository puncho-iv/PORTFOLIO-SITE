import {
  Menu,
  Moon,
  Sun,
  X
} from "lucide-react";

import {
  useEffect,
  useState
} from "react";

import {
  Link
} from "react-scroll";

import {
  useTheme
} from "../../context/themeContext";

import "./Navbar.css";


const links = [
  "home",
  "about",
  "skills",
  "projects",
  "experience",
  "services",
  "contact",
];


export default function Navbar() {


const [open,setOpen] = useState(false);

const [active,setActive] = useState("home");


const {
  theme,
  toggleTheme
} = useTheme();



useEffect(()=>{


const sections =
document.querySelectorAll("section");



const observer =
new IntersectionObserver(

(entries)=>{


entries.forEach((entry)=>{


if(entry.isIntersecting){

setActive(entry.target.id);

}


});


},

{
threshold:0.5
}


);



sections.forEach(section=>{

observer.observe(section);

});



return ()=>{

observer.disconnect();

};


},[]);




return (

<header className="
fixed 
top-0 
left-0 
w-full 
z-50
backdrop-blur-xl
bg-slate-950/70
border-b
border-slate-800
">


<div className="
max-w-[1440px]
mx-auto
grid
grid-cols-3
items-center
px-6
py-4
">


{/* LOGO */}

<h1 className="
text-xl
font-bold
text-blue-400
">

EO.

</h1>





{/* DESKTOP NAV */}

<nav className="
hidden
md:flex
items-center
gap-8
">


{
links.map((link)=>(


<Link

key={link}

to={link}

smooth={true}

duration={600}

spy={true}

onClick={()=>setActive(link)}

className={

`
nav_link
cursor-pointer
capitalize
transition

${active === link ? "active" : ""}

`

}

>


{link}


</Link>


))

}


</nav>





{/* ACTIONS */}


<div className="
flex
items-center
gap-4
">








{/* MOBILE MENU BUTTON */}

<button

onClick={()=>setOpen(!open)}

className="
md:hidden
"

>


{

open

?

<X/>

:

<Menu/>

}


</button>

{/* THEME */}

{/* <button

onClick={toggleTheme}

className="theme_btn"

>


{

theme === "dark"

?

<Sun size={20}/>

:

<Moon size={20}/>

}


</button> */}



</div>





</div>





{/* MOBILE MENU */}


{

open && (


<div className="
md:hidden
bg-slate-900
border-t
border-slate-800
">


{

links.map((link)=>(


<Link

key={link}

to={link}

smooth={true}

duration={600}

onClick={()=>{

setActive(link);

setOpen(false);

}}

className={

`

mobile_link
block
px-6
py-4
capitalize
border-b
border-slate-800
cursor-pointer

${active === link ? "active" : ""}

`

}


>


{link}


</Link>


))


}


</div>


)

}




</header>


)

}