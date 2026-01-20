/* eslint-disable @next/next/no-img-element */
import { ArrowDown, Download } from 'lucide-react';
import Container from './container';

export default function HomePage() {
  return (
    <>
      <div className="absolute border-l h-full top-0 left-128 opacity-10 -z-1"></div>
      <div className="absolute border-t w-full top-[9%] opacity-10 -z-1"></div>
      <Container className="mt-12">
        <header className="flex justify-between items-center">
          <h1 className="text-2xl font-bold font-oswald">VladDesign</h1>
          <nav>
            <ul className="flex gap-12">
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
        </header>
        {/* //* First Section Here */}
        <section className="mt-40 flex gap-12">
          {/* //! left div */}
          <div className="flex gap-3">
            <img
              className="relative top-12 bottom-20 h-60"
              src="Vector187.png"
              alt="Vector 187"
            />
            <div className="flex flex-col gap-12">
              <div className="uppercase text-8xl font-bold">
                <p>creative ui</p>
                <p className="text-color3">designer</p>
              </div>
              <div className="flex gap-6 text-[18px] font-bold">
                <button className="bg-color3 py-2.5 px-8 rounded-3xl text-shadow-[0_4px_8px_rgba(0,0,0,1)]">
                  Hire me
                </button>
                <button className="bg-color2 py-2.5 px-8 rounded-3xl flex gap-4 text-shadow-[0_4px_8px_rgba(0,0,0,1)]">
                  <span>Download CV</span> <Download />
                </button>
              </div>
            </div>
          </div>

          {/* //! right div */}
          <div className="relative top-28">
            <img className="" src="Group2346.png" alt="man" />
            <img
              className="absolute -top-26 left-18 -z-1"
              src="doodles_mixed_round.png"
              alt="doodles"
            />
          </div>
        </section>
        <ArrowDown className="absolute left-128 -translate-x-1/2 top-180 w-24 h-24 bg-color2" />
      </Container>
    </>
  );
}
