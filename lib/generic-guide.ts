import { getCalcSeoEntry, getRelatedCalcEntries, CalcSeoEntry } from './seo-catalog';

function escHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function getRelatedStripHtml(calcId: string, category: string): string {
  const related: CalcSeoEntry[] = getRelatedCalcEntries(calcId, category);
  if (!related.length) return '';

  const cardsHtml = related
    .map(
      (item) => `
      <a class="numzyra-rel-card" href="${item.canonicalPath}" onclick="if(window.AppRouter){window.AppRouter.navigate('${item.canonicalPath}');return false;}">
        <div class="numzyra-rel-top">
          <span class="numzyra-rel-cat">${escHtml(item.categoryLabel)}</span>
          <span class="numzyra-rel-arrow" aria-hidden="true">&rarr;</span>
        </div>
        <div class="numzyra-rel-title">${escHtml(item.name)}</div>
      </a>`
    )
    .join('');

  return `
    <section class="numzyra-related-strip" aria-label="Related Calculators">
      <div class="numzyra-related-head">
        <h2 class="numzyra-related-heading">Related Calculators</h2>
        <span class="numzyra-related-sub">Explore companion tools on Numzyra</span>
      </div>
      <div class="numzyra-related-grid">
        ${cardsHtml}
      </div>
    </section>
  `;
}

export function getUniversalCalcGuideHtml(calcId: string): string {
  const entry = getCalcSeoEntry(calcId);
  if (!entry) return '';

  const relatedStrip = getRelatedStripHtml(entry.id, entry.cat);
  const faqsHtml = entry.faqs
    .map(
      (faq, idx) => `
      <details class="numzyra-faq-item"${idx === 0 ? ' open' : ''}>
        <summary>
          <span>${escHtml(faq.q)}</span>
          <span class="numzyra-faq-chevron" aria-hidden="true">&#9662;</span>
        </summary>
        <div class="numzyra-faq-answer">
          ${escHtml(faq.a)}
        </div>
      </details>`
    )
    .join('');

  return `
    ${relatedStrip}
    <section class="numzyra-universal-guide" aria-label="${escHtml(entry.name)} Formulas, Worked Example and FAQ">
      <article class="numzyra-guide-card">
        <h2>${escHtml(entry.name)} Formula &amp; Worked Example</h2>
        <p>${escHtml(entry.formulaExplanation)}</p>
        <div class="numzyra-formula-box">
          <div class="numzyra-formula-name">${escHtml(entry.formulaName)}</div>
          <code class="numzyra-formula-code">${escHtml(entry.formulaExpr)}</code>
        </div>
        <div class="numzyra-example-box">
          <strong>Worked Example:</strong> ${escHtml(entry.example)}
        </div>
      </article>

      <article class="numzyra-guide-card">
        <h2>Frequently Asked Questions (FAQ)</h2>
        <div class="numzyra-faq-list">
          ${faqsHtml}
        </div>
      </article>

      <div class="numzyra-privacy-strip">
        <span class="numzyra-privacy-badge">100% Client-Side</span>
        <span>All calculations execute instantaneously inside your browser with zero server uploads.</span>
      </div>
    </section>
  `;
}
