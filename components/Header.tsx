import Container from "./ui/Container";
import Logo from "./Logo";
import HeaderMenu from "./HeaderMenu";
import SearchBar from "./SearchBar";
import  CarIcon  from "./CartIcon";
import FavoriteButton from "./FavoriteButton";
import Signin from "./SignIn";
import MobileMenu from "./MobileMenu";


export default function Header() {
  return (
    <header className="bg-white py-5">
      <Container className="flex items-center justify-between">
       <div className="w-auto md:w-1/3 flex items-center gap-2.5 justify-start md:gap-0 text-lightColor ">
              <MobileMenu />
          <Logo />
       </div>
        <HeaderMenu />
        <div className=" w-auto md:w-1/3 flex items-center justify-end gap-4">
          <SearchBar/>
          <CarIcon/>
          <FavoriteButton/>
          <Signin/>
        </div>
      </Container>
    </header>
  )
}
