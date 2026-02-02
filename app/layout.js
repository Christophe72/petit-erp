import "./globals.css";
import { ThemeToggle } from "./components/ThemeToggle";

export const metadata = {
    title: "Mini-ERP PEPPOL",
    description: "Mini-ERP libre pour facturation PEPPOL et non-PEPPOL",
};

export default function RootLayout({ children }) {
    return (
        <html lang="fr">
            <body>
                <div className="shell">
                    <header className="topbar">
                        <div className="brand">
                            <span className="brand-title">Mini-ERP PEPPOL</span>
                            <span className="brand-subtitle">Facturation libre, PEPPOL & non-PEPPOL</span>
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
