import logo from "@/public/logo.svg";
import ThemeButton from "@/src/components/ThemeButton";
import { Button } from "@/src/components/ui/button";
import { paths } from "@/src/config/path";
import { navItems } from "@/src/constants/navItems";
import Image from "next/image";
import Link from "next/link";

export default function LandingHeader() {
  return (
    <header className="w-full h-20 bg-brand-primary flex justify-center items-center">
      <div className="max-w-360 w-full flex justify-between">
        <div className="flex items-center space-x-2">
          <Image src={logo} alt="Bulldog Barket logo" width={32} height={32} />
          <span className="text-2xl text-white font-bold">Bulldog Barket</span>
        </div>

        <div className="flex items-center space-x-12">
          <ul className="flex text-white space-x-6">
            {navItems.map((item) => (
              <li key={item.title}>
                <Link href={item.href}>
                  <nav className="font-bold hover:text-brand-accent transition-colors duration-300">
                    {item.title}
                  </nav>
                </Link>
              </li>
            ))}
          </ul>

          <ThemeButton />

          <div className="flex space-x-4">
            <Link href={paths.auth.login.getHref()}>
              <Button className="bg-transparent border border-white font-bold hover:bg-white hover:text-brand-primary">
                Sign In
              </Button>
            </Link>

            <Link href={paths.auth.signup.getHref()}>
              <Button className="bg-brand-accent text-brand-primary font-bold border border-transparent hover:bg-brand-dark hover:text-brand-accent hover:border-brand-accent">
                Join Now
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
