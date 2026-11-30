export function initAiGuide({ escapeHtml: text, findGuides, editDraft }) {
  const $ = id => document.getElementById(id)
  const form = $('ai-form')
  const status = $('ai-status')
  const result = $('ai-result')
  const submit = $('ai-submit')
  const mode = $('ai-mode')
  const privacy = $('ai-privacy')
  const item = $('ai-item')
  const problem = $('ai-problem')
  let availability
  let activeDraft

  const examples = {
    chain: ['Bicycle chain', 'The chain makes noise and feels dry when I pedal.'],
    zipper: ['Jacket zipper', 'The pull tab broke off. The teeth still close.'],
    faucet: ['Faucet aerator', 'The stream comes out unevenly and the screen looks clogged.']
  }
  const list = values => '<ul>' + values.map(value => '<li>' + text(value) + '</li>').join('') + '</ul>'

  function open() {
    if (!availability) {
      availability = fetch('/api/guides/status', { cache: 'no-store' })
        .then(response => response.ok ? response.json() : { configured: false })
        .catch(() => ({ configured: false }))
        .then(({ configured }) => {
          mode.textContent = configured ? 'Gemini available' : 'Guide library mode'
          submit.textContent = configured ? 'Draft a repair guide' : 'Find matching guides'
          privacy.textContent = configured
            ? 'Your repair details are sent to Gemini when you request a draft.'
            : 'Search runs in this browser. AI drafting is unavailable.'
          return Boolean(configured)
        })
    }
    return availability
  }

  function researchLinks(details) {
    const product = (details.item + ' ' + details.model).trim()
    const query = (product + ' ' + details.problem).slice(0, 180)
    return '<div class="ai-searches"><strong>Keep researching</strong><div>' +
      '<a href="https://www.ifixit.com/Search?query=' + encodeURIComponent(query) + '" target="_blank" rel="noopener noreferrer">Search iFixit</a>' +
      '<a href="https://www.youtube.com/results?search_query=' + encodeURIComponent(product + ' repair') + '" target="_blank" rel="noopener noreferrer">Find repair videos</a>' +
      '<a href="#parts-tools">Ask about spare parts</a></div></div>'
  }

  function relatedMarkup(matches) {
    if (!matches.length) return '<p>No close match in the library. Try the exact model number or one of the search links.</p>'
    return '<ul class="assistant-match-list">' + matches.map(guide =>
      '<li><a href="#guide/' + encodeURIComponent(guide.id) + '">' + text(guide.title) + '</a>' +
      '<p>' + text(guide.summary) + ' · ' + guide.minutes + ' min</p></li>'
    ).join('') + '</ul>'
  }

  function showResult(markup) {
    $('ai-welcome').hidden = true
    result.hidden = false
    result.innerHTML = markup
    $('ai-result-title').focus()
  }

  function showMatches(matches, details) {
    activeDraft = undefined
    showResult('<div class="ai-result-panel"><h2 id="ai-result-title" tabindex="-1">Library matches</h2>' +
      relatedMarkup(matches) + '</div>' + researchLinks(details))
  }

  function showDraft(guide, details, matches) {
    activeDraft = {
      title: guide.title, summary: guide.overview.slice(0, 500), safety: guide.safety,
      tools: guide.tools, parts: guide.parts, steps: guide.steps.map(step => step.detail),
      stepTitles: guide.steps.map(step => step.title), category: matches[0]?.category || 'Other'
    }
    showResult(
      '<div class="ai-result-head"><span class="ai-draft-label">AI draft from Gemini</span><h2 id="ai-result-title" tabindex="-1">' +
      text(guide.title) + '</h2><p>' + text(guide.overview) + '</p><button class="button button-primary" type="button" id="ai-edit">Edit in My Guides</button></div>' +
      '<div class="ai-warning"><strong>Check before you start</strong><p>' + text(guide.safety) + '</p></div>' +
      '<div class="ai-result-grid"><section class="ai-result-panel"><h3>First checks</h3>' + list(guide.firstChecks) +
      '<h3>Tools</h3>' + list(guide.tools) + '</section></div>' +
      '<section class="ai-result-panel"><h3>Suggested steps</h3><ol class="ai-steps">' + guide.steps.map((step, index) =>
        '<li><span>' + (index + 1) + '</span><div><strong>' + text(step.title) + '</strong><p>' + text(step.detail) + '</p></div></li>'
      ).join('') + '</ol></section>' +
      '<div class="ai-result-grid"><section class="ai-result-panel"><h3>Possible parts</h3>' + list(guide.parts) +
      '<h3>Check the result</h3>' + list(guide.verification) + '<h3>When to get help</h3><p>' + text(guide.escalation) + '</p></section>' +
      (matches.length ? '<section class="ai-result-panel"><h3>Related guides</h3>' + relatedMarkup(matches) + '</section>' : '') +
      '</div>' + researchLinks(details)
    )
  }

  form.addEventListener('submit', async event => {
    event.preventDefault()
    if (!form.reportValidity() || submit.disabled) return
    submit.disabled = true
    const details = Object.fromEntries(new FormData(form).entries())
    const matches = findGuides([details.item, details.model, details.problem].join(' '), { partial: true }).slice(0, 4)
    const configured = await open()
    if (!configured) {
      showMatches(matches, details)
      status.textContent = matches.length ? 'Showing repair guides from the library.' : 'Search complete.'
      submit.disabled = false
      return
    }
    submit.textContent = 'Drafting…'
    status.textContent = 'Checking the fault and preparing a draft.'
    try {
      const response = await fetch('/api/guides', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify(details), signal: AbortSignal.timeout(30_000)
      })
      const payload = await response.json()
      if (!response.ok) throw new Error(payload.message || 'The draft could not be made.')
      showDraft(payload.guide, details, matches)
      status.textContent = 'Draft ready. Compare it with the instructions for your exact model.'
    } catch (error) {
      showMatches(matches, details)
      status.textContent = error.message || 'AI drafting is unavailable. Showing library results.'
    } finally {
      submit.disabled = false
      submit.textContent = 'Draft a repair guide'
    }
  })

  form.addEventListener('click', event => {
    const example = examples[event.target.closest('[data-ai-example]')?.dataset.aiExample]
    if (!example) return
    item.value = example[0]
    $('ai-model').value = ''
    problem.value = example[1]
    problem.focus()
  })
  result.addEventListener('click', event => {
    if (event.target.id === 'ai-edit' && activeDraft) editDraft(activeDraft)
  })
  $('generate-guide').addEventListener('click', () => {
    item.value = ''
    problem.value = $('header-query').value.trim()
  })

  return { open }
}
