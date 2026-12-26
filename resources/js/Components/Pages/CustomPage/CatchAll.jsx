import { useParams } from "react-router";
import { useContent } from "../../../content/ContentProvider";
import { findCustomPage } from "../../../lib/pages";
import CustomPage from "./CustomPage";
import NotFound from "../NotFound/NotFound";

// Any address that is not a built-in page: show the matching custom page, otherwise the 404 page.
const CatchAll = () => {
    const { c } = useContent();
    const params = useParams();
    const page = findCustomPage(c, params["*"]);
    // key makes React start fresh when moving from one custom page to another
    return page ? <CustomPage key={page.slug} page={page} /> : <NotFound />;
};

export default CatchAll;
