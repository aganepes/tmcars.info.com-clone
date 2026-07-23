import TopMegaHeader from "../molecules/header/HeroHeader";
import Navbar from "../molecules/header/Navbar";
import MobileHeader from "../molecules/header/MobileHeader";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-secondary backdrop-blur-xl text-secondary-foreground">
      {/* desktop header*/}
      <TopMegaHeader />
      <Navbar />
      {/* table and mobile header*/}
      <MobileHeader />
    </header>
  );
};

export default Header;