import { ChevronLeft, ChevronRight } from "lucide-react";

function ProductFooter() {
    return (
        <>
            <div className="flex justify-between items-center">
                <p className="text-sm text-[#B5B7C0]">Showing data 1 to 8 of  256K entries</p>
                <div className="flex items-center gap-[12px]">
                    <button className="bg-[#F5F5F5] text-[#404B52] hover:bg-[#5932EA] hover:text-white rounded-[4px] px-[9px] py-[6px]" >
                        <ChevronLeft size={16} />
                    </button>

                    <button className="text-xs bg-[#5932EA] text-white rounded-[4px] px-[12px] py-[6px]" >1</button>
                    <button className="bg-[#F5F5F5] text-xs text-[#404B52] hover:bg-[#5932EA] hover:text-white active:bg-[#5932EA] active:text-white rounded-[4px] px-[9px] py-[6px]" >2</button>
                    <button className="bg-[#F5F5F5] text-xs text-[#404B52] hover:bg-[#5932EA] hover:text-white active:bg-[#5932EA] active:text-white rounded-[4px] px-[9px] py-[6px]" >3</button>
                    <button className="bg-[#F5F5F5] text-xs text-[#404B52] hover:bg-[#5932EA] hover:text-white active:bg-[#5932EA] active:text-white rounded-[4px] px-[9px] py-[6px]" >4</button>
                    <p>...</p>
                    <button className="bg-[#F5F5F5] text-xs text-[#404B52] hover:bg-[#5932EA] hover:text-white active:bg-[#5932EA] active:text-white rounded-[4px] px-[9px] py-[6px]" >40</button>

                    <button className="bg-[#F5F5F5] text-[#404B52] hover:bg-[#5932EA] hover:text-white rounded-[4px] px-[9px] py-[6px]" >
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>
        </>
    )
}

export default ProductFooter;