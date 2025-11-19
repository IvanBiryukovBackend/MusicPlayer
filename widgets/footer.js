import { Logo } from "../share/ui"


export const Footer = () =>{
    return(
        <div className="bg-black flex flex-col items-center justify-center py-10 mt-auto">
            <Logo/>
            <p className="font-[Inter] font-normal text-white text-[20px] pt-6"> 2025 MUSIC.</p>
        </div>  
    )
}