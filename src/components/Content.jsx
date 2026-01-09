import Header from "./Header";
import Statistics from "./Statistics";
import Product from "./Product.jsx";

function Content() {
    return (
        <>
            <div className="pl-[77px] pr-[95px] pt-[41px] w-[100vw]">
                <Header />
                <Statistics />
                <Product />
            </div>
        </>
    )
}

export default Content;