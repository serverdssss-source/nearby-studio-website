import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ContactForm from '../components/ContactForm';
import SEO from '../components/SEO';
import BlogImage from '../components/BlogImage';
import './Blog.css';

const faqs = [
  {
    q: "How much does a corporate headshot shoot cost in Bengaluru?",
    a: "At Nearby Studio in Rajajinagar, a half-day shoot with our photographer is ₹12,000-18,000 for 4 hours with 15-25 edited images, and a full day is ₹20,000-30,000 with 30-40 edited images. If you bring your own photographer, the studio alone starts at ₹1,800 for 2 hours. Prices are exclusive of GST."
  },
  {
    q: "How long does a headshot take per person?",
    a: "Plan for 10-15 minutes per person for a simple headshot, and 20-30 minutes if you also want a few half-length or candid shots. With a team, people can rotate through makeup while others are on set."
  },
  {
    q: "What should I wear for a LinkedIn headshot?",
    a: "Wear solid colours that you'd wear to an important meeting. Avoid small checks and thin stripes, which can flicker on camera, and bring one alternative top so you have a second look."
  },
  {
    q: "Can we photograph our whole team in one day?",
    a: "Yes. In a full 8-hour day a well-organised team of 20-30 people can get individual headshots, plus a few group photos, if everyone arrives on a schedule."
  },
  {
    q: "When will we receive the photos?",
    a: "Edited images from our photographer packages are delivered within 7 days. Bring a storage drive if you want the original files on the day."
  }
];

const BlogPostCorporateHeadshots = () => {
  return (
    <>
      <SEO
        title="Corporate Headshots in Bengaluru: Team and LinkedIn Photos That Look Like You | Nearby Studio"
        description="Plan corporate headshots and team photos at Nearby Studio, Rajajinagar, Bengaluru. Half-day and full-day packages with our photographer, what to wear and how to schedule a team."
        keywords="corporate headshots Bengaluru, LinkedIn headshot Bangalore, team photoshoot Bangalore, professional headshot studio Rajajinagar"
        type="article"
        ogImage="/model_shoot/imgs/9.webp"
        faqs={faqs}
      />
      <main className="blog-section">
        <Navbar />
        <div className="blog-container">
        <Link to="/blog" className="blog-back-link">← Back to Blog</Link>

        <article className="blog-content">
          <h1 className="blog-title">Corporate Headshots in Bengaluru: Team and LinkedIn Photos That Look Like You</h1>

          <BlogImage src="/model_shoot/imgs/9.webp" alt="Studio portrait lit with key, fill and background light against a red backdrop" width={1080} height={1350} priority />

          <p>
            Your headshot is often the first impression you make. It shows up on LinkedIn, your company's team page, conference programmes, press articles and pitch decks, usually before anyone has met you.
          </p>
          <p>
            Yet most professionals in Bengaluru still use a cropped holiday photo or a hurried phone picture against an office wall. A proper studio headshot doesn't take long and lasts for years. Here's how to plan one for yourself or your whole team at Nearby Studio in Rajajinagar.
          </p>

          <div className="blog-takeaways">
            <p><strong>Key takeaways</strong></p>
            <ul>
              <li>Studio lighting and a clean backdrop give everyone on a team a consistent, professional look.</li>
              <li>A half-day package suits individuals and small teams. A full day can cover 20-30 people.</li>
              <li>Solid colours, a second outfit and a run-through of expressions make the biggest difference.</li>
              <li>Book a schedule, not just a date, so people arrive in turns and nobody waits around.</li>
            </ul>
          </div>

          <h2>Why should companies shoot headshots in a studio?</h2>
          <ul>
            <li><strong>Consistency.</strong> When everyone is shot with the same light, backdrop and framing, your team page looks like one company, not a collage.</li>
            <li><strong>Flattering light.</strong> Controlled studio light shapes the face and avoids the harsh shadows of office tube lights. Our <Link to="/blog/what-is-a-beauty-dish-portrait-photography">beauty dish guide</Link> explains how.</li>
            <li><strong>Privacy and focus.</strong> People relax more in a quiet studio than in a meeting room their colleagues keep walking past.</li>
            <li><strong>A makeup room and dressing room.</strong> People can freshen up and change outfits without hunting for a washroom.</li>
          </ul>

          <h2>What kinds of photos can you get in one session?</h2>
          <ul>
            <li><strong>Classic headshots</strong> on a plain backdrop for LinkedIn, ID cards and the website.</li>
            <li><strong>Half-length and seated portraits</strong> for speaker profiles, press releases and annual reports.</li>
            <li><strong>Founder and leadership portraits</strong> with a little more styling, for funding announcements and media features.</li>
            <li><strong>Group and team photos</strong> for the careers page and hiring posts.</li>
            <li><strong>Candid "at work" shots</strong> on our podcast and table sets, for social media and blog posts.</li>
          </ul>

          <h2>Packages and pricing</h2>
          <p>
            All prices are exclusive of GST.
          </p>
          <ul>
            <li><strong>Half day with our photographer (4 hours): ₹12,000-18,000.</strong> One cameraman and camera, 15-25 edited images plus the originals, the AC studio and the makeup and dressing rooms. A good fit for an individual or a small leadership team.</li>
            <li><strong>Full day with our photographer (8 hours): ₹20,000-30,000.</strong> One cameraman and camera, 30-40 edited images plus the originals and shoot guidance with a pose catalogue. Better suited to larger teams.</li>
            <li><strong>Room only, from ₹1,800 for 2 hours.</strong> For companies that already have a photographer. Also ₹4,449 for 5 hours or ₹7,200 for a full day.</li>
          </ul>
          <p>
            Edited images are delivered within 7 days. You can see sample work on the <Link to="/fashionshoot">model and fashion shoot page</Link>.
          </p>

          <h2>What should you wear for a professional headshot?</h2>
          <ul>
            <li><strong>Solid colours.</strong> Navy, grey, white, black and deeper jewel tones work for most skin tones. Avoid small checks and thin stripes.</li>
            <li><strong>Clothes that fit well around the shoulders and collar.</strong> That's most of what shows in a headshot.</li>
            <li><strong>One alternative top.</strong> A formal look and a slightly relaxed one give you options for LinkedIn and for informal profiles.</li>
            <li><strong>Simple accessories.</strong> Small earrings, a watch or glasses are fine. Wipe your glasses before the shoot.</li>
            <li><strong>Your usual grooming.</strong> Get a haircut a few days before, not the same morning, so it looks natural.</li>
          </ul>
          <p>
            If you tend to freeze in front of a camera, read <Link to="/blog/posing-tips-for-founders">posing tips for founders</Link> before the day.
          </p>

          <h2>How to schedule a team headshot day</h2>
          <ol>
            <li><strong>Collect a list of names and roles,</strong> and flag leaders who need extra portrait shots.</li>
            <li><strong>Make a time slot for each person,</strong> 10-15 minutes for a headshot and 20-30 minutes for a few extra looks.</li>
            <li><strong>Send everyone the wardrobe notes</strong> above a week before.</li>
            <li><strong>Leave the group photo for last</strong> when everyone is already there.</li>
            <li><strong>Choose one person to approve the photos,</strong> so selections don't go back and forth across the team.</li>
          </ol>
          <p>
            The studio is at No. 4/2, 1st Main Road, West of Chord Road, Rajajinagar Industrial Town, Bengaluru 560010, and parking is available, which helps when a whole team arrives at once.
          </p>

          <h2>Frequently asked questions</h2>
          {faqs.map(({ q, a }) => (
            <p key={q}>
              <strong>{q}</strong> {a}
            </p>
          ))}

          <h2>Book your team's headshot day</h2>
          <p>
            Tell us how many people need photos, your preferred dates and where the images will be used, and we'll suggest a schedule and package. <Link to="/book">Book Nearby Studio</Link>, call us on <a href="tel:+916366623955">+91 63666 23955</a> or email <a href="mailto:photography@sripadastudios.in">photography@sripadastudios.in</a>.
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

export default BlogPostCorporateHeadshots;
