import React from "react";
import Navbar from "./Components/navbar.jsx";
import ImageCards from "./Components/ImageCards.jsx";
import './index.css'
import HolidaySection from "./Components/HolidaySection.jsx";
import SustainabilityText from "./SustainabilityText.jsx";
import ProductCards from "./Components/productCards.jsx";
import Footer from "./Footer.jsx";

// Example product data
const dressCollection = [
  {
    id: 1,
    name: "Bianca Silk Dress",
    price: "₦ 553,900",
    image:
      "https://media.thereformation.com/image/list/fn_select:jq:first(.%5B%5D%7Cif%20has(%22metadata%22)%20then%20select(any(.metadata%5B%5D;%20.external_id%20==%20%22sfcc-is-main%22%20and%20.value.value%20==%20%22True%22))%20else%20empty%20end)/f_auto,q_auto:eco,dpr_auto/w_600/1318870-CHN.json",
  },
  {
    id: 2,
    name: "Elana Dress",
    price: "₦ 474,400",
    image:
      "https://media.thereformation.com/image/list/fn_select:jq:first(.%5B%5D%7Cif%20has(%22metadata%22)%20then%20select(any(.metadata%5B%5D;%20.external_id%20==%20%22sfcc-is-main%22%20and%20.value.value%20==%20%22True%22))%20else%20empty%20end)/f_auto,q_auto:eco,dpr_auto/w_600/1318630-BWW.json",
  },
  {
    id: 2,
    name: "Elana Dress",
    price: "₦ 474,400",
    image:
      "https://media.thereformation.com/image/list/fn_select:jq:first(.%5B%5D%7Cif%20has(%22metadata%22)%20then%20select(any(.metadata%5B%5D;%20.external_id%20==%20%22sfcc-is-main%22%20and%20.value.value%20==%20%22True%22))%20else%20empty%20end)/f_auto,q_auto:eco,dpr_auto/w_600/1319186-AFE.json",
  },
  {
    id: 2,
    name: "Elana Dress",
    price: "₦ 474,400",
    image:
      "https://media.thereformation.com/image/list/fn_select:jq:first(.%5B%5D%7Cif%20has(%22metadata%22)%20then%20select(any(.metadata%5B%5D;%20.external_id%20==%20%22sfcc-is-main%22%20and%20.value.value%20==%20%22True%22))%20else%20empty%20end)/f_auto,q_auto:eco,dpr_auto/w_600/1319049-BNU.json",
  },
];

const bagCollection = [
  
  {
    id: 1,
    name: "Bianca Silk Dress",
    price: "₦ 553,900",
    image:
      "https://media.thereformation.com/image/list/fn_select:jq:first(.%5B%5D%7Cif%20has(%22metadata%22)%20then%20select(any(.metadata%5B%5D;%20.external_id%20==%20%22sfcc-is-main%22%20and%20.value.value%20==%20%22True%22))%20else%20empty%20end)/f_auto,q_auto:eco,dpr_auto/w_600/1318818-OGN.json",
  },
  {
    id: 2,
    name: "Elana Dress",
    price: "₦ 474,400",
    image:
      "https://media.thereformation.com/image/list/fn_select:jq:first(.%5B%5D%7Cif%20has(%22metadata%22)%20then%20select(any(.metadata%5B%5D;%20.external_id%20==%20%22sfcc-is-main%22%20and%20.value.value%20==%20%22True%22))%20else%20empty%20end)/f_auto,q_auto:eco,dpr_auto/w_600/1318818-DUL.json",
  },
  {
    id: 2,
    name: "Elana Dress",
    price: "₦ 474,400",
    image:
      "https://media.thereformation.com/image/list/fn_select:jq:first(.%5B%5D%7Cif%20has(%22metadata%22)%20then%20select(any(.metadata%5B%5D;%20.external_id%20==%20%22sfcc-is-main%22%20and%20.value.value%20==%20%22True%22))%20else%20empty%20end)/f_auto,q_auto:eco,dpr_auto/w_600/1319117-BCL.json",
  },
  {
    id: 2,
    name: "Elana Dress",
    price: "₦ 474,400",
    image:
      "https://media.thereformation.com/image/list/fn_select:jq:first(.%5B%5D%7Cif%20has(%22metadata%22)%20then%20select(any(.metadata%5B%5D;%20.external_id%20==%20%22sfcc-is-main%22%20and%20.value.value%20==%20%22True%22))%20else%20empty%20end)/f_auto,q_auto:eco,dpr_auto/w_600/1318841-ZEB.json",
  },
];

function App() {
   return (
    <div>
      {/* Top navigation bar */}
      <Navbar />

     <HolidaySection 
      image="https://res.cloudinary.com/reformation/image/upload/c_scale,w_3840,w_1920/v1/home%20banner%202025/10.26.Holiday-Party-Dressing.Desktop?_i=AH"
        title="The Holiday Collection"
        subtitle="Best Mariah to the Punch"
     />

 

      {/* Image card section */}
      <ImageCards sectionTitle="Being naked is the #1 most sustainable option. We’re #2. "/>

      <HolidaySection  
       image="https://res.cloudinary.com/reformation/image/upload/c_scale,w_3840,w_1440/v1/home%20banner%202025/10.24.Paris-Refresh.Desktop%20(1)?_i=AH"
        title="Winter Arrivals"
        subtitle="New Cozy Essentials for the Season"
      />
      {/* Product cards section */}
      
      <ProductCards products={dressCollection} sectionTitle="Dresses" />

      <HolidaySection 
      image="https://res.cloudinary.com/reformation/image/upload/c_scale,w_3840,w_1920/v1/home%20banner%202025/Camille%20Rowe.Desktop.001?_i=AH"
        title="Reformation plus Camille Rowe"
        subtitle=" "
     />
       {/* Reuse ProductCards for different sections */}
      <ProductCards products={bagCollection} sectionTitle="" />
      
       {/*Footer sections */}
      <Footer />
    </div>
  );
}

export default App;

