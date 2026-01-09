

function StatsCard({ statsIcon, statsTitle, statsNumber, children }) {
    return (
        <>
            <div className="flex items-center gap-[20px]">
                <div className="text-[#00AC4F] bg-gradient-to-b from-[#D3FFE7] to-[#EFFFF6] p-[22px] rounded-full" >
                    {statsIcon} 
                </div>
                <div>
                    <p className="text-sm text-[#ACACAC]">{statsTitle}</p>
                    <h2 className="text-[32px] text-[#333333] font-semibold">{statsNumber}</h2>
                    {children}
                </div>
            </div>
        </>
    )
}

export default StatsCard