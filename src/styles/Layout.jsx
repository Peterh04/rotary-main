import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import ScrollProgress from "../ScrollProgress/ScrollProgress";
import Header from "../Header/Header";
import CtaBanner from "../CtaBanner/CtaBanner";
import Footer from "../Footer/Footer";
import { cta } from "../../data/siteData";
import "./Layout.css";

/** Wraps every page: progress bar, header, page content, call to action and footer. */
export default function Layout() {
  const { pathname } = useLocation();

  // Start each new page at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollProgress />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      {/* The banner links to /get-involved, so it is hidden on that page. */}
      {pathname !== cta.button.to && <CtaBanner {...cta} />}
      <Footer />
    </>
  );
}
