import { MotionConfig } from "framer-motion";
import { Header } from "@/components/header/Header";
import { Hero } from "@/components/hero/Hero";
import type { SearchHandler } from "@/types";

/**
 * Stand-in for the artist lookup. The live site calls Monetunes' own API here;
 * this build has no backend, so it waits briefly and says so.
 */
const demoSearch: SearchHandler = async (query) => {
  await new Promise((resolve) => setTimeout(resolve, 1200));
  return `Demo build: the search for “${query}” isn’t connected to the Monetunes API.`;
};

export default function App() {
  return (
    // "user" honours the OS reduced-motion setting: movement is dropped, fades stay.
    <MotionConfig reducedMotion="user">
      <Header />
      <main className="overflow-hidden">
        <Hero onSearch={demoSearch} />
      </main>
    </MotionConfig>
  );
}
