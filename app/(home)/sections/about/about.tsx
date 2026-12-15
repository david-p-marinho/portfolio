import Image from "next/image";
import Info from "./component/info";

export default function About() {
    return (
        <div className="w-full h-screen py-10 flex flex-col items-center gap-4">
            <h2 className="subtitle">04 / SOBRE MIM</h2>
            <div className="flex w-full items-center justify-center md:justify-evenly">
                <div className="md:flex items-center justify-center hidden">
                    
                    <Image className="rounded-md z-10" width={440} height={565} src={"/about2.png"} alt={""} />
                </div>
                <div className="w-full mx-3 md:w-[40dvw] glass-effect text-white flex flex-col items-center hidden">
                    <Info />
                </div>
            </div>
        </div>
    )
}