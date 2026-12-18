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
      <a class="numzyra-rel-card" href="${item.canonicalPath}">
        <div class="numzyra-rel-title">${escHtml(item.name)}</div>
      </a>`
    )
    .join('');

  return `
    <section class="numzyra-related-strip" aria-label="Related calculators">
      <div class="numzyra-related-head">
        <h2 class="numzyra-related-heading">Related calculators</h2>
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
      faq => `
      <details class="numzyra-faq-item">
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
        <h2>How it works</h2>
        <p>${escHtml(entry.formulaExplanation)}</p>
        <div class="numzyra-formula-box">
          <div class="numzyra-formula-name">${escHtml(entry.formulaName)}</div>
          <code class="numzyra-formula-code">${escHtml(entry.formulaExpr)}</code>
        </div>
        <div class="numzyra-example-box">
          <h3>Example</h3> ${escHtml(entry.example)}
        </div>
      </article>

      <article class="numzyra-guide-card">
        <h2>Frequently asked questions</h2>
        <div class="numzyra-faq-list">
          ${faqsHtml}
        </div>
      </article>

    </section>
  `;
}
