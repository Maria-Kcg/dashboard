import ProductHeader from "./ProductHeader"
import ProductCustomers from "./ProductCustomers"
import ProductFooter from "./ProductFooter"
import { useState } from "react"

function Product() {
    const [search, setSearch] = useState("");
    return (
        <>
            <div className="pt-[30px] pb-[40px] pl-[38px] pr-[56px] bg-white rounded-[30px]">
                <ProductHeader search={search} setSearch={setSearch} />
                <ProductCustomers search={search} />
                <ProductFooter />
            </div>
        </>
    )
}

export default Product