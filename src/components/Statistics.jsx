import StatsCard from "./StatsCard";
import { UsersRound, UserRoundCheck, LaptopMinimal, ArrowUp, ArrowDown } from "lucide-react";
import profile1 from "@/assets/images/profile1.png";
import profile2 from "@/assets/images/profile2.png";
import profile3 from "@/assets/images/profile3.png";
import profile4 from "@/assets/images/profile4.png";
import profile5 from "@/assets/images/profile5.png";

function Statistics() {
    let stats = [
        {
            statsIcon: <UsersRound size={42} />, statsTitle: "Total Customers", statsNumber: "5,423", statsContent: (
                <div className="flex items-center">
                    <span className="flex text-[#00AC4F]"> <ArrowUp size={20} /> </span>
                    <p className="text-xs text-[#292D32]">
                        <span className="text-[#00AC4F] mx-1">
                            16%
                        </span>
                        this month
                    </p>
                </div>
            )
        },
        {
            statsIcon: <UserRoundCheck size={40} />, statsTitle: "Members", statsNumber: "1,893", statsContent: (
                <div className="flex items-center">
                    <span className="flex text-[#D0004B]"> <ArrowDown size={20} /> </span>
                    <p className="text-xs text-[#292D32]">
                        <span className="text-[#D0004B] mx-1">
                            1%
                        </span>
                        this month
                    </p>
                </div>
            )
        },
        {
            statsIcon: <LaptopMinimal size={42} />, statsTitle: "Active Now", statsNumber: "189", statsContent: (
                <div className="flex items-center -space-x-2">
                    <img src={profile1} alt="profile1" />
                    <img src={profile2} alt="profile2" />
                    <img src={profile3} alt="profile3" />
                    <img src={profile4} alt="profile4" />
                    <img src={profile5} alt="profile5" />
                </div>
            )
        }
    ];

    return (
        <>
            <div className="flex justify-between pt-[31px] pb-[33px] px-[50px] bg-white rounded-[30px] divide-x divide-[#F0F0F0] mb-[40px]">
                {
                    stats.map((stat, index) => (
                        <StatsCard key={index} statsIcon={stat.statsIcon} statsTitle={stat.statsTitle} statsNumber={stat.statsNumber}>
                            {stat.statsContent}
                        </StatsCard>
                    ))
                }
            </div>
        </>
    )
}

export default Statistics;