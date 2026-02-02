export default function HomePage() {
    return (
        <main className="page">
            <header className="hero">
                <h1>Mini-ERP PEPPOL</h1>
                <p>
                    Application libre (GNU GPL) pour créer et gérer vos factures,
                    avec export PEPPOL BIS Billing 3.0 et formats classiques.
                </p>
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
