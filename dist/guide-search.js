const commonWords = new Set('a an the of to do how can i my it is and or has have was with for this that what in on out very when been there be after keeps only while not'.split(' '))
const aliases = {
  bike: 'bicycle', bikes: 'bicycle', tyre: 'tire', tyres: 'tire',
  faucet: 'tap', faucets: 'tap', squeaking: 'squeak', squeaky: 'squeak',
  zip: 'zipper', trousers: 'pants', lube: 'lubricate', noisy: 'noise',
  keycaps: 'keycap', skates: 'feet', earbuds: 'earphones',
  dripping: 'leak', leaky: 'leak', drips: 'leak', patching: 'patch'
}
function terms(value) {
  return [...new Set(value.toLowerCase().normalize('NFKD').match(/[a-z0-9]+/g) || [])]
    .filter(word => !commonWords.has(word))
    .map(word => aliases[word] || word)
}

export function buildGuideSearch(guides) {
  const index = guides.map(guide => ({
    guide,
    title: new Set(terms(guide.title)),
    summary: new Set(terms([guide.summary, guide.category, guide.action].join(' '))),
    detail: new Set(terms([guide.intro, ...guide.parts, ...guide.tools, ...guide.steps.flat()].join(' ')))
  }))
  return (query, { partial = false } = {}) => {
    const words = terms(query)
    if (!words.length) return partial ? [] : guides
    return index.map(({ guide, title, summary, detail }) => {
      const weights = words.map(word => title.has(word) ? 6 : summary.has(word) ? 3 : detail.has(word) ? 1 : 0)
      const score = weights.reduce((a, b) => a + b, 0)
      return { guide, score, match: partial ? score >= 6 && weights.some(weight => weight >= 3) : weights.every(Boolean) }
    }).filter(result => result.match)
      .sort((a, b) => b.score - a.score || Number(b.guide.featured) - Number(a.guide.featured))
      .map(result => result.guide)
  }
}

