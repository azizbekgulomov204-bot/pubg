import Hero from '../components/Hero';
import Categories from '../components/Categories';
import FinalHero from '../components/FinalHero';
import './Home.css';

export default function Home() {
  return (
    <main className="home">
      <Hero />
      <Categories />
      <FinalHero />
    </main>
  );
}
