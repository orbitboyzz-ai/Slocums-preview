import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { UtensilsCrossed, Wine, Users } from "lucide-react";

export default function Food() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-primary text-white py-8">
        <div className="container mx-auto px-4">
          <Link href="/" className="text-white/80 hover:text-white mb-4 inline-block">
            Back to Home
          </Link>
          <h1 className="text-5xl font-bold mb-2">Sloc's Bar & Grille</h1>
          <p className="text-xl text-white/90">Food, Drinks & Catering</p>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Overview */}
        <section className="mb-12 bg-white p-8 rounded-lg border-2 border-primary">
          <h2 className="text-3xl font-bold text-primary mb-4">Welcome to Sloc's Bar & Grille</h2>
          <p className="text-foreground mb-4 text-lg">
            Located right next door to the bowling center at <strong>1677 Pennington Road, Ewing, NJ 08618</strong>, Sloc's Bar & Grille is your perfect complement to a night of bowling.
          </p>
          <p className="text-foreground mb-4">
            Whether you're looking for a quick bite between games or a full meal with friends and family, we've got you covered. Our kitchen serves up classic bar-and-grille favorites, and our full bar keeps the good times rolling.
          </p>
          <div className="flex gap-4 flex-wrap mt-6">
            <a href="tel:6098771026" className="bg-primary text-white px-6 py-2 rounded font-bold hover:bg-opacity-90 transition">
              Call (609) 771-0026
            </a>
            <a href="tel:6098771026" className="bg-accent text-foreground px-6 py-2 rounded font-bold hover:bg-opacity-90 transition">
              Fax: (609) 771-0063
            </a>
          </div>
        </section>

        {/* Menu Categories */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-primary mb-6">What We Offer</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 border-2 border-accent hover-lift animate-slideInLeft">
              <div className="flex items-start gap-4 mb-4">
                <UtensilsCrossed className="text-primary flex-shrink-0 mt-1 transition-transform duration-300 group-hover:scale-110" size={28} />
                <h3 className="text-2xl font-bold text-primary">Food & Entrees</h3>
              </div>
              <p className="text-foreground mb-4">
                Classic bar-and-grille favorites prepared fresh in our kitchen. From hearty entrees to satisfying sides, we have something for everyone.
              </p>
              <p className="text-sm text-muted-foreground italic">
                For a complete and current menu, please contact us or visit in person.
              </p>
            </Card>

            <Card className="p-8 border-2 border-accent hover-lift animate-slideInLeft" style={{animationDelay: '0.1s'}}>
              <div className="flex items-start gap-4 mb-4">
                <Wine className="text-primary flex-shrink-0 mt-1 transition-transform duration-300 group-hover:scale-110" size={28} />
                <h3 className="text-2xl font-bold text-primary">Full Bar</h3>
              </div>
              <p className="text-foreground mb-4">
                Enjoy a full selection of beer, wine, and spirits. Perfect for celebrating a great game or just relaxing with friends.
              </p>
              <p className="text-sm text-muted-foreground italic">
                Drink responsibly. Must be 21+ to purchase alcohol.
              </p>
            </Card>

            <Card className="p-8 border-2 border-accent hover-lift animate-slideInRight" style={{animationDelay: '0.1s'}}>
              <div className="flex items-start gap-4 mb-4">
                <Users className="text-primary flex-shrink-0 mt-1 transition-transform duration-300 group-hover:scale-110" size={28} />
                <h3 className="text-2xl font-bold text-primary">Catering & Parties</h3>
              </div>
              <p className="text-foreground mb-4">
                Planning an event? We offer catering options and party platters perfect for groups. Ask about our catering menu.
              </p>
              <p className="text-sm text-muted-foreground italic">
                Contact us for custom catering quotes.
              </p>
            </Card>
          </div>
        </section>

        {/* Menu Download */}
        <section className="mb-12 bg-primary text-white p-8 rounded-lg border-2 border-accent">
          <h2 className="text-3xl font-bold mb-4">Current Menu</h2>
          <p className="text-lg mb-6">
            For the most up-to-date menu with all items and pricing, please:
          </p>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <span className="bg-accent text-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">1</span>
              <div>
                <p className="font-bold">Call us directly</p>
                <p className="text-white/90">(609) 771-0026</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="bg-accent text-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">2</span>
              <div>
                <p className="font-bold">Visit us in person</p>
                <p className="text-white/90">1677 Pennington Road, Ewing, NJ 08618</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="bg-accent text-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">3</span>
              <div>
                <p className="font-bold">Ask about our catering menu</p>
                <p className="text-white/90">Perfect for events and group orders</p>
              </div>
            </div>
          </div>
        </section>

        {/* Hours */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-primary mb-6">Hours</h2>
          <Card className="p-8 border-2 border-accent">
            <p className="text-foreground mb-4">
              Sloc's Bar & Grille hours align with the bowling center. For specific hours and to confirm availability, please call:
            </p>
            <a href="tel:6098771026" className="text-primary font-bold text-lg hover:underline">
              (609) 771-0026
            </a>
            <p className="text-sm text-muted-foreground mt-4 italic">
              Hours may vary seasonally. Call ahead to confirm.
            </p>
          </Card>
        </section>

        {/* Catering Info */}
        <section className="mb-12 bg-white p-8 rounded-lg border-2 border-primary">
          <h2 className="text-3xl font-bold text-primary mb-6">Catering & Group Orders</h2>
          <p className="text-foreground mb-6">
            Planning a party, corporate event, or group outing? Sloc's Bar & Grille offers catering services and group platters to make your event special.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-primary mb-4">Perfect For:</h3>
              <ul className="space-y-2 text-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span>Birthday parties & celebrations</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span>Corporate events & team outings</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span>Family gatherings</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span>Group bowling leagues</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span>Custom catering requests</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold text-primary mb-4">Get Started:</h3>
              <p className="text-foreground mb-4">
                Contact us to discuss your event and request our catering menu with pricing options.
              </p>
              <a href="tel:6098771026" className="inline-block bg-primary text-white px-8 py-3 rounded font-bold hover:bg-opacity-90 transition">
                Call for Catering Quote
              </a>
            </div>
          </div>
        </section>

        {/* Location & Contact */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-primary mb-6">Location & Contact</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8 border-2 border-accent">
              <h3 className="text-2xl font-bold text-primary mb-4">Sloc's Bar & Grille</h3>
              <div className="space-y-3 text-foreground">
                <p>
                  <strong>Address:</strong><br />
                  1677 Pennington Road<br />
                  Ewing, NJ 08618
                </p>
                <p>
                  <strong>Phone:</strong><br />
                  <a href="tel:6098771026" className="text-primary hover:underline">(609) 771-0026</a>
                </p>
                <p>
                  <strong>Fax:</strong><br />
                  (609) 771-0063
                </p>
              </div>
            </Card>

            <Card className="p-8 border-2 border-accent">
              <h3 className="text-2xl font-bold text-primary mb-4">Bowling Center</h3>
              <div className="space-y-3 text-foreground">
                <p>
                  <strong>Address:</strong><br />
                  1675 Pennington Road<br />
                  Ewing, NJ 08618
                </p>
                <p>
                  <strong>Phone:</strong><br />
                  <a href="tel:6098820661" className="text-primary hover:underline">(609) 882-0661</a>
                </p>
                <p>
                  <strong>Fax:</strong><br />
                  (609) 771-0063
                </p>
              </div>
            </Card>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary text-white p-12 rounded-lg text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Eat & Drink?</h2>
          <p className="text-lg mb-8">
            Come bowl and enjoy great food and drinks at Sloc's Bar & Grille!
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="tel:6098771026" className="bg-accent text-foreground px-8 py-3 rounded font-bold hover:bg-opacity-90 transition">
              Call (609) 771-0026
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
