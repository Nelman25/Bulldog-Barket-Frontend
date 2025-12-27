import logo from "@/public/logo.svg";
import Image from "next/image";

export default function LoginPanel() {
  return (
    <div className="w-full flex flex-col justify-between bg-brand-primary rounded-tl-2xl rounded-bl-2xl p-12 pr-0">
      <div>
        <div className="flex space-x-2 items-center">
          <Image src={logo} alt="CampusMarket Logo" width={24} height={27} />
          <span className="text-white font-bold text-[28px]">Bulldog Barket</span>
        </div>

        <h1 className="text-white font-bold text-4xl mt-6">
          Welcome Back <span className="text-brand-accent">Nationalian</span>.
        </h1>

        <p className="text-blue-100 text-lg mt-6">
          Log in to manage your orders, check your sales, and discover new items in the marketplace.{" "}
        </p>
      </div>
      <div className="flex flex-col space-y-6">
        <div className="flex space-x-4 items-center">
          <div className="size-12 rounded-full bg-white/20 border border-white/40"></div>
          <div className="flex flex-col">
            <h3 className="text-base font-bold text-white">Track Orders</h3>
            <p className="text-sm text-white">Real-time updates on your purchases.</p>
          </div>
        </div>
        <div className="flex space-x-4 items-center">
          <div className="size-12 rounded-full bg-white/20 border border-white/40"></div>
          <div className="flex flex-col">
            <h3 className="text-base font-bold text-white">Seller Dashboard</h3>
            <p className="text-sm text-white">Monitor your revenue and inventory.</p>
          </div>
        </div>
      </div>
      <p className="text-gray-200">
        © {new Date().getFullYear()} Bulldog Barket. Information Assurance and Security Project.
      </p>{" "}
    </div>
  );
}
