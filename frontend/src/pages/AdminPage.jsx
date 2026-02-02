import { useRef, useState, useEffect } from "react";
import { BookOpen, Users, RotateCcw, Star } from "lucide-react";
import { Sidebar } from "../components_admin/Sidebar";
import { BooksSection } from "../components_admin/BooksSection";
import { StudentsSection } from "../components_admin/StudentsSection";
import { IssuedSection } from "../components_admin/IssuedSection";
import { FeesSection } from "../components_admin/FeesSection";
import { WishlistSection } from "../components_admin/WishlistSection";

/* ---------------- ROOT ---------------- */
export default function AdminPage() {
  const [active, setActive] = useState(0);
  const refs = useRef([]);

  const labels = [
    { label: "Books Management", icon: BookOpen },
    { label: "Students", icon: Users },
    { label: "Issued / Reserved", icon: RotateCcw },
    { label: "Wishlist", icon: Star },
  ];

  useEffect(() => {
    const el = document.getElementById("scrollArea");
    if (!el) return;

    const onScroll = () => {
      const top = el.scrollTop;
      let cur = 0;
      refs.current.forEach((r, i) => {
        if (r && top >= r.offsetTop - 300) cur = i; // Adjusted offset for better snap detection
      });
      setActive(cur);
    };
    el.addEventListener("scroll", onScroll);
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (index) => {
    refs.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="h-screen flex bg-gray-50 font-sans text-slate-900">
      <Sidebar
        labels={labels}
        active={active}
        onNavigate={scrollToSection}
      />

      {/* CONTENT */}
      <div
        id="scrollArea"
        className="flex-1 h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth"
      >
        <section ref={(el) => (refs.current[0] = el)} className="min-h-screen snap-start p-8 flex flex-col">
          <BooksSection />
        </section>
        <section ref={(el) => (refs.current[1] = el)} className="min-h-screen snap-start p-8 flex flex-col">
          <StudentsSection />
        </section>
        <section ref={(el) => (refs.current[2] = el)} className="min-h-screen snap-start p-8 flex flex-col">
          <IssuedSection />
        </section>
        <section ref={(el) => (refs.current[3] = el)} className="min-h-screen snap-start p-8 flex flex-col">
          <WishlistSection />
        </section>
      </div>
    </div>
  );
}
