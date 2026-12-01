import { mountModelViewer } from './model-viewer.js'
import { readDraft, writeDraft } from './browser-drafts.js'

const emailPattern = /^[a-z0-9.!#$&'*+\/=_~-]+@[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?\.[a-z]{2,63}$/i

function buildRequest(contact, model, part, kind) {
  const subject = (kind === 'file' ? '3D file request for ' : 'Spare part request for ') + model
  const partRequest = 'Could you confirm the compatible part number, availability, and how I can order it?'
  const fileRequest = 'Do you provide an approved 3D-printable file or an official download link for this part? Please include any material, fit, and safety requirements.'
  const questions = kind === 'part' ? partRequest : kind === 'file' ? fileRequest
    : partRequest + ' If a spare is unavailable, ' + fileRequest.charAt(0).toLowerCase() + fileRequest.slice(1)
  return {
    subject,
    message: 'Hello ' + contact.name + ' support,\n\n' +
      'I am repairing a ' + model + ' and need help finding ' + part + '.\n\n' +
      questions + '\n\nThank you for your help.'
  }
}

export function initPartsTools() {
  mountModelViewer(document.getElementById('standalone-model-viewer'))
  const $ = id => document.getElementById(id)
  const form = $('parts-request-form')
  const review = $('parts-request-review')
  const subject = $('parts-request-subject')
  const message = $('parts-request-text')
  const copyStatus = $('parts-copy-status')
  const sendStatus = $('parts-send-status')
  const sendButton = $('parts-send-request')
  const approved = review.elements.approved
  const choice = form.elements.contact
  let contacts = new Map()
  let access = { delivery: 'loading' }
  let selected
  let sending = false
  let submitted = false
  let loading = false
  const fields = ['contact', 'manufacturer', 'email', 'model', 'part', 'kind']
  const savedFields = readDraft('parts-fields') || {}
  let messageDraft = readDraft('parts-message')
  let reviewKey

  for (const name of fields) {
    if (typeof savedFields[name] === 'string') form.elements[name].value = savedFields[name]
  }

  const currentFields = () => Object.fromEntries(fields.map(name => [name, form.elements[name].value]))

  function getContact(values) {
    if (values.contact !== 'custom') return contacts.get(values.contact)
    const name = values.manufacturer.trim()
    const email = values.email.trim()
    if (name && emailPattern.test(email)) return { name, email }
  }

  function showContact() {
    const custom = choice.value === 'custom'
    $('parts-custom-contact').hidden = !custom
    for (const field of [form.elements.manufacturer, form.elements.email]) {
      field.required = custom
      field.disabled = !custom
    }
    const contact = contacts.get(choice.value)
    const summary = $('parts-contact-summary')
    const source = $('parts-contact-source')
    summary.hidden = !contact
    source.hidden = !contact?.source
    if (contact) {
      summary.textContent = contact.email
        ? 'Official support email: ' + contact.email
        : 'This manufacturer uses its own support site. Review the request, then open the official support page.'
      source.href = contact.source
    }
    review.hidden = true
  }

  async function open() {
    if (access.delivery !== 'loading' || loading) return
    loading = true
    const status = $('parts-delivery-status')
    try {
      const response = await fetch('/api/parts/status', { cache: 'no-store' })
      if (!response.ok) throw new Error('Status unavailable')
      access = await response.json()
      contacts = new Map(access.contacts.map(contact => [contact.id, contact]))
      for (const contact of contacts.values()) {
        const option = new Option(contact.name, contact.id)
        choice.add(option, choice.querySelector('[value="custom"]'))
      }
      if (!choice.value && contacts.has(savedFields.contact)) choice.value = savedFields.contact
      const keepReview = !review.hidden
      showContact()
      if (keepReview) review.hidden = false
      else restoreReview()
      status.textContent = {
        ready: 'Direct email is available for manufacturers with a listed email address.',
        'sign-in': 'Sign in to check access to direct email. You can also use the manufacturer’s contact options.',
        restricted: 'Use your email app or the manufacturer’s support site to send your request.',
        setup: 'Send through your email app or the manufacturer’s support site while direct email is being set up.',
        preview: 'This preview opens official contact routes. Direct sending is available on the hosted site after setup.'
      }[access.delivery] || 'Choose a manufacturer to see its contact options.'
      if (access.signIn) {
        $('parts-sign-in').href = access.signIn
        $('parts-sign-in').hidden = false
      }
    } catch {
      status.textContent = 'The manufacturer directory could not load. Choose Other manufacturer and enter its official support email.'
    } finally {
      loading = false
    }
  }

  function updateReviewActions() {
    if (!selected) return
    const hasMessage = Boolean(subject.value.trim() && message.value.trim())
    const email = $('parts-open-email')
    const support = $('parts-open-support')
    const direct = access.delivery === 'ready' && !!selected.id && !!selected.email
    email.hidden = !selected.email || !hasMessage || sending || submitted
    if (!email.hidden) {
      const recipient = encodeURIComponent(selected.email).replace('%40', '@')
      email.href = 'mailto:' + recipient + '?subject=' + encodeURIComponent(subject.value.trim()) +
        '&body=' + encodeURIComponent(message.value.trim())
      email.classList.toggle('button-primary', !direct)
      email.classList.toggle('button-secondary', direct)
    }
    support.hidden = !selected.source || sending || submitted
    if (!support.hidden) {
      support.href = selected.source
      support.classList.toggle('button-primary', !selected.email)
      support.classList.toggle('button-secondary', !!selected.email)
    }
    $('parts-direct-controls').hidden = !direct || submitted
    $('parts-reply-to').textContent = direct ? 'Replies go to ' + access.replyTo + '.' : ''
    sendButton.disabled = !direct || !hasMessage || !approved.checked || sending || submitted
  }

  function showReview(contact, draft, focus = false) {
    selected = contact
    reviewKey = JSON.stringify(currentFields())
    subject.value = draft.subject
    message.value = draft.message
    submitted = false
    approved.checked = false
    review.hidden = false
    subject.readOnly = false
    message.readOnly = false
    $('parts-reviewed-recipient').textContent = contact.email ? 'To: ' + contact.email : 'Submit via ' + contact.name + ' support.'
    sendStatus.textContent = ''
    copyStatus.textContent = ''
    updateReviewActions()
    if (focus) $('parts-review-heading').focus()
  }

  function restoreReview() {
    const values = currentFields()
    if (messageDraft?.key !== JSON.stringify(values)) return
    const contact = getContact(values)
    if (contact) showReview(contact, messageDraft)
  }

  choice.addEventListener('change', showContact)
  form.addEventListener('input', () => {
    writeDraft('parts-fields', currentFields())
    $('parts-form-status').textContent = ''
    if (!sending) review.hidden = true
  })
  form.addEventListener('submit', event => {
    event.preventDefault()
    if (sending) return
    const values = currentFields()
    const model = values.model.trim()
    const part = values.part.trim()
    const contact = getContact(values)
    if (!contact || !model || !part) {
      $('parts-form-status').textContent = 'Enter the manufacturer’s official contact, your model, and the part you need.'
      return
    }
    const request = messageDraft?.key === JSON.stringify(values) ? messageDraft : buildRequest(contact, model, part, values.kind)
    showReview(contact, request, true)
  })

  review.addEventListener('input', event => {
    if (event.target === subject || event.target === message) {
      approved.checked = false
      messageDraft = { key: reviewKey, subject: subject.value, message: message.value }
      writeDraft('parts-message', messageDraft)
    }
    updateReviewActions()
  })

  review.addEventListener('submit', async event => {
    event.preventDefault()
    if (!selected?.id || sendButton.disabled) return
    sending = true
    subject.readOnly = true
    message.readOnly = true
    approved.disabled = true
    choice.disabled = true
    sendStatus.textContent = 'Sending to ' + selected.name + '…'
    updateReviewActions()
    try {
      const response = await fetch('/api/parts/send', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          manufacturerId: selected.id,
          subject: subject.value.trim(),
          message: message.value.trim(),
          approved: approved.checked
        })
      })
      const result = await response.json()
      if (!response.ok || !result.reference) throw new Error(result.message || 'Email delivery could not be confirmed.')
      submitted = true
      messageDraft = null
      writeDraft('parts-message', null)
      sendStatus.textContent = 'Your email was accepted for delivery to ' + result.recipient + '. Watch ' +
        access.replyTo + ' for replies. Reference: ' + result.reference
    } catch (error) {
      sendStatus.textContent = error.message || 'Sending could not be confirmed.'
      approved.checked = false
    } finally {
      sending = false
      subject.readOnly = submitted
      message.readOnly = submitted
      approved.disabled = false
      choice.disabled = false
      updateReviewActions()
    }
  })

  $('copy-parts-request').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('Subject: ' + subject.value + '\n\n' + message.value)
      copyStatus.textContent = 'Message copied.'
    } catch {
      message.select()
      copyStatus.textContent = 'The message is selected. Use your browser’s copy shortcut.'
    }
  })

  showContact()
  restoreReview()
  return { open }
}
