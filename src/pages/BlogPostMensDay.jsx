import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ContactForm from '../components/ContactForm';
import SEO from '../components/SEO';
import './Blog.css';


// Image i + 1 lives at /blog/mens-day/{i + 1}.webp; href is its Instagram post
const posts = [
  { href: 'https://www.instagram.com/p/Df3-RlZn4Pb/', alt: 'Moody black-and-white portrait of a man with patterned shadows on the wall' },
  { href: 'https://www.instagram.com/p/Df17-xOn6LM/', alt: "'Come Closer' poster of a man resting his arms on a red cloth" },
  { href: 'https://www.instagram.com/p/Df1M5bBH-Br/', alt: "Black-and-white 'The Royal Game' poster of a man seated on a chessboard floor holding a red rose" },
  { href: 'https://www.instagram.com/p/DfzXHEfn3Eh/', alt: 'Black-and-white portrait of a man reading a red book while seated by a sofa' },
  { href: 'https://www.instagram.com/p/Df3-RlZn4Pb/', alt: 'Close-up black-and-white portrait of a man half hidden behind a lamp shade' },
  { href: 'https://www.instagram.com/p/Dfrur4-H0QL/', alt: 'Overhead shot of a man lying in a circle of spotlight on a black floor' },
  { href: 'https://www.instagram.com/p/DfwVXGAn1Lr/', alt: 'Man in sunglasses holding a book and a red mug on a sofa' },
  { href: 'https://www.instagram.com/p/DfhYFEDnxdP/', alt: "'After Hours' magazine-cover poster of a man holding a book over his face" },
  { href: 'https://www.instagram.com/p/Dfpc5AkH4k9/', alt: 'Man seated on a stool hugging a guitar against a white backdrop' },
];

const BlogPostMensDay = () => {
  return (
    <>
      <SEO
        title="Men's Day at Nearby Studio: Our Team Got the Model Shoot Treatment"
        description="For International Men's Day, the men of Sripada Studios stepped in front of the camera at Nearby Studio, Rajajinagar, each with his own concept, props and edit."
        type="article"
        ogImage="/blog/mens-day/3.webp"
      />
      <main className="blog-section">
        <Navbar />
        <div className="blog-container">
        <Link to="/blog" className="blog-back-link">← Back to Blog</Link>

        <article className="blog-content">
          <h1 className="blog-title">Men's Day at Nearby Studio: Our Team Got the Model Shoot Treatment</h1>

          <p>
            Most of the year, the men on our team are the ones behind the camera, the sound desk and the edit. For International Men's Day, we turned it around. Over the days leading up to 19 November, the men of Sripada Studios stepped in front of the lens at Nearby Studio, Rajajinagar, and each one got a shoot built around who he is.
          </p>

          <div className="blog-takeaways">
            <p><strong>Key takeaways</strong></p>
            <ul>
              <li>Every portrait started from one man's story, not from a template.</li>
              <li>Each look had its own concept, mood and props, planned before the shoot.</li>
              <li>Several portraits were shot on an iPhone. The idea, the setting and the edit mattered more than the gear.</li>
            </ul>
          </div>

          <h2>The series</h2>
          <p>
            We published the portraits on Instagram through the week leading up to Men's Day, each built around a single line about the man in it. Tap any of them to see the full post.
          </p>
          <div className="blog-thumb-grid">
            {posts.map((p, i) => (
              <a key={i} href={p.href} target="_blank" rel="noopener noreferrer">
                <img
                  src={`/blog/mens-day/${i + 1}.webp`}
                  alt={p.alt}
                  width={675}
                  height={900}
                  loading={i < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                  onError={(e) => { e.currentTarget.parentElement.style.display = 'none'; }}
                />
              </a>
            ))}
          </div>
          <p>
            You can see the full series on <a href="https://www.instagram.com/nearbystudio_/" target="_blank" rel="noopener noreferrer">our Instagram</a>.
          </p>

          <h2>How each portrait came together</h2>
          <p>
            <strong>A concept for every man.</strong> Before anyone picked up a camera, our creative team worked out an idea for each person: what he does, what he cares about and how that should look in one frame.
          </p>
          <p>
            <strong>Props that tell his story.</strong> Instead of plain studio portraits, the frames carry the things that matter to the person in them, such as a guitar, a book, a red rose or a coffee mug, and the sets range from a chessboard floor to a single circle of spotlight.
          </p>
          <p>
            <strong>The phone in your pocket is enough.</strong> Several of the portraits were shot on an iPhone. A good concept, a controlled space and a careful edit did the heavy lifting.
          </p>
          <p>
            <strong>An edit with a point of view.</strong> The series is finished in black and white with touches of red, and some frames became full posters and magazine covers with their own titles, so it reads like a set of covers rather than a set of snapshots.
          </p>

          <h2>Every shoot is built around you</h2>
          <p>
            The Men's Day series shows how we approach every shoot. We start with the person in front of the camera and what the images are for, then plan the concept, the setting, the looks and the edit around that. A model building a portfolio, a brand shooting a campaign and a first-timer who has avoided cameras should all walk out with images that look like them, not like a template.
          </p>
          <p>
            When you book a shoot with us, you also get the full studio: a 500 sq ft production floor, two strobes and an Elinchrom FRX 400 kit, a beauty dish for portraits, cloth backdrops, 50+ props, tethering cables to check every frame at full size, and a makeup room and dressing room for changes. You can see more of our work on the <Link to="/fashionshoot">fashion shoot page</Link>.
          </p>

          <h2>Book your own shoot</h2>
          <ul>
            <li><strong>Half day (4 hours), ₹12,000-18,000.</strong> One cameraman and camera, 15-25 edited images, both edited and original photos, and up to two of your own costumes.</li>
            <li><strong>Full day (8 hours), ₹20,000-30,000.</strong> One cameraman and camera, 30-40 edited images, both edited and original photos, up to four of your own costumes, and shoot guidance with a pose catalogue.</li>
          </ul>
          <p>
            Prices are exclusive of GST, and both packages include the AC studio and the makeup and dressing rooms.
          </p>
          <p>
            Want a portrait that tells your story? <Link to="/book">Book Nearby Studio</Link> or call us on <a href="tel:+916366623955">+91 63666 23955</a>.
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

export default BlogPostMensDay;
