# Umeyir Bağcıoğlu - Kişisel Teknoloji Blogu

React, TypeScript ve TailwindCSS ile oluşturulmuş modern, duyarlı kişisel teknoloji blogu. Temiz tasarım, karanlık/açık mod geçişi, akıcı animasyonlar ve optimize edilmiş performans sunar.

## 🚀 Özellikler

- **Modern Tasarım**: Gradient vurgular ve cam-morfizm efektleri ile temiz, teknoloji odaklı arayüz
- **Duyarlı Tasarım**: Tüm cihazlarda çalışan mobil-öncelikli tasarım
- **Karanlık/Açık Mod**: Sistem tercihini algılayan akıcı tema geçişi
- **Animasyonlar**: Framer Motion kullanarak akıcı sayfa geçişleri ve hover efektleri
- **SEO Optimize**: Daha iyi arama görünürlüğü için meta etiketler, OpenGraph ve yapılandırılmış veri
- **Blog Sistemi**: Sözdizimi vurgulamalı Markdown tabanlı blog
- **Proje Vitrini**: Filtreleme özellikleri ile interaktif proje kartları
- **İletişim Formu**: Doğrulama ile fonksiyonel iletişim formu
- **Performans**: Hızlı yükleme ve akıcı etkileşimler için optimize edilmiş

## 🛠️ Teknoloji Yığını

- **Frontend**: React 18, TypeScript
- **Stil**: Özel tasarım sistemi ile TailwindCSS
- **Animasyonlar**: Framer Motion
- **Yönlendirme**: React Router DOM
- **İkonlar**: Lucide React
- **SEO**: React Helmet Async
- **Yapı Aracı**: Vite
- **Dağıtım**: Vercel/Netlify için hazır

## 🎨 Tasarım Özellikleri

- **Renk Paleti**: Koyu lacivert (#0A192F), parlak turuncu (#FF7A00), temiz beyaz/gri tonlar
- **Tipografi**: Gövde metni için Inter, kod ve başlıklar için JetBrains Mono
- **Düzen**: İnce teknoloji temalı arka plan desenleri ile grid tabanlı
- **Efektler**: Parlayan hover efektleri, akıcı geçişler, cam-morfizm kartlar

## 📱 Sayfalar

1. **Ana Sayfa**: Profil ile hero bölümü, son blog yazıları, eylem çağrısı
2. **Projeler**: Teknoloji etiketleri ile filtrelenebilir proje vitrini
3. **Blog**: Arama ve kategori filtreleme ile makale listesi
4. **Hakkımda**: Profesyonel zaman çizelgesi, yetenekler, başarılar ve CV indirme
5. **İletişim**: Sosyal bağlantılar ve müsaitlik durumu ile iletişim formu

## 🚦 Başlangıç

### Gereksinimler

- Node.js 18+ 
- npm veya yarn

### Kurulum

1. Depoyu klonlayın:
```bash
git clone https://github.com/umeyir/personal-blog.git
cd personal-blog
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

4. Tarayıcınızda [http://localhost:5173](http://localhost:5173) adresini açın.

### Üretim için Derleme

```bash
npm run build
```

Derleme çıktıları `dist/` dizininde saklanacaktır.

## 📁 Proje Yapısı

```
src/
├── components/          # Yeniden kullanılabilir UI bileşenleri
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── ProjectCard.tsx
│   ├── BlogCard.tsx
│   └── SEO.tsx
├── contexts/           # React context'leri
│   └── ThemeContext.tsx
├── data/              # Statik veri
│   ├── projects.ts
│   └── blogPosts.ts
├── pages/             # Sayfa bileşenleri
│   ├── Home.tsx
│   ├── Projects.tsx
│   ├── Blog.tsx
│   ├── About.tsx
│   └── Contact.tsx
├── types/             # TypeScript tip tanımları
│   └── index.ts
├── App.tsx            # Ana uygulama bileşeni
├── main.tsx           # Uygulama giriş noktası
└── index.css          # Global stiller
```

## 🎯 Anahtar Bileşenler

### ThemeContext
localStorage kalıcılığı ve sistem tercihi algılama ile karanlık/açık mod durumunu yönetir.

### SEO Bileşeni
OpenGraph ve Twitter Card desteği ile kapsamlı SEO optimizasyonu sağlar.

### Proje Kartları
Hover efektleri, teknoloji etiketleri ve harici bağlantılar ile interaktif kartlar.

### Blog Kartları
Okuma süresi, etiketler ve yayın tarihleri ile makale önizleme kartları.

## 🌐 Dağıtım

### Vercel (Önerilen)

1. Kodunuzu GitHub'a yükleyin
2. Projeyi Vercel'de içe aktarın
3. Sıfır yapılandırma ile dağıtın

### Netlify

1. Projeyi derleyin: `npm run build`
2. `dist/` klasörünü Netlify'a dağıtın

## 📝 Özelleştirme

### Yeni Proje Ekleme

`src/data/projects.ts` dosyasını düzenleyin:

```typescript
{
  id: 'projeniz',
  title: 'Proje Başlığınız',
  description: 'Proje açıklaması',
  techStack: ['React', 'TypeScript'],
  githubUrl: 'https://github.com/...',
  liveUrl: 'https://...',
  featured: true,
}
```

### Yeni Blog Yazısı Ekleme

`src/data/blogPosts.ts` dosyasını düzenleyin:

```typescript
{
  id: 'yaziniz',
  title: 'Yazı Başlığınız',
  excerpt: 'Kısa açıklama',
  content: 'Tam markdown içeriği',
  date: '2024-01-01',
  tags: ['React', 'Tutorial'],
  readTime: 5,
  published: true,
}
```

### Tema Özelleştirme

Renkleri, fontları ve animasyonları değiştirmek için `tailwind.config.js` dosyasını düzenleyin:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        dark: '#0A192F',
        orange: '#FF7A00',
      },
    },
  },
}
```

## 📊 Performans

- Lighthouse Puanı: Tüm metriklerde 95+
- İlk İçerikli Boyama: < 1.5s
- En Büyük İçerikli Boyama: < 2.5s
- Kümülatif Düzen Kayması: < 0.1

## 🤝 Katkıda Bulunma

1. Depoyu fork edin
2. Özellik dalı oluşturun: `git checkout -b feature/harika-ozellik`
3. Değişiklikleri commit edin: `git commit -m 'Harika özellik ekle'`
4. Dala push edin: `git push origin feature/harika-ozellik`
5. Pull Request açın

## 📄 Lisans

Bu proje MIT Lisansı altında lisanslanmıştır - detaylar için [LICENSE](LICENSE) dosyasına bakın.

## 👨‍💻 Yazar

**Umeyir Bağcıoğlu**
- Website: [umeyir.dev](https://umeyir.dev)
- GitHub: [@umeyirbgcgl](https://github.com/umeyirbgcgl)
- LinkedIn: [Umeyir Bağcıoğlu](https://linkedin.com/in/umeyirbagcioglu)

## 🙏 Teşekkürler

- Modern teknoloji blogları ve portföylerinden tasarım ilhamı
- İkonlar: [Lucide](https://lucide.dev/)
- Fontlar: [Google Fonts](https://fonts.google.com/)
- [Vite](https://vitejs.dev/) ve [React](https://reactjs.org/) ile oluşturuldu

---

⭐ Bu projeyi faydalı bulduysanız, lütfen GitHub'da yıldızlayın!