import clsx from "clsx";

export default function FeedFilterButtons() {
  const filters = ["All Posts", "Single", "Bulk/Food"];

  return (
    <div className="flex gap-4 my-4 px-1">
      {filters.map((filter, index) => (
        <button
          key={index}
          className={clsx(
            "text-sm px-4 py-2 rounded-full",
            filter === "All Posts"
              ? "text-white bg-brand-primary"
              : "text-gray-500 border border-gray-200 bg-white"
          )}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
