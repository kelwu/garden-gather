import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t bg-white py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:grid-cols-3">
        <div>
          <span className="font-serif text-lg font-bold italic text-primary">GardenGather</span>
          <p className="mt-2 text-sm text-muted-foreground">
            Connecting gardeners and florists to create a sustainable marketplace for plants,
            flowers, and greenery.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Quick Links</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-foreground">Home</Link></li>
            <li><Link to="/listings" className="hover:text-foreground">Browse Listings</Link></li>
            <li><Link to="/login?mode=signup" className="hover:text-foreground">Sign Up</Link></li>
            <li><Link to="/listings?role=florist" className="hover:text-foreground">For Florists</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Support</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/faq" className="hover:text-foreground">FAQ</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">Contact Us</Link></li>
            <li><Link to="/terms" className="hover:text-foreground">Terms of Service</Link></li>
            <li><Link to="/privacy" className="hover:text-foreground">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
