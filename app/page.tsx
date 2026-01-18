import Container from '@/components/container';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

export default function Home() {
  return (
    <>
      <Container className="mt-12 ">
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
        <section>
          {/* //! left div */}
          <div className="flex">
            {/*  eslint-disable-next-line @next/next/no-img-element */}
            <img src="vector187.png" alt="Vector" width={89.96} height={221.69} />
            <div>
              <p className="font-bold text-8xl uppercase ">
                creative ui <span className="text-color3">designer</span>
              </p>
              <div>
                <Button className="bg-color3 rounded-[24px] px-8 py-2.5">
                  Hire me
                </Button>
                <Button className="bg-color2 rounded-[24px] px-8! py-2.5">
                  Download CV
                  <Download />
                </Button>
              </div>
            </div>
          </div>
          {/* //! right div */}
          <div></div>
        </section>
      </Container>
    </>
  );
}
