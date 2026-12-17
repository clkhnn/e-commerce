
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

import ProductCard from './ProductCard.jsx';

function ProductSlider({ products }) {
  return (
    <Swiper
      modules={[Pagination]}
      slidesPerView={1}
      spaceBetween={30}
      pagination={{ clickable: true }}
      className="h-[570px] w-[295px]"
    >
      {products.map((product) => (
        <SwiperSlide
          key={product.id}
          className="!flex !items-start !justify-center"
        >
          <ProductCard
            product={product}
            variant="mobile"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default ProductSlider;
