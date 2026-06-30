import HeroBanner from "../components/HeroBanner";
import TrendingPlants from "../components/TrendingPlants";
import TopSelling from "../components/TopSelling";
import FeaturedDuo from "../components/02Plants";
import CustomerReview from "../components/CustomerReview";

export default function Home() {
  return (
    <main>
      <div className="home-top-bg-wrapper">
        <HeroBanner />
        <TrendingPlants />
      </div>
      <TopSelling />
      <FeaturedDuo />
      <CustomerReview />
    </main>
  );
}
