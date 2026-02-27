import { useState } from "react";
import StudentsLogo from "./StudentLogo";
import ThemeToggle from "../components/ThemeToggle.jsx";
import AuthModal from "./Modal/AuthModal.jsx";
import { Menu, X } from "lucide-react";

export default function Navbar({ dark, setDark }) {
  const [open,      setOpen]      = useState(false);  
  const [authOpen,  setAuthOpen]  = useState(false);  
  const [authMode,  setAuthMode]  = useState("login");

  function openAuth(mode) {
    setAuthMode(mode);
    setAuthOpen(true);
    setOpen(false); 
  }

  return (
    <div className={dark ? "dark" : ""} style={{ width: "100%" }}>
      <style>{`
        .nb-header { padding: 0 48px; width: 100%; box-sizing: border-box; }
        @media (max-width: 1023px) { .nb-header { padding: 0 32px; } }
        @media (max-width: 767px)  { .nb-header { padding: 0 16px; } }

        .nb-login { display: none; }
        @media (min-width: 1024px) { .nb-login { display: inline-flex; } }

        .nb-hamburger { display: none; }
        @media (max-width: 767px) { .nb-hamburger { display: flex; } }

        .nb-right { display: none; }
        @media (min-width: 768px) { .nb-right { display: flex; } }

        .nb-drawer {
          max-height: 0; overflow: hidden; opacity: 0;
          transition: max-height 0.38s cubic-bezier(.4,0,.2,1), opacity 0.28s ease;
        }
        .nb-drawer.open { max-height: 420px; opacity: 1; }

        .nb-auth-btn {
          transition: all 0.2s cubic-bezier(.34,1.56,.64,1);
        }
        .nb-auth-btn:hover { opacity: 0.88; transform: scale(1.04); }
        .nb-auth-btn:active { transform: scale(0.97); }
      `}</style>

      <div className="bg-white dark:bg-gray-950 transition-colors duration-300" style={{ width:"100%" }}>

        <header
          className="nb-header sticky top-0 z-50 flex items-center justify-between border-b border-gray-200 dark:border-gray-700 transition-colors duration-300"
          style={{
            height: 76,
            width: "100%",
            boxSizing: "border-box",
            backgroundColor: dark ? "rgba(17,24,39,0.92)" : "rgba(255,255,255,0.92)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            boxShadow: "0px 7px 29px rgba(100,100,111,0.20)",
            overflow: "visible",
          }}
        >
          {/* LEFT */}
          <div className="flex items-center gap-8" style={{ overflow:"visible" }}>
            <StudentsLogo size={44} />
            <div className="hidden sm:block relative pb-1.5">
              <span className="text-purple-600 font-semibold text-sm cursor-pointer hover:text-purple-700 transition-colors">
                Course
              </span>
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-purple-600 rounded-full" />
            </div>
          </div>

          
          <div className="nb-right items-center gap-4 lg:gap-8">

            
            <button
              type="button"
              className="nb-login nb-auth-btn items-center text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
              onClick={() => openAuth("login")}
              style={{ background:"none", border:"none", cursor:"pointer" }}
            >
              Login
            </button>

            
            <button
              type="button"
              className="nb-auth-btn px-5 py-2.5 rounded-full text-white font-semibold text-sm shadow-md whitespace-nowrap"
              style={{ background:"linear-gradient(90deg,#7c3aed,#ec4899)", border:"none", cursor:"pointer" }}
              onClick={() => openAuth("signup")}
            >
              Register for free
            </button>

            <ThemeToggle dark={dark} onToggle={() => setDark(d => !d)} />
          </div>

          
          <div className="nb-hamburger items-center gap-2">
            <button
              type="button"
              onClick={() => setDark(d => !d)}
              aria-label="Toggle theme"
              style={{ width:36, height:36, borderRadius:"50%", border:"none", background: dark?"rgba(255,255,255,0.1)":"#ede9fe", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", flexShrink:0 }}
            >
              {dark
                ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2.5"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
                : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2.5"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>
              }
            </button>
            <button
              type="button"
              onClick={() => setOpen(o => !o)}
              style={{ width:36, height:36, borderRadius:10, border:"none", background: open?"#ede9fe":"transparent", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", transition:"background 0.2s ease", color: dark?"#e5e7eb":"#374151" }}
            >
              {open ? <X size={22} color={dark?"#a78bfa":"#7c3aed"}/> : <Menu size={22}/>}
            </button>
          </div>
        </header>

        
        <div
          className={`nb-drawer ${open ? "open" : ""}`}
          style={{
            background: dark?"rgba(15,10,30,0.97)":"rgba(255,255,255,0.98)",
            backdropFilter:"blur(16px)",
            borderBottom:`1px solid ${dark?"rgba(139,92,246,0.18)":"#ede9fe"}`,
            boxShadow: open?"0 10px 30px rgba(0,0,0,0.1)":"none",
          }}
        >
          <div style={{ padding:"12px 20px 20px", display:"flex", flexDirection:"column", gap:2 }}>
            <div style={{ padding:"12px 6px", borderBottom:`1px solid ${dark?"rgba(255,255,255,0.06)":"#f3f4f6"}` }}>
              <span style={{ color:"#7c3aed", fontWeight:700, fontSize:14, fontFamily:"'Nunito',sans-serif" }}>Course</span>
            </div>
            <button
              type="button"
              onClick={() => openAuth("login")}
              style={{ textAlign:"left", background:"none", border:"none", padding:"12px 6px", fontSize:14, fontWeight:600, cursor:"pointer", fontFamily:"'Nunito',sans-serif", color: dark?"#d1d5db":"#374151", borderBottom:`1px solid ${dark?"rgba(255,255,255,0.06)":"#f3f4f6"}` }}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => openAuth("signup")}
              style={{ marginTop:10, padding:"13px 0", borderRadius:30, border:"none", background:"linear-gradient(90deg,#7c3aed,#ec4899)", color:"white", fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"'Nunito',sans-serif", boxShadow:"0 4px 18px rgba(124,58,237,0.35)" }}
            >
              Register for free
            </button>
          </div>
        </div>
      </div>

      
      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        initialMode={authMode}
        dark={dark}
      />
    </div>
  );
}