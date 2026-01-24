/* eslint-disable @next/next/no-img-element */
import {
  Facebook,
  Home,
  Instagram,
  Phone,
  Send,
  Twitter,
  UserRound,
  Youtube,
} from 'lucide-react';
import Container from './container';

export default function Footer() {
  return (
    <div
      id="footer"
      className="relative z-1
    before:absolute
    before:top-0
    before:bottom-0
    before:left-[37.5%]
    before:border-l
    before:border-color2
    before:-z-1
    before:content-['']
    py-12"
    >
      <section>
        {/* mx-2 sm:mx-24 py-2 sm:py-41 */}
        <div className="mx-2 sm:mx-24 py-2 sm:py-18.5">
          <Container>
            <div className="flex flex-col xl:flex-row gap-4 sm:gap-38 items-center xl:items-end justify-between">
              {/* //! left section */}
              <div className="flex flex-col  sm:pb-30">
                <div className="text-4xl sm:text-[64px] font-bold">
                  <p>Got a project in</p>
                  <p className="text-color3">mind?</p>
                </div>
                <div className="flex gap-4 sm:gap-10 ml-20 relative">
                  <img
                    className="relative left-5 top-10 w-full max-w-15 sm:max-w-28.25 h-full max-h-42.5 -rotate-36"
                    src="Vector186.png"
                    alt="Vector 186"
                  />
                  <img
                    className="relative z-1"
                    src="Group2372.png"
                    alt="Group 2372"
                  />
                  <img
                    className="absolute -bottom-2.5 sm:-bottom-3.5 left-14 sm:left-33 max-w-48 min-h-5"
                    src="Ellipse 3.png"
                    alt="Ellipse"
                  />
                </div>
              </div>
              {/* //! right section */}
              <aside className="flex flex-col justify-end items-center gap-10 max-w-150">
                {/* //! top div */}
                <div className="mr-45 sm:mr-auto sm:ml-15">
                  <img src="keyboard.png" alt="Keyboard" />
                </div>
                {/* //! middle div */}
                <div className="max-w-150" id="contact-page">
                  <form className="font-bold flex flex-col gap-5" action="">
                    <div className="flex flex-col sm:flex-row gap-6 ">
                      <div className="flex flex-col relative gap-2.5  flex-1 min-w-0">
                        <label htmlFor="name">Your name</label>
                        <input
                          className="bg-color2/50 px-4 py-4 rounded-2xl"
                          type="text"
                          id="name"
                          placeholder="Name"
                        />
                      </div>
                      <div className="flex flex-col relative gap-2.5 flex-1 min-w-0">
                        <label htmlFor="name">Your email</label>
                        <input
                          className="bg-color2/50 px-4 py-4 rounded-2xl "
                          type="text"
                          id="email"
                          placeholder="Email"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex flex-col relative gap-2.5">
                        <label htmlFor="message">Your Message</label>
                        <textarea
                          className="bg-color2/50 px-4 py-4 rounded-2xl resize-none min-h-70"
                          id="message"
                          placeholder="Message"
                        />
                      </div>
                    </div>
                    <div>
                      <button className="flex gap-2.5 items-center justify-center bg-color3 px-8 py-2.5 rounded-4xl text-shadow-[0_4px_8px_rgba(0,0,0,1)]">
                        Send Message <Send />
                      </button>
                    </div>
                  </form>
                </div>
                {/* //! bottom div */}
                <div className="ml-auto mr-15 mb-15 sm:mb-0">
                  <img src="mail.png" alt="Mail" />
                </div>
              </aside>
            </div>
          </Container>
        </div>
      </section>

      <section className="border-t border-color2">
        <div className="mx-2 sm:mx-24 pt-10 sm:pt-25">
          <Container className="flex flex-col gap-14">
            {/* //! top  */}
            <div className="flex gap-12 align-center justify-center sm:text-[18px]">
              <a href="#home-page" className="flex gap-1 sm:gap-2.5 items-center">
                <Home />
                <span>Home</span>
              </a>
              <a href="#about-page" className="flex gap-2.5 items-center">
                <UserRound />
                <span>About me</span>
              </a>
              <a href="#contact-page" className="flex gap-2.5 items-center">
                <Phone />
                <span>Contact</span>
              </a>
            </div>
            {/* //! middle  */}
            <div>
              <ul className="flex items-center justify-center gap-6">
                <li>
                  <a href="#">
                    <Facebook className="text-color4/50 bg-color2 p-3 min-w-12 min-h-12 rounded-full" />
                  </a>
                </li>
                <li>
                  <a href="#">
                    <Instagram className="text-color4/50 bg-color2 p-3 min-w-12 min-h-12 rounded-full" />
                  </a>
                </li>{' '}
                <li>
                  <a href="#">
                    <Twitter className="text-color4/50 bg-color2 p-3 min-w-12 min-h-12 rounded-full" />
                  </a>
                </li>{' '}
                <li>
                  <a href="#">
                    <Youtube className="text-color4/50 bg-color2 p-3 min-w-12 min-h-12 rounded-full" />
                  </a>
                </li>
              </ul>
            </div>
            {/* //! bottom  */}
            <div className="ml-auto text-color4/50">
              <a href="#">Terms of Service - Privacy Policy</a>
            </div>
          </Container>
        </div>
      </section>
    </div>
  );
}
