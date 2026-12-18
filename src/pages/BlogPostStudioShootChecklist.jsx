import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ContactForm from '../components/ContactForm';
import SEO from '../components/SEO';
import BlogImage from '../components/BlogImage';
import './Blog.css';

const faqs = [
  {
    q: "How early should I arrive for my shoot?",
    a: "Arriving 15 to 20 minutes before your slot starts lets you settle in and talk through the plan without using up shooting time."
  },
  {
    q: "Can I visit the studio before booking?",
    a: "Yes. Call or message us to arrange a visit and see the sets in person before you book."
  },
  {
    q: "Is parking available?",
    a: "Yes. Parking is available at the studio, which helps when you are bringing guests, equipment or products."
  },
  {
    q: "What if I need extra time?",
    a: "Extra hours are available at ₹900 for room-only bookings, subject to availability. Tell us in advance if you think your shoot may run long."
  },
  {
    q: "Can I bring my own props and equipment?",
    a: "Yes. You are welcome to bring your own props, products, outfits and equipment. The studio also has 50+ props you can use."
  },
  {
    q: "Do you have a makeup and dressing room?",
    a: "Yes. There is a makeup and dressing room for model, portrait and headshot shoots."
  },
  {
    q: "What should I wear?",
    a: "Choose solid, comfortable colours that suit your skin tone and the purpose of the shoot. Avoid tiny patterns and very shiny fabrics. Don't wear green for green-screen shoots."
  },
  {
    q: "How should I book?",
    a: "Send us your date, the type of shoot and the number of people, and we will help you plan."
  }
];

const BlogPostStudioShootChecklist = () => {
  return (
    <>
      <SEO
        title="Studio Shoot Day Checklist: What to Prepare Before You Arrive | Nearby Studio"
        description="A complete studio shoot day checklist for Bengaluru creators and brands: what to prepare a week before, two days before and on shoot morning for podcasts, reels, products and model shoots."
        keywords="studio shoot checklist, what to prepare for a studio shoot, studio shoot day checklist bangalore, podcast shoot preparation, product shoot checklist rajajinagar, nearby studio"
        type="article"
        ogImage="/book_our_show/podcast/custom_setup_2.webp"
        faqs={faqs}
      />
      <main className="blog-section">
        <Navbar />
        <div className="blog-container">
          <Link to="/blog" className="blog-back-link">← Back to Blog</Link>

          <article className="blog-content">
            <h1 className="blog-title">Studio Shoot Day Checklist: What to Prepare Before You Arrive</h1>

            <BlogImage
              src="/book_our_show/podcast/custom_setup_2.webp"
              alt="Wide view of the studio floor at Nearby Studio, Rajajinagar, with seating, mics and overhead lights ready for a shoot"
              width={1536}
              height={1024}
              priority
            />

            <p>
              A studio session runs on a clock. Whether you have booked two hours or a full day, every minute spent hunting for a missing cable, steaming a crumpled outfit or deciding what to shoot next is a minute you are paying for but not using.
            </p>
            <p>
              The good news is that most shoot-day problems can be solved before you leave home. This checklist walks you through what to prepare, from the week before your booking to the moment you walk in, whether you are recording a podcast, shooting reels, photographing products or planning a model shoot at Nearby Studio in Rajajinagar, Bengaluru.
            </p>

            <div className="blog-takeaways">
              <p><strong>Key takeaways</strong></p>
              <ul>
                <li>Decide the goal of your shoot and the exact shots, episodes or videos you need before you book.</li>
                <li>Share your plan with the studio in advance, so the right set, lights and backdrop are ready when you arrive.</li>
                <li>Prepare outfits, products, scripts and props at least a day before, and pack a backup for everything important.</li>
                <li>Arrive 15 to 20 minutes early, so your paid time goes to shooting, not setting up.</li>
                <li>Sessions at Nearby Studio run by appointment only, so the studio is yours for the whole slot. Room-only bookings start at ₹1,800 for 2 hours, exclusive of GST, with extra hours at ₹900.</li>
              </ul>
            </div>

            <h2>One week before: plan the shoot</h2>
            <ul>
              <li><strong>Define your goal.</strong> What will these photos or videos be used for: a YouTube channel, a product catalogue, a portfolio, LinkedIn or an ad?</li>
              <li><strong>Write your shot list or episode outline.</strong> List every photo, reel, scene or topic you want, in the order you plan to shoot it.</li>
              <li><strong>Collect references.</strong> Save a few images or videos that show the look, lighting and mood you like.</li>
              <li><strong>Choose your setup.</strong> Pick the set, the number of cameras, backdrop colours and props you need. See what is available on our pages for <Link to="/podcast">podcast shoots</Link>, <Link to="/fashionshoot">model shoots</Link> and <Link to="/greenscreenshoot">green screen</Link>.</li>
              <li><strong>Decide how long you need.</strong> Add buffer time for setup, outfit changes and breaks. If you are unsure, our <Link to="/blog/studio-rental-price-bangalore-per-hour">studio rental price guide</Link> explains how sessions are priced.</li>
              <li><strong>Confirm your people.</strong> Guests, models, co-hosts, makeup artists and assistants should all know the date, the time and the address.</li>
            </ul>

            <h2>Questions to ask when you book</h2>
            <p>
              Not every studio includes the same things, so ask before you pay. Our guide to <Link to="/blog/how-to-choose-the-right-studio-bengaluru">choosing the right studio in Bengaluru</Link> covers this in more detail. Key questions:
            </p>
            <ul>
              <li>What is included in the price (lights, backdrops, mics, cameras, props, WiFi, power backup)?</li>
              <li>How is extra time charged?</li>
              <li>Is there a makeup or dressing room?</li>
              <li>Is parking available, and for how many vehicles?</li>
              <li>Can I visit the studio before booking?</li>
              <li>What are the cancellation and rescheduling rules?</li>
              <li>When and how will I receive the files, and in what format?</li>
            </ul>

            <h2>Two to three days before: prepare your materials</h2>

            <h3>Scripts and content</h3>
            <ul>
              <li>Finalise your script, talking points or questions</li>
              <li>Send guests the topic and questions in advance</li>
              <li>Print or save your shot list on your phone</li>
              <li>Decide your opening and closing lines</li>
            </ul>

            <h3>Outfits and styling</h3>
            <ul>
              <li>Choose two or three outfit options for every person on camera</li>
              <li>Wash, iron or steam clothes, and check for missing buttons or loose threads</li>
              <li>Plan hair, makeup and grooming</li>
              <li>Bring accessories, shoes and inner wear that suits each outfit</li>
            </ul>

            <h3>Products and props</h3>
            <ul>
              <li>Clean and polish every product</li>
              <li>Pack spare pieces, packaging and labels</li>
              <li>Bring your own props, and pick from the studio's props for the rest</li>
            </ul>

            <h3>Equipment and files</h3>
            <ul>
              <li>Charge phones, cameras, mics and power banks</li>
              <li>Pack memory cards, cables, chargers and a laptop or hard drive</li>
              <li>Bring your logo, brand colours, slides and any music or graphics you plan to use</li>
            </ul>

            <h2>Day before: final checks</h2>
            <ul>
              <li>Reconfirm the booking time and address with the studio</li>
              <li>Confirm that everyone coming knows the plan</li>
              <li>Pack your bag and keep it by the door</li>
              <li>Charge everything again</li>
              <li>Get a good night's sleep. People look and sound better when they are rested</li>
              <li>Drink plenty of water and avoid heavy, salty meals that can leave you bloated or dry-mouthed on camera</li>
            </ul>

            <h2>Shoot-specific checklists</h2>

            <h3>Podcast and interview shoots</h3>
            <ul>
              <li>Script outline and questions for the guest</li>
              <li>Water for every speaker</li>
              <li>Clothes that don't rustle, and no noisy jewellery or bangles near the mics</li>
              <li>Phones on silent or switched off</li>
              <li>A clear plan for the opening, the main topics and the closing call to action</li>
              <li>Spare episode ideas, in case recording goes quickly</li>
            </ul>
            <p>
              New to podcasting? Read our guide on choosing between a <Link to="/blog/video-podcast-vs-audio-podcast">video and an audio podcast</Link>, and see the sets on our <Link to="/podcast">podcast page</Link>.
            </p>

            <h3>Reels and YouTube shoots</h3>
            <ul>
              <li>A list of every reel or video, with its hook and script</li>
              <li>Outfits for each look, in the order you will shoot them</li>
              <li>Props, products or screens that appear on camera</li>
              <li>A teleprompter app or printed script</li>
              <li>Plan to shoot all content that shares the same set and outfit together</li>
            </ul>
            <p>
              Our guide to <Link to="/blog/reels-shoot-studio-bangalore-batch-content">batching a month of reels in one studio day</Link> includes a sample shot list, and our <Link to="/blog/youtube-studio-bangalore-rent-by-hour">YouTube studio guide</Link> helps you choose a camera setup.
            </p>

            <h3>Model and portfolio shoots</h3>
            <ul>
              <li>Outfits, shoes and accessories for every look</li>
              <li>Makeup kit and hair tools</li>
              <li>A mood board of poses and styles you like</li>
              <li>Steamer or iron for last-minute creases</li>
              <li>A list of the final images you need, such as full-length, close-up and candid</li>
            </ul>

            <h3>Product shoots</h3>
            <ul>
              <li>Clean, undamaged products, with spares</li>
              <li>Marketplace image requirements, if you sell online</li>
              <li>Props that match your brand</li>
              <li>Labels, tags and packaging</li>
              <li>A product list in shooting order</li>
            </ul>

            <h3>Corporate headshots and team photos</h3>
            <ul>
              <li>Clean, pressed, solid-coloured outfits</li>
              <li>A plain second option, in case the first doesn't look right</li>
              <li>A schedule for each team member, so people don't wait</li>
            </ul>
            <p>
              See our <Link to="/blog/corporate-headshots-team-photoshoot-bengaluru">corporate headshots guide</Link> for what to wear.
            </p>

            <h3>Green screen shoots</h3>
            <ul>
              <li>Avoid green clothing, green accessories and anything very reflective, as these can disappear into the background</li>
              <li>Prepare scripts and any graphics you plan to add later</li>
              <li>Keep a clear idea of the final look, such as an explainer, an ad or a news-style video</li>
            </ul>

            <h2>Shoot-day morning</h2>
            <ul>
              <li>Leave early. Bengaluru traffic is unpredictable, so allow extra travel time</li>
              <li>Carry your checklist, ID and booking details</li>
              <li>Eat a light meal, and carry water</li>
              <li>Keep valuable items, outfits and equipment in one bag</li>
              <li>Call the studio if you are running late</li>
            </ul>

            <h2>At the studio</h2>
            <ul>
              <li>Arrive 15 to 20 minutes early, so you can see the set, meet the team and settle in before your slot starts.</li>
              <li>Walk through the plan with the studio crew. Share your shot list and order.</li>
              <li>Do test shots or a test recording and check the framing, sound and lighting.</li>
              <li>Start with the most important shots, while everyone is fresh.</li>
              <li>Group similar shots together to avoid changing sets and outfits too often.</li>
              <li>Take short breaks for water, touch-ups and resetting.</li>
              <li>Review as you go. Check images and recordings on a bigger screen before you move on.</li>
              <li>Leave time at the end for extra takes and anything you missed.</li>
            </ul>
            <p>
              At Nearby Studio, the soundproof room, makeup and dressing rooms, WiFi, power backup and cafeteria access are included with room-only bookings, and parking is available.
            </p>

            <h2>After the shoot</h2>
            <ul>
              <li>Confirm how and when you will receive your files</li>
              <li>Back up your files in two places</li>
              <li>Check that you have every shot, take and episode you planned</li>
              <li>Note what worked and what didn't, so your next shoot runs even more smoothly</li>
              <li>Plan how you will use the content, such as clips, posts and a release schedule</li>
            </ul>

            <h2>Common mistakes to avoid</h2>
            <ul>
              <li>Booking a slot without a shot list or plan</li>
              <li>Arriving late and losing paid time</li>
              <li>Forgetting chargers, cables or memory cards</li>
              <li>Wearing green on a green-screen shoot</li>
              <li>Bringing only one outfit or one backup</li>
              <li>Skipping sleep and water</li>
              <li>Overpacking the schedule with too many looks or setups</li>
              <li>Not agreeing on file formats and delivery dates in advance</li>
            </ul>

            <h2>Your quick checklist</h2>
            <ul>
              <li>Goal and shot list ready</li>
              <li>Studio booked and plan shared</li>
              <li>Guests, models and team confirmed</li>
              <li>Outfits, products and props cleaned and packed</li>
              <li>Scripts and references saved</li>
              <li>Cameras, phones, mics and power banks charged</li>
              <li>Cables, memory cards and drives packed</li>
              <li>Water, snacks and a light meal</li>
              <li>Travel time planned, and arrival 15 to 20 minutes early</li>
              <li>File delivery plan agreed</li>
            </ul>

            <h2>Frequently asked questions</h2>
            {faqs.map(({ q, a }) => (
              <p key={q}>
                <strong>{q}</strong> {a}
              </p>
            ))}

            <h2>Visit or book Nearby Studio</h2>
            <p>
              Ready to plan your shoot? Tell us what you are creating, and we will help you choose the right set and timing. <Link to="/book">Book Nearby Studio</Link>, call us on <a href="tel:+916366623955">+91 63666 23955</a> or email <a href="mailto:photography@sripadastudios.in">photography@sripadastudios.in</a>.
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

export default BlogPostStudioShootChecklist;
