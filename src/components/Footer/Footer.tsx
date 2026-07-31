import {
FaGithub,
FaLinkedin,
FaEnvelope
} from "react-icons/fa";

import "./Footer.css";


export default function Footer(){

return (

<footer>


<h2>
Ebenezer Omani Clottey
</h2>


<p>
Full Stack Developer
</p>



<div className="footer_links">


<a href="#">
<FaGithub/>
</a>


<a href="#">
<FaLinkedin/>
</a>


<a href="mailto:your.email@gmail.com">
<FaEnvelope/>
</a>


</div>



<p className="copyright">

© {new Date().getFullYear()}
Ebenezer Omani Clottey.
All rights reserved.

</p>



</footer>

)

}