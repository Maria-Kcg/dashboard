import { Search } from 'lucide-react';

function Header() {
    return (
        <>
            <header className="flex justify-between ">
                <h1 className="text-2xl">Hello Evano 👋🏼,</h1>
                <div className="flex gap-[8px] text-[#7E7E7E] rounded-[12px] py-[7px] px-[8px] mb-[39px] bg-white">
                    <Search className="cursor-pointer" />
                    <input type="search" placeholder="Search" className="text-sm focus:outline-none" />
                </div>
            </header>
        </>
    )
}

export default Header;