import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import SmoothScroll from "@/components/SmoothScroll";
import VideoHero from "@/components/VideoHero";

export default function Home() {
  return (
    <SmoothScroll>
      <div className="min-h-screen">
        <Navigation />
        <Hero />
        <VideoHero />
      </div>
    </SmoothScroll>
  );
}
