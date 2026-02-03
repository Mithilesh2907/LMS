import { BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useChat } from "../context/ChatContext";

const Navbar = () => {
  const navigate = useNavigate();
  const { toggleChat } = useChat();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-start gap-96 h-16">
          {/* Logo */}
          <div className="flex items-center gap-4 group cursor-pointer" onClick={() => navigate("/home")}>
            <div className="p-3 bg-primary rounded-lg transition-smooth group-hover:shadow-glow">
              <BookOpen className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-heading text-xl font-bold">SmartLibrary AI</span>
          </div>

          {/* Navigation Links */}
          <div className="font-bold gap-16 justify-self-auto flex items-center">
            <button
              onClick={() => navigate("/home")}
              className="text-foreground hover:text-primary transition-smooth"
            >
              Home
            </button>
            <button
              onClick={() => navigate("/search")}
              className="text-foreground hover:text-primary transition-smooth">
              Search
            </button>
            <button
              onClick={toggleChat}
              className="text-foreground hover:text-primary transition-smooth"
            >
              Recommendations
            </button>

            <button
              onClick={() => navigate("/profile")}
              className="text-foreground hover:text-primary transition-smooth">
              Profile
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

