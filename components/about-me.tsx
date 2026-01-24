/* eslint-disable @next/next/no-img-element */

import Container from './container';

export default function AboutMe() {
  return (
    <div
      id="about-page"
      className="relative
    before:absolute
    before:top-0
    before:bottom-0
    before:left-[37.5%]
    before:border-l
    before:border-color2
    before:-z-1
    before:content-['']
    py-24"
    >
      <section>
        <div className="mx-2 sm:mx-24 pb:2 sm:pb-18.5">
          {/* mx-2 sm:mx-24 py-2 sm:py-41 */}
          <Container>
            <img className="w-15.5" src="Vector 70.png" alt="Music note" />
          </Container>
        </div>
      </section>
      <section className="border-b border-color2">
        <div className="mx-2 sm:mx-24 pb-2 sm:pb-10">
          <Container>
            <div className="flex flex-col xl:flex-row items-center xl:items-start justify-between gap-10 sm:gap-45">
              {/* //! left section */}
              <div className="flex flex-col max-w-97.25">
                <div className="flex gap-7 items-start">
                  <p className="text-[64px] font-bold whitespace-nowrap">
                    <span>About </span>
                    <span className="text-color3">me</span>
                  </p>
                  <img className="h-14.25" src="lightbulb.png" alt="Light bulb" />
                </div>
                <div className="flex flex-col gap-8 sm:gap-16">
                  <p className="text-[18px]">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
                    vulputate libero et velit interdum, ac aliquet odio mattis. Class
                    aptent taciti sociosqu ad litora torquent per conubia nostra, per
                    inceptos himenaeos. Curabitur tempus urna at turpis condimentum
                    lobortis.... <span className="font-bold">Read more</span>
                  </p>
                  <img
                    className="max-w-28.25 max-h-42.5 rotate-163 ml-auto mr-30"
                    src="Vector186.png"
                    alt="Vector 186"
                  />
                </div>
              </div>
              {/* //! right section (bottom) */}
              <aside className="relative max-w-100 sm:max-w-600">
                <div className="image1">
                  <img
                    className="sm:w-166 max-w-400 sm:max-w-166 "
                    src="doodle_items.png"
                    alt="Doodle items"
                  />
                </div>
                <div className="absolute -bottom-10 left-[50%] -translate-x-1/2">
                  <img
                    className="absolute -bottom-3"
                    src="Ellipse 3.png"
                    alt="Ellipse"
                  />
                  <img className="relative" src="Group62.png" alt="Pc man" />
                  <img
                    className="absolute -top-5 left-17"
                    src="Group 2350.png"
                    alt="ZzZ"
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
