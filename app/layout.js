import "./globals.css";
import { ThemeToggle } from "./components/ThemeToggle";
import { getDictionary } from "../lib/i18n";

export const metadata = {
    title: "Mini-ERP PEPPOL",
    description: "Mini-ERP libre pour facturation PEPPOL et non-PEPPOL",
};

export default function RootLayout({ children }) {
    const dict = getDictionary("fr");

    return (
        <html lang="fr">
            <body>
                <div className="shell">
                    <header className="topbar">
                        <div className="brand">
                            <span className="brand-title">{dict.heroTitle}</span>
                            <span className="brand-subtitle">{dict.heroSubtitle}</span>
                        </div>
                        <div className="topbar-actions">
                            <ThemeToggle />
                        </div>
                    </header>
                    {children}
                </div>
            </body>
        </html>
    );
}
