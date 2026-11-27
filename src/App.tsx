import { BioAsymmetricGrid } from "./components/BioAsymmetricGrid";
import { EditorialFooter } from "./components/EditorialFooter";
import { HeroZineHeader } from "./components/HeroZineHeader";
import { PaperTextureOverlay } from "./components/PaperTextureOverlay";
import { ProjectCarouselSection } from "./components/ProjectCarouselSection";
import { TornPaperBanner } from "./components/TornPaperBanner";

export default function App() {
  return (
    <>
      <PaperTextureOverlay />
      <main>
        <HeroZineHeader />
        <BioAsymmetricGrid />
        <TornPaperBanner />
        <ProjectCarouselSection />
      </main>
      <EditorialFooter />
    </>
  );
}
