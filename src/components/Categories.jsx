import { motion } from 'framer-motion';
import CategoryCard from './CategoryCard';
import './Categories.css';

const categories = [
  { title: 'Maps', icon: '🗺️', link: '/maps', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80', subtitle: 'Battle Royale Arenas' },
  { title: 'Weapons', icon: '🔫', link: '/weapons', image: 'https://images.unsplash.com/photo-1595590424283-b8f17842773f?w=800&q=80', subtitle: 'Arsenal Database' },
  { title: 'Vehicles', icon: '🚙', link: '/vehicles', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80', subtitle: 'Mobile Assault' },
  { title: 'Items', icon: '🎒', link: '/items', image: 'https://images.unsplash.com/photo-1625480862925-4c70883294ca?w=800&q=80', subtitle: 'Survival Supplies' },
  { title: 'Skins', icon: '🎨', link: '/skins', image: 'https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=800&q=80', subtitle: 'Premium Showcase' },
  { title: 'Game Modes', icon: '🎮', link: '/modes', image: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?w=800&q=80', subtitle: 'Play Your Way' },
  { title: 'Esports', icon: '🏆', link: '/esports', image: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?w=800&q=80', subtitle: 'Competitive Scene' },
  { title: 'News', icon: '📰', link: '/news', image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80', subtitle: 'Stay Updated' }
];

export default function Categories() {
  return (
    <section className="section-block">
      <div className="section-title-row">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-heading"
        >
          <h2 className="section-title">EXPLORE PUBG</h2>
          <p className="section-subtitle">Everything you need to master the battleground</p>
        </motion.div>
      </div>
      <div className="categories-grid">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
          >
            <CategoryCard {...cat} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
