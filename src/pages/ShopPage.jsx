import { Link } from 'react-router-dom';
import ShopProductCard from '../components/ShopProductCard.jsx';
import categoryImage1 from '../assets/shop/categories/category-1.png';
import categoryImage2 from '../assets/shop/categories/category-2.png';
import categoryImage3 from '../assets/shop/categories/category-3.png';
import categoryImage4 from '../assets/shop/categories/category-4.png';
import categoryImage5 from '../assets/shop/categories/category-5.png';
import productImage1 from '../assets/shop/products/product-1.png';
import productImage2 from '../assets/shop/products/product-2.png';
import productImage3 from '../assets/shop/products/product-3.png';
import productImage4 from '../assets/shop/products/product-4.png';
import productImage5 from '../assets/shop/products/product-5.png';
import productImage6 from '../assets/shop/products/product-6.png';
import productImage7 from '../assets/shop/products/product-7.png';
import productImage8 from '../assets/shop/products/product-8.png';
import productImage9 from '../assets/shop/products/product-9.png';
import productImage10 from '../assets/shop/products/product-10.png';
import productImage11 from '../assets/shop/products/product-11.png';
import productImage12 from '../assets/shop/products/product-12.png';
import gridViewIcon from '../assets/shop/icons/grid-view.svg';
import listViewIcon from '../assets/shop/icons/list-view.svg';
import sortArrowIcon from '../assets/shop/icons/sort-arrow.svg';
import desktopBreadcrumbArrow from '../assets/shop/icons/desktop-breadcrumb-arrow.svg';
import mobileBreadcrumbArrow from '../assets/shop/icons/mobile-breadcrumb-arrow.svg';
import clientHooli from '../assets/home/clients/client-hooli.svg';
import clientLyft from '../assets/home/clients/client-lyft.svg';
import clientPiedPiper from '../assets/home/clients/client-pied-piper-hat.svg';
import clientStripe from '../assets/home/clients/client-stripe.svg';
import clientAws from '../assets/home/clients/client-aws.svg';
import clientReddit from '../assets/home/clients/client-reddit-alien.svg';

const categories = [
  { id: 1, image: categoryImage1 },
  { id: 2, image: categoryImage2 },
  { id: 3, image: categoryImage3 },
  { id: 4, image: categoryImage4 },
  { id: 5, image: categoryImage5 },
];

const products = [
  { id: 1, image: productImage1 },
  { id: 2, image: productImage2 },
  { id: 3, image: productImage3 },
  {
    id: 4,
    image: productImage3,
    imageOverlay: productImage4,
  },
  { id: 5, image: productImage5 },
  { id: 6, image: productImage6 },
  { id: 7, image: productImage7 },
  { id: 8, image: productImage8 },
  { id: 9, image: productImage9 },
  { id: 10, image: productImage10 },
  { id: 11, image: productImage11 },
  { id: 12, image: productImage12 },
].map((product) => ({
  ...product,
  name: 'Graphic Design',
  category: 'English Department',
  oldPrice: '$16.48',
  price: '$6.48',
}));

const mobileProducts = [
  products[0],
  products[1],
  products[2],
  products[3],
];

const clientLogos = [
  {
    name: 'Hooli',
    image: clientHooli,
    mobileSize: 'h-[50px] w-[149px]',
    desktopSize: 'h-[34px] w-[103px]',
    column: 'w-[153px]',
  },
  {
    name: 'Lyft',
    image: clientLyft,
    mobileSize: 'h-[99px] w-[139px]',
    desktopSize: 'h-[59px] w-[83px]',
    column: 'w-[146px]',
  },
  {
    name: 'Pied Piper',
    image: clientPiedPiper,
    mobileSize: 'h-[109px] w-[149px]',
    desktopSize: 'h-[75px] w-[102px]',
    column: 'w-[152px]',
  },
  {
    name: 'Stripe',
    image: clientStripe,
    mobileSize: 'h-[60px] w-[149px]',
    desktopSize: 'h-[42px] w-[103px]',
    column: 'w-[151px]',
  },
  {
    name: 'AWS',
    image: clientAws,
    mobileSize: 'h-[92px] w-[153px]',
    desktopSize: 'h-[62px] w-[104px]',
    column: 'w-[151px]',
  },
  {
    name: 'Reddit',
    image: clientReddit,
    mobileSize: 'h-[142px] w-[149px]',
    desktopSize: 'h-[72px] w-[76px]',
    column: 'w-[151px]',
  },
];

function Pagination() {
  return (
    <div className="flex h-[74px] w-[313px] shrink-0 overflow-hidden rounded-[7px] border border-[#bdbdbd] shadow-[0px_2px_4px_0px_#0000001a]">

      <div className="flex items-center justify-center border-r border-[#bdbdbd] bg-[#f3f3f3] px-[25px]">
        <span className="whitespace-nowrap text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#bdbdbd]">
          First
        </span>
      </div>

      <div className="flex flex-1 items-center justify-center border-r border-[#e9e9e9] bg-white">
        <span className="text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#23a6f0]">
          1
        </span>
      </div>

      <div className="flex flex-1 items-center justify-center border-r border-[#e9e9e9] bg-[#23a6f0]">
        <span className="text-[14px] font-bold leading-[24px] tracking-[0.2px] text-white">
          2
        </span>
      </div>

      <div className="flex flex-1 items-center justify-center border-r border-[#e9e9e9] bg-white">
        <span className="text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#23a6f0]">
          3
        </span>
      </div>

      <div className="flex items-center justify-center bg-white px-[25px]">
        <span className="whitespace-nowrap text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#23a6f0]">
          Next
        </span>
      </div>

    </div>
  );
}

function ShopPage() {
  return (
    <div className="w-full bg-white">
      <section className="flex h-[202px] flex-col items-center gap-[30px] bg-[#fafafa] py-[24px] lg:hidden">
        <h1 className="flex h-[80px] items-center text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252b42]">
          Shop
        </h1>
        <div className="flex h-[44px] items-center gap-[15px] py-[10px]">
          <Link
            to="/"
            className="text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#252b42]"
          >
            Home
          </Link>
          <img
            src={mobileBreadcrumbArrow}
            alt=""
            className="h-[12px] w-[7px]"
          />

          <span className="text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
            Shop
          </span>
        </div>
      </section>
      <section className="hidden h-[92px] items-center justify-center bg-[#fafafa] lg:flex">
        <div className="flex w-[1050px] items-center justify-between">
          <h1 className="text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252b42]">
            Shop
          </h1>
          <div className="flex items-center gap-[15px] py-[10px]">
            <Link
              to="/"
              className="text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#252b42]"
            >
              Home
            </Link>
            <img
              src={desktopBreadcrumbArrow}
              alt=""
              className="h-[16px] w-[9px]"
            />
            <span className="text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#bdbdbd]">
              Shop
            </span>
          </div>
        </div>
      </section>
      <section className="bg-[#fafafa] px-[24px] py-[24px] lg:h-[271px] lg:px-0 lg:pb-[48px] lg:pt-0">
        <div className="mx-auto grid w-full max-w-[333px] grid-cols-1 gap-[15px] lg:w-[1088px] lg:max-w-none lg:grid-cols-5">

          {categories.map((category) => (
            <div
              key={category.id}
              className="relative h-[300px] w-full overflow-hidden lg:h-[223px] lg:w-[205px]"
            >

              <img
                src={category.image}
                alt={`Clothing category ${category.id}`}
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-[#21212140]" />

              <div className="absolute inset-0 flex flex-col items-center justify-center gap-[10px] text-white">

                <h2 className="text-[16px] font-bold leading-[24px] tracking-[0.1px]">
                  CLOTHS
                </h2>

                <p className="text-[14px] font-normal leading-[20px] tracking-[0.2px]">
                  5 Items
                </p>

              </div>
            </div>
          ))}

        </div>
      </section>

      <section className="flex h-[216px] w-full flex-col items-center justify-center gap-[24px] bg-white lg:hidden">

        <p className="text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
          Showing all 12 results
        </p>

        <div className="flex items-center gap-[15px]">

          <span className="text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
            Views:
          </span>

          <div className="flex items-center gap-[15px]">

            <div className="flex h-[46px] w-[46px] items-center justify-center rounded-[5px] border border-[#ececec]">
              <img src={gridViewIcon} alt="Grid view" className="h-[16px] w-[16px]" />
            </div>

            <div className="flex h-[46px] w-[46px] items-center justify-center rounded-[5px] border border-[#ececec]">
              <img src={listViewIcon} alt="List view" className="h-[16px] w-[16px]" />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-[15px]">

          <div className="relative">
            <select
              defaultValue="Popularity"
              aria-label="Sort products"
              className="h-[50px] w-[141px] appearance-none rounded-[5px] border border-[#ddd] bg-[#f9f9f9] pl-[17px] pr-[35px] text-[14px] text-[#737373] outline-none"
            >
              <option>Popularity</option>
              <option>Price: low to high</option>
              <option>Price: high to low</option>
            </select>

            <img
              src={sortArrowIcon}
              alt=""
              className="pointer-events-none absolute right-[15px] top-1/2 h-[8px] w-[14px] -translate-y-1/2"
            />
          </div>

          <div className="flex h-[50px] w-[94px] items-center justify-center rounded-[5px] bg-[#23a6f0]">
            <span className="text-[14px] font-bold leading-[24px] tracking-[0.2px] text-white">
              Filter
            </span>
          </div>
        </div>
      </section>

      <section className="hidden h-[98px] w-full items-center justify-center bg-white lg:flex">
        <div className="flex w-[1050px] items-center justify-between">
          <p className="text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
            Showing all 12 results
          </p>
          <div className="flex items-center gap-[15px]">
            <span className="text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
              Views:
            </span>

            <div className="flex items-center gap-[15px]">

              <div className="flex h-[46px] w-[46px] items-center justify-center rounded-[5px] border border-[#ececec]">
                <img src={gridViewIcon} alt="Grid view" className="h-[16px] w-[16px]" />
              </div>

              <div className="flex h-[46px] w-[46px] items-center justify-center rounded-[5px] border border-[#ececec]">
                <img src={listViewIcon} alt="List view" className="h-[16px] w-[16px]" />
              </div>

            </div>
          </div>

          <div className="flex items-center gap-[15px]">

            <div className="relative">
              <select
                defaultValue="Popularity"
                aria-label="Sort products"
                className="h-[50px] w-[141px] appearance-none rounded-[5px] border border-[#ddd] bg-[#f9f9f9] pl-[17px] pr-[35px] text-[14px] text-[#737373] outline-none"
              >
                <option>Popularity</option>
                <option>Price: low to high</option>
                <option>Price: high to low</option>
              </select>

              <img
                src={sortArrowIcon}
                alt=""
                className="pointer-events-none absolute right-[15px] top-1/2 h-[8px] w-[14px] -translate-y-1/2"
              />
            </div>

            <div className="flex h-[50px] w-[94px] items-center justify-center rounded-[5px] bg-[#23a6f0]">
              <span className="text-[14px] font-bold leading-[24px] tracking-[0.2px] text-white">
                Filter
              </span>
            </div>

          </div>
        </div>
      </section>

      <section className="bg-white py-[80px] lg:hidden">
        <div className="mx-auto flex w-full flex-col items-center gap-[48px]">
          <div className="flex w-[328px] flex-col items-center gap-[30px]">
            {mobileProducts.map((product) => (
              <ShopProductCard
                key={product.id}
                product={product}
                variant="mobile"
              />
            ))}
          </div>
          <Pagination />
        </div>
      </section>

      <section className="hidden bg-white lg:block">
        <div className="mx-auto flex w-[1124px] flex-col items-center gap-[48px] py-[48px]">
          <div className="grid w-[1048px] grid-cols-4 gap-x-[30px] gap-y-[48px]">
            {products.map((product) => (
              <ShopProductCard
                key={product.id}
                product={product}
                variant="desktop"
              />
            ))}
          </div>
          <Pagination />
        </div>
      </section>

      <section className="flex h-[1173px] w-full flex-col items-center justify-center bg-white py-[80px] lg:hidden">
        <div className="flex flex-col items-center gap-[60px]">
          {clientLogos.map((client) => (
            <div
              key={client.name}
              className={`flex shrink-0 items-center justify-center ${client.mobileSize}`}
            >
              <img
                src={client.image}
                alt={client.name}
                className="block max-w-none"
              />
            </div>
          ))}

        </div>
      </section>

      <section className="hidden h-[175px] w-full items-center justify-center bg-[#fafafa] lg:flex">
        <div className="flex h-[75px] w-[1054px] items-center justify-center gap-[30px]">
          {clientLogos.map((client) => (
            <div
              key={client.name}
              className={`flex h-[75px] shrink-0 items-center justify-center ${client.column}`}
            >
              <img
                src={client.image}
                alt={client.name}
                className={`block max-w-none ${client.desktopSize}`}
              />
            </div>
          ))}

        </div>
      </section>

    </div>
  );
}
export default ShopPage;
