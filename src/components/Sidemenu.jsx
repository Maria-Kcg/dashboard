import { Bolt, KeyRound, Box, SquareUserRound, Wallet, BadgePercent, MessageCircleQuestionMark, ChevronRight, ChevronDown } from "lucide-react";
import { useState } from "react"
const menuItems = [
    { icons: <KeyRound size={24} />, label: "Dashboard", menuOpen: "", path: "" },
    { icons: <Box size={24} />, label: "Product", menuOpen: <ChevronRight size={16} />, path: "" },
    { icons: <SquareUserRound size={24} />, label: "Custumers", menuOpen: <ChevronRight size={16} />, path: "/customers" },
    { icons: <Wallet size={24} />, label: "Income", menuOpen: <ChevronRight size={16} />, path: "" },
    { icons: <BadgePercent size={24} />, label: "Promote", menuOpen: <ChevronRight size={16} />, path: "" },
    { icons: <MessageCircleQuestionMark size={24} />, label: "Help", menuOpen: <ChevronRight size={16} />, path: "" }
];
import { Button } from "./ui/button";
import profile from "@/assets/images/profile.png";

function Sidemenu() {
    const [open, setOpen] = useState(true);
    const [activeItem, setActiveItem] = useState("Customers")

    return (
        <>
            < nav className={`menu bg-white h-[100%] px-[28px] pt-[36px] duration-500 ${open ? "w-[306px] " : "w-[102px]"} `}>
                <div className="flex gap-2 mb-[53px] items-center">
                    <div className="relative group">
                        <Bolt size={37} className="cursor-pointer" onClick={() => setOpen(!open)} />
                        <span className="absolute p-2 hidden group-hover:block text-sm text-[#5932EA] w-[150px] shadow rounded">{open ? "Fermer la barre" : "Ouvrir la barre"}</span>
                    </div>
                    <h2 className={`text-[26px] font-semibold ${!open && "hidden"} duration-500`}>
                        Dashboard <span className="text-[10px] text-[#838383]">v.01</span>
                    </h2>
                </div>

                <ul className="text-[#9197B3]">
                    {
                        menuItems.map((item, index) => {
                            return (
                                <li key={index}
                                    onClick={() => setActiveItem(item.label)}
                                    className={`
                                        item flex justify-between items-center mb-[18px] py-[11px] pl-[11px] pr-[8px] rounded-lg relative group
                                        ${activeItem === item.label ? "bg-[#5932EA] text-white" : "hover:bg-[#5932EA] hover:text-white"}
                                    `}>
                                    <div className="flex gap-[14px] items-center">
                                        {item.icons}
                                        <p className={`text-sm ${!open && "hidden"} overflow-hidden duration-500`}>{item.label}</p>
                                        <p className={`${open && "hidden"} absolute left-20 shadow-md p-2 rounded-md opacity-0
                                            w-0 p-0 duration-300 group-hover:w-fit group-hover:opacity-100 group-hover:p-2 group-hover:left-20 group-hover:text-[#5932EA]
                                            `}>{item.label}
                                        </p>
                                    </div>
                                    {item.menuOpen}
                                </li>
                            )
                        })
                    }
                </ul>

                <div className={`text-center text-white bg-[#4925E9] mt-[360px] mb-[48px] pt-[26px] rounded-[20px] bg-gradient-to-br from-[#EAABF0] to-[#4623E9] ${!open && "hidden duration-500"} `}>
                    <p className="mx-[34px] text-sm mb-[20px] ">Upgrade to  PRO to get access all Features!</p>
                    <Button className="bg-white text-[#4925E9] mx-[24px] px-[55px] mb-[22px] rounded-full hover:bg-[#EAABF0] hover:text-white shadow-none border-none">Get Pro Now!</Button>
                </div>

                <div className="flex justify-between items-center pb-[78px] ">
                    <div className="flex gap-[12px]">
                        <img src={profile} alt="photo de profil de evano" className={`${!open && "mt-[575px]"}`} />
                        <div className={`${!open && "hidden"}`}>
                            <p className="text-sm">Evano</p>
                            <p className="text-xs text-[#757575]">Project Manager</p>
                        </div>
                    </div>
                    <ChevronDown className={`cursor-pointer hidden lg:block ${!open && "hidden duration-500"}`} />
                </div>
            </nav >
        </>
    )
}
export default Sidemenu;