import { Outlet, ScrollRestoration } from "react-router";
import Header from "../Shared/Header";
import Footer from "../Shared/Footer";
import AdPopup from "../Shared/AdPopup";


const Root = () => {
    return (
        <div>
            <Header></Header>
            <Outlet></Outlet>
            <Footer></Footer>
            <AdPopup></AdPopup>
            {/* Opens every new page from the top */}
            <ScrollRestoration />

        </div>
    );
};

export default Root;