import { Link } from 'react-router-dom';

function ProductCard({ product, variant = 'mobile' }) {
  const isDesktop = variant === 'desktop';

  return (
    <Link
      to={{
      pathname: `/product/${product.id}`,
      state: { product },
}}
      aria-label={`View ${product.name}`}
      className={`flex shrink-0 flex-col items-center overflow-hidden bg-white ${
        isDesktop ? 'h-[400px] w-[183px]' : 'h-[522px] w-[295px]'
      }`}
    >
      <div
        className={`relative shrink-0 overflow-hidden ${
          isDesktop ? 'h-[238px] w-full' : 'h-[360px] w-[295px]'
        }`}
      >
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
    </Link>
  );
}

export default ProductCard;