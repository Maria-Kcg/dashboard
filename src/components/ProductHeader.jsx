import { Search, ChevronDown } from 'lucide-react';

function ProductHeader({ search, setSearch }) {
    return (
        <>
            <div className="flex justify-between items-center mb-[40px] ">
                <div>
                    <h2 className="text-[22px] font-semibold">All Customers</h2>
                    <p className="text-sm text-[#16C098] ">Active Members</p>
                </div>

                <div className="flex items-center gap-[16px]">
                    <div className="flex items-center gap-[8px] rounded-[12px] py-[7px] px-[8px] bg-[#F9FBFF]">
                        <Search className="cursor-pointer text-[#7E7E7E]" />
                        <input type="search" placeholder="Search" value={search}
                            className="text-sm text-[#B5B7C0] bg-[#F9FBFF] focus:outline-none"
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <select name="short" id="short-select" className="flex items-center gap-[7px] bg-[#F9FBFF] text-xs text-[#7E7E7E] 
                    py-[10px] px-[15px] pr-[10px] rounded-[12px] outline-none">
                        <option value="newest">Short by : Newest</option>
                    </select>
                </div>
            </div>
        </>
    )
}

export default ProductHeader;