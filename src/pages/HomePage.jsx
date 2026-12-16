
import { Link } from 'react-router-dom';
import heroModel from '../assets/home/hero-model.png';
import heroCircle from '../assets/home/hero-circle.svg';
import heroSmallCircle from '../assets/home/hero-small-circle.svg';
import heroDot from '../assets/home/hero-dot.svg';
import heroTinyDot from '../assets/home/hero-tiny-dot.svg';
import clientHooli from '../assets/home/clients/client-hooli.svg';
import clientLyft from '../assets/home/clients/client-lyft.svg';
import clientPiedPiper from '../assets/home/clients/client-pied-piper-hat.svg';
import clientStripe from '../assets/home/clients/client-stripe.svg';
import clientAws from '../assets/home/clients/client-aws.svg';
import clientReddit from '../assets/home/clients/client-reddit-alien.svg';
import shopCardImage1 from '../assets/home/shop-cards/shop-card-1.jpeg';
import shopCardImage2 from '../assets/home/shop-cards/shop-card-2.jpeg';
import shopCardImage3 from '../assets/home/shop-cards/shop-card-3.jpeg';
import desktopShopCardImage1 from '../assets/home/desktop-shop-cards/desktop-shop-card-1.png';
import desktopShopCardImage2 from '../assets/home/desktop-shop-cards/desktop-shop-card-2.png';
import desktopShopCardImage3 from '../assets/home/desktop-shop-cards/desktop-shop-card-3.png';
import desktopShopCardImage4 from '../assets/home/desktop-shop-cards/desktop-shop-card-4.png';
import productImage1 from '../assets/home/bestseller-products/product-1.jpeg';
import productImage2 from '../assets/home/bestseller-products/product-2.jpeg';
import productImage3 from '../assets/home/bestseller-products/product-3.jpeg';
import productImage4 from '../assets/home/bestseller-products/product-4.jpeg';
import productImage5 from '../assets/home/bestseller-products/product-5.jpeg';
import desktopProductImage1 from '../assets/home/desktop-bestseller-products/desktop-product-1.png';
import desktopProductImage2 from '../assets/home/desktop-bestseller-products/desktop-product-2.png';
import desktopProductImage3 from '../assets/home/desktop-bestseller-products/desktop-product-3.png';
import desktopProductImage4 from '../assets/home/desktop-bestseller-products/desktop-product-4.png';
import desktopProductImage5 from '../assets/home/desktop-bestseller-products/desktop-product-5.png';
import desktopProductImage6 from '../assets/home/desktop-bestseller-products/desktop-product-6.png';
import desktopProductImage7 from '../assets/home/desktop-bestseller-products/desktop-product-7.png';
import desktopProductImage8 from '../assets/home/desktop-bestseller-products/desktop-product-8.png';
import contentImage1 from '../assets/home/content/content-image-1.jpeg';
import contentImage2 from '../assets/home/content/content-image-2.jpeg';
import desktopContentImage1 from '../assets/home/desktop-content/desktop-content-image-1.png';
import desktopContentImage2 from '../assets/home/desktop-content/desktop-content-image-2.png';
import easyWinsIcon from '../assets/home/features/easy-wins.svg';
import concreteIcon from '../assets/home/features/concrete.svg';
import hackGrowthIcon from '../assets/home/features/hack-growth.svg';
import blogImage1 from '../assets/home/blog/blog-image-1.jpeg';
import blogImage2 from '../assets/home/blog/blog-image-2.jpeg';
import calendarIcon from '../assets/home/blog/calendar.svg';
import areaChartIcon from '../assets/home/blog/area-chart.svg';
import arrowNextIcon from '../assets/home/blog/arrow-next.svg';
import desktopBlogImage1 from '../assets/home/desktop-blog/desktop-blog-image-1.png';
import desktopBlogImage2 from '../assets/home/desktop-blog/desktop-blog-image-2.png';
import desktopBlogFavoriteIcon from '../assets/home/desktop-blog/favorite.svg';
import desktopBlogBasketIcon from '../assets/home/desktop-blog/basket.svg';
import desktopBlogEyeIcon from '../assets/home/desktop-blog/eye.svg';
import desktopBlogStarIcon from '../assets/home/desktop-blog/star.svg';
import desktopBlogSalesIcon from '../assets/home/desktop-blog/sales.svg';
import desktopBlogProductColors from '../assets/home/desktop-blog/product-colors.svg';
import desktopBlogCalendarIcon from '../assets/home/desktop-blog/calendar.svg';
import desktopBlogLessonsIcon from '../assets/home/desktop-blog/lessons.svg';
import desktopBlogProgressIcon from '../assets/home/desktop-blog/progress.svg';
import desktopBlogArrowRightIcon from '../assets/home/desktop-blog/arrow-right.svg';
import desktopHeroModel from '../assets/home/desktop-hero/hero-model.png';
import desktopHeroCircle from '../assets/home/desktop-hero/hero-circle.svg';
import desktopHeroSmallCircle from '../assets/home/desktop-hero/hero-small-circle.svg';
import desktopHeroDot from '../assets/home/desktop-hero/hero-dot.svg';
import desktopHeroTinyDot from '../assets/home/desktop-hero/hero-tiny-dot.svg';


const clientLogos = [
  {
    name: 'Hooli',
    src: clientHooli,
    size: 'h-[50px] w-[149px]',
    desktopSize: 'h-[34px] w-[103px]',
    desktopColumn: 'w-[153px]',
  },
  {
    name: 'Lyft',
    src: clientLyft,
    size: 'h-[99px] w-[139px]',
    desktopSize: 'h-[59px] w-[83px]',
    desktopColumn: 'w-[146px]',
  },
  {
    name: 'Pied Piper',
    src: clientPiedPiper,
    size: 'h-[109px] w-[149px]',
    desktopSize: 'h-[75px] w-[102px]',
    desktopColumn: 'w-[152px]',
  },
  {
    name: 'Stripe',
    src: clientStripe,
    size: 'h-[60px] w-[149px]',
    desktopSize: 'h-[42px] w-[103px]',
    desktopColumn: 'w-[151px]',
  },
  {
    name: 'AWS',
    src: clientAws,
    size: 'h-[92px] w-[153px]',
    desktopSize: 'h-[62px] w-[104px]',
    desktopColumn: 'w-[151px]',
  },
  {
    name: 'Reddit',
    src: clientReddit,
    size: 'h-[142px] w-[149px]',
    desktopSize: 'h-[72px] w-[76px]',
    desktopColumn: 'w-[151px]',
  },
];

const shopCards = [
  {
    id: 1,
    image: shopCardImage1,
    alt: 'Two models in a fashion campaign',
    height: 'h-[556px]',
    width: 'w-[345px]',
  },
  {
    id: 2,
    image: shopCardImage2,
    alt: 'Fashion campaign with a red-haired model',
    height: 'h-[398px]',
    width: 'w-[344px]',
  },
  {
    id: 3,
    image: shopCardImage3,
    alt: 'Fashion campaign with a blonde model',
    height: 'h-[398px]',
    width: 'w-[344px]',
  },
];
const bestsellerProducts = [
  {
    id: 1,
    image: productImage1,
    name: 'Graphic Design',
    category: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
  },
  {
    id: 2,
    image: productImage2,
    name: 'Graphic Design',
    category: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
  },
  {
    id: 3,
    image: productImage3,
    name: 'Graphic Design',
    category: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
  },
  {
    id: 4,
    image: productImage4,
    name: 'Graphic Design',
    category: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
  },
  {
    id: 5,
    image: productImage5,
    name: 'Graphic Design',
    category: 'English Department',
    oldPrice: '$16.48',
    price: '$6.48',
  },
];
const desktopBestsellerProducts = [
  { ...bestsellerProducts[0], id: 1, image: desktopProductImage1 },
  { ...bestsellerProducts[1], id: 2, image: desktopProductImage2 },
  { ...bestsellerProducts[2], id: 3, image: desktopProductImage3 },
  { ...bestsellerProducts[3], id: 4, image: desktopProductImage4 },
  { ...bestsellerProducts[4], id: 5, image: desktopProductImage5 },
  { ...bestsellerProducts[0], id: 6, image: desktopProductImage1 },
  { ...bestsellerProducts[1], id: 7, image: desktopProductImage6 },
  { ...bestsellerProducts[2], id: 8, image: desktopProductImage7 },
  { ...bestsellerProducts[3], id: 9, image: desktopProductImage8 },
  { ...bestsellerProducts[4], id: 10, image: desktopProductImage3 },
];
const services = [
  {
    id: 1,
    icon: easyWinsIcon,
    title: 'Easy Wins',
    description: 'Get your best looking smile now!',
  },
  {
    id: 2,
    icon: concreteIcon,
    title: 'Concrete',
    description:
      'Defalcate is most focused in helping you discover your most beautiful smile',
  },
  {
    id: 3,
    icon: hackGrowthIcon,
    title: 'Hack Growth',
    description: 'Overcame any hurdle or any other problem.',
  },
];
const blogPosts = [
  {
    id: 1,
    image: blogImage1,
    alt: 'Colorful green, red and white painted wall',
  },
  {
    id: 2,
    image: blogImage2,
    alt: 'Ocean shore at sunset',
  },
];
const desktopBlogPosts = [
  {
    id: 1,
    image: desktopBlogImage1,
    alt: 'First desktop featured post',
    width: 'w-[508px]',
  },
  {
    id: 2,
    image: desktopBlogImage2,
    alt: 'Second desktop featured post',
    width: 'w-[512px]',
  },
];

function HomePage() {
  return (
    <div className="w-full bg-white">

      <section className="mx-auto flex h-[902px] w-[calc(100%-26px)] max-w-[388px] flex-col items-center overflow-hidden rounded-[20px] bg-gradient-to-r from-[#96E9FB] to-[#ABECD6] lg:hidden" >

        <div className="flex h-[904px] w-full shrink-0 flex-col items-center gap-[66px] overflow-hidden pt-[80px]">

          <div className="flex w-full flex-col items-center gap-[32.783px] text-center">

            <p className="text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#2A7CC7]">
              SUMMER2027
            </p>

            <h1 className="text-[40px] font-bold leading-[50px] tracking-[0.2px] text-[#252B42]">
              NEW
              <br />
              COLLECTION
            </h1>

            <p className="text-[20px] font-normal leading-[30px] tracking-[0.2px] text-[#737373]">
              We know how large objects
              <br />
              will act, but things on a
              <br />
              small scale.
            </p>

            <Link
              to="/shop"
              className="flex items-center justify-center rounded-[5px] bg-[#23A6F0] px-[40px] py-[15px] text-[24px] font-bold leading-[32px] tracking-[0.1px] text-white"
            >
              SHOP NOW
            </Link>

          </div>

          <div className="flex h-[453px] w-full shrink-0 items-center justify-center overflow-hidden">

            <div className="relative h-[372.165px] w-[384.327px] shrink-0">

              <img
                src={heroCircle}
                alt=""
                className="absolute left-[35.51px] top-0 h-[294.364px] w-[294.364px]"
              />

              <img
                src={heroSmallCircle}
                alt=""
                className="absolute left-0 top-[7.27px] h-[47.064px] w-[47.064px]"
              />

              <div className="absolute left-[-18px] top-[-33.77px] h-[433px] w-[410px] overflow-hidden">
                <img
                  src={heroModel}
                  alt="Woman wearing a denim jacket"
                  className="absolute left-[-11.33%] top-[16.47%] h-[80.83%] w-[121.81%] max-w-none"
                />
              </div>

              <img
                src={heroDot}
                alt=""
                className="absolute left-[337.15px] top-[150.6px] h-[18.398px] w-[18.398px]"
              />

              <img
                src={heroTinyDot}
                alt=""
                className="absolute left-[350.84px] top-[74.02px] h-[8.985px] w-[8.985px]"
              />

              <img
                src={heroTinyDot}
                alt=""
                className="absolute left-[14.55px] top-[248.58px] h-[8.985px] w-[8.985px]"
              />
            </div>
          </div>
        </div>
      </section>

<section className="hidden h-[716px] w-full bg-white lg:block">

  <div className="relative mx-auto mt-[42px] h-[622px] w-[calc(100%-80px)] max-w-[1292px] translate-x-[-15px] rounded-[20px] bg-gradient-to-r from-[#96e9fb] to-[#abecd6]">

    <div className="absolute left-[126px] top-1/2 z-10 flex w-[548px] -translate-y-1/2 flex-col items-start gap-[30px]">

      <p className="text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#2a7cc7]">
        SUMMER 2020
      </p>

      <h1 className="whitespace-nowrap text-[58px] font-bold leading-[80px] tracking-[0.2px] text-[#252b42]">
        NEW COLLECTION
      </h1>

      <p className="text-[20px] font-normal leading-[30px] tracking-[0.2px] text-[#737373]">
        We know how large objects will act,
        <br />
        but things on a small scale.
      </p>

      <Link
        to="/shop"
        className="flex h-[62px] w-[221px] items-center justify-center rounded-[5px] bg-[#23a6f0] px-[40px] py-[15px] text-[24px] font-bold leading-[32px] tracking-[0.1px] text-white"
      >
        SHOP NOW
      </Link>

    </div>

    <div className="absolute left-[615px] top-0 h-[619px] w-[697px] overflow-visible">

      <div className="absolute left-[5.5px] top-[-70px] h-[690px] w-[687px]">

        <img
          src={desktopHeroCircle}
          alt=""
          className="absolute left-[122.98px] top-[58px] h-[499.88px] w-[499.88px]"
        />

        <img
          src={desktopHeroSmallCircle}
          alt=""
          className="absolute left-[62.67px] top-[70.35px] h-[79.92px] w-[79.92px]"
        />

        <div className="absolute left-[-5px] top-[15px] h-[699px] w-[696px]">
          <div className="absolute inset-0 overflow-hidden">
            <img
              src={desktopHeroModel}
              alt="Model wearing a denim jacket"
              className="absolute left-[-11.33%] top-[16.47%] h-[80.83%] w-[121.81%] max-w-none"
            />
          </div>
        </div>

        <img
          src={desktopHeroDot}
          alt=""
          className="absolute left-[635.21px] top-[313.75px] h-[31.24px] w-[31.24px]"
        />

        <img
          src={desktopHeroTinyDot}
          alt=""
          className="absolute left-[658.46px] top-[183.7px] h-[15.26px] w-[15.26px]"
        />

        <img
          src={desktopHeroTinyDot}
          alt=""
          className="absolute left-[87.38px] top-[480.14px] h-[15.26px] w-[15.26px]"
        />

      </div>
    </div>

  </div>
</section>

      <section className="flex h-[1173px] w-full shrink-0 flex-col items-center bg-white pb-[161px] pt-[160px] lg:hidden">

        <div className="flex w-full flex-col items-center gap-[60px]">

          {clientLogos.map((client) => (
            <div
              key={client.name}
              className={`flex shrink-0 items-center justify-center ${client.size}`}
            >
              <img
                src={client.src}
                alt={client.name}
                className="block max-w-none"
              />
            </div>
          ))}

        </div>
      </section>

{/* Desktop Client Logos Section */}
<section className="hidden h-[175px] w-full items-center justify-center bg-white lg:flex">

  <div className="flex h-[75px] w-[1054px] items-center justify-center gap-[30px]">

    {clientLogos.map((client) => (
      <div
        key={client.name}
        className={`flex h-[75px] shrink-0 items-center justify-center ${client.desktopColumn}`}
      >
        <img
          src={client.src}
          alt={client.name}
          className={`block max-w-none ${client.desktopSize}`}
        />
      </div>
    ))}

  </div>
</section>
      <section className="h-[1430px] w-full bg-white lg:hidden">

        <div className="relative left-[6.5px] mx-auto flex w-[345px] flex-col gap-[15px] py-[24px]">

          {shopCards.map((card) => (
            <div
              key={card.id}
              className={`relative shrink-0 overflow-hidden ${card.width} ${card.height}`}
            >

              <img
                src={card.image}
                alt={card.alt}
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute bottom-0 left-[-1px] h-[238px] w-[346px] overflow-hidden bg-[#2D8BC0BF]">

                <h2 className="absolute left-[41px] top-[60px] text-[24px] font-bold leading-[32px] tracking-[0.1px] text-white">
                  Top Product Of
                  <br />
                  the Week
                </h2>

                <Link
                  to="/shop"
                  className="absolute left-[41.5px] top-[150px] flex h-[52px] w-[198px] items-center justify-center rounded-[5px] border border-white px-[40px] py-[15px] text-[14px] font-bold leading-[22px] tracking-[0.2px] text-white"
                >
                  EXPLORE ITEMS
                </Link>

              </div>
            </div>
          ))}

        </div>
      </section>
<section className="h-[3168px] w-full bg-white lg:hidden">
  <div className="mx-auto flex h-full w-[343px] flex-col items-center gap-[24px] py-[80px]">
    <div className="flex h-[114px] w-[300px] flex-col items-center">
      <div className="flex w-[279px] flex-col items-center">
        <h2 className="w-[239px] text-center text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252b42]">
          BESTSELLER PRODUCTS
        </h2>

        <p className="mt-[10px] w-[261px] text-center text-[14px] font-normal leading-[20px] tracking-[0.2px] text-[#737373]">
          Problems trying to resolve the conflict between
        </p>
      </div>
    </div>
    <div className="h-[2794px] w-[343px] py-[8px]">
      <div className="flex flex-col items-start px-[24px] py-[24px]">
        <div className="flex w-[295px] flex-col gap-[30px]">

          {bestsellerProducts.map((product) => (
            <div
              key={product.id}
              className="flex h-[522px] w-[295px] flex-col items-center overflow-hidden bg-white"
            >
              <div className="h-[360px] w-[295px] shrink-0 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex h-[162px] w-full flex-col items-center gap-[10px] overflow-hidden px-[25px] pb-[35px] pt-[25px] text-center">

                <h3 className="w-[131px] text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#252b42]">
                  {product.name}
                </h3>

                <p className="whitespace-nowrap text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
                  {product.category}
                </p>

                <div className="flex items-start gap-[5px] px-[3px] py-[5px] text-[16px] font-bold leading-[24px] tracking-[0.1px]">
                  <span className="w-[52px] text-[#bdbdbd]">
                    {product.oldPrice}
                  </span>

                  <span className="w-[45px] text-[#23856d]">
                    {product.price}
                  </span>
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
    <Link
      to="/shop"
      className="flex h-[52px] w-[256px] shrink-0 items-center justify-center rounded-[5px] border border-[#23a6f0] px-[40px] py-[15px] text-center text-[14px] font-bold leading-[22px] tracking-[0.2px] text-[#23a6f0]"
    >
      LOAD MORE PRODUCTS
    </Link>

  </div>
</section>

{/* Desktop Shop Cards Section */}
<section className="hidden h-[732px] w-full bg-white lg:block">

  <div className="relative left-[-40.5px] mx-auto w-[1185px] pt-[80px]">

    <div className="flex h-[572px] w-full items-start gap-[15px]">

      {/* Left Large Card */}
      <div className="relative h-[572px] w-[612px] shrink-0 overflow-hidden">

        <img
          src={desktopShopCardImage1}
          alt="Top product of the week"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute bottom-0 left-[-1px] right-[192px] h-[238px] overflow-hidden bg-[#2D8BC0BF]">

          <h2 className="absolute left-[66px] top-[60px] whitespace-nowrap text-[24px] font-bold leading-[32px] tracking-[0.1px] text-white">
            Top Product Of
            <br />
            the Week
          </h2>

          <Link
            to="/shop"
            className="absolute left-[66.5px] top-[144px] flex items-center justify-center overflow-hidden rounded-[5px] border border-white px-[40px] py-[15px] text-[14px] font-bold leading-[22px] tracking-[0.2px] text-white"
          >
            EXPLORE ITEMS
          </Link>

        </div>
      </div>

      {/* Right Cards */}
      <div className="flex h-[572px] w-[558px] shrink-0 flex-col gap-[22px]">

        {/* Top Right Card */}
        <div className="relative h-[289px] w-[557px] shrink-0 overflow-hidden">

          <img
            src={desktopShopCardImage2}
            alt="Top product of the week"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute bottom-0 left-[-1px] h-[173px] w-[347px] overflow-hidden bg-[#2D8BC0BF]">

            <p className="absolute left-[36px] top-[40px] whitespace-nowrap text-[20px] font-normal leading-[30px] tracking-[0.2px] text-white">
              Top Product Of the Week
            </p>

            <Link
              to="/shop"
              className="absolute left-[36.5px] top-[92px] flex items-center justify-center overflow-hidden rounded-[5px] border border-white px-[40px] py-[15px] text-[14px] font-bold leading-[22px] tracking-[0.2px] text-white"
            >
              EXPLORE ITEMS
            </Link>

          </div>
        </div>

        {/* Bottom Right Card */}
        <div className="relative h-[261px] w-[557px] shrink-0 overflow-hidden">

          <img
            src={desktopShopCardImage3}
            alt="Top product of the week"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <img
            src={desktopShopCardImage4}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute bottom-0 left-[-1px] right-[198px] h-[153px] overflow-hidden bg-[#2D8BC0BF]">

            <p className="absolute left-[36px] top-[28px] whitespace-nowrap text-[20px] font-normal leading-[30px] tracking-[0.2px] text-white">
              Top Product Of the Week
            </p>

            <Link
              to="/shop"
              className="absolute left-[36.5px] top-[78px] flex items-center justify-center overflow-hidden rounded-[5px] border border-white px-[40px] py-[15px] text-[14px] font-bold leading-[22px] tracking-[0.2px] text-white"
            >
              EXPLORE ITEMS
            </Link>

          </div>
        </div>

      </div>
    </div>
  </div>
</section>

{/* Desktop Bestseller Products Section */}
<section className="hidden h-[1241px] w-full bg-white lg:block">

  <div className="mx-auto flex h-full w-[1124px] flex-col items-center gap-[24px] overflow-hidden py-[80px]">

    {/* Section Heading */}
    <div className="flex w-[692px] flex-col items-center">

      <div className="flex w-full flex-col items-center gap-[10px] text-center">

        <p className="text-[20px] font-normal leading-[30px] tracking-[0.2px] text-[#737373]">
          Featured Products
        </p>

        <h2 className="text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252b42]">
          BESTSELLER PRODUCTS
        </h2>

        <p className="text-[14px] font-normal leading-[20px] tracking-[0.2px] text-[#737373]">
          Problems trying to resolve the conflict between
        </p>

      </div>
    </div>

    {/* Product Cards */}
    <div className="flex w-[1115px] items-start justify-center">

      <div className="flex w-[1092px] flex-col items-start overflow-hidden py-[8px]">

        <div className="flex flex-col gap-[15px] overflow-hidden p-[24px]">

          {/* First Row */}
          <div className="flex items-start gap-[30px]">

            {desktopBestsellerProducts.slice(0, 5).map((product) => (
              <div
                key={product.id}
                className="flex h-[400px] w-[183px] shrink-0 flex-col items-start overflow-hidden bg-white"
              >

                <div className="relative h-[238px] w-full shrink-0 overflow-hidden">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="absolute inset-0 h-full w-full object-cover"
                  />

                </div>

                <div className="flex h-[162px] w-full flex-col items-center gap-[10px] overflow-hidden px-[25px] pb-[35px] pt-[25px] text-center">

                  <h3 className="w-[131px] text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#252b42]">
                    {product.name}
                  </h3>

                  <p className="whitespace-nowrap text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
                    {product.category}
                  </p>

                  <div className="flex items-start gap-[5px] px-[3px] py-[5px] text-[16px] font-bold leading-[24px] tracking-[0.1px]">

                    <span className="w-[52px] text-[#bdbdbd]">
                      {product.oldPrice}
                    </span>

                    <span className="w-[45px] text-[#23856d]">
                      {product.price}
                    </span>

                  </div>
                </div>
              </div>
            ))}

          </div>

          {/* Second Row */}
          <div className="flex items-start gap-[30px]">

            {desktopBestsellerProducts.slice(5, 10).map((product) => (
              <div
                key={product.id}
                className="flex h-[400px] w-[183px] shrink-0 flex-col items-start overflow-hidden bg-white"
              >

                <div className="relative h-[238px] w-full shrink-0 overflow-hidden">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="absolute inset-0 h-full w-full object-cover"
                  />

                </div>

                <div className="flex h-[162px] w-full flex-col items-center gap-[10px] overflow-hidden px-[25px] pb-[35px] pt-[25px] text-center">

                  <h3 className="w-[131px] text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#252b42]">
                    {product.name}
                  </h3>

                  <p className="whitespace-nowrap text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
                    {product.category}
                  </p>

                  <div className="flex items-start gap-[5px] px-[3px] py-[5px] text-[16px] font-bold leading-[24px] tracking-[0.1px]">

                    <span className="w-[52px] text-[#bdbdbd]">
                      {product.oldPrice}
                    </span>

                    <span className="w-[45px] text-[#23856d]">
                      {product.price}
                    </span>

                  </div>
                </div>
              </div>
            ))}

          </div>

        </div>
      </div>
    </div>

    {/* Load More Button */}
    <Link
      to="/shop"
      className="flex items-center justify-center overflow-hidden rounded-[5px] border border-[#23a6f0] px-[40px] py-[15px] text-center text-[14px] font-bold leading-[22px] tracking-[0.2px] text-[#23a6f0]"
    >
      LOAD MORE PRODUCTS
    </Link>

  </div>
</section>

<section className="h-[910px] w-full bg-white lg:hidden">
  <div className="flex h-full w-full flex-col items-center py-[80px]">
    <div className="flex w-[373px] flex-col items-center gap-[50px]">

      <div className="flex w-[280px] flex-col items-start gap-[16px]">
        <p className="text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#23a6f0]">
          Featured Products
        </p>
        <h2 className="w-[246px] text-[40px] font-bold leading-[50px] tracking-[0.2px] text-[#252b42]">
          We love what we do
        </h2>
        <div className="flex w-[258px] flex-col gap-[20px] text-[14px] font-normal leading-[20px] tracking-[0.2px] text-[#737373]">
          <p>
            Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics
          </p>
          <p>
            Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics
          </p>
        </div>
      </div>
      <div className="flex h-[363.55px] w-[374.5px] shrink-0 items-start gap-[11.68px] overflow-hidden">
        <img
          src={contentImage1}
          alt="Woman wearing glasses and a striped sweater"
          className="h-[363.55px] w-[158.414px] shrink-0 object-cover"
        />
        <img
          src={contentImage2}
          alt="Woman wearing an orange jacket"
          className="h-[363.55px] w-[204.405px] shrink-0 object-cover"
        />
      </div>
    </div>
  </div>
</section>

{/* Desktop We Love What We Do Section */}
<section className="hidden h-[658px] w-full bg-white lg:block">

  <div className="mx-auto flex h-full w-[1050px] items-center justify-center py-[80px]">

    <div className="flex h-[498px] w-full items-center gap-[90px]">

      {/* Left Images */}
      <div className="relative h-[498px] w-[513px] shrink-0 overflow-hidden">

        <img
          src={desktopContentImage1}
          alt="Fashion campaign image"
          className="absolute left-0 top-0 h-[498px] w-[217px] object-cover"
        />

        <img
          src={desktopContentImage2}
          alt="Fashion campaign image"
          className="absolute left-[233px] top-0 h-[498px] w-[280px] object-cover"
        />

      </div>

      {/* Right Content */}
      <div className="flex w-[447px] shrink-0 flex-col items-start gap-[16px]">

        <p className="whitespace-nowrap text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#23a6f0]">
          Featured Products
        </p>

        <h2 className="w-[431px] text-[40px] font-bold leading-[50px] tracking-[0.2px] text-[#252b42]">
          We love what we do
        </h2>

        <div className="flex w-[351px] flex-col text-[14px] font-normal leading-[20px] tracking-[0.2px] text-[#737373]">

          <p>
            Problems trying to resolve the conflict between
            the two major realms of Classical physics:
            Newtonian mechanics.
          </p>

          <p className="mt-[20px]">
            Problems trying to resolve the conflict between
            the two major realms of Classical physics:
            Newtonian mechanics
          </p>

        </div>

      </div>

    </div>
  </div>
</section>

<section className="h-[1214px] w-full bg-white lg:hidden">
  <div className="flex h-full w-full flex-col items-center gap-[80px] py-[80px]">

    <div className="flex flex-col items-center gap-[10px] text-center">

      <p className="text-[20px] font-normal leading-[30px] tracking-[0.2px] text-[#737373]">
        Featured Products
      </p>

      <h2 className="text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252b42]">
        THE BEST SERVICES
      </h2>

      <p className="text-[14px] font-normal leading-[20px] tracking-[0.2px] text-[#737373]">
        Problems trying to resolve
        <br />
        the conflict between
      </p>

    </div>

    <div className="flex flex-col items-center gap-[30px]">

      {services.map((service) => (
        <div
          key={service.id}
          className="flex w-[328px] flex-col items-center gap-[20px] px-[40px] py-[35px]"
        >
          <img
            src={service.icon}
            alt=""
            className="h-[72px] w-[72px] shrink-0"
          />

          <h3 className="w-[235px] text-center text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252b42]">
            {service.title}
          </h3>

          <p className="w-[225px] text-center text-[14px] font-normal leading-[20px] tracking-[0.2px] text-[#737373]">
            {service.description}
          </p>

        </div>
      ))}

    </div>

  </div>
</section>

{/* Desktop The Best Services Section */}
<section className="hidden h-[632px] w-full bg-white lg:block">

  <div className="mx-auto flex h-full w-[1050px] flex-col items-center gap-[80px] overflow-hidden py-[80px]">

    {/* Section Heading */}
    <div className="flex w-[692px] flex-col items-center">

      <div className="flex w-[691px] flex-col items-center gap-[10px] text-center">

        <p className="text-[20px] font-normal leading-[30px] tracking-[0.2px] text-[#737373]">
          Featured Products
        </p>

        <h2 className="text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252b42]">
          THE BEST SERVICES
        </h2>

        <p className="text-[14px] font-normal leading-[20px] tracking-[0.2px] text-[#737373]">
          Problems trying to resolve the conflict between
        </p>

      </div>
    </div>

    {/* Service Cards */}
    <div className="flex items-start justify-center gap-[30px]">

      {services.map((service) => (
        <div
          key={service.id}
          className="flex w-[328px] shrink-0 flex-col items-center gap-[20px] overflow-hidden px-[40px] py-[35px]"
        >

          <img
            src={service.icon}
            alt=""
            className="h-[72px] w-[72px] shrink-0"
          />
          <h3 className="w-[235px] text-center text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252b42]">
            {service.title}
          </h3>
          <p className="w-[225px] text-center text-[14px] font-normal leading-[20px] tracking-[0.2px] text-[#737373]">
            {service.description}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>

<section className="min-h-[1500px] w-full bg-white lg:hidden">
  <div className="flex w-full flex-col items-center gap-[80px] overflow-hidden pb-[80px] pt-[80px]">
    <div className="flex h-[84px] w-[309px] shrink-0 flex-col items-center gap-[10px] text-center">
      <p className="text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#23a6f0]">
        Practice Advice
      </p>
      <h2 className="text-[40px] font-bold leading-[50px] tracking-[0.2px] text-[#252b42]">
        Featured Posts
      </h2>
    </div>

    <div className="flex w-[329px] flex-col items-center gap-[30px]">

      {blogPosts.map((post) => (
        <article
          key={post.id}
          className="flex w-[330px] shrink-0 flex-col items-start overflow-hidden bg-white shadow-[0px_2px_4px_0px_#0000001a]"
        >

          <div className="relative h-[300px] w-full shrink-0 overflow-hidden">

            <img
              src={post.image}
              alt={post.alt}
              className="h-full w-full object-cover"
            />

            <span className="absolute left-[20px] top-[20px] flex items-center rounded-[3px] bg-[#e74040] px-[10px] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-white shadow-[0px_2px_4px_0px_#0000001a]">
              NEW
            </span>
          </div>
          <div className="flex w-full flex-col items-start gap-[10px] overflow-hidden px-[25px] pb-[35px] pt-[25px]">
            <div className="flex items-center gap-[15px] text-[12px] font-normal leading-[16px] tracking-[0.2px]">
              <span className="text-[#8ec2f2]">Google</span>
              <span className="text-[#737373]">Trending</span>
              <span className="text-[#737373]">New</span>
            </div>

            <h3 className="w-[247px] text-[20px] font-normal leading-[30px] tracking-[0.2px] text-[#252b42]">
              Loudest à la Madison #1
              <br />
              (L'integral)
            </h3>
            <p className="w-[280px] text-[14px] font-normal leading-[20px] tracking-[0.2px] text-[#737373]">
              We focus on ergonomics and meeting you where you work. It's only a keystroke away.
            </p>

            <div className="flex w-full items-center justify-between overflow-hidden py-[15px]">
              <div className="flex items-center gap-[5px]">
                <img
                  src={calendarIcon}
                  alt=""
                  className="h-[16px] w-[16px]"
                />
                <span className="whitespace-nowrap text-[12px] font-normal leading-[16px] tracking-[0.2px] text-[#737373]">
                  22 April 2021
                </span>
              </div>

              <div className="flex items-center gap-[5px]">
                <img
                  src={areaChartIcon}
                  alt=""
                  className="h-[14.67px] w-[16px]"
                />
                <span className="whitespace-nowrap text-[12px] font-normal leading-[16px] tracking-[0.2px] text-[#737373]">
                  10 comments
                </span>
              </div>
            </div>
            <Link
              to="/shop"
              className="flex items-center gap-[10px]"
            >
              <span className="text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
                Learn More
              </span>

              <img
                src={arrowNextIcon}
                alt=""
                className="h-[16px] w-[9px]"
              />
            </Link>
          </div>
        </article>
      ))}
    </div>
  </div>
</section>

{/* Desktop Featured Posts Section */}
<section className="hidden h-[744px] w-full bg-white lg:block">

  <div className="mx-auto flex h-full w-[1050px] flex-col items-center gap-[96px] overflow-hidden py-[80px]">

    {/* Section Heading */}
    <div className="flex flex-col items-center">

      <div className="flex flex-col items-center gap-[10px] text-center">

        <p className="text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#23a6f0]">
          Practice Advice
        </p>

        <h2 className="text-[40px] font-bold leading-[50px] tracking-[0.2px] text-[#252b42]">
          Featured Posts
        </h2>

      </div>
    </div>

    {/* Horizontal Blog Cards */}
    <div className="flex items-center gap-[30px]">

      {desktopBlogPosts.map((post) => (
        <article
          key={post.id}
          className={`flex h-[404px] shrink-0 items-start overflow-hidden bg-white ${post.width}`}
        >

          {/* Card Image */}
          <div className="relative h-[404px] w-[209px] shrink-0 overflow-hidden">

            <img
              src={post.image}
              alt={post.alt}
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Product Actions */}
            <div className="absolute bottom-[24px] left-1/2 flex -translate-x-1/2 items-start gap-[10px]">

              {[
                { src: desktopBlogFavoriteIcon, alt: 'Add to favorites' },
                { src: desktopBlogBasketIcon, alt: 'Add to basket' },
                { src: desktopBlogEyeIcon, alt: 'View product' },
              ].map((action) => (
                <div
                  key={action.alt}
                  className="flex h-[40px] w-[40px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-white"
                >
                  <img
                    src={action.src}
                    alt={action.alt}
                    className="h-[20px] w-[20px]"
                  />
                </div>
              ))}

            </div>

            {/* Sale Badge */}
            <span className="absolute left-[20px] top-[20px] rounded-[3px] bg-[#e74040] px-[10px] text-center text-[14px] font-bold leading-[24px] tracking-[0.2px] text-white shadow-[0px_2px_4px_0px_#0000001a]">
              Sale
            </span>

          </div>

          {/* Product Information */}
          <div className="flex h-[404px] min-w-0 flex-1 flex-col items-start gap-[10px] overflow-hidden pb-[35px] pl-[25px] pr-[25px] pt-[25px]">

            {/* Department and Rating */}
            <div className="flex w-full shrink-0 items-center justify-between gap-[5px]">

              <p className="whitespace-nowrap text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#23a6f0]">
                English Department
              </p>

              <div className="flex shrink-0 items-center gap-[5px] rounded-[20px] bg-[#252b42] p-[5px]">

                <img
                  src={desktopBlogStarIcon}
                  alt=""
                  className="h-[16px] w-[16px]"
                />

                <span className="text-[12px] font-normal leading-[16px] tracking-[0.2px] text-white">
                  4.9
                </span>

              </div>
            </div>

            <h3 className="w-[131px] shrink-0 text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#252b42]">
              Graphic Design
            </h3>

            {/* Description */}
            <p className="w-[242px] shrink-0 text-[14px] font-normal leading-[20px] tracking-[0.2px] text-[#737373]">
              We focus on ergonomics and
              <br />
              meeting you where you work. It's
              <br />
              only a keystroke away.
            </p>

            {/* Sales */}
            <div className="flex shrink-0 items-center gap-[10px]">

              <img
                src={desktopBlogSalesIcon}
                alt=""
                className="h-[16px] w-[16px]"
              />

              <span className="text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
                15 Sales
              </span>

            </div>

            {/* Prices */}
            <div className="flex shrink-0 items-start gap-[5px] px-[3px] py-[5px] text-center text-[16px] font-bold leading-[24px] tracking-[0.1px]">

              <span className="w-[52px] text-[#bdbdbd]">
                $16.48
              </span>

              <span className="w-[45px] text-[#23856d]">
                $6.48
              </span>

            </div>

            {/* Product Colors */}
            <img
              src={desktopBlogProductColors}
              alt="Available product colors"
              className="h-[16px] w-[82.231px] shrink-0"
            />

            {/* Product Details */}
            <div className="flex w-full shrink-0 items-center justify-between overflow-hidden py-[15px]">

              <div className="flex items-center gap-[5px]">

                <img
                  src={desktopBlogCalendarIcon}
                  alt=""
                  className="h-[16px] w-[16px]"
                />

                <span className="text-[12px] font-normal leading-[16px] tracking-[0.2px] text-[#737373]">
                  22h...
                </span>

              </div>

              <div className="flex items-center gap-[5px]">

                <img
                  src={desktopBlogLessonsIcon}
                  alt=""
                  className="h-[16px] w-[16px]"
                />

                <span className="whitespace-nowrap text-[12px] font-normal leading-[16px] tracking-[0.2px] text-[#737373]">
                  64 Lessons
                </span>

              </div>

              <div className="flex items-center gap-[5px]">

                <img
                  src={desktopBlogProgressIcon}
                  alt=""
                  className="h-[14.667px] w-[16px]"
                />

                <span className="text-[12px] font-normal leading-[16px] tracking-[0.2px] text-[#737373]">
                  Progress
                </span>

              </div>

            </div>

            {/* Learn More */}
            <Link
              to="/shop"
              className="flex shrink-0 items-center gap-[10px] overflow-hidden rounded-[37px] border border-[#23a6f0] px-[20px] py-[10px]"
            >

              <span className="whitespace-nowrap text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#23a6f0]">
                Learn More
              </span>

              <img
                src={desktopBlogArrowRightIcon}
                alt=""
                className="h-[16px] w-[9.143px]"
              />

            </Link>

          </div>
        </article>
      ))}

    </div>

  </div>
</section>

    </div>
  );
}

export default HomePage;
