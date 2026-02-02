import { getDictionary } from "../lib/i18n";

export default function HomePage() {
    const dict = getDictionary("fr");

    return (
        <main className="page">
            <header className="hero">
                <h1>{dict.heroTitle}</h1>
                <p>{dict.heroText}</p>
            </header>
            <section className="grid">
                <article>
                    <h2>Clients & Produits</h2>
                    <p>Gérez vos clients, articles et services, base du mini-ERP.</p>
                </article>
                <article>
                    <h2>Facturation</h2>
                    <p>Créez des factures standard, avec totaux et TVA cohérents.</p>
                </article>
                <article>
                    <h2>Exports PEPPOL & non-PEPPOL</h2>
                    <p>Prévu pour générer UBL 2.1 PEPPOL et JSON/XML/PDF internes.</p>
                </article>
            </section>
        </main>
    );
}
