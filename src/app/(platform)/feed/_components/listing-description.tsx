"use client";

import { useState } from "react";

const MAX_LENGTH = 150;

export default function ListingDescription({ description }: { description: string }) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (description.length < MAX_LENGTH)
    return <p className="text-sm text-gray-800 mb-6 cursor-pointer">{description}</p>;

  const truncatedText = description.slice(0, MAX_LENGTH) + "...";

  return (
    <p className="text-sm text-gray-800 mb-6 cursor-pointer">
      {isExpanded ? description : truncatedText}

      <button onClick={() => setIsExpanded(!isExpanded)}>
        <span className="text-brand-primary">{isExpanded ? " See less" : " See more"}</span>
      </button>
    </p>
  );
}
