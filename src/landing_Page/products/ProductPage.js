import React from "react";
import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";

function ProductPage() {
  return (
    <>
      <Hero />
      <LeftSection
        img="media/images/kite.png"
        h2="Kite"
        p="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
        a1="Try demo"
        a2="
Learn more "
      />
      <RightSection
        h2="Console"
        p="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
        a="Learn more "
        img="media/images/console.png"
      />
      <LeftSection
        img="media/images/coin.png"
        h2="Coin"
        p="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
        a1="Coin"
      />
      <RightSection
        h2="Kite Connect API"
        p="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase.

"
        a="Kite Connect "
        img="media/images/kiteConnect.png"
      />
      <LeftSection
        img="media/images/varsity.png"
        h2="Varsity mobile"
        p="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
      />
      <Universe />
    </>
  );
}

export default ProductPage;
