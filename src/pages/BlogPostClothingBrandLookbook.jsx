import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ContactForm from '../components/ContactForm';
import SEO from '../components/SEO';
import BlogImage from '../components/BlogImage';
import './Blog.css';

const faqs = [
  {
    q: "How many outfits can a clothing brand shoot in a half-day vs full-day booking?",
    a: "With one model and pre-steamed garments, a 4-hour half-day typically covers 10 to 15 looks (e-commerce + a few styled angles). An 8-hour full-day covers 25 to 35 looks or allows multiple backdrop and lighting changes."
  },
  {
    q: "Does Nearby Studio have a changing room and makeup area?",
    a: "Yes. A dedicated makeup and dressing room is included with your booking so models and stylists can prep comfortably between looks."
  },
  {
    q: "Can we shoot both e-commerce white-background photos and Instagram Reels in the same session?",
    a: "Yes. Many Bengaluru apparel brands shoot crisp strobe stills for their website/marketplaces first, then switch to continuous LEDs for short walk-and-twirl Reels before packing up."
  },
  {
    q: "What does a fashion or lookbook shoot cost at Nearby Studio?",
    a: "Room-only bookings start at ₹1,800 for 2 hours (extra hours at ₹900), and full packages with our photographer start at ₹12,000 to ₹18,000 for a half day. All prices are exclusive of GST."
  },
  {
    q: "Can we review photos live during the shoot?",
    a: "Yes. Tethering cables and a 32-inch HD smart TV are available so founders and stylists can check fabric colour, fit and framing in real time."
  }
];

const BlogPostClothingBrandLookbook = () => {
  return (
    <>
      <SEO
        title="Lookbook & Catalogue Shoots for Clothing Brands in Bangalore | Nearby Studio"
        description="Plan a half-day or full-day apparel lookbook and catalogue shoot in Rajajinagar, Bengaluru. Outfit count, lighting, tethering, makeup room and pricing at Nearby Studio."
        keywords="clothing brand photoshoot bangalore, apparel lookbook studio bengaluru, fashion catalogue shoot rajajinagar, saree boutique photoshoot bangalore, nearby studio"
        type="article"
        ogImage="/Snapshots1/12.webp"
        faqs={faqs}
      />
      <main className="blog-section">
        <Navbar />
        <div className="blog-container">
          <Link to="/blog" className="blog-back-link">← Back to Blog</Link>

          <article className="blog-content">
            <h1 className="blog-title">Lookbook & Catalogue Shoots for Clothing Brands in Bangalore: Half-Day vs Full-Day Planning</h1>

            <BlogImage
              src="/Snapshots1/12.webp"
              alt="Model posing in a red silk saree for an apparel lookbook shoot at Nearby Studio, Bengaluru"
              width={1080}
              height={1350}
              priority
            />

            <p>
              For an apparel brand or boutique in Bengaluru, a seasonal shoot is where your next three months of website listings, lookbooks, and Instagram ads come from. Yet most first-time brand shoots run out of time halfway through the rack—not because of the photography, but because the day wasn't paced around outfit changes, steaming, and lighting resets.
            </p>
            <p>
              Whether you're launching a D2C streetwear drop, an ethnic wear collection, or a Shopify catalogue, here is how to choose between a half-day and full-day studio booking and get every look shot cleanly.
            </p>

            <div className="blog-takeaways">
              <p><strong>Key takeaways</strong></p>
              <ul>
                <li>A 4-hour half-day comfortably covers 10–15 pre-steamed looks; an 8-hour full-day covers 25–35 looks or multiple lighting setups.</li>
                <li>Tethered shooting onto a larger screen catches creases, stray tags, and fabric colour shifts immediately.</li>
                <li>Include a makeup/dressing room and steamer prep in your timeline—outfit changes take longer than camera time.</li>
                <li>Nearby Studio in Rajajinagar offers room-only bookings from ₹1,800 (2 hrs) and photographer packages from ₹12,000–₹18,000 (half day), excl. GST.</li>
              </ul>
            </div>

            <h2>Half-day (4 hours) vs Full-day (8 hours): Which do you need?</h2>
            <ul>
              <li><strong>Book a Half-Day (4 hours) if:</strong> You have 10–15 outfits, one main backdrop (e.g., clean white or neutral grey), one model, and a clear shot list (front, back, 3/4 angle, fabric close-up).</li>
              <li><strong>Book a Full-Day (8 hours) if:</strong> You have 25+ SKUs, two models, multiple backdrop changes (e.g., clean catalogue + moody editorial), or want to film behind-the-scenes and transition Reels alongside stills.</li>
            </ul>
            <p>
              Explore our <Link to="/fashionshoot">fashion shoot studio page</Link> or read our <Link to="/blog/fashion-shoot-studio-bangalore-guide-models-brands">complete fashion shoot guide for models and brands</Link>.
            </p>

            <h2>Why real models & controlled studio light beat shortcuts</h2>
            <p>
              Shoppers buy clothes when they can judge drape, fit, and true fabric colour. Consistent studio strobes (like our Elinchrom FRX 400 kit and beauty dish) show weave, embroidery, and zari detail accurately—cutting down size and colour-mismatch returns.
            </p>
            <p>
              See why brands are moving back to real people in our post on <Link to="/blog/real-models-vs-ai-models-brand-photoshoot">real models vs AI models</Link>.
            </p>

            <h2>How to pace your clothing shoot so you don't run over</h2>
            <ul>
              <li><strong>Steam everything the night before:</strong> Bring a handheld steamer for touch-ups, not for ironing 20 garments from scratch on studio time.</li>
              <li><strong>Pre-assemble every look:</strong> Hang each outfit with its matching footwear, belt, and jewellery on one labelled hanger.</li>
              <li><strong>Group by backdrop & lighting:</strong> Shoot all clean e-commerce looks on one backdrop before switching to coloured or editorial lighting.</li>
              <li><strong>Shoot tethered:</strong> Reviewing shots on a laptop or our 32" HD TV lets your stylist fix collars, pleats, and hems on the spot.</li>
              <li><strong>Capture Reels at the end of each look:</strong> A quick 10-second walk or fabric movement clip while the model is already dressed gives you weeks of Instagram content.</li>
            </ul>
            <p>
              Check our <Link to="/blog/reels-shoot-studio-bangalore-batch-content">guide to batching reels in one studio day</Link> and <Link to="/blog/10-easy-posing-tips-for-your-first-fashion-shoot">posing tips for fashion shoots</Link>.
            </p>

            <h2>What's included at Nearby Studio, Rajajinagar</h2>
            <ul>
              <li>600 sq ft air-conditioned studio floor with cloth backdrops and 50+ props</li>
              <li>Two studio strobes, Elinchrom FRX 400 kit, beauty dish, and 6 continuous LEDs</li>
              <li>Dedicated makeup and dressing room for models and stylists</li>
              <li>Tethering cables and 32" HD smart TV for live client review</li>
              <li>24/7 power backup, high-speed WiFi, cafeteria access, and parking</li>
            </ul>

            <h2>Frequently asked questions</h2>
            {faqs.map(({ q, a }) => (
              <p key={q}>
                <strong>{q}</strong> {a}
              </p>
            ))}

            <h2>Book your lookbook or catalogue shoot</h2>
            <p>
              Share your garment count and shoot date with us, and we'll help you plan the right slot. <Link to="/book">Book Nearby Studio</Link>, call <a href="tel:+916366623955">+91 63666 23955</a> or email <a href="mailto:photography@sripadastudios.in">photography@sripadastudios.in</a>.
            </p>
            <p>
              Nearby Studio, No. 4/2, 1st Main Road, West of Chord Road, Rajajinagar Industrial Town, Bengaluru 560010.
            </p>

            <hr className="blog-divider" />
            <p className="blog-footer">
              <em>Nearby Studio is a creative production vertical of Sripada Studios Pvt. Ltd., Bengaluru.</em>
            </p>
          </article>
        </div>
      </main>
      <ContactForm />
    </>
  );
};

export default BlogPostClothingBrandLookbook;
