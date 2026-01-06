import clsx from "clsx";
import { FaFacebookMessenger } from "react-icons/fa";

export default function ContactSellerButton({ link }: { link: string }) {
  const isEmpty = link === "";

  return (
    <button
      disabled={isEmpty}
      className={clsx(
        "col-span-1 border border-gray-200 bg-white py-2 rounded-lg flex items-center justify-center space-x-2",
        isEmpty ? "cursor-not-allowed text-gray-500" : "text-[#0099FF]"
      )}
    >
      <FaFacebookMessenger className="size-4" />
      <span className="font-bold">Chat</span>
    </button>
  );
}
