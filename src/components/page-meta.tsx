import { useEffect } from "react";
import type { PageMetadata } from "../content/metadata";

export function PageMeta({ metadata }: { metadata: PageMetadata }) {
    useEffect(() => {
        document.title = metadata.title;
        let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
        if (!description) {
            description = document.createElement("meta");
            description.name = "description";
            document.head.appendChild(description);
        }
        description.content = metadata.description;
    }, [metadata]);

    return null;
}
