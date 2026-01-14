"use client";
import Image from "next/image";
import { themeColoe } from "./utils/colors";
import Headers from "./components/Headers";
import LandingContent from "./components/LandingContent";
import { AnimatedTestimonial } from "./components/AnimatedTestimonial";
export default function Home() {
  return (
    <div className={`flex-1 flex w-full  flex-col`}>
      <Headers />
      <LandingContent />
      <AnimatedTestimonial />
    </div>
  );
}
