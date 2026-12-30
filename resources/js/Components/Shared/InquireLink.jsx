import { Link } from "react-router";
import { useContent } from "../../content/ContentProvider";
import { whatsappLink } from "../../lib/whatsapp";

// Enquiry button: opens WhatsApp with the message already written.
// While no WhatsApp number is saved in the admin panel it opens the contact form instead.
const InquireLink = ({ about = "", children, ...rest }) => {
    const { c } = useContent();
    const message = String(c("global.contact.whatsappMessage") ?? "").replaceAll("{product}", about);
    const link = whatsappLink(c("global.contact.whatsapp"), message);

    return link ? (
        <a href={link} target="_blank" rel="noopener noreferrer" {...rest}>
            {children}
        </a>
    ) : (
        <Link to={`/contact?product=${encodeURIComponent(about)}`} {...rest}>
            {children}
        </Link>
    );
};

export default InquireLink;
