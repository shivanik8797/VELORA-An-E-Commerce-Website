import React,{createContext,useContext,useState,useEffect} from 'react';
const ThemeContext=createContext();
export function ThemeProvider({children}){
 const [theme,setTheme]=useState(()=>localStorage.getItem('velora.theme')==='dark'?'dark':'light');
 useEffect(()=>{document.documentElement.dataset.theme=theme;document.documentElement.style.colorScheme=theme;localStorage.setItem('velora.theme',theme);document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='dark'?'#171313':'#f8f5ef')},[theme]);
 return <ThemeContext.Provider value={{theme,toggle:()=>setTheme(x=>x==='dark'?'light':'dark')}}>{children}</ThemeContext.Provider>
}
export const useTheme=()=>useContext(ThemeContext);
