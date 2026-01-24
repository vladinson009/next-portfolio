/* eslint-disable @next/next/no-img-element */
import Container from './container';

export default function RecentWorks() {
  return (
    <div
      id="recent-work"
      className="
    relative
    before:absolute
    before:inset-0
    before:bg-[url('/doodle_items.png')]
    before:bg-repeat
    before:opacity-50
    before:content-['']
    before:-z-10
    flex flex-col gap-12
    py-40
  "
    >
      <section className="opacity-100">
        {/* mx-2 sm:mx-24 py-2 sm:py-41 */}
        <div className="mx-2 sm:mx-24">
          <Container className="flex flex-col gap-4">
            <p className="text-4xl sm:text-[64px] font-bold">
              <span>My recent </span>
              <span className="text-color3">works</span>
            </p>
            <ul className="flex flex-wrap gap-4 font-bold text-shadow-[0_4px_8px_rgba(0,0,0,1)]">
              <li>
                <a
                  className="flex px-8 py-2.5 bg-color3 backdrop-blur-md rounded-full"
                  href="#"
                >
                  All
                </a>
              </li>
              <li>
                <a
                  className="flex px-8 py-2.5 bg-color2/50 backdrop-blur-md rounded-full"
                  href="#"
                >
                  UI
                </a>
              </li>
              <li>
                <a
                  className="flex px-8 py-2.5 bg-color2/50 backdrop-blur-md rounded-full"
                  href="#"
                >
                  UX
                </a>
              </li>
              <li>
                <a
                  className="flex px-8 py-2.5 bg-color2/50 backdrop-blur-md rounded-full"
                  href="#"
                >
                  Web Design
                </a>
              </li>
            </ul>
          </Container>
        </div>
      </section>
      <section>
        <div className="mx-2 sm:mx-24 pb-10">
          <Container className="flex flex-wrap gap-12 justify-center xl:justify-between">
            <div className="flex justify-center items-center xl:flex-1 w-92 min-w-60 py-12  bg-color2/50 backdrop-blur-xs rounded-3xl">
              <img src="website_lp.png" alt="Landing Page Group" />
            </div>
            <div className="flex justify-center items-center xl:flex-1 w-92 min-w-60 py-12 bg-color2/50 backdrop-blur-xs rounded-3xl">
              <img src="Group 33.png" alt="Laptop Group" />
            </div>
            <div className="flex justify-center items-center xl:flex-1 w-92 min-w-60 py-12 bg-color2/50 backdrop-blur-xs rounded-3xl">
              <img src="Group 1.png" alt="Phones Group" />
            </div>
          </Container>
        </div>
      </section>
    </div>
  );
}
