/* eslint-disable @next/next/no-img-element */

import { ArrowDown, Download, Menu } from 'lucide-react';
import Container from './container';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div
      id="home-page"
      className="relative
    before:absolute
    before:top-0
    before:bottom-0
    before:left-[37.5%]
    before:border-l
    before:border-color2
    before:-z-1
    before:content-['']"
    >
      {/* <div className="border-l border-color2 absolute left-[37.5%] -z-1 top-0 bottom-0"></div> */}
      {/* Navigation Section */}
      <section className="border-b border-color2">
        <div className="mx-2 sm:mx-24 py-2 sm:py-12">
          <Container className="hidden sm:flex flex-col">
            <div className="flex justify-between">
              <h1 className="font-oswald text-2xl font-bold">VladDesign</h1>
              <nav>
                <ul className="flex gap-12 text-[18px]">
                  <li>
                    <Link href="/#home-page" scroll={true}>
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link href="/#about-page" scroll={true}>
                      About Me
                    </Link>
                  </li>
                  <li>
                    <Link href="/#contact-page" scroll={true}>
                      Contact
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>
          </Container>
          <Container className="flex sm:hidden justify-end">
            <Menu />
          </Container>
        </div>
      </section>
      {/* Home Page section */}
      <section className="relative">
        <div className="absolute bottom-20 left-[37.5%] -translate-x-1/2">
          <ArrowDown className="bg-color2 sm:w-24 sm:h-24 sm:p-6" />
        </div>

        <div className="mx-2 sm:mx-24 py-2 sm:py-41">
          <Container>
            <div className="flex flex-col xl:flex-row  gap-12 justify-between items-center xl:items-start">
              {/* //! left side */}
              <div className="flex items-center sm:items-end gap-3 pt-12">
                <img
                  className="h-25 sm:h-55.25"
                  src="Vector187.png"
                  alt="Vector 187"
                />
                <div className="flex flex-col gap-12">
                  <h2 className="sm:whitespace-nowrap uppercase text-4xl sm:text-8xl font-bold">
                    <p>creative ui</p>
                    <p className="text-color3">designer</p>
                  </h2>
                  <div className="flex gap-6 sm:text-[18px] font-bold">
                    <button className="bg-color3 px-8 py-2.5 rounded-full text-shadow-[0_4px_8px_rgba(0,0,0,1)]">
                      Hire me
                    </button>
                    <button className="flex gap-2.5 bg-color2 px-8 py-2.5 rounded-[24px] text-shadow-[0_4px_8px_rgba(0,0,0,1)]">
                      <span>Download CV</span>
                      <Download />
                    </button>
                  </div>
                </div>
              </div>
              {/* //! right side (bottom) */}
              <aside className="">
                <div className="relative">
                  <img
                    className="absolute -bottom-1 sm:-bottom-7 left-[50%] -translate-x-1/2 sm:translate-x-0 sm:left-12 w-50 sm:w-auto"
                    src="Ellipse 3.png"
                    alt="Ellipse"
                  />
                  <img
                    className="max-w-40 sm:w-92 sm:max-w-100 absolute -bottom-10 left-[50%] -translate-x-1/2 sm:-bottom-27"
                    src="Group2346.png"
                    alt="Sitting man"
                  />
                  <img
                    className="sm:w-128.5 sm:max-w-128.5"
                    src="doodles_mixed_round.png"
                    alt="Doodle mixed"
                  />
                </div>
              </aside>
            </div>
          </Container>
        </div>
      </section>
    </div>
  );
}
