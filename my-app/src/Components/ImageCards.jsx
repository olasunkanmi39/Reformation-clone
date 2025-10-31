import React from "react";

const ImageCards = ( {sectionTitle }) => {
  const cards = [
    {
      img: "https://res.cloudinary.com/reformation/image/upload/c_scale,w_3840,w_800/v1/home%20banner%202025/homepage%20content%20tiles%202025/1319155.1.VANILLA_ROSE?_i=AH",
      title: "New",
    },
    {
      img: "https://res.cloudinary.com/reformation/image/upload/c_scale,w_3840,w_800/v1/home%20banner%202025/homepage%20content%20tiles%202025/1319305.1.CHIANTI_SATIN?_i=AH",
      title: "Shoes",
    },
    {
      img: "https://res.cloudinary.com/reformation/image/upload/c_scale,w_3840,w_800/v1/home%20banner%202025/homepage%20content%20tiles%202025/1314815.1.BLACK_DOT?_i=AH",
      title: "Date Night",
    },
    {
      img: "https://res.cloudinary.com/reformation/image/upload/c_scale,w_3840,w_800/v1/home%20banner%202025/homepage%20content%20tiles%202025/1319262.1.CHIANTI?_i=AH",
      title: "Bestsellers",
    },
  ];

  return (
   
    <div className="max-x- mx-auto px-4 py-10">
       {sectionTitle && (
        <h2 className="text-2xl md:text-3xl font-semibold text-center mb-8">
          {sectionTitle}
        </h2>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {cards.map((card, index) => (
          <div key={index} className="text-center">
            <img
              src={card.img}
              alt={card.title}
              className="w-full h-[570px] object-cover"
            />
            <p className="mt-3 text-lg font-medium">{card.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageCards;
