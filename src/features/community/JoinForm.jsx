import { Arrow } from '@/components/ui';
import { contactEmail } from '@/data/content';
const options = ['Spiti Valley', 'Mustang', 'Lachung', 'Umiam', 'Somewhere else'];

export default function JoinForm() {
  return (
    <form className="join-form" id="join-form" action={`https://formsubmit.co/${contactEmail}`} method="POST">
      <input type="hidden" name="_subject" value="R / WANDER: new travel message" />
      <div className="form-field"><label htmlFor="name">Your name</label><input id="name" name="name" type="text" placeholder="Your name" autoComplete="name" required /></div>
      <div className="form-field"><label htmlFor="email">Your email</label><input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></div>
      <div className="form-field"><label htmlFor="interest">Where would you like to go?</label><select id="interest" name="destination">{options.map((o) => <option key={o}>{o}</option>)}</select></div>
      <div className="form-field form-message"><label htmlFor="message">Message</label><textarea id="message" name="message" rows="3" placeholder="Tell me about your trip idea" required /></div>
      <button className="btn" type="submit">Send <Arrow /></button>
      <p className="demo-note">Thank you for sending me your beautiful itinerary. I’ll reply to you soon.</p>
    </form>
  );
}
