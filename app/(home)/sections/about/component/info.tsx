import AboutText from "@/data/about.json"
import { RiFile2Line, RiSpaceShipLine } from "react-icons/ri"

interface aboutText {
    text: string
}

export default function Info() {
    const data: aboutText = AboutText
    return (
        <div className="w-full mb-15">
            <h2 className="text-xl font-bold leading-tight text-center mb-5">Sobre Mim</h2>

            <p className="mb-10">{data.text}</p>

            <div className="flex gap-4 justify-center items-center">
                <a href={"https://drive.google.com/uc?export=download&id=1X4PgrlRP-4pv-r0URroF5L2mj43XlZsd"}>
                    <div className="btn w-50!">
                        <RiFile2Line className="h-[26px] w-[26px]" />
                        <p>Ver meu CV</p>
                    </div>
                </a>
                <a className="cursor-pointer">
                    <div className="btn w-50!">
                        <RiSpaceShipLine className="h-[26px] w-[26px]" />
                        <p>Ver minha carreira</p>
                    </div>
                </a>
            </div>
        </div>
    )
}