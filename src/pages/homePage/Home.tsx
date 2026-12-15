import { Suspense, lazy } from "react";
import Navbar from "../../components/layout/navbar/Navbar";
import MainSlider from "../../components/layout/mainSlider/MainSlider";
import SpecialProducts from "../../components/layout/specialProducts/SpecialProducts";
import AssembleCases from "../../components/layout/casePlans/CasePlans";

const PcCaseViewer = lazy(
  () => import("../../components/ui/ProductViewer/ProductViewer"),
);

const HomePage = () => {
  return (
    <>
      <Navbar />
      <section className="mt-5">
        <MainSlider />
        <SpecialProducts />

        <Suspense fallback={<div className="h-125" />}>
          <PcCaseViewer />
        </Suspense>

        <AssembleCases />
      </section>
    </>
  );
};

export default HomePage;
