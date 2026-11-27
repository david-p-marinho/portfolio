import TechProps from "@/types/techProps";
import { iconMap } from "@/utils/iconMap";
import { RiQuestionLine } from "react-icons/ri";

export default function TechCards({logo, name, color}: TechProps) {
    const LogoIcon = iconMap[logo] || RiQuestionLine

    return(
        <div style={{'--main-color': color} as React.CSSProperties} className="w-37 h-45 glass-effect flex justify-center items-center border hover:shadow-lg rounded-md! hover:bg-[var(--main-color)]! transition-all duration-300 hover:scale-110 hover:cursor-pointer group">
            <LogoIcon style={{'--active-color': color == "#ffffff" ? "#000000": "#ffffff"} as React.CSSProperties} className="w-[30px] h-[30px] text-[var(--main-color)] group-hover:text-[var(--active-color)] transition-colors"/>

            <p style={{'--active-color': color == "#ffffff" ? "#000000": "#ffffff"} as React.CSSProperties} className="absolute bottom-5 text-[var(--main-color)] group-hover:text-[var(--active-color)] font-bold group-hover:block">{name}</p>
        </div>
    )
}