import { Label } from '@/components/ui';
import JoinForm from './JoinForm';
import Globe from './Globe';
export default function Community() {
  return (
    <section id="community" className="community section-padding">
      <div className="wrap community-grid">
        <div className="reveal">
          <Label dot style={{ marginBottom: 24 }}>Let's visit together</Label>
          <h2>BETTER<br /><span className="lime">TOGETHER.</span></h2>
          <p className="community-copy">Find your kind of people. Let's share roads, new destinations, good conversations and the joy of getting out there.</p>
          <JoinForm />
        </div>
        <Globe />
      </div>
    </section>
  );
}
