import { FaFacebookMessenger } from "react-icons/fa";

export default function ContactSellerButton() {
  return (
    <button className="col-span-1 border border-gray-200 bg-white py-2 rounded-lg text-[#0099FF] flex items-center justify-center space-x-2">
      <FaFacebookMessenger className="size-4" />
      <span className="font-bold">Chat</span>
    </button>
  );
}
