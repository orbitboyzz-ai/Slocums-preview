import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { MapPin, Phone } from "lucide-react";
import { MapView } from "@/components/Map";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-primary text-white py-8">
        <div className="container mx-auto px-4">
          <Link href="/" className="text-white/80 hover:text-white mb-4 inline-block">
            Back to Home
          </Link>
          <h1 className="text-5xl font-bold mb-2">Contact & Directions</h1>
          <p className="text-xl text-white/90">Visit Us in Ewing, New Jersey</p>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Contact Info */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Bowling Center */}
          <Card className="p-8 border-2 border-accent">
            <h2 className="text-2xl font-bold text-primary mb-6">Bowling Center</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="text-accent flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-bold text-foreground">1675 Pennington Road</p>
                  <p className="text-foreground">Ewing, NJ 08618</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="text-accent flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-bold text-foreground">Phone</p>
                  <a href="tel:6098820661" className="text-primary hover:underline">(609) 882-0661</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="text-accent flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-bold text-foreground">Fax</p>
                  <p className="text-foreground">(609) 771-0063</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Sloc's Grille */}
          <Card className="p-8 border-2 border-accent">
            <h2 className="text-2xl font-bold text-primary mb-6">Sloc's Bar & Grille</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="text-accent flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-bold text-foreground">1677 Pennington Road</p>
                  <p className="text-foreground">Ewing, NJ 08618</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="text-accent flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-bold text-foreground">Phone</p>
                  <a href="tel:6098771026" className="text-primary hover:underline">(609) 771-0026</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="text-accent flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-bold text-foreground">Fax</p>
                  <p className="text-foreground">(609) 771-0063</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Hours */}
          <Card className="p-8 border-2 border-accent">
            <h2 className="text-2xl font-bold text-primary mb-6">Hours</h2>
            <div className="space-y-3 text-sm font-mono">
              <div>
                <p className="font-bold text-primary">Monday</p>
                <p className="text-foreground">4:00 PM - 11:00 PM</p>
              </div>
              <div>
                <p className="font-bold text-primary">Tuesday - Friday</p>
                <p className="text-foreground">10:00 AM - 12:00 AM</p>
              </div>
              <div>
                <p className="font-bold text-primary">Saturday</p>
                <p className="text-foreground">12:00 PM - 5:00 PM</p>
              </div>
              <div>
                <p className="font-bold text-primary">Sunday</p>
                <p className="text-foreground">12:00 PM - 5:00 PM</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-4 italic">
              Call to confirm hours
            </p>
          </Card>
        </div>

        {/* Directions */}
        <section className="mb-12 bg-white p-8 rounded-lg border-2 border-primary">
          <h2 className="text-3xl font-bold text-primary mb-6">Directions</h2>
          
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-primary mb-3">From Route 1, North of Trenton</h3>
              <ol className="space-y-2 text-foreground list-decimal list-inside">
                <li>Take Route 1 South and get on I-295</li>
                <li>Take Princeton Ave. South or Brunswick Ave.</li>
                <li>Go to North Olden Avenue</li>
                <li>Make a right turn onto N. Olden and continue to Pennington Road</li>
                <li>Look for Amoco Gas Station, 7-11, and Pete's Steakhouse</li>
                <li>Make a right onto Pennington Road and continue until you see our sign</li>
                <li>Parking lot entrance is in front of the sign</li>
              </ol>
            </div>

            <div>
              <h3 className="text-xl font-bold text-primary mb-3">From Route 1, South of Trenton</h3>
              <ol className="space-y-2 text-foreground list-decimal list-inside">
                <li>Get on Route 1 going North</li>
                <li>Stay in left hand lane until you see a sign for Olden Ave.</li>
                <li>Take the Olden Ave. exit</li>
                <li>Make a left onto North Olden Avenue</li>
                <li>Continue until you reach Pennington Road</li>
                <li>Follow directions above from step 5</li>
              </ol>
            </div>

            <div>
              <h3 className="text-xl font-bold text-primary mb-3">From I-295 North</h3>
              <ol className="space-y-2 text-foreground list-decimal list-inside">
                <li>Take Exit 72 (Route 31) - Ewing/Pennington</li>
                <li>Stay to the left after taking the exit</li>
                <li>Make a left at the exit traffic light onto Route 31 South</li>
                <li>Stay on Route 31 until you see our sign on the right</li>
                <li>Parking lot entrance is right after the sign</li>
              </ol>
            </div>

            <div>
              <h3 className="text-xl font-bold text-primary mb-3">From I-295 South</h3>
              <ol className="space-y-2 text-foreground list-decimal list-inside">
                <li>Take Exit 72 - Route 31 South, Ewing</li>
                <li>Stay on Route 31 until you see our sign</li>
              </ol>
            </div>
          </div>
        </section>

        {/* Parking & Accessibility */}
        <section className="mb-12">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8 border-2 border-accent">
              <h3 className="text-2xl font-bold text-primary mb-4">Parking</h3>
              <p className="text-foreground mb-4">
                We have ample parking available in our lot. Entrance is in front of our sign on Pennington Road.
              </p>
              <p className="text-foreground">
                A fire station and strip mall are located across the street from us.
              </p>
            </Card>

            <Card className="p-8 border-2 border-accent">
              <h3 className="text-2xl font-bold text-primary mb-4">Accessibility</h3>
              <p className="text-foreground mb-4">
                We are committed to providing an accessible experience for all our guests.
              </p>
              <p className="text-foreground">
                If you have specific accessibility needs, please call us at (609) 882-0661.
              </p>
            </Card>
          </div>
        </section>

        {/* Map */}
        <section className="mb-12 bg-muted p-8 rounded-lg border-2 border-accent">
          <h2 className="text-2xl font-bold text-primary mb-4">Map & Location</h2>
          <div className="rounded-lg overflow-hidden border-2 border-primary mb-6">
            <MapView 
              initialCenter={{ lat: 40.2558, lng: -74.7877 }} 
              initialZoom={15}
              onMapReady={(map) => {
                new window.google!.maps.marker.AdvancedMarkerElement({
                  map,
                  position: { lat: 40.2558, lng: -74.7877 },
                  title: "Slocum's Bowling Center",
                });
              }}
            />
          </div>
          <p className="text-foreground mb-4">
            Visit us at 1675 Pennington Road, Ewing, NJ 08618.
          </p>
          <a 
            href="https://www.google.com/maps/search/1675+Pennington+Road,+Ewing,+NJ+08618" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block bg-primary text-white px-8 py-3 rounded font-bold hover:bg-opacity-90 transition"
          >
            Get Directions on Google Maps
          </a>
        </section>

        {/* CTA */}
        <section className="bg-primary text-white p-12 rounded-lg text-center">
          <h2 className="text-3xl font-bold mb-4">We are Ready to See You!</h2>
          <p className="text-lg mb-8">
            Have questions? Give us a call or visit us in person.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="tel:6098820661" className="bg-accent text-foreground px-8 py-3 rounded font-bold hover:bg-opacity-90 transition">
              Call (609) 882-0661
            </a>
            <Link href="/bowling">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/20">
                View Hours & Pricing
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
