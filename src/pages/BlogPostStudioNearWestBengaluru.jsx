import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ContactForm from '../components/ContactForm';
import SEO from '../components/SEO';
import BlogImage from '../components/BlogImage';
import './Blog.css';

const faqs = [
  {
    q: "Is there a photo and podcast studio near Malleshwaram?",
    a: "Yes. Nearby Studio is in Rajajinagar, next to Malleshwaram, at No. 4/2, 1st Main Road, West of Chord Road, Rajajinagar Industrial Town, Bengaluru 560010. It has podcast sets, a photo and video floor and a green screen."
  },
  {
    q: "Which areas is Nearby Studio close to?",
    a: "Nearby Studio is in Rajajinagar, convenient for Malleshwaram, Yeshwanthpur, Basaveshwaranagar, Vijayanagar, Mahalakshmi Layout, Peenya and central Bengaluru."
  },
  {
    q: "Is parking available at the studio?",
    a: "Yes, parking is available, which helps when you're bringing guests, equipment or boxes of products."
  },
  {
    q: "Can I visit the studio before booking?",
    a: "Yes. Call or message us to arrange a visit and see the sets in person before you book. Sessions run by appointment only."
  },
  {
    q: "What's the cheapest way to book the studio?",
    a: "Room-only sessions start at ₹1,800 for 2 hours, exclusive of GST, with extra hours at ₹900. They include the soundproof room, makeup and dressing rooms, WiFi, power backup and cafeteria access."
  }
];

const BlogPostStudioNearWestBengaluru = () => {
  return (
    <>
      <SEO
        title="Studio Near Malleshwaram, Yeshwanthpur, Vijayanagar and Basaveshwaranagar | Nearby Studio"
        description="Looking for a photo, video or podcast studio near Malleshwaram, Yeshwanthpur, Vijayanagar or Basaveshwaranagar? Nearby Studio in Rajajinagar is close by, with parking and sessions from ₹1,800."
        keywords="studio near Malleshwaram, studio near Yeshwanthpur, studio near Vijayanagar, studio near Basaveshwaranagar, photo studio near me West Bengaluru, podcast studio near me Bangalore"
        type="article"
        ogImage="/ImageGallery/Brown_Setup_1 1.webp"
        faqs={faqs}
      />
      <main className="blog-section">
        <Navbar />
        <div className="blog-container">
        <Link to="/blog" className="blog-back-link">← Back to Blog</Link>

        <article className="blog-content">
          <h1 className="blog-title">A Photo, Video and Podcast Studio Near Malleshwaram, Yeshwanthpur, Vijayanagar and Basaveshwaranagar</h1>

          <BlogImage src="/ImageGallery/Brown_Setup_1 1.webp" alt="Styled podcast set with lamps, plants and a bookshelf at Nearby Studio, Rajajinagar" width={1536} height={1024} priority />

          <p>
            Search "studio near me" in Bengaluru and the results can be spread across the city. A studio that looks perfect online isn't much use if getting there through traffic takes longer than the shoot.
          </p>
          <p>
            If you live or work in West or North-West Bengaluru, Nearby Studio in Rajajinagar is likely closer than you think. Here's where we are, who we're convenient for and what you can shoot when you get here.
          </p>

          <div className="blog-takeaways">
            <p><strong>Key takeaways</strong></p>
            <ul>
              <li>Nearby Studio is in Rajajinagar Industrial Town, off West of Chord Road, close to Malleshwaram, Yeshwanthpur, Basaveshwaranagar and Vijayanagar.</li>
              <li>The studio covers podcasts, YouTube videos, fashion and product shoots, headshots and green screen work.</li>
              <li>Parking is available, and sessions run by appointment only, so the studio is yours for the whole slot.</li>
              <li>Room-only bookings start at ₹1,800 for 2 hours, exclusive of GST.</li>
            </ul>
          </div>

          <h2>Where exactly is Nearby Studio?</h2>
          <p>
            <strong>Nearby Studio, No. 4/2, 1st Main Road, West of Chord Road, Rajajinagar Industrial Town, Bengaluru 560010.</strong>
          </p>
          <p>
            West of Chord Road is one of the main roads running through this part of the city, so the studio is straightforward to reach from the neighbourhoods around Rajajinagar. Use the address above in Google Maps, or call us on <a href="tel:+916366623955">+91 63666 23955</a> and we'll guide you in.
          </p>

          <h2>Who is Nearby Studio convenient for?</h2>
          <ul>
            <li><strong>Malleshwaram:</strong> the neighbouring area, popular with classical dancers, musicians and family-run businesses who need portfolio and product shoots. See our <Link to="/blog/classical-dance-portfolio-shoot-bangalore-bharatanatyam-navarasa">classical dance portfolio guide</Link>.</li>
            <li><strong>Yeshwanthpur and Peenya:</strong> home to manufacturers and industrial businesses that need product photos, catalogue images and corporate videos. See our <Link to="/blog/product-photography-studio-bengaluru">product photography guide</Link>.</li>
            <li><strong>Basaveshwaranagar and Vijayanagar:</strong> residential areas with plenty of creators, coaches and small brands recording reels, YouTube videos and podcasts.</li>
            <li><strong>Mahalakshmi Layout and nearby areas:</strong> close to Rajajinagar for anyone in North-West Bengaluru.</li>
            <li><strong>Central Bengaluru:</strong> for teams based around the CBD who'd rather not cross the whole city for a shoot.</li>
          </ul>

          <h2>What can you shoot at Nearby Studio?</h2>

          <h3>Podcasts and interviews</h3>
          <p>
            Several styled podcast sets, soundproofing, collar mics and up to three cameras. Recording starts at ₹3,499 for a 2-hour Custom Setup, and full-production packages with edited reels start at ₹14,999. See the <Link to="/podcast">podcast page</Link>, or read about recording a <Link to="/blog/kannada-podcast-studio-bengaluru">Kannada podcast</Link>.
          </p>

          <h3>YouTube and video content</h3>
          <p>
            1, 2 and 3 camera setups from ₹3,000 for 2 hours. Our <Link to="/blog/youtube-studio-bangalore-rent-by-hour">YouTube studio guide</Link> explains which setup suits your channel.
          </p>

          <h3>Fashion, model and product shoots</h3>
          <p>
            Studio strobes, cloth backdrops, 50+ props, a product shoot table and a makeup and dressing room. Packages with our photographer start at ₹12,000-18,000 for a half day. See the <Link to="/fashionshoot">fashion shoot page</Link>.
          </p>

          <h3>Corporate headshots and team photos</h3>
          <p>
            Consistent, professional portraits for LinkedIn and your company website. See our <Link to="/blog/corporate-headshots-team-photoshoot-bengaluru">corporate headshots guide</Link>.
          </p>

          <h3>Green screen</h3>
          <p>
            An evenly lit chroma setup for ads, explainers and news-style videos. See <Link to="/greenscreenshoot">green screen shoots</Link>.
          </p>

          <BlogImage src="/book_our_show/corporate heads/round_table.webp" alt="Round table podcast setup for up to four guests at Nearby Studio, Rajajinagar" width={1536} height={1024} />

          <h2>Why choose a studio close to home?</h2>
          <ul>
            <li><strong>Less time in traffic</strong> means more time shooting, and a fresher face on camera.</li>
            <li><strong>Easier repeat shoots.</strong> Weekly podcasts and monthly content days only last if getting to the studio is easy.</li>
            <li><strong>Guests are more likely to say yes</strong> to a podcast or interview when it doesn't take up half their day.</li>
            <li><strong>Moving equipment and stock is simpler</strong> over a short drive, and parking is available when you arrive.</li>
          </ul>
          <p>
            For a full list of what to compare between studios, read <Link to="/blog/how-to-choose-the-right-studio-bengaluru">how to choose the right studio in Bengaluru</Link>. If you want to make a day of it, here are the <Link to="/blog/top-5-places-to-visit-near-rajajinagar-bengaluru">top 5 places to visit near Rajajinagar</Link>.
          </p>

          <h2>Frequently asked questions</h2>
          {faqs.map(({ q, a }) => (
            <p key={q}>
              <strong>{q}</strong> {a}
            </p>
          ))}

          <h2>Visit or book Nearby Studio</h2>
          <p>
            Want to see the sets before you decide? Call to arrange a visit, or send us your date and what you're shooting. <Link to="/book">Book Nearby Studio</Link>, call us on <a href="tel:+916366623955">+91 63666 23955</a> or email <a href="mailto:photography@sripadastudios.in">photography@sripadastudios.in</a>.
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

export default BlogPostStudioNearWestBengaluru;
