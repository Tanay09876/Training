import React from "react";

const Home = () => {
  return (
    <div className="w-full px-0 mx-0">
      {/* Hero Section */}
      <div className="bg-black text-center py-10">
        <div className="max-w-4xl mx-auto bg-yellow-300 rounded-lg p-6">
          <img
            src="https://astrotalk.com/assets/images/astro-new-home-v2.webp"
            alt="Astrologer"
            className="mx-auto h-32"
          />
          <h2 className="text-xl font-semibold mt-4">200+ Celebs recommend Astrotalk</h2>
          <p className="text-2xl font-bold">Chat With Astrologer</p>
          <button className="mt-4 bg-black text-white px-4 py-2 rounded-full hover:bg-gray-800">
            Chat Now
          </button>
        </div>


         {/* Service Buttons */}
      <div className=" py-6 flex flex-wrap justify-center gap-4">
        {[
          { label: "Chat with Astrologer", icon: "💬" },
          { label: "Talk to Astrologer", icon: "📞" },
          { label: "Astromall Shop", icon: "🛍️" },
          { label: "Book A Pooja", icon: "🕉️" },
        ].map((btn, idx) => (
          <button
            key={idx}
            className="bg-white border shadow-md rounded-lg px-6 py-3 min-w-[200px] text-center"
          >
            <div className="text-2xl mb-1">{btn.icon}</div>
            <div className="text-sm font-medium">{btn.label}</div>
          </button>
        ))}
      </div>
      </div>

     
        <section className="py-10 bg-white free_services">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold kundli_heading">
            Complimentary astrology services
          </h2>
        </div>

        <div className="slider diff_font_family">
          <Slider {...settings}>
            {freeServices.map ((service, index) => (
              <div key={index} className="px-2">
                <a
                  href={service.link}
                  className="block box_section free_service bg-gray-100 hover:bg-white border rounded-lg p-4 h-full transition-shadow shadow-sm hover:shadow-md"
                >
                  <div
                    className={`icon icons_separate_image mb-3 h-12 w-12 mx-auto ${service.iconClass}`}
                  />
                  <div className="title text-center font-semibold text-lg mb-2">
                    {service.title}
                  </div>
                  <div className="description text-center text-sm text-gray-600">
                    {service.description}
                  </div>
                </a>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
      {/* Complimentary Astrology Services */}
      <div className="bg-gray-100 py-10 text-center">
        <h3 className="text-xl font-semibold mb-6 tracking-widest">
          COMPLIMENTARY ASTROLOGY SERVICES
        </h3>
        <div className="flex flex-wrap justify-center gap-6 px-4">
          {[
            {
              icon: "☀️",
              title: "Today's Horoscope",
              desc: "Get free Aries Horoscope prediction from top astrologer. Read your Zodiac Sign Horoscope today!",
            },
            {
              icon: "🔆",
              title: "Free Kundli",
              desc: "Generate your free online kundli report from Astrotalk. Our software can help you predict the future.",
            },
            {
              icon: "👫",
              title: "Compatibility",
              desc: "Check the compatibility with your partner using our tool and ignite a love that lasts forever.",
            },
            {
              icon: "🪔",
              title: "Festival 2024",
              desc: "Explore the diverse world of festivities – a realm of celebration.",
            },
          ].map((card, idx) => (
            <div
              key={idx}
              className="bg-white p-4 rounded-lg shadow-md w-64 text-left"
            >
              <div className="text-3xl mb-2">{card.icon}</div>
              <h4 className="font-semibold mb-2">{card.title}</h4>
              <p className="text-sm text-gray-600">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Statistics Bar */}
      <div className="bg-gradient-to-b from-yellow-300 via-yellow-100 to-white py-8 flex flex-wrap justify-center text-center gap-10 font-semibold">
        <div>
          <p className="text-xl text-black">45,575+</p>
          <p>Total Astrologers</p>
        </div>
        <div>
          <p className="text-xl text-black">1326 Million Minutes</p>
          <p>Total Chat/Call Minutes</p>
        </div>
        <div>
          <p className="text-xl text-black">96.4 Million</p>
          <p>Total Customers</p>
        </div>
      </div>

      {/* News Section */}
      <div className="bg-yellow-400 py-10 px-4">
        <h3 className="text-center text-xl font-semibold mb-6">ASTROTALK IN NEWS</h3>
        <div className="flex justify-center flex-wrap gap-6">
          {[
            {
              img: "https://astrotalk.com/images/astro-home/etnow-pune.webp",
              title: "Astrotalk in ET Now",
            },
            {
              img: "https://astrotalk.com/images/astro-home/etnow-nikunj.webp",
              title: "Astrotalk founder featured",
            },
            {
              img: "https://astrotalk.com/images/astro-home/etnow-bootstrapped.webp",
              title: "Startup IP Plans",
            },
          ].map((news, idx) => (
            <div key={idx} className="w-60">
              <img src={news.img} alt={news.title} className="rounded shadow-lg" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
