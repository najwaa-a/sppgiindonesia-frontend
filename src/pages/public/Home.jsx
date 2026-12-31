import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import {
  ArrowRight, LogIn, ShieldCheck, Heart, Utensils, Users,
  Clock3, Handshake, Award, CheckCircle2, Soup
} from 'lucide-react';
import { supabase } from '../../services/supabase';
import { PublicFooter } from './MenuCatalog';
import './public.css';

const heroImage = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1100&auto=format&fit=crop&q=85';

function getMenuName(item) {
  return item.name || item.product_name || item.nama_menu || item.nama || 'Menu MBG';
}

export default function Home() {
  const { user } = useAuth();
  const [popularMenus, setPopularMenus] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPopularMenus() {
      try {
        if (!supabase) return;
        const { data, error } = await supabase.from('products').select('*').limit(8);
        if (error) throw error;
        const rows = data || [];
        const popular = rows.filter((item) => item.is_popular || item.popular || item.is_favorite);
        setPopularMenus((popular.length ? popular : rows).slice(0, 4));
      } catch (error) {
        console.error('Gagal mengambil menu populer:', error.message);
      } finally {
        setLoading(false);
      }
    }
    loadPopularMenus();
  }, []);

  return (
    <div className="public-page home-page">
      <header className="public-header">
        <Link to="/" className="brand">
          <span className="brand-icon"><Utensils size={20} /></span>
          <span><strong>SPPG<span>Indonesia</span></strong><small>PROGRAM MAKAN BERGIZI GRATIS</small></span>
        </Link>
        <nav className="public-nav">
          <Link className="active" to="/">Beranda</Link>
          <Link to="/menu">Katalog Menu</Link>
        </nav>
        <Link to={user ? '/dashboard' : '/login'} className="back-home">
          {user ? 'Dashboard' : 'Masuk'}
          {user ? <ArrowRight size={14} /> : <LogIn size={14} />}
        </Link>
      </header>

      <main>
        <section className="home-hero">
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow"><Heart size={13} /> PROGRAM MAKAN BERGIZI GRATIS</div>
            <h1>Menu harian untuk layanan makan bergizi</h1>
            <p>Lihat pilihan menu, bahan, dan informasi gizi yang tersedia dari Satuan Pelayanan Pemenuhan Gizi.</p>
            <div className="hero-actions">
              <Link to="/menu" className="primary-button"><Utensils size={15} /> Lihat Katalog Menu <ArrowRight size={15} /></Link>
              <a href="#profil-dapur" className="secondary-button">Tentang layanan</a>
            </div>
            <div className="hero-trust"><span>Pilihan menu</span><b>•</b><span>Info gizi</span><b>•</b><span>Info layanan</span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo"><img src={heroImage} alt="Contoh sajian makanan bergizi seimbang" /></div>
            <div className="hero-photo-caption"><span className="caption-icon"><ShieldCheck size={18} /></span><div><strong>Informasi layanan SPPG</strong><small>Menu dan keterangan layanan dalam satu tempat</small></div><span className="caption-status">SPPG</span></div>
          </div>
          <div className="hero-benefits">
            <article><span className="benefit-icon gold"><ShieldCheck /></span><h3>Pilihan menu</h3><p>Lihat hidangan yang tersedia di katalog.</p></article>
            <article><span className="benefit-icon cyan"><Utensils /></span><h3>Informasi gizi</h3><p>Keterangan gizi ditampilkan jika tersedia.</p></article>
            <article><span className="benefit-icon orange"><Handshake /></span><h3>Bahan pangan</h3><p>Kenali bahan yang digunakan pada setiap menu.</p></article>
            <article><span className="benefit-icon blue"><Clock3 /></span><h3>Informasi layanan</h3><p>Temukan keterangan layanan dari SPPG.</p></article>
          </div>
        </section>

        <section className="profile-section home-profile" id="profil-dapur">
          <div className="section-heading">
            <div className="eyebrow">SATUAN PELAYANAN PEMENUHAN GIZI</div>
            <h2>Tentang layanan SPPG</h2>
            <p>Informasi menu dan layanan yang tersedia dapat berbeda di setiap satuan. Rincian pada halaman ini mengikuti data yang tercantum di katalog.</p>
          </div>
          <div className="profile-cards">
            <article><span className="profile-icon purple"><ShieldCheck /></span><h3>Pengelolaan dapur</h3><p>Setiap dapur memiliki proses kerja dan ketentuan kebersihan yang perlu dijalankan dalam penyiapan makanan.</p><small><CheckCircle2 size={12} /> Ikuti informasi dari SPPG setempat</small></article>
            <article><span className="profile-icon yellow"><Award /></span><h3>Perencanaan menu</h3><p>Menu disusun dengan mempertimbangkan kebutuhan penerima manfaat. Keterangan gizi mengikuti data yang tersedia.</p><small><CheckCircle2 size={12} /> Rincian menu di katalog</small></article>
            <article><span className="profile-icon green"><Users /></span><h3>Bahan pangan lokal</h3><p>Pemasok di sekitar wilayah dapat menjadi bagian dari rantai penyediaan bahan pangan untuk dapur.</p><small><CheckCircle2 size={12} /> Kemitraan sesuai wilayah layanan</small></article>
          </div>

          <div className="nutrition-panel">
            <div className="nutrition-heading"><div><div className="eyebrow">INFORMASI MENU</div><h2>Komposisi dalam satu menu</h2><p>Komponen dan nilai gizi dapat dilihat pada rincian masing-masing menu.</p></div><span className="nutrition-label">Rincian menu</span></div>
            <div className="nutrition-content">
              <div className="nutrition-plate"><div className="plate-symbol"><Soup size={25} /></div><strong>Komponen menu</strong><p>Menu dapat memuat makanan pokok, lauk, sayur, dan buah.</p></div>
              <div className="nutrition-rules"><strong>RINCIAN YANG DAPAT DILIHAT:</strong><p><CheckCircle2 /> Nama dan deskripsi hidangan</p><p><CheckCircle2 /> Bahan atau kandungan gizi jika dicantumkan</p><p><CheckCircle2 /> Takaran saji jika tersedia pada data menu</p></div>
            </div>
          </div>
        </section>

        <section className="popular-section home-popular">
          <div className="section-title-row"><div><div className="eyebrow">DARI KATALOG</div><h2>Pilihan menu</h2><p>Beberapa menu yang tersedia. Buka katalog untuk melihat daftar lengkap.</p></div><Link to="/menu" className="text-link">Lihat semua menu <ArrowRight size={15} /></Link></div>
          {loading ? <div className="menu-grid">{[1, 2, 3, 4].map((n) => <div className="skeleton-card" key={n}><div className="skeleton-image" /><div className="skeleton-line wide" /><div className="skeleton-line" /></div>)}</div> : popularMenus.length ? <div className="menu-grid home-menu-grid">{popularMenus.map((item, index) => <article className="menu-card" key={item.id ?? index}><div className="menu-card-image">{item.image_url || item.image ? <img src={item.image_url || item.image} alt={getMenuName(item)} loading="lazy" /> : <div className="image-placeholder"><Utensils size={34} /></div>}<span className="category-tag">{item.category || item.kategori || 'Menu MBG'}</span></div><div className="menu-card-body"><h3>{getMenuName(item)}</h3><p className="menu-description">{item.description || item.deskripsi || 'Belum ada deskripsi untuk menu ini.'}</p><div className="menu-card-bottom"><span>{item.calories ? `${item.calories} kkal` : 'Lihat rincian'}</span><Link to="/menu" className="detail-link">Detail <ArrowRight size={13} /></Link></div></div></article>)}</div> : <div className="empty-popular">Belum ada menu untuk ditampilkan. <Link to="/menu">Buka katalog menu</Link></div>}
        </section>

        <section className="home-cta"><div><h2>Cari menu yang tersedia</h2><p>Gunakan pencarian dan kategori untuk menemukan menu.</p></div><Link to="/menu" className="primary-button">Buka katalog <ArrowRight size={15} /></Link></section>
      </main>
      <PublicFooter />
    </div>
  );
}
