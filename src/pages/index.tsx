import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import Banner from "@/components/banner";
import Hero from "@/components/hero";
import { useState } from "react";
import Nav from "@/components/nav";
import Filter from "@/components/filter";
import Policy from "@/components/policy";
import Footer from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {

  return (
    <div
      className={`${geistSans.className} ${geistMono.className} w-full flex  flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black`}
    >


      <Hero />
      <Filter />
      <div className="flex md:flex-row flex-col items-center justify-between w-full max-w-6xl py-12">
        <Policy
          icon="🚚"
          title="Free Shipping"
          description="Free shipping on all orders over $100"
        />
        <Policy
          icon="↩️"
          title="Easy Returns"
          description="30-day return policy"
        />
        <Policy
          icon="🔒"
          title="Secure Payment"
          description="100% secure payment processing"
        />
      </div>

    </div>
  );
}
