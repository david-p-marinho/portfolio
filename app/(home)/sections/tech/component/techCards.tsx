import TechProps from "@/types/techProps";
import { iconMap } from "@/utils/iconMap";
import { RiQuestionLine } from "react-icons/ri";
import { PlanetIcon } from "../../../../../components/planetIcon";
import { useState } from "react";

export default function TechCards({logo, name, color}: TechProps) {
    const LogoIcon = iconMap[logo] || RiQuestionLine
    const [hovered, setHovered] = useState(false)

    return(
        <div style={{'--main-color': color} as React.CSSProperties} className="h-fit group flex flex-col justify-between items-center" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} >
            <div className="flex justify-center items-center w-25 h-25">
                <PlanetIcon variant={hovered? "fill":"line"} color="var(--main-color)"/>
                <LogoIcon style={{'--active-color': color == "#ffffff" ? "#000000": "#ffffff"} as React.CSSProperties} className="w-[20px] h-[20px] md:w-[30px] md:h-[30px] z-10 text-[var(--main-color)] group-hover:text-[var(--active-color)] transition-colors"/>
            </div>

            <p style={{'--active-color': color == "#ffffff" ? "#000000": "#ffffff"} as React.CSSProperties} className="text-[var(--main-color)] md:text-transparent  group-hover:text-[var(--main-color)] font-bold group-hover:block">{name}</p>
        </div>
    )
}