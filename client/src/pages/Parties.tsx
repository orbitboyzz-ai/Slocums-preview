import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";

/**
 * Design Philosophy: Retro Americana Nostalgia
 * - Celebrate fun and family gatherings
 * - Clear package pricing in vintage scorecard style
 */

export default function Parties() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-destructive text-white py-8">
        <div className="container mx-auto px-4">
          <Link href="/" className="text-white/80 hover:text-white mb-4 inline-block">
            Back to Home
          </Link>
          <h1 className="text-5xl font-bold mb-2">Parties & Events</h1>
          <p className="text-xl text-white/90">Birthday Parties, Corporate Events & More</p>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Intro */}
        <section className="mb-12 bg-white p-8 rounded-lg border-2 border-accent">
          <h2 className="text-3xl font-bold text-primary mb-4">Make Your Event Special</h2>
          <p className="text-lg text-foreground mb-4">
            Slocum's Bowling Center is the perfect venue for birthday parties, corporate outings, family reunions, and special celebrations. With 12 lanes, great food from Sloc's Grille, and a fun atmosphere, we've got everything you need.
          </p>
          <p className="text-foreground">
            <strong>Important:</strong> A $20 minimum deposit is required to reserve a party slot. Deposits must be made in person at the bowling center and are non-refundable but will be deducted from your total bill.
          </p>
        </section>

        {/* Party Packages */}
        <section className="mb-12">
          <h2 className="text-4xl font-bold text-primary mb-8">Party Packages</h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Little Gal's/Guy's */}
            <Card className="p-8 border-2 border-accent">
              <h3 className="text-2xl font-bold text-primary mb-2">Little Gal's / Guy's Package</h3>
              <p className="text-sm text-muted-foreground mb-4">Pre-schoolers & 5 Year Olds</p>
              <p className="text-3xl font-bold text-accent mb-6">$16.00 per child</p>
              <ul className="space-y-2 text-foreground mb-6">
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>2 Games of Bowling with Shoe Rental</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Invitations & Party Favors</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Table & Chairs</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Paper Goods (Plates, Napkins, Cups)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>French Fries & Juice Box/Water</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Choice of Hot Dog, Chicken Fingers, Mac & Cheese, or Grilled Cheese</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Bowling Coupon for Later Use</span>
                </li>
              </ul>
              <p className="text-sm text-muted-foreground italic">Dessert not included (bring your own cake!)</p>
            </Card>

            {/* Elementary */}
            <Card className="p-8 border-2 border-accent">
              <h3 className="text-2xl font-bold text-primary mb-2">Elementary Package</h3>
              <p className="text-sm text-muted-foreground mb-4">1st - 5th Graders</p>
              <p className="text-3xl font-bold text-accent mb-6">$17.00 per child</p>
              <ul className="space-y-2 text-foreground mb-6">
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>2 Games of Bowling with Shoe Rental</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Invitations & Party Favors</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Table & Chairs</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Paper Goods</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>French Fries & Soda/Water/Juice Box</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Choice of Hot Dog, Chicken Fingers, Mac & Cheese, or Grilled Cheese</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Music Can Be Requested</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Bumpers Available Upon Request</span>
                </li>
              </ul>
            </Card>

            {/* Tweens/Teens */}
            <Card className="p-8 border-2 border-accent">
              <h3 className="text-2xl font-bold text-primary mb-2">Tweens/Teens Package</h3>
              <p className="text-sm text-muted-foreground mb-4">6th Grade & Up</p>
              <p className="text-3xl font-bold text-accent mb-6">$18.00 per child</p>
              <ul className="space-y-2 text-foreground mb-6">
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>2 Games of Bowling with Shoe Rental</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Invitations & Party Favors</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Table & Chairs</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Paper Goods</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Potato Chips, Soda & Water</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>French Fries</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Choice of Hamburger, Pork Roll, Chicken Fingers, or Mac & Cheese</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Music Can Be Requested</span>
                </li>
              </ul>
            </Card>

            {/* Group Combo */}
            <Card className="p-8 border-2 border-accent">
              <h3 className="text-2xl font-bold text-primary mb-2">Group Bowling & Food Combo</h3>
              <p className="text-sm text-muted-foreground mb-4">8 Children Minimum</p>
              <div className="mb-6">
                <p className="text-2xl font-bold text-accent mb-3">$15 - $17 per child</p>
                <ul className="space-y-2 text-foreground">
                  <li className="flex items-center gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span>2-3 Games of Bowling with Shoes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span>Free Soda</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span>Choice of Chicken Tenders, Hot Dog, or Grilled Cheese</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span>No Extra Charge for Music or Laser Bowling!</span>
                  </li>
                </ul>
              </div>
            </Card>
          </div>

          <p className="text-center text-sm text-muted-foreground italic mb-8">
            Minimum charge equivalent to 10 children for each package. No outside food or drinks allowed (except birthday dessert).
          </p>
        </section>

        {/* Corporate & Special Events */}
        <section className="mb-12 bg-white p-8 rounded-lg border-2 border-primary">
          <h2 className="text-3xl font-bold text-primary mb-6">Corporate Events & Special Occasions</h2>
          <p className="text-foreground mb-6">
            Beyond birthday parties, we offer customized packages for:
          </p>
          <ul className="space-y-3 text-foreground mb-8">
            <li className="flex items-center gap-2">
              <span className="text-accent font-bold">•</span>
              <span><strong>Corporate Team Building</strong> - Strengthen workplace relationships</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-accent font-bold">•</span>
              <span><strong>Family Reunions</strong> - Multi-generational fun</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-accent font-bold">•</span>
              <span><strong>Fundraiser Nights</strong> - A portion of proceeds donated to your group</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-accent font-bold">•</span>
              <span><strong>League Banquets</strong> - End-of-season celebrations</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-accent font-bold">•</span>
              <span><strong>Custom Buffet Packages</strong> - Tailored to your needs</span>
            </li>
          </ul>
          <p className="text-foreground mb-6">
            We can also arrange catering from Sloc's Grille for off-site events. Contact us to discuss your specific needs.
          </p>
          <Link href="/contact">
            <Button className="bg-primary text-white hover:bg-opacity-90">
              Request Custom Package
            </Button>
          </Link>
        </section>

        {/* Catering */}
        <section className="mb-12 bg-accent/10 p-8 rounded-lg border-2 border-accent">
          <h2 className="text-3xl font-bold text-primary mb-4">Sloc's Grille Catering</h2>
          <p className="text-foreground mb-6">
            Sloc's Grille offers comprehensive catering for events at our bowling center and off-site locations. Choose from a variety of platters, appetizers, and meal options.
          </p>
          <Link href="/food">
            <Button className="bg-primary text-white hover:bg-opacity-90 mr-4">
              View Catering Menu
            </Button>
          </Link>
          <a href="tel:6098820661" className="inline-block bg-accent text-foreground px-8 py-3 rounded font-bold hover:bg-opacity-90 transition">
            Call for Catering Quote
          </a>
        </section>

        {/* CTA */}
        <section className="bg-primary text-white p-12 rounded-lg text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Book Your Party?</h2>
          <p className="text-lg mb-8">
            Contact us today! Remember, a $20 deposit is required to reserve your party time.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="tel:6098820661" className="bg-accent text-foreground px-8 py-3 rounded font-bold hover:bg-opacity-90 transition">
              Call (609) 882-0661
            </a>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/20">
                Get More Info
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
