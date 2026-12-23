import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ContactForm from '../components/ContactForm';
import SEO from '../components/SEO';
import BlogImage from '../components/BlogImage';
import './Blog.css';

const faqs = [
  {
    q: "How do you avoid glare on glass skincare bottles and glossy packaging?",
    a: "Large softboxes, diffusers and angled bounce cards soften reflections into clean vertical highlights instead of harsh hotspots. We adjust light angles per bottle before shooting."
  },
  {
    q: "Does Nearby Studio have props for skincare and food shoots?",
    a: "Yes. We have a dedicated product shoot table, cloth backdrops and 50+ props including wooden stools, chairs, trays and styling pieces. You can also bring brand-specific ingredients or props."
  },
  {
    q: "How many SKUs can we shoot in a half-day session?",
    a: "With products cleaned and grouped by style, brands typically capture 8 to 15 products (including clean pack shots and styled lifestyle frames) in a 4-hour half-day."
  },
  {
    q: "What is the cost for skincare, cosmetics or food product shoots?",
    a: "Room-only bookings with our product table, strobes and props start at ₹1,800 for 2 hours (extra hours ₹900). Full packages with our photographer start at ₹12,000 to ₹18,000 for a half day. Prices exclude GST."
  },
  {
    q: "Can we shoot product videos and texture swatches on the same day?",
    a: "Yes. Alongside strobe stills, we have 6 continuous LED lights ready for pouring shots, texture smears, unboxing clips and vertical Reels."
  }
];

const BlogPostSkincareCosmeticsFoodShoot = () => {
  return (
    <>
      <SEO
        title="Skincare, Cosmetics & Food Product Shoots in Bangalore | Nearby Studio"
        description="Shoot scroll-stopping skincare, cosmetics and food photos in Rajajinagar, Bengaluru. Controlled strobe lighting, 50+ props, product table and tethering at Nearby Studio."
        keywords="skincare product photography bangalore, cosmetics photoshoot studio bengaluru, food product photography rajajinagar, d2c product shoot bangalore, nearby studio"
        type="article"
        ogImage="/Snapshots1/6.webp"
        faqs={faqs}
      />
      <main className="blog-section">
        <Navbar />
        <div className="blog-container">
          <Link to="/blog" className="blog-back-link">← Back to Blog</Link>

          <article className="blog-content">
            <h1 className="blog-title">Skincare, Cosmetics & Food Product Shoots in Bangalore: Styling, Lighting & Props</h1>

            <BlogImage
              src="/Snapshots1/6.webp"
              alt="Skincare product styled with pomegranate and saffron on a pink backdrop at Nearby Studio, Bengaluru"
              width={1080}
              height={1350}
              priority
            />

            <p>
              Skincare, cosmetics, and gourmet food are sensory products. Online shoppers can't smell a serum, feel a cream's texture, or taste a snack—so your photography has to make them feel it visually.
            </p>
            <p>
              Because glass dropper bottles, metallic caps, matte jars, and fresh food all react differently to light, shooting them by a window rarely works. A controlled tabletop setup with soft studio strobes, props, and tethered review turns a single studio session into months of high-converting website, marketplace, and Instagram creatives.
            </p>

            <div className="blog-takeaways">
              <p><strong>Key takeaways</strong></p>
              <ul>
                <li>Skincare and cosmetics rely on clean gradient reflections on glass/metal plus macro texture shots (swatches, drops, foam).</li>
                <li>Gourmet food and beverage shoots look best with side or back lighting to bring out crunch, steam, and freshness.</li>
                <li>Grouping products by surface material (matte vs glossy) saves setup time during a studio booking.</li>
                <li>Nearby Studio in Rajajinagar provides a product shoot table, strobes, 6 LEDs, 50+ props, and tethering—starting at ₹1,800 (2 hrs room-only) or ₹12,000–₹18,000 (half-day with photographer), excl. GST.</li>
              </ul>
            </div>

            <h2>Lighting tricks for skincare, cosmetics & food</h2>

            <div className="blog-figure-pair">
              <BlogImage src="/Snapshots1/1.webp" alt="Packaged snack jar product shoot on a pastel backdrop at Nearby Studio" width={1080} height={1350} />
              <BlogImage src="/Snapshots1/13.webp" alt="Skincare bottle and box shot on a mint green backdrop at Nearby Studio" width={1080} height={1350} />
            </div>

            <h3>1. Glass bottles, droppers & metallic caps</h3>
            <p>
              Direct flash creates ugly white dots on glass. Using large diffused softboxes and white bounce cards creates smooth, vertical light strips along the edge of the bottle—making packaging look luxurious while keeping labels crisp and readable.
            </p>

            <h3>2. Texture swatches & flat-lays</h3>
            <p>
              Creams, serums, lip tints, and scrubs sell faster when buyers can see the consistency. Shooting overhead on our product shoot table with raking side light highlights every peak, swirl, and shimmer.
            </p>

            <h3>3. Packaged food, jars & cloud-kitchen menus</h3>
            <p>
              For snacks, coffee, sauces, and gourmet dishes, side and back lighting brings out texture, condensation, and colour richness. Pair clean pack shots with styled bowls or ingredient props so the customer sees both what arrives in the box and how it looks served.
            </p>

            <h2>What to bring for styling</h2>
            <ul>
              <li><strong>Hero ingredients:</strong> Fresh botanicals, fruits, spices, coffee beans, or herbs mentioned on your label.</li>
              <li><strong>Clean backups:</strong> Bring 2–3 unscratched bottles or jars per SKU with perfectly aligned labels.</li>
              <li><strong>Brand colour swatches:</strong> Helps us pick matching cloth backdrops and props from our 50+ studio collection.</li>
              <li><strong>Wipes & microfibre cloths:</strong> Essential for removing fingerprints on glass and glossy caps before every click.</li>
            </ul>
            <p>
              For a complete breakdown of marketplace image requirements and prep, read our <Link to="/blog/product-photography-in-a-studio-guide-small-businesses">product photography guide for small businesses</Link> and <Link to="/blog/product-photography-studio-bengaluru">product photography studio overview</Link>.
            </p>

            <h2>Turn one product shoot into stills + Reels</h2>
            <p>
              While the tabletop set is already styled, switching from strobes to our 6 continuous LED lights takes two minutes. Capture slow-motion serum drops, jar openings, or pour shots at the end of each setup so your ad team has video creatives too.
            </p>

            <h2>Frequently asked questions</h2>
            {faqs.map(({ q, a }) => (
              <p key={q}>
                <strong>{q}</strong> {a}
              </p>
            ))}

            <h2>Book your product shoot in Rajajinagar</h2>
            <p>
              Tell us how many SKUs you are launching and whether you need our photographer or room-only access. <Link to="/book">Book Nearby Studio</Link>, call <a href="tel:+916366623955">+91 63666 23955</a> or email <a href="mailto:photography@sripadastudios.in">photography@sripadastudios.in</a>.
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

export default BlogPostSkincareCosmeticsFoodShoot;
