// Local imports
import MainNavigation from "./MainNavigation";
import { siteConfig } from "@/config/site";
import MobileNavigation from "./MobileNavigation";
import { ModeToggle } from "../mode-toggle";
import { User } from "@/data/user";
import AuthDropDown from "./AuthDropDown";
import CartSheet from "./CartSheet";
import ProgressBar from "../ProgressBar";

const Header = () => {
  return (
    <header className="fixed top-0 z-50 w-full border-b bg-background">
      <ProgressBar />
      <nav className="container mx-auto flex h-16 items-center">
        <MainNavigation items={siteConfig.mainNav} />
        <MobileNavigation items={siteConfig.mainNav} />
        <div className="mr-8 flex flex-1 items-center justify-end space-x-4 lg:mr-0">
          <CartSheet />
          <ModeToggle />
          <AuthDropDown user={User} />
        </div>
      </nav>
    </header>
  );
};

export default Header;
