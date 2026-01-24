/* eslint-disable @next/next/no-img-element */

import { ArrowDown, Download } from 'lucide-react';
import Container from './container';

export default function HomePage() {
  return (
    <div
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
        <div className="mx-24 py-12">
          <Container className="flex flex-col">
            <div className="flex justify-between">
              <h1 className="font-oswald text-2xl font-bold">VladDesign</h1>
              <nav>
                <ul className="flex gap-12 text-[18px]">
                  <li>
                    <a href="">Home</a>
                  </li>
                  <li>
                    <a href="">About Me</a>
                  </li>
                  <li>
                    <a href="">Contact</a>
                  </li>
                </ul>
              </nav>
            </div>
          </Container>
        </div>
      </section>
      {/* Home Page section */}
      <section className="relative">
        <div className="absolute bottom-20 left-[37.5%] -translate-x-1/2">
          <ArrowDown className="bg-color2 w-24 h-24 p-6" />
        </div>

        <div className="mx-24 py-41">
          <Container>
            <div className="flex gap-12 justify-between items-start">
              {/* //! left side */}
              <div className="flex items-end gap-3 pt-12">
                <img className="h-55.25" src="Vector187.png" alt="Vector 187" />
                <div className="flex flex-col gap-12">
                  <h2 className="whitespace-nowrap uppercase text-8xl font-bold">
                    <p>creative ui</p>
                    <p className="text-color3">designer</p>
                  </h2>
                  <div className="flex gap-6 text-[18px] font-bold">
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
              {/* //! right side */}
              <aside className="">
                <div className="relative">
                  <img
                    className="absolute -bottom-7"
                    src="Ellipse 3.png"
                    alt="Ellipse"
                  />
                  <img
                    className="w-92 max-w-100 absolute -bottom-27"
                    src="Group2346.png"
                    alt="Sitting man"
                  />
                  <img
                    className="w-128.5 max-w-128.5"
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
