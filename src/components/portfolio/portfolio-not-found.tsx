import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { SiteHeader } from "@/components/portfolio/site-header";

export function PortfolioNotFound() {
  return (
    <div className="portfolio-site">
      <SiteHeader />
      <main className="not-found-page site-shell">
        <div className="not-found-content">
          <div className="not-found-copy">
            <p className="not-found-code">404, off the route</p>
            <h1 className="not-found-title">
              This page missed
              <br />
              its stop.
            </h1>
            <p className="body-copy">
              That address doesn’t point to a page here. The work index is a good place to pick
              things up.
            </p>
            <Button asChild className="portfolio-button primary-button not-found-action">
              <Link to="/">
                <ArrowLeft aria-hidden="true" /> Back to the portfolio
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
