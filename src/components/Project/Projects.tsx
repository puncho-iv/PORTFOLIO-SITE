import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import moviedb from "../../assets/Screenshot from 2025-04-06 09-44-03.png";

import IMG2 from "../../assets/16.jpg";
import pnd from "../../assets/dashboard_duologo.svg";
import "./Projects.css";


const projects = [

    {
        title: "HR Management System",

        description:
            "Enterprise HR platform managing employees, attendance, payroll, leave management and company operations.",

        technologies: [
            "React",
            "TypeScript",
            "NestJS",
            "GraphQL",
            "PostgreSQL"
        ],

        image: "/projects/hr.png",

        github: "#",

        demo: "#"
    },


    {
        title: "Payroll & Attendance System",

        description:
            "Automated payroll processing platform with salary calculations, SSNIT deductions, overtime management and attendance tracking.",

        technologies: [
            "React",
            "NestJS",
            "GraphQL",
            "PostgreSQL"
        ],

        image: "/projects/payroll.png",

        github: "#",

        demo: "#"
    },



    {
        title: "Asset Management System",

        description:
            "Digital asset tracking system with QR codes, employee assignments and complete asset lifecycle management.",

        technologies: [
            "React",
            "Node.js",
            "PostgreSQL",
            "QR Code"
        ],

        image: "/projects/assets.png",

        github: "#",

        demo: "#"
    },



    {
     

        description:
            "Healthcare management platform for patients, doctors, appointments and medical records.",

        image: pnd,
            technologies: [
            "React",
            "JavaScript",
            "API Integration",
            "CSS"
        ],
        title: "Pay and Drive Landing Page",
        github: "",
        demo: "https://pnd-landing-page-9qwyk.ondigitalocean.app/",

    },



    {
        title: "Movie Database",

        description:
            "A movie discovery application allowing users to browse movies, search titles, view details and explore movie information.",

        technologies: [
            "React",
            "JavaScript",
            "API Integration",
            "CSS"
        ],

        image: moviedb,

        github: "https://github.com/puncho-iv/movieDatabase-corrections-",

        demo: "https://movie-db-alpha-drab.vercel.app/"
    },



    {
        title: "Graphic Design",

        description:
            "Creative branding designs including logos, flyers, social media graphics and modern visual identities.",

        technologies: [
            "Figma",
            "Illustrator",
            "Photoshop",
            "Branding"
        ],

        image: IMG2,

        github: "https://github.com/puncho-iv",

        demo: "https://www.behance.net/UNICUSDESIGNS"
    }


];




export default function Projects() {


    return (

        <section id="projects">


            <div className="section_title">

                <p>
                    My Recent Work
                </p>

                <h2>
                    Projects
                </h2>

            </div>




            <div className="projects_container">


                {
                    projects.map((project, index) => (


                        <motion.article

                            className="project_card"

                            key={index}


                            initial={{
                                opacity: 0,
                                y: 50
                            }}


                            whileInView={{
                                opacity: 1,
                                y: 0
                            }}


                            transition={{
                                duration: .5,
                                delay: index * .1
                            }}


                            viewport={{
                                once: true
                            }}

                        >


                            <div className="project_image">


                        <img

src={project.image}

alt={project.title}

className={
project.title === "Pay and Drive Landing Page"
? "pnd_image"
: ""
}

/>

                            </div>





                            <div className="project_content">


                                <h3>

                                    {project.title}

                                </h3>



                                <p>

                                    {project.description}

                                </p>




                                <div className="technologies">


                                    {

                                        project.technologies.map((tech, i) => (

                                            <span key={i}>

                                                {tech}

                                            </span>

                                        ))

                                    }


                                </div>





                                <div className="project_buttons">


                                    <a

                                        href={project.github}

                                        target="_blank"

                                        rel="noreferrer"

                                    >

                                        <FaGithub />

                                        Github

                                    </a>



                                    <a

                                        href={project.demo}

                                        target="_blank"

                                        rel="noreferrer"

                                    >

                                        <FaExternalLinkAlt />

                                        Live Demo

                                    </a>



                                </div>


                            </div>


                        </motion.article>


                    ))

                }


            </div>


        </section>


    )

}