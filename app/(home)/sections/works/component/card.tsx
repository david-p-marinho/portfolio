import WorkProps from "@/types/workProps";
import { iconMap } from "@/utils/iconMap";
import { RiGlobalLine, RiQuestionLine } from "react-icons/ri";

export default function Card({title, icon, resume}: WorkProps) {
    const WorkIcon = iconMap[icon] || RiQuestionLine
    return (
        <div className="glass-effect my-4 md:w-75 mx-2 flex flex-col items-center group hover:bg-[#2D87AD]!">
            <WorkIcon className="w-[30px] h-[30px] my-5 text-[#52B8E3] group-hover:text-white" />
            <h3 className="text-[16px] font-bold mb-2 text-white">{title}</h3>
            <p className="text-[14px] text-white">{resume}</p>
        </div>
    )
}