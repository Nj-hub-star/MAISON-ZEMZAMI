import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Navbar from '../../src/components/Navbar';
import GrandesSurfacesSection from '../../src/components/GrandesSurfacesSection';
import ProductMagazinePage from '../../src/components/ProductMagazinePage';
import { ZEMZAMI_CATALOG_PRODUCTS } from '../../src/data/catalogProducts';

// Mock WebGL canvas components cleanly so full App routing can be tested functionally in jsdom
vi.mock('../../src/components/LivingBee3D', () => ({
  default: () => <div data-testid="mock-living-bee" />
}));
vi.mock('../../src/components/HeroJar3D', () => ({
  default: () => <div data-testid="mock-hero-jar" />
}));
vi.mock('../../src/components/ZemzamiLineup3D', () => ({
  default: ({ onSelectProduct }) => (
    <button type="button" onClick={() => onSelectProduct?.('thym')}>
      Open Thym 3D
    </button>
  )
}));
vi.mock('../../src/components/OrangeBlossom3D', () => ({
  default: () => <div data-testid="mock-orange-blossom" />
}));
vi.mock('../../src/hooks/useLenisSmoothScroll', () => ({
  useLenisSmoothScroll: () => {}
}));

import App from '../../src/App';

afterEach(() => {
  cleanup();
  window.history.replaceState({}, '', '/');
  vi.clearAllMocks();
});

describe('Functional Tests — Navigation, Supermarkets, Magazine Page & SPA Routing', () => {
  it('renders Navbar with ZEMZAMI WebP logo and accessible mobile menu toggle', async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    const logo = screen.getByAltText('ZEMZAMI — Depuis 1960');
    expect(logo).toHaveAttribute('src', '/assets/zemzami_logo.webp');

    const menuBtn = screen.getByRole('button', { name: /ouvrir le menu/i });
    expect(menuBtn).toHaveAttribute('aria-expanded', 'false');

    await user.click(menuBtn);
    expect(screen.getByRole('button', { name: /fermer le menu/i })).toHaveAttribute(
      'aria-expanded',
      'true'
    );
  });

  it('renders GrandesSurfacesSection with 9 accessible supermarket links inside seamless 2-group marquee', () => {
    const { container } = render(<GrandesSurfacesSection />);
    expect(screen.getByText('Où trouver les produits ZEMZAMI')).toBeInTheDocument();

    // Screen readers see exactly 9 unique supermarkets (2nd seamless loop group is aria-hidden)
    const accessibleLinks = screen.getAllByRole('link');
    expect(accessibleLinks).toHaveLength(9);

    // Total DOM marquee links across both seamless track groups = 18
    const allDomLinks = Array.from(container.querySelectorAll('a'));
    expect(allDomLinks).toHaveLength(18);
    for (const link of allDomLinks) {
      expect(link.getAttribute('href')).toMatch(/^https:\/\/www\.google\.com\/maps\/dir\//);
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });

  it('renders ProductMagazinePage without forbidden elements and auto-scrolls to top on bottom format click', async () => {
    const user = userEvent.setup();
    const onBack = vi.fn();
    const onSelectProduct = vi.fn();
    const thym = ZEMZAMI_CATALOG_PRODUCTS.find((p) => p.id === 'thym');

    render(
      <ProductMagazinePage
        product={thym}
        onBack={onBack}
        onSelectProduct={onSelectProduct}
      />
    );

    // Brand name must be ZEMZAMI (never Maison ZEMZAMI)
    expect(document.body.textContent).not.toMatch(/maison\s+zemzami/i);
    expect(screen.getAllByText(/Miel de Thym/i).length).toBeGreaterThan(0);

    // User-requested removals strictly enforced
    expect(screen.queryByText(/Où trouver ce produit/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Catalogue 2026 \(PDF\)/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/\b0\d\/09\b/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Pot verre\s+—\s+900 g/i)).not.toBeInTheDocument();

    // Clicking a format photo in "Tous les conditionnements" selects it AND scrolls smoothly to top
    window.scrollTo.mockClear();
    const formatBtn = screen.getByRole('button', { name: /Voir le format 250 g/i });
    await user.click(formatBtn);
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });

    // Keyboard navigation works (ArrowRight flips product, Escape returns home)
    await user.keyboard('{ArrowRight}');
    expect(onSelectProduct).toHaveBeenCalledTimes(1);
    await user.keyboard('{Escape}');
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it('navigates from Homepage to /produit/thym and syncs document title + canonical URL dynamically', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(document.title).toContain('ZEMZAMI');
    expect(document.title).not.toMatch(/maison\s+zemzami/i);

    await user.click(screen.getByRole('button', { name: 'Open Thym 3D' }));
    expect(window.location.pathname).toBe('/produit/thym');
    expect(document.title).toContain('Miel de Thym');
    expect(document.title).toContain('ZEMZAMI');
    expect(document.title).not.toMatch(/maison\s+zemzami/i);

    const canonical = document.head.querySelector('link[rel="canonical"]');
    expect(canonical?.getAttribute('href')).toBe('https://maison-zemzami.netlify.app/produit/thym');

    await user.click(screen.getByRole('button', { name: /Retour/i }));
    expect(window.location.pathname).toBe('/');
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://maison-zemzami.netlify.app/'
    );
  });
});
