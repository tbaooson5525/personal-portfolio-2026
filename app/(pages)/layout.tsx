"use client";
import "@/components/framer/styles.css";
import Navbar from "@/components/framer/navbar";
import Footer from "@/components/framer/footer";
import SmoothScroll from "@/components/framer/smooth-scroll-component";
import NavInterceptor from "@/components/common/NavInterceptor";

export default function PageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className='flex flex-col items-center bg-bg min-h-screen relative'>
      <NavInterceptor />
      <Navbar.Responsive className='fixed! top-0 z-50 bg-bg!' />
      <SmoothScroll.Responsive />
      <main className='w-full flex-1'>{children}</main>
      <Footer.Responsive
        contactLinkVisible={true}
        className='px-5! md:px-10! py-15!'
      />
    </div>
  );
}
