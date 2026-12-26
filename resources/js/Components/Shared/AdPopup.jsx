import { useEffect, useRef, useState } from "react";
import { useContent } from "../../content/ContentProvider";
import { isOn } from "../../lib/content";
import SmartLink from "./SmartLink";
import Icon from "./Icon";

const SEEN = "ad.seen";

// Advertisement uploaded in Site Settings. Shown once per visit; a new image is shown again.
const AdPopup = () => {
    const { c } = useContent();
    const image = c("global.ad.image");
    const link = String(c("global.ad.link") ?? "").trim();
    const title = c("global.ad.title");
    const enabled = isOn(c("global.ad.show")) && !!image;
    const [open, setOpen] = useState(false);
    const closeRef = useRef(null);

    useEffect(() => {
        if (!enabled || sessionStorage.getItem(SEEN) === image) return;
        const timer = setTimeout(() => setOpen(true), 1200);
        return () => clearTimeout(timer);
    }, [enabled, image]);

    const close = () => {
        sessionStorage.setItem(SEEN, image);
        setOpen(false);
    };

    useEffect(() => {
        if (!open) return;
        const previous = document.activeElement;
        closeRef.current?.focus();
        const onKey = (e) => {
            if (e.key !== "Escape") return;
            sessionStorage.setItem(SEEN, image);
            setOpen(false);
        };
        window.addEventListener("keydown", onKey);
        return () => {
            window.removeEventListener("keydown", onKey);
            previous?.focus?.();
        };
    }, [open, image]);

    if (!open || !enabled) return null;
    // If the image cannot be loaded, no empty box is left on the screen
    const picture = <img src={image} alt={title || "Advertisement"} onError={close} className="block max-h-[78vh] w-auto max-w-full rounded-2xl" />;

    return (
        <div role="dialog" aria-modal="true" aria-label={title || "Advertisement"} onClick={close} className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-5">
            <div onClick={(e) => e.stopPropagation()} className="animate-fade-in relative max-w-2xl">
                {link ? (
                    <SmartLink to={link} onClick={close} className="block">
                        {picture}
                    </SmartLink>
                ) : (
                    picture
                )}
                <button
                    ref={closeRef}
                    type="button"
                    aria-label="Close"
                    onClick={close}
                    className="absolute -top-3 -right-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-950 shadow-lg"
                >
                    <Icon name="x" className="h-5 w-5" />
                </button>
            </div>
        </div>
    );
};

export default AdPopup;
