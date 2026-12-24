import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import phoneIcon from '../assets/header/phone.svg';
import mailIcon from '../assets/header/mail.svg';
import instagramIcon from '../assets/header/instagram.svg';
import youtubeIcon from '../assets/header/youtube.svg';
import facebookIcon from '../assets/header/facebook.svg';
import twitterIcon from '../assets/header/twitter.svg';
import chevronDownIcon from '../assets/header/chevron-down.svg';
import userIcon from '../assets/header/user.svg';
import searchIcon from '../assets/header/search.svg';
import cartIcon from '../assets/header/cart.svg';
import heartIcon from '../assets/header/heart.svg';

const navigationLinks = [
  { label: 'Home', path: '/' },
  { label: 'Shop', path: '/shop', dropdown: true },
  { label: 'About', path: '/about' },
  { label: 'Team', path: '/team' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
  { label: 'Pages', path: '/pages' },
];

const socialLinks = [
  { name: 'Instagram', icon: instagramIcon },
  { name: 'YouTube', icon: youtubeIcon },
  { name: 'Facebook', icon: facebookIcon },
  { name: 'Twitter', icon: twitterIcon },
];

function Header(){
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    function closeMenu(){
        setIsMenuOpen(false);
    }
    return(
        <header className="w-full bg-white pb-[8px] font-[Montserrat]">
            <div className="hidden h-[58px] bg-[#252B42] text-white xl:flex">
                <div className="mx-auto flex h-full w-full max-w-[1438px] items-center justify-between px-[24px]">
                    <div className="flex items-center gap-[10px]">
                        <a
                          href="tel:05387031031"
                          className="flex items-center gap-[5px] rounded-[5px] p-[10px]"
                        >
                          <img src={phoneIcon} alt="" />
                          <span className="text-[14px] font-bold leading-[24px] tracking-[0.2px]">
                            (538) 703-1031
                          </span>
                        </a>
                        <a
                          href="mailto:celikhan.celik10@gmail.com"
                          className="flex items-center gap-[5px] rounded-[5px] p-[10px]"
                        >
                          <img src={mailIcon} alt="" />
                          <span className="text-[14px] font-bold leading-[24px] tracking-[0.2px]">
                            celikhan.celik10@gmail.com
                          </span>
                        </a>
                    </div>
                    <p className="hidden text-[14px] font-bold leading-[24px] tracking-[0.2px] xl:block">
                        Follow us and get a chance to win 80% off
                    </p>
                    <div className="flex items-center gap-[10px]">
                        <span className="text-[14px] font-bold leading-[24px] tracking-[0.2px]">
                            Follow us :
                        </span>
                        <div className="flex items-center gap-[5px]">
                            {socialLinks.map((social) =>(
                                <span
                                key={social.name}
                                aria-label={social.name}
                                className="flex h-[26px] w-[26px] items-center justify-center p-[5px]">
                                    <img src={social.icon} alt="" />
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <div className="mx-auto mt-[23px] flex w-full max-w-[1437px] flex-wrap items-center justify-between px-4 sm:px-6 xl:mt-[12px] xl:h-[58px] xl:flex-nowrap xl:px-[38px]">

                <Link
                to="/"
                onClick={closeMenu}
                className="order-1 flex h-[58px] shrink-0 items-center text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252B42]">
                    BrandName
                </Link>

                <nav
  className={`${
    isMenuOpen ? 'flex' : 'hidden'
  } order-3 w-full flex-col items-center gap-[30px] py-[35px] xl:order-2 xl:mx-auto xl:flex xl:w-auto xl:flex-row xl:gap-[15px] xl:py-0`}
>
  {navigationLinks.map((link) => (
    <Link
      key={link.label}
      to={link.path}
      onClick={closeMenu}
      className={`flex items-center gap-[5px] whitespace-nowrap text-[30px] font-normal leading-[45px] tracking-[0.2px] text-[#737373] xl:text-[14px] xl:leading-[24px] ${
        link.label === 'Shop'
          ? 'xl:font-medium xl:text-[#252B42]'
          : 'xl:font-bold'
      }`}
    >
      {link.label}

      {link.dropdown && (
        <img
          src={chevronDownIcon}
          alt=""
          className="hidden xl:block"
        />
      )}
    </Link>
  ))}

  <Link
    to="/login"
    onClick={closeMenu}
    className="flex items-center gap-[8px] text-[16px] font-bold leading-[24px] tracking-[0.2px] text-[#23A6F0] xl:hidden"
  >
    <img src={userIcon} alt="" />
    Login / Register
  </Link>
</nav>

        <div className="order-2 ml-auto flex items-center xl:order-3">
            <Link
              to="/login"
              className="hidden items-center gap-[5px] rounded-[37px] p-[15px] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#23A6F0] xl:flex">
              <img src={userIcon} alt ="" />
              Login / Register
            </Link>

            <button
              type="button"
              aria-label="Search"
              className="flex items-center justify-center rounded-[37px] p-[15px]">
              <img src={searchIcon} alt="" />
            </button>

            <Link
              to="/cart"
              aria-label="Shopping cart"
              className="flex items-center gap-[5px] rounded-[37px] p-[15px] text-[12px] font-normal leading-[16px] tracking-[0.2px] text-[#23A6F0]">
                <img src={cartIcon} alt="" />
                <span className="hidden xl:inline">1</span>
            </Link>

            <Link
              to="/favorites"
              aria-label="Favorites cart"
              className="hidden items-center gap-[5px] rounded-[37px] p-[15px] text-[12px] font-normal leading-[16px] tracking-[0.2px] text-[#23A6F0] xl:flex">
              <img src={heartIcon} alt="" />
              <span>1</span>
            </Link>

            <button
              type="button"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((current) => !current)}
              className="flex items-center justify-center p-[15px] xl:hidden">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
        </div>
    </div>
</header>
    );
}
export default Header;