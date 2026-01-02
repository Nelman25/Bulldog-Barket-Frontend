type ListingActionButtonProps = {
  listingId: string;
  type: "single" | "bulk";
};

export default function ListingActionButton({ listingId, type }: ListingActionButtonProps) {
  return (
    <button className="col-span-2 bg-brand-primary rounded-lg">
      <span className="text-white font-bold">
        {type === "single" ? "Request Item" : "Order Now"}
      </span>
    </button>
  );
}
