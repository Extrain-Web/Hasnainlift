import { Link } from "react-router";

// Link that works for both pages ("/about") and external / tel: / mailto: addresses.
const SmartLink = ({ to = "", children, ...props }) => {
    const target = String(to ?? "").trim();
    if (target.startsWith("/")) {
        return (
            <Link to={target} {...props}>
                {children}
            </Link>
        );
    }
    const external = /^https?:/i.test(target);
    return (
        <a
            href={target || "#"}
            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
            {...props}
        >
            {children}
        </a>
    );
};

export default SmartLink;
