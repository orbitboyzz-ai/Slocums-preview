import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { Clock, DollarSign, Users } from "lucide-react";

export default function Bowling() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-primary text-white py-8">
        <div className="container mx-auto px-4">
          <Link href="/" className="text-white/80 hover:text-white mb-4 inline-block">
            Back to Home
          </Link>
          <h1 className="text-5xl font-bold mb-2">Open Bowling</h1>
          <p className="text-xl text-white/90">Hours, Pricing & Lane Availability</p>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Quick Info Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <Card className="p-8 border-2 border-accent hover-lift animate-scaleIn">
            <div className="flex items-start gap-4">
              <Clock className="text-primary flex-shrink-0 mt-1 transition-transform duration-300 group-hover:scale-110" size={28} />
              <div>
                <h3 className="text-xl font-bold text-primary mb-2">Hours</h3>
                <p className="text-foreground text-sm">
                  September 2025 – May 2026
                </p>
                <p className="text-muted-foreground text-xs mt-2">
                  Call (609) 882-0661 to confirm
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-8 border-2 border-accent">
            <div className="flex items-start gap-4">
              <DollarSign className="text-primary flex-shrink-0 mt-1" size={28} />
              <div>
                <h3 className="text-xl font-bold text-primary mb-2">Pricing</h3>
                <p className="text-foreground text-sm">
                  $3–$5 per game
                </p>
                <p className="text-muted-foreground text-xs mt-2">
                  Shoes $5.00 per pair
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-8 border-2 border-accent">
            <div className="flex items-start gap-4">
              <Users className="text-primary flex-shrink-0 mt-1" size={28} />
              <div>
                <h3 className="text-xl font-bold text-primary mb-2">Leagues</h3>
                <p className="text-foreground text-sm">
                  Fall/Winter leagues available
                </p>
                <Link href="/leagues" className="text-primary hover:underline text-xs mt-2 inline-block">
                  View league info →
                </Link>
              </div>
            </div>
          </Card>
        </div>

        {/* Pricing Section */}
        <section className="mb-12 bg-white p-8 rounded-lg border-2 border-primary">
          <h2 className="text-3xl font-bold text-primary mb-6">Open Bowling Prices</h2>
          <p className="text-foreground mb-6 text-sm italic">
            Prices are per game per person when lanes are available
          </p>

          <div className="space-y-6">
            {/* Weekday Pricing */}
            <div>
              <h3 className="text-lg font-bold text-primary mb-4">
                Weekdays: 11 a.m. – 6 p.m. (September – May)
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-muted p-4 rounded border-l-4 border-accent">
                  <p className="font-bold text-foreground">Seniors (55 & over)</p>
                  <p className="text-primary text-lg font-bold">$5.00</p>
                  <p className="text-sm text-muted-foreground">Shoes: $5.00</p>
                </div>
                <div className="bg-muted p-4 rounded border-l-4 border-accent">
                  <p className="font-bold text-foreground">College Students</p>
                  <p className="text-primary text-lg font-bold">$4.00</p>
                  <p className="text-sm text-muted-foreground">Shoes: $5.00</p>
                </div>
                <div className="bg-muted p-4 rounded border-l-4 border-accent">
                  <p className="font-bold text-foreground">All Other Ages</p>
                  <p className="text-primary text-lg font-bold">$5.00</p>
                  <p className="text-sm text-muted-foreground">Shoes: $5.00</p>
                </div>
                <div className="bg-accent/20 p-4 rounded border-l-4 border-accent">
                  <p className="font-bold text-primary">College Night Special</p>
                  <p className="text-primary text-lg font-bold">$3.00</p>
                  <p className="text-sm text-muted-foreground">Tuesday 8 p.m. – midnight (free shoes!)</p>
                </div>
              </div>
            </div>

            {/* Friday Pricing */}
            <div>
              <h3 className="text-lg font-bold text-primary mb-4">Friday Nights</h3>
              <div className="bg-muted p-4 rounded border-l-4 border-accent">
                <p className="font-bold text-foreground">All Ages</p>
                <p className="text-primary text-lg font-bold">$5.00</p>
                <p className="text-sm text-muted-foreground">Shoes: $5.00</p>
              </div>
            </div>

            {/* Weekend Pricing */}
            <div>
              <h3 className="text-lg font-bold text-primary mb-4">Weekends</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-muted p-4 rounded border-l-4 border-accent">
                  <p className="font-bold text-foreground">Saturday (10 a.m. – 11 p.m.)</p>
                  <p className="text-primary text-lg font-bold">$5.00</p>
                  <p className="text-sm text-muted-foreground">Shoes: $5.00</p>
                </div>
                <div className="bg-muted p-4 rounded border-l-4 border-accent">
                  <p className="font-bold text-foreground">Sunday (12 noon – 5 p.m.)</p>
                  <p className="text-primary text-lg font-bold">$5.00</p>
                  <p className="text-sm text-muted-foreground">Shoes: $5.00</p>
                </div>
              </div>
            </div>

            {/* Shoe Rental */}
            <div className="bg-accent/10 p-4 rounded border-l-4 border-accent">
              <p className="font-bold text-foreground">Shoe Rental (standalone)</p>
              <p className="text-primary text-lg font-bold">$5.00 per pair</p>
            </div>
          </div>
        </section>

        {/* Hours & League Availability */}
        <section className="mb-12 bg-white p-8 rounded-lg border-2 border-primary">
          <h2 className="text-3xl font-bold text-primary mb-6">Hours of Operation & Lane Availability</h2>
          <p className="text-foreground mb-6 text-sm italic">
            September 2025 – May 2026
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-destructive/10 p-4 rounded border-l-4 border-destructive">
              <p className="font-bold text-foreground">Closed Days:</p>
              <p className="text-foreground text-sm">
                Labor Day, Veterans Day, Thanksgiving, Christmas Eve, Christmas Day. Closed for tournament New Year's Day from 12–5 p.m.
              </p>
            </div>
          </div>

          {/* Daily Schedule Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse animate-fadeInUp">
              <thead>
                <tr className="bg-primary text-white transition-colors duration-300">
                  <th className="border border-primary p-3 text-left font-bold">Day</th>
                  <th className="border border-primary p-3 text-left font-bold">Center Hours</th>
                  <th className="border border-primary p-3 text-left font-bold">Lane Availability</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border border-border hover:bg-muted/50 transition-colors duration-300">
                  <td className="border border-border p-3 font-bold text-primary">Monday</td>
                  <td className="border border-border p-3">4 p.m. – 11 p.m.</td>
                  <td className="border border-border p-3">
                    <span className="text-destructive font-semibold">No lanes 5 p.m. – close (League)</span>
                  </td>
                </tr>
                <tr className="border border-border hover:bg-muted/50 transition-colors duration-300">
                  <td className="border border-border p-3 font-bold text-primary">Tuesday</td>
                  <td className="border border-border p-3">10 a.m. – 12 midnight</td>
                  <td className="border border-border p-3">
                    <span className="text-destructive font-semibold">No lanes 11:30 a.m. – 2:45 p.m. (League)</span>
                    <br />
                    <span className="text-accent font-semibold">College Night specials after 8 p.m.</span>
                  </td>
                </tr>
                <tr className="border border-border hover:bg-muted/50 transition-colors duration-300">
                  <td className="border border-border p-3 font-bold text-primary">Wednesday</td>
                  <td className="border border-border p-3">10 a.m. – 11 p.m.</td>
                  <td className="border border-border p-3">
                    <span className="text-destructive font-semibold">No lanes until after 12:30 p.m.</span>
                    <br />
                    <span className="text-destructive font-semibold">No lanes 6 p.m. – 11 p.m. (League)</span>
                  </td>
                </tr>
                <tr className="border border-border hover:bg-muted/50 transition-colors duration-300">
                  <td className="border border-border p-3 font-bold text-primary">Thursday</td>
                  <td className="border border-border p-3">3 p.m. – 11 p.m.</td>
                  <td className="border border-border p-3">
                    <span className="text-destructive font-semibold">No lanes 6 p.m. – 9 p.m. (League)</span>
                    <br />
                    <span className="text-accent font-semibold">3 lanes available 9 p.m. – 11 p.m.</span>
                  </td>
                </tr>
                <tr className="border border-border hover:bg-muted/50 transition-colors duration-300">
                  <td className="border border-border p-3 font-bold text-primary">Friday</td>
                  <td className="border border-border p-3">12 p.m. – midnight</td>
                  <td className="border border-border p-3">
                    <span className="text-accent font-semibold">Open 12 p.m. – 6 p.m.</span>
                    <br />
                    <span className="text-destructive font-semibold">League 7 p.m. – 9:30 p.m.</span>
                    <br />
                    <span className="text-accent font-semibold">Lanes available 10 p.m. – midnight</span>
                  </td>
                </tr>
                <tr className="border border-border hover:bg-muted/50 transition-colors duration-300">
                  <td className="border border-border p-3 font-bold text-primary">Saturday</td>
                  <td className="border border-border p-3">12 p.m. – 5 p.m.</td>
                  <td className="border border-border p-3">
                    <span className="text-accent font-semibold">Open 12 p.m. – 5 p.m.</span>
                    <br />
                    <span className="text-destructive font-semibold">No lanes until after 9 p.m. (League, starting October)</span>
                  </td>
                </tr>
                <tr className="border border-border hover:bg-muted/50 transition-colors duration-300">
                  <td className="border border-border p-3 font-bold text-primary">Sunday</td>
                  <td className="border border-border p-3">12 p.m. – 5 p.m.</td>
                  <td className="border border-border p-3">
                    <span className="text-accent font-semibold">Open all hours</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-foreground text-sm mt-6 italic">
            Hours may change. Hours can be expanded for groups. Call (609) 882-0661 to confirm availability.
          </p>
        </section>

        {/* Facility Features */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-primary mb-6">Our Facility</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8 border-2 border-accent">
              <h3 className="text-2xl font-bold text-primary mb-4">Equipment</h3>
              <ul className="space-y-2 text-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span>12 Brunswick Synthetic Lanes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span>Brunswick A-2 Automatic Pinsetters</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span>Steltronic SuperElex Automatic Scoring</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span>AMF & Brunswick Pins</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span>Underground Ball Returns</span>
                </li>
              </ul>
            </Card>

            <Card className="p-8 border-2 border-accent">
              <h3 className="text-2xl font-bold text-primary mb-4">Amenities</h3>
              <ul className="space-y-2 text-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span>Bumper Bowling Available</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span>Sloc's Bar & Grille On-Site</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span>Full Food & Beverage Service</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span>Party & Group Packages Available</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span>Ample Parking</span>
                </li>
              </ul>
            </Card>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary text-white p-12 rounded-lg text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Bowl?</h2>
          <p className="text-lg mb-8">
            Visit us during open bowling hours or join one of our leagues!
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="tel:6098820661" className="bg-accent text-foreground px-8 py-3 rounded font-bold hover:bg-opacity-90 transition">
              Call (609) 882-0661
            </a>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/20">
                Get Directions
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
