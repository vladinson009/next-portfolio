import AboutMe from '@/components/about-me';
import Footer from '@/components/footer';
import HomePage from '@/components/home-page';
import RecentWorks from '@/components/recent-work';

export default function Home() {
  return (
    <>
      <HomePage />
      <AboutMe />
      <RecentWorks />
      <Footer />
    </>
  );
}
