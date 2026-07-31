import {
createContext,
useContext,
useEffect,
useState
} from "react";


type ThemeContextType = {

theme:string;

toggleTheme:()=>void;

};


const ThemeContext =
createContext<ThemeContextType | undefined>(undefined);



export function ThemeProvider({
children
}:{
children:React.ReactNode
}){


const [theme,setTheme]=useState(
localStorage.getItem("theme") || "dark"
);



useEffect(()=>{

document.documentElement.className=theme;

localStorage.setItem(
"theme",
theme
);

},[theme]);



const toggleTheme=()=>{

setTheme(
theme==="dark"
?"light"
:"dark"
);

};



return (

<ThemeContext.Provider

value={{
theme,
toggleTheme
}}

>

{children}

</ThemeContext.Provider>

)

}



export function useTheme(){

const context=
useContext(ThemeContext);


if(!context){

throw new Error(
"ThemeProvider missing"
);

}


return context;

}