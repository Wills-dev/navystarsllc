import ThreeBackground from "@/components/atoms/ThreeBackground/ThreeBackground";
import Navigation from "@/components/molecules/Navigation/Navigation";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-navy-950 via-navy-900 to-navy-950 text-white overflow-x-hidden">
      <ThreeBackground />
      <Navigation />
    </div>
  );
};

export default MainLayout;
