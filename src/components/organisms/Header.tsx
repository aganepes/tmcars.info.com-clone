
import TopMegaHeader from '../molecules/header/HeroHeader'
import LinksMegaHeader from '../molecules/header/Navbar'
import MobileHeader from '../molecules/header/MobileHeader'
// import Sidebar from '../molecules/header/Sidebar'

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-ring backdrop-blur-xl supports-backdrop-filter:bg-ring/50 text-foreground">
      <TopMegaHeader/>
      <LinksMegaHeader/>
      {/* table and mobil */}
      <MobileHeader/>
      {/* sidebar */}
      {/* <Sidebar
        onThemeToggle={() => setIsDarkMode(!isDarkMode)}
        onLanguageToggle={() => console.log('Language toggled')}
      /> */}
    </header>
  )
}

export default Header