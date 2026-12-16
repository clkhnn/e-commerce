import { Link } from 'react-router-dom';
import phoneIcon from '../assets/footer/phone.svg';
import mapIcon from '../assets/footer/map.svg';
import emailIcon from '../assets/footer/email.svg';
import facebookIcon from '../assets/footer/facebook.svg';
import instagramIcon from '../assets/footer/instagram.svg';
import twitterIcon from '../assets/footer/twitter.svg';

const footerColumns = [
  {
    title: 'Company Info',
    width: 'xl:w-[148px]',
    links: [
      { label: 'About Us', path: '/about' },
      { label: 'Carrier' },
      { label: 'We are hiring' },
      { label: 'Blog', path: '/blog' },
    ],
  },
  {
    title: 'Legal',
    width: 'xl:w-[152px]',
    links: [
      { label: 'About Us', path: '/about' },
      { label: 'Carrier' },
      { label: 'We are hiring' },
      { label: 'Blog', path: '/blog' },
    ],
  },
  {
    title: 'Features',
    width: 'xl:w-[148px]',
    links: [
      { label: 'Business Marketing' },
      { label: 'User Analytic' },
      { label: 'Live Chat' },
      { label: 'Unlimited Support' },
    ],
  },
  {
    title: 'Resources',
    width: 'xl:w-[152px]',
    links: [
      { label: 'IOS & Android' },
      { label: 'Watch a Demo' },
      { label: 'Customers' },
      { label: 'API' },
    ],
  },
];

function FooterColumn({ column }) {
    return(
        <div
          className={`flex w-full flex-col items-start gap-[20px] sm:w-[calc(50%-15px)] xl:shrink-0 ${column.width}`}
        >
          <h3 className="text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#252B42]">
            {column.title}
          </h3>

          <div className="flex flex-col items-start gap-[10px]">
            {column.links.map((link) => 
            link.path ? (
                <Link
                key={link.label}
                to={link.path}
                className="text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]"
                >
                    {link.label}
                </Link>
            ) : (
                <span
                key={link.label}
                className="text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]"
                >
                    {link.label}
                </span>
            ),
            )}
          </div>
        </div>
    );
}

function Footer(){
    return(
        <footer className="w-full bg-[#FAFAFA] font-[Montserrat]">
            <section className ="w-full bg-[#FAFAFA] xl:h-[142px]">
                <div className="mx-auto flex w-full max-w-[1050px] flex-col gap-6 px-6 py-[40px] sm:flex-row sm:items-center sm:justify-between xl:ps-0">
                    <div className="flex w-full flex-col items-start gap-[10px] xl:w-[509px]">
                        <h2 className="text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252B42]">
                            Consulting Agency for your business
                        </h2>

                        <p className="text-[14px] font-normal leading-[20px] tracking-[0.2px] text-[#737373]">
                            the quick fox jumps over the lazy dog
                        </p>
                    </div>

                    <div className="flex w-full items-center sm:justify-center xl:w-[236px]">
                      <Link
                        to="/contact"
                        className="flex flex-col items-center rounded-[5px] bg-[#23A6F0] px-[40px] py-[15px]"
                    >
                        <span className="whitespace-nowrap text-center text-[14px] font-bold leading-[22px] tracking-[0.2px] text-white">
                            Contact Us
                        </span>
                      </Link>
                    </div>
                </div>
            </section>

            <section className="w-full bg-white xl:h-[272px]">
                <div className="mx-auto flex w-full max-w-[1050px] flex-col gap-8 px-6 py-[50px] sm:flex-row sm:flex-wrap xl:flex-nowrap xl:gap-[30px] xl:px-0">
                    {footerColumns.map((column) => (
                        <FooterColumn key={column.title} column={column} />

                    ))}

                    <div className="flex w-full flex-col items-start gap-[20px] xl:w-[321px] xl:shrink-0">
                        <h3 className="text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#252B42]">
                            Get in Touch
                        </h3>

                        <div className="flex flex-col items-start gap-[10px]">
                            <a
                            href="tel:05387031031"
                            className="flex items-center gap-[10px]"
                            >
                            <img src={phoneIcon} alt="" className="shrink-0" />
                            <span className="h-[29.25px] w-[205px] overflow-hidden text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
                                (538) 703 1031
                            </span>
                            </a>

                            <div className="flex items-center gap-[10px]">
                                <img src={mapIcon} alt="" className="shrink-0" />
                                
                                <span className="h-[29.25px] w-[205px] overflow-hidden break-words text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
                                    Mustafa Kemal Atatürk bulvarı
                                </span>
                            </div>

                            <a
                            href="mailto:celikhan.celik10@gmail.com"
                            className="flex items-center gap-[10px]"
                            >
                                <img src={emailIcon} alt="" className="shrink-0" />

                                <span className="h-[29.25px] w-[205px] overflow-hidden text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
                                    celikhan.celik10@gmail.com
                                </span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#FAFAFA] xl:h-[74px]">
                <div className="mx-auto flex w-full max-w-[1050px] flex-col items-center gap-4 px-6 py-[25px] sm:flex-row sm:justify-between xl:gap-[213px] xl:px-0">
                    <div className="flex w-full flex-col items-center sm:items-start xl:w-[600px] xl:shrink-0">
                      <p className="text-center text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373] sm:text-left">
                        Made with love by figmaland All right reserved
                      </p>
                    </div>

                    <div className="flex w-full items-center justify-center gap-[20px] sm:w-[236px] xl:shrink-0">
                        <img src={facebookIcon} alt="Facebook" />
                        <img src={instagramIcon} alt="Instagram" />
                        <img src={twitterIcon} alt="Twitter" />
                    </div>
                </div>
            </section>
        </footer>
    );
}
export default Footer;