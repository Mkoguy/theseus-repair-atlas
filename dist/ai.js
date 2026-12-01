import { prepareGuidePhoto } from './guide-photos.js?v=photo'
import { readDraft, writeDraft } from './browser-drafts.js'
import { initRepairCoach } from './repair-coach.js'

export function initAiGuide({ escapeHtml: text, findGuides, editDraft }) {
  const $ = id => document.getElementById(id)
  const form = $('ai-form')
  const status = $('ai-status')
  const result = $('ai-result')
  const submit = $('ai-submit')
  const privacy = $('ai-privacy')
  const photo = $('ai-photo')
  const photoStatus = $('ai-photo-status')
  const preview = $('ai-photo-preview')
  const previewImage = $('ai-photo-image')
  const problem = $('ai-problem')
  const coach = initRepairCoach()
  const coachGuides = new Map()
  const savedProblem = readDraft('assistant-description')
  if (typeof savedProblem === 'string') problem.value = savedProblem
  problem.addEventListener('input', () => writeDraft('assistant-description', problem.value))
  let availability
  let activeDraft
  let preparedPhoto
  let previewUrl
  let photoRevision = 0
  let processing = false
  let submitting = false
  let configured = false

  function updateSubmit() {
    submit.disabled = processing || submitting
    submit.textContent = submitting ? 'Analyzing…' : configured ? 'Analyze repair' : 'Find related guides'
  }

  function resetPhoto() {
    preparedPhoto = undefined
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    previewUrl = undefined
    previewImage.removeAttribute('src')
    photo.setCustomValidity('')
    preview.hidden = true
  }

  photo.addEventListener('change', async () => {
    const revision = ++photoRevision
    resetPhoto()
    photoStatus.textContent = ''
    const file = photo.files[0]
    if (!file) return
    processing = true
    updateSubmit()
    photoStatus.textContent = 'Preparing photo…'
    try {
      const { blob } = await prepareGuidePhoto(file, { side: 1200, type: 'image/jpeg', quality: 0.78 })
      if (revision !== photoRevision) return
      if (blob.size > 675_000) throw new Error('Choose a smaller photo or crop it closer to the damage.')
      preparedPhoto = blob
      previewUrl = URL.createObjectURL(blob)
      previewImage.src = previewUrl
      preview.hidden = false
      photoStatus.textContent = 'Photo ready.'
    } catch (error) {
      if (revision !== photoRevision) return
      photo.value = ''
      photoStatus.textContent = error.name === 'Error' ? error.message : 'This photo could not be opened. Try a JPEG or PNG.'
    } finally {
      if (revision === photoRevision) {
        processing = false
        updateSubmit()
      }
    }
  })

  $('ai-photo-remove').addEventListener('click', () => {
    ++photoRevision
    processing = false
    resetPhoto()
    photo.value = ''
    photoStatus.textContent = 'Photo removed.'
    updateSubmit()
    photo.focus()
  })

  function encodePhoto(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve({ mimeType: blob.type, data: reader.result.split(',')[1] })
      reader.onerror = () => reject(new Error('This photo could not be opened. Please choose it again.'))
      reader.readAsDataURL(blob)
    })
  }

  async function requestAnalysis(description, attachment, followUp) {
    const response = await fetch('/api/guides', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ description, photo: await encodePhoto(attachment), ...followUp }),
      signal: AbortSignal.timeout(30_000)
    })
    const payload = await response.json()
    if (!response.ok) throw new Error(payload.message || 'The repair assistant is unavailable.')
    return payload
  }

  const list = values => '<ul>' + values.map(value => '<li>' + text(value) + '</li>').join('') + '</ul>'

  function open() {
    if (!availability) {
      availability = fetch('/api/guides/status', { cache: 'no-store' })
        .then(response => response.ok ? response.json() : { configured: false })
        .catch(() => ({ configured: false }))
        .then(settings => {
          configured = Boolean(settings.configured)
          photo.required = configured
          privacy.textContent = configured
            ? 'Your photo and description go to Google Gemini when you select Analyze repair.'
            : 'Photo analysis is unavailable. You can search guides with your description.'
          updateSubmit()
          return configured
        })
    }
    return availability
  }

  function researchLinks(description) {
    return '<div class="ai-searches"><strong>More repair resources</strong><div>' +
      '<a href="https://www.ifixit.com/Search?query=' + encodeURIComponent(description) + '" target="_blank" rel="noopener noreferrer">Search iFixit</a>' +
      '<a href="#parts-tools">Find spare parts</a></div></div>'
  }

  function relatedMarkup(matches) {
    if (!matches.length) return '<p>No close match in the library. Try the exact model number or one of the search links.</p>'
    for (const guide of matches) coachGuides.set(guide.id, guide)
    return '<ul class="assistant-match-list">' + matches.map(guide =>
      '<li><a href="#guide/' + encodeURIComponent(guide.id) + '">' + text(guide.title) + '</a>' +
      '<p>' + text(guide.summary) + ' · ' + guide.minutes + ' min</p>' +
      '<button class="button button-secondary" type="button" data-coach-guide="' + text(guide.id) + '">Follow steps with the parrot</button></li>'
    ).join('') + '</ul>'
  }

  function showResult(markup) {
    result.hidden = false
    result.innerHTML = markup
    $('ai-result-title').focus()
  }

  function showMatches(matches, details) {
    activeDraft = undefined
    coachGuides.clear()
    showResult('<div class="ai-result-panel"><h2 id="ai-result-title" tabindex="-1">Library matches</h2>' +
      relatedMarkup(matches) + '</div>' + researchLinks(details))
  }

  function showDraft(guide, details, matches, attachment) {
    coachGuides.clear()
    activeDraft = {
      title: guide.title, summary: guide.overview.slice(0, 500), safety: guide.safety,
      tools: guide.tools, parts: guide.parts, steps: guide.steps.map(step => step.detail),
      stepTitles: guide.steps.map(step => step.title), category: matches[0]?.category || 'Other'
    }
    showResult(
      '<div class="ai-result-head"><span class="ai-draft-label">Photo analysis by Gemini</span><h2 id="ai-result-title" tabindex="-1">' +
      text(guide.title) + '</h2><p>' + text(guide.overview) + '</p><button class="button button-primary" type="button" id="ai-edit">Edit in My Guides</button></div>' +
      '<section class="ai-result-panel"><h3>What’s visible</h3>' + list(guide.observations) +
      '<h3>What’s uncertain</h3><p>' + text(guide.uncertainty) + '</p></section>' +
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
    coach.start(guide, async (question, step) => {
      const payload = await requestAnalysis(details, attachment, { question, step: step?.detail })
      return payload.answer
    })
  }

  form.addEventListener('submit', async event => {
    event.preventDefault()
    const description = problem.value.trim()
    if (processing || submitting || !form.reportValidity()) return
    if (description.length < 8) {
      status.textContent = 'Describe the item and what went wrong.'
      problem.focus()
      return
    }
    if (!await open()) {
      showMatches(findGuides(description, { partial: true }).slice(0, 4), description)
      status.textContent = 'Showing guide suggestions based on your description.'
      return
    }
    if (!preparedPhoto) {
      photoStatus.textContent = 'Choose a photo so Gemini can see the problem.'
      photo.focus()
      return
    }
    const attachment = preparedPhoto
    const matches = findGuides(description, { partial: true }).slice(0, 4)
    submitting = true
    updateSubmit()
    status.textContent = 'Looking at your photo and description…'
    try {
      const payload = await requestAnalysis(description, attachment)
      showDraft(payload.guide, description, matches, attachment)
      status.textContent = 'Analysis ready. Check the instructions for your exact model before starting.'
    } catch (error) {
      showMatches(matches, description)
      status.textContent = error.name === 'TimeoutError'
        ? 'The analysis took too long. Try again or browse the guides below.'
        : error.message || 'Photo analysis is unavailable. Showing guide suggestions.'
    } finally {
      submitting = false
      updateSubmit()
    }
  })

  result.addEventListener('click', event => {
    if (event.target.id === 'ai-edit' && activeDraft) editDraft(activeDraft)
    const id = event.target.closest('[data-coach-guide]')?.dataset.coachGuide
    const guide = coachGuides.get(id)
    if (guide) coach.start({ ...guide, steps: guide.steps.map(([title, detail]) => ({ title, detail })) })
  })
  $('generate-guide').addEventListener('click', () => {
    const query = $('header-query').value.trim()
    if (!problem.value && query) {
      problem.value = query
      writeDraft('assistant-description', query)
    }
  })

  return { open, stopVoice: coach.stopVoice }
}
