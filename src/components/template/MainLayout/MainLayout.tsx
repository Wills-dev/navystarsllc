import ThreeBackground from "@/components/atoms/ThreeBackground/ThreeBackground";
import Navigation from "@/components/molecules/Navigation/Navigation";
import Footer from "@/components/organism/Footer/Footer";

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-linear-to-br from-navy-950 via-navy-900 to-navy-950 text-white overflow-x-hidden">
      <ThreeBackground />
      <Navigation />
      {children}
      <Footer />
    </div>
  );
};

export default MainLayout;
