import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Youtube, ShieldCheck, Truck, RotateCcw, Headphones } from "lucide-react";

const perks = [
  { icon: Truck, title: "Free Delivery", desc: "On orders above ₹499" },
  { icon: RotateCcw, title: "Easy Returns", desc: "7 day return policy" },
  { icon: ShieldCheck, title: "Secure Payments", desc: "100% protected" },
  { icon: Headphones, title: "24/7 Support", desc: "Dedicated assistance" },
];

export default function Footer() {
  return (
    <footer className="mt-20 bg-midnight-900 text-white/80">
      <div className="container-px mx-auto grid grid-cols-2 gap-8 border-b border-white/10 py-10 sm:grid-cols-4">
        {perks.map((p) => (
          <div key={p.title} className="flex items-start gap-3">
            <p.icon className="mt-0.5 shrink-0 text-coral" size={22} />
            <div>
              <p className="text-sm font-semibold text-white">{p.title}</p>
              <p className="text-xs text-white/50">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="container-px mx-auto grid grid-cols-2 gap-8 py-12 md:grid-cols-5">
        <div className="col-span-2">
          <span className="font-display text-2xl font-bold text-white">
            Velora<span className="text-coral">.</span>
          </span>
          <p className="mt-3 max-w-xs text-sm text-white/50">
            Big brands, better prices. Velora brings electronics, fashion, home essentials and
            beauty to your doorstep — with a 3D look before you buy.
          </p>
          <div className="mt-5 flex gap-3">
            {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 transition hover:bg-coral"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <FooterCol
          title="Shop"
          links={[
            { label: "Electronics", to: "/shop?category=Electronics" },
            { label: "Fashion", to: "/shop?category=Fashion" },
            { label: "Home & Kitchen", to: "/shop?category=Home%20%26%20Kitchen" },
            { label: "Beauty", to: "/shop?category=Beauty" },
          ]}
        />
        <FooterCol
          title="Account"
          links={[
            { label: "My Orders", to: "/orders" },
            { label: "Wishlist", to: "/wishlist" },
            { label: "Cart", to: "/cart" },
            { label: "Login", to: "/login" },
          ]}
        />
        <FooterCol
          title="Company"
          links={[
            { label: "About Velora", to: "/" },
            { label: "Careers", to: "/" },
            { label: "Privacy Policy", to: "/" },
            { label: "Terms of Use", to: "/" },
          ]}
        />
      </div>

      <div className="border-t border-white/10 py-5">
        <p className="text-center text-xs text-white/40">
          © {new Date().getFullYear()} Velora Commerce Pvt. Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <p className="mb-3 text-sm font-semibold text-white">{title}</p>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.label}>
            <Link to={l.to} className="text-sm text-white/50 transition hover:text-coral">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
