import React, { useState ,useEffect} from 'react';

const images = [
  {
    src: 'https://fastly.picsum.photos/id/10/2500/1667.jpg?hmac=J04WWC_ebchx3WwzbM-Z4_KC_LeLBWr5LZMaAkWkF68',
    alt: 'Slide 1'
  },
  {
    src: 'https://fastly.picsum.photos/id/11/2500/1667.jpg?hmac=xxjFJtAPgshYkysU_aqx2sZir-kIOjNR9vx0te7GycQ',
    alt: 'Slide 2'
  },
   {
    src: 'https://fastly.picsum.photos/id/17/2500/1667.jpg?hmac=HD-JrnNUZjFiP2UZQvWcKrgLoC_pc_ouUSWv8kHsJJY',
    alt: 'Slide 3'
  },
   {
    src: 'https://fastly.picsum.photos/id/16/2500/1667.jpg?hmac=uAkZwYc5phCRNFTrV_prJ_0rP0EdwJaZ4ctje2bY7aE',
    alt: 'Slide 4'
  },
   {
    src: 'https://fastly.picsum.photos/id/28/4928/3264.jpg?hmac=GnYF-RnBUg44PFfU5pcw_Qs0ReOyStdnZ8MtQWJqTfA',
    alt: 'Slide 5'
  },
    {
        src: 'https://fastly.picsum.photos/id/29/4000/2670.jpg?hmac=rCbRAl24FzrSzwlR5tL-Aqzyu5tX_PA95VJtnUXegGU',
        alt: 'Slide 6'
    },
    {
          src: 'https://fastly.picsum.photos/id/37/2000/1333.jpg?hmac=vpYLNsQZwU2szsZc4Uo17cW786vR0GEUVq4icaKopQI',
          alt: 'Slide 7'
     },
    {
        src: 'https://fastly.picsum.photos/id/46/3264/2448.jpg?hmac=ZHE8nk-Q9uRp4MxgKNvN7V7pYFvA-9BCv99ltY3HBv4',
        alt: 'Slide 8'
    },
    {
        src: 'https://fastly.picsum.photos/id/49/1280/792.jpg?hmac=NnUJy0O9-pXHLmY2loqVs2pJmgw9xzuixgYOk4ALCXU',
        alt: 'Slide 9'
    },
    {
        src: 'https://fastly.picsum.photos/id/57/2448/3264.jpg?hmac=ewraXYesC6HuSEAJsg3Q80bXd1GyJTxekI05Xt9YjfQ',
        alt: 'Slide 10'
    }
];

function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
  };
 const img = useEffect(() => {
      const interval = setInterval(() => {
        goToNext();
      }, 3000); 
      return () => clearInterval(interval);
    }, []);


  return (
    <div className="flex justify-center items-center flex-col">
    <div className="relative w-full max-w-xl   mx-auto mt-10">
      <div className="overflow-hidden rounded-lg shadow-lg  h-96">
        {images.map((image, index) => (
          <img
            key={index}
            src={image.src}
            alt={image.alt}
            className={`w-full h-96 object-cover transition-transform duration-500 ${
              index === currentIndex ? 'block' : 'hidden'


            }`}
          />
        ))}
      </div>

   
      <button
        onClick={goToPrev}
        className="absolute top-1/2 left-2 -translate-y-1/2 bg-white bg-opacity-70 px-3 py-1 rounded-full shadow hover:bg-opacity-100"
      >
        ⬅️
      </button>
      <button
        onClick={goToNext}
        className="absolute top-1/2 right-2 -translate-y-1/2 bg-white bg-opacity-70 px-3 py-1 rounded-full shadow hover:bg-opacity-100"
      >
        ➡️
      </button>
    </div>
    </div>
  );
};

export default Carousel;
