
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
import productImage1 from '../assets/home/bestseller-products/product-1.jpeg';
import productImage2 from '../assets/home/bestseller-products/product-2.jpeg';
import productImage3 from '../assets/home/bestseller-products/product-3.jpeg';
import productImage4 from '../assets/home/bestseller-products/product-4.jpeg';
import productImage5 from '../assets/home/bestseller-products/product-5.jpeg';
import contentImage1 from '../assets/home/content/content-image-1.jpeg';
import contentImage2 from '../assets/home/content/content-image-2.jpeg';
import easyWinsIcon from '../assets/home/features/easy-wins.svg';
import concreteIcon from '../assets/home/features/concrete.svg';
import hackGrowthIcon from '../assets/home/features/hack-growth.svg';
import blogImage1 from '../assets/home/blog/blog-image-1.jpeg';
import blogImage2 from '../assets/home/blog/blog-image-2.jpeg';
import calendarIcon from '../assets/home/blog/calendar.svg';
import areaChartIcon from '../assets/home/blog/area-chart.svg';
import arrowNextIcon from '../assets/home/blog/arrow-next.svg';

const clientLogos = [
  {
    name: 'Hooli',
    src: clientHooli,
    size: 'h-[50px] w-[149px]',
  },
  {
    name: 'Lyft',
    src: clientLyft,
    size: 'h-[99px] w-[139px]',
  },
  {
    name: 'Pied Piper',
    src: clientPiedPiper,
    size: 'h-[109px] w-[149px]',
  },
  {
    name: 'Stripe',
    src: clientStripe,
    size: 'h-[60px] w-[149px]',
  },
  {
    name: 'AWS',
    src: clientAws,
    size: 'h-[92px] w-[153px]',
  },
  {
    name: 'Reddit',
    src: clientReddit,
    size: 'h-[142px] w-[149px]',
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

function HomePage() {
  return (
    <div className="w-full bg-white">

      <section className="mx-auto flex h-[902px] w-[calc(100%-26px)] max-w-[388px] flex-col items-center overflow-hidden rounded-[20px] bg-gradient-to-r from-[#96E9FB] to-[#ABECD6]">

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

      <section className="flex h-[1173px] w-full shrink-0 flex-col items-center bg-white pb-[161px] pt-[160px]">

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

      <section className="h-[1430px] w-full bg-white">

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
<section className="h-[3168px] w-full bg-white">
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

<section className="h-[910px] w-full bg-white">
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
<section className="h-[1214px] w-full bg-white">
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
{/* Featured Posts Section */}
<section className="min-h-[1500px] w-full bg-white">
  <div className="flex w-full flex-col items-center gap-[80px] overflow-hidden pb-[80px] pt-[80px]">

    {/* Section Heading */}
    <div className="flex h-[84px] w-[309px] shrink-0 flex-col items-center gap-[10px] text-center">

      <p className="text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#23a6f0]">
        Practice Advice
      </p>

      <h2 className="text-[40px] font-bold leading-[50px] tracking-[0.2px] text-[#252b42]">
        Featured Posts
      </h2>

    </div>

    {/* Blog Cards */}
    <div className="flex w-[329px] flex-col items-center gap-[30px]">

      {blogPosts.map((post) => (
        <article
          key={post.id}
          className="flex w-[330px] shrink-0 flex-col items-start overflow-hidden bg-white shadow-[0px_2px_4px_0px_#0000001a]"
        >

          {/* Blog Image */}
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

          {/* Blog Content */}
          <div className="flex w-full flex-col items-start gap-[10px] overflow-hidden px-[25px] pb-[35px] pt-[25px]">

            {/* Categories */}
            <div className="flex items-center gap-[15px] text-[12px] font-normal leading-[16px] tracking-[0.2px]">
              <span className="text-[#8ec2f2]">Google</span>
              <span className="text-[#737373]">Trending</span>
              <span className="text-[#737373]">New</span>
            </div>

            {/* Title */}
            <h3 className="w-[247px] text-[20px] font-normal leading-[30px] tracking-[0.2px] text-[#252b42]">
              Loudest à la Madison #1
              <br />
              (L'integral)
            </h3>

            {/* Description */}
            <p className="w-[280px] text-[14px] font-normal leading-[20px] tracking-[0.2px] text-[#737373]">
              We focus on ergonomics and meeting you where you work. It's only a keystroke away.
            </p>

            {/* Date and Comments */}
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

            {/* Learn More */}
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
    </div>
  );
}

export default HomePage;
