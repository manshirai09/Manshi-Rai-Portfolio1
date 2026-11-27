import React, { useEffect } from "react";

interface ReactHelmetProps {
  title: string;
  description: string;
}

/**
 * ReactHelmet - Dynamically updates the document <title> and meta description.
 * Utilizes standard React 19 metadata hoisting, backed by direct browser DOM
 * mutations for flawless local rendering across all browsers.
 */
export default function ReactHelmet({ title, description }: ReactHelmetProps) {
  useEffect(() => {
    // Synchronize document title
    document.title = title;
    
    // Synchronize meta description tag
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.setAttribute("name", "description");
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute("content", description);
  }, [title, description]);

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
    </>
  );
}
