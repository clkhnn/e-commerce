import { useState } from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import galleryMain from '../assets/product-detail/gallery-main.png';
import gallerySlide2 from '../assets/product-detail/gallery-slide-2.png';
import gallerySlide3 from '../assets/product-detail/gallery-slide-3.png';
import galleryThumb2 from '../assets/product-detail/gallery-thumb-2.png';
import chevronLeft from '../assets/product-detail/chevron-left.svg';
import chevronRight from '../assets/product-detail/chevron-right.svg';
import starFilled from '../assets/product-detail/star-filled.svg';
import starEmpty from '../assets/product-detail/star-empty.svg';
import productDivider from '../assets/product-detail/product-divider.svg';
import productColors from '../assets/product-detail/product-colors.svg';
import favoriteIcon from '../assets/product-detail/favorite.svg';
import basketIcon from '../assets/product-detail/basket.svg';
import eyeIcon from '../assets/product-detail/eye.svg';
import descriptionImage from '../assets/product-detail/description-image.png';
import arrowRight from '../assets/product-detail/arrow-right.svg';
import relatedImage1 from '../assets/product-detail/related-product-1.png';
import relatedImage2 from '../assets/product-detail/related-product-2.png';
import relatedImage3 from '../assets/product-detail/related-product-3.png';
import relatedImage4 from '../assets/product-detail/related-product-4.png';
import relatedImage5 from '../assets/product-detail/related-product-5.png';
import relatedImage6 from '../assets/product-detail/related-product-6.png';
import clientHooli from '../assets/home/clients/client-hooli.svg';
import clientLyft from '../assets/home/clients/client-lyft.svg';
import clientPiedPiper from '../assets/home/clients/client-pied-piper-hat.svg';
import clientStripe from '../assets/home/clients/client-stripe.svg';
import clientAws from '../assets/home/clients/client-aws.svg';
import clientReddit from '../assets/home/clients/client-reddit-alien.svg';

const relatedProducts = [
  { id: 1, image: relatedImage1 },
  { id: 2, image: relatedImage2 },
  { id: 3, image: relatedImage3 },
  { id: 4, image: relatedImage4 },
  { id: 5, image: relatedImage5 },
  { id: 6, image: relatedImage6 },
  { id: 7, image: relatedImage1 },
  { id: 8, image: relatedImage2 },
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

function ProductGallery({ product }) {
  const detailImage = product.imageOverlay || product.image;

  return (
    <div className="h-[394px] w-[348px] shrink-0 lg:h-[550px] lg:w-[510px]">
      <div className="relative h-[277px] w-[348px] overflow-hidden rounded-[5px] lg:h-[450px] lg:w-[506px]">
        <img
          src={detailImage}
          alt={product.name}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>

      <div className="mt-[42px] flex h-[75px] w-[100px] lg:mt-[19px]">
        <div className="relative h-[75px] w-[100px] shrink-0 overflow-hidden">
          <img
            src={detailImage}
            alt={`${product.name} thumbnail`}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}

function ProductInformation({ product }) {
  return (
    <div className="relative h-[471px] w-[348px] shrink-0 lg:w-[510px]">
      <h1 className="absolute left-[24px] top-[11px] text-[20px] font-normal leading-[30px] tracking-[0.2px] text-[#252b42]">
        {product.name}
      </h1>

      <div className="absolute left-[24px] top-[53px] flex items-center gap-[10px]">
        <div className="flex items-center gap-[5px]">
          {[1, 2, 3, 4].map((star) => (
            <img
              key={star}
              src={starFilled}
              alt=""
              className="h-[22px] w-[22px]"
            />
          ))}

          <img
            src={starEmpty}
            alt=""
            className="h-[22px] w-[22px]"
          />
        </div>

        <span className="whitespace-nowrap text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
          10 Reviews
        </span>
      </div>

      <p className="absolute left-[24px] top-[97px] text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252b42]">
        {product.price}
      </p>

      <div className="absolute left-[24px] top-[134px] flex gap-[5px] text-[14px] font-bold leading-[24px] tracking-[0.2px]">
        <span className="text-[#737373]">Availability&nbsp; :</span>
        <span className="text-[#23a6f0]">In Stock</span>
      </div>

      <p className="absolute left-[24px] top-[190px] w-[271px] text-[14px] font-normal leading-[20px] tracking-[0.2px] text-[#858585] lg:w-[445px]">
        Met minim Mollie non desert Alamo est sit cliquey dolor do met sent.
        RELIT official consequent door ENIM RELIT Mollie. Excitation venial
        consequent sent nostrum met.
      </p>

      <img
        src={productDivider}
        alt=""
        className="absolute left-[29px] top-[306px] h-px w-[283px] lg:left-[25px] lg:top-[277px] lg:w-[445px]"
      />

      <img
        src={productColors}
        alt="Available product colors"
        className="absolute left-[24px] top-[325px] h-[30px] w-[150px] lg:top-[306px]"
      />

      <div className="absolute bottom-[24px] left-[24px] flex items-center gap-[10px]">
        <div className="flex h-[44px] items-center justify-center rounded-[5px] bg-[#23a6f0] px-[20px]">
          <span className="whitespace-nowrap text-[14px] font-bold leading-[24px] tracking-[0.2px] text-white">
            Select Options
          </span>
        </div>

        {[favoriteIcon, basketIcon, eyeIcon].map((icon, index) => (
          <div
            key={icon}
            className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full border border-[#e8e8e8] bg-white"
          >
            <img
              src={icon}
              alt={['Add to favorites', 'Add to basket', 'View product'][index]}
              className="h-[20px] w-[20px]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function DescriptionList({ count }) {
  return (
    <div className="flex flex-col gap-[10px]">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="flex items-center gap-[20px]">
          <img src={arrowRight} alt="" className="h-[16px] w-[9px]" />
          <span className="text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
            the quick fox jumps over the lazy dog
          </span>
        </div>
      ))}
    </div>
  );
}

function ProductDescription() {
  const paragraph =
    'Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official consequent door ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.';

  return (
    <section className="w-full bg-white">
      <div className="flex h-[91px] items-center justify-center gap-[15px] overflow-hidden border-b border-[#ececec] px-[20px] lg:mx-auto lg:h-[84px] lg:w-[1056px] lg:gap-[60px] lg:px-0">
        <span className="shrink-0 text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373] underline">
          Description
        </span>
        <span className="shrink-0 text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
          Additional Information
        </span>
        <span className="shrink-0 text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
          Reviews <span className="text-[#23856d]">(0)</span>
        </span>
      </div>

      <div className="mx-auto flex w-[332px] flex-col gap-[30px] py-[24px] pb-[80px] lg:hidden">
        <img
          src={descriptionImage}
          alt="Product description"
          className="h-[271px] w-[321px] rounded-[5px] object-cover"
        />

        <div className="flex flex-col gap-[30px]">
          <h2 className="text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252b42]">
            the quick fox jumps over
          </h2>

          <div className="flex flex-col gap-[20px] text-[14px] font-normal leading-[20px] tracking-[0.2px] text-[#737373]">
            <p>{paragraph}</p>
            <p>{paragraph}</p>
            <p>{paragraph}</p>
          </div>
        </div>

        <div className="flex flex-col gap-[30px]">
          <h2 className="text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252b42]">
            the quick fox jumps over
          </h2>
          <DescriptionList count={4} />
        </div>

        <div className="flex flex-col gap-[30px]">
          <h2 className="text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252b42]">
            the quick fox jumps over
          </h2>
          <DescriptionList count={3} />
        </div>
      </div>

      <div className="mx-auto hidden w-[1056px] grid-cols-[316px_1fr_1fr] items-start gap-[30px] py-[44px] lg:grid">
        <img
          src={descriptionImage}
          alt="Product description"
          className="h-[372px] w-[316px] rounded-[5px] object-cover"
        />

        <div className="flex flex-col gap-[30px]">
          <h2 className="text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252b42]">
            the quick fox jumps over
          </h2>

          <div className="flex flex-col gap-[20px] text-[14px] font-normal leading-[20px] tracking-[0.2px] text-[#737373]">
            <p>{paragraph}</p>
            <p>{paragraph}</p>
            <p>{paragraph}</p>
          </div>
        </div>

        <div className="flex flex-col gap-[30px]">
          <div className="flex flex-col gap-[30px]">
            <h2 className="text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252b42]">
              the quick fox jumps over
            </h2>
            <DescriptionList count={4} />
          </div>

          <div className="flex flex-col gap-[30px]">
            <h2 className="text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252b42]">
              the quick fox jumps over
            </h2>
            <DescriptionList count={3} />
          </div>
        </div>
      </div>
    </section>
  );
}

function RelatedProductCard({ product, variant }) {
  const isDesktop = variant === 'desktop';

  return (
    <Link
      to={`/product/${product.id}`}
      className={`flex shrink-0 flex-col overflow-hidden bg-white ${
        isDesktop ? 'h-[442px] w-[239px]' : 'h-[589px] w-[348px]'
      }`}
    >
      <img
        src={product.image}
        alt="Related product"
        className={`w-full shrink-0 object-cover ${
          isDesktop ? 'h-[280px]' : 'h-[427px]'
        }`}
      />

      <div className="flex h-[162px] w-full flex-col items-start gap-[10px] overflow-hidden px-[25px] pb-[35px] pt-[25px]">
        <h3 className="w-[131px] text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#252b42]">
          Graphic Design
        </h3>

        <p className="whitespace-nowrap text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
          English Department
        </p>

        <div className="flex items-start gap-[5px] px-[3px] py-[5px] text-[16px] font-bold leading-[24px] tracking-[0.1px]">
          <span className="w-[52px] text-[#bdbdbd]">$16.48</span>
          <span className="w-[45px] text-[#23856d]">$6.48</span>
        </div>
      </div>
    </Link>
  );
}

function RelatedProducts() {
  return (
    <section className="w-full bg-[#fafafa]">
      <div className="mx-auto flex flex-col items-center gap-[24px] px-[22px] py-[48px] lg:w-[1124px] lg:px-0">
        <h2 className="w-[324px] text-center text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252b42] lg:text-left">
          BESTSELLER PRODUCTS
        </h2>

        <div className="h-[2px] w-full bg-[#ececec] lg:w-[1042px]" />

        <div className="flex flex-col items-center gap-[30px] lg:hidden">
          {relatedProducts.slice(0, 4).map((product) => (
            <RelatedProductCard
              key={product.id}
              product={product}
              variant="mobile"
            />
          ))}
        </div>

        <div className="hidden grid-cols-4 gap-x-[30px] gap-y-[24px] lg:grid">
          {relatedProducts.map((product) => (
            <RelatedProductCard
              key={product.id}
              product={product}
              variant="desktop"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductClients() {
  return (
    <>
      <section className="flex min-h-[1173px] w-full items-center justify-center bg-[#fafafa] py-[50px] lg:hidden">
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
    </>
  );
}

function ProductDetailPage() {
  const { id } = useParams();
  const location = useLocation();
  const product = location.state?.product;

  if (!product) {
    return (
      <section className="flex min-h-[400px] flex-col items-center justify-center gap-4 bg-white">
        <h1 className="text-[24px] font-bold text-[#252b42]">
          Product not found
        </h1>

        <Link
          to="/shop"
          className="rounded-[5px] bg-[#23a6f0] px-6 py-3 text-white"
        >
          Return to Shop
        </Link>
      </section>
    );
  }

  return (
    <div className="w-full bg-white" data-product-id={id}>
      <section className="flex h-[92px] items-center justify-center bg-[#fafafa]">
        <div className="flex items-center gap-[15px]">
          <Link
            to="/"
            className="text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#252b42]"
          >
            Home
          </Link>

          <img
            src={chevronRight}
            alt=""
            className="h-[12px] w-[7px]"
          />

          <Link
            to="/shop"
            className="text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#252b42]"
          >
            Shop
          </Link>
        </div>
      </section>

      <section className="flex w-full flex-col items-center bg-[#fafafa] py-[48px] lg:pb-[48px] lg:pt-0">
        <div className="flex flex-col items-start gap-[30px] lg:w-[1050px] lg:flex-row lg:gap-[30px]">
          <ProductGallery product={product} />
          <ProductInformation product={product} />
        </div>
      </section>

      <ProductDescription />
      <RelatedProducts />
      <ProductClients />
    </div>
  );
}
export default ProductDetailPage;