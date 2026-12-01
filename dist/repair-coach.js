import { readDraft, writeDraft } from './browser-drafts.js'

export function initRepairCoach() {
  const $ = id => document.getElementById(id)
  const panel = $('repair-coach')
  const title = $('coach-title')
  const previous = $('coach-back')
  const next = $('coach-next')
  const speak = $('coach-speak')
  const listen = $('coach-listen')
  const status = $('coach-status')
  const followUp = $('coach-follow-up')
  const question = $('coach-question')
  const answer = $('coach-answer')
  const ask = followUp.querySelector('button')
  const synth = window.speechSynthesis
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition
  let steps = []
  let index = 0
  let utterance
  let recognition
  let askQuestion
  let session = 0

  speak.hidden = !synth || !window.SpeechSynthesisUtterance
  listen.hidden = !Recognition
  $('coach-voice-help').hidden = !Recognition
  const savedQuestion = readDraft('coach-question')
  if (typeof savedQuestion === 'string') question.value = savedQuestion
  question.addEventListener('input', () => writeDraft('coach-question', question.value))

  function stopSpeech() {
    if (utterance) synth.cancel()
    utterance = undefined
    speak.textContent = 'Read step'
  }

  function stopVoice() {
    stopSpeech()
    const active = recognition
    recognition = undefined
    if (active) {
      try { active.abort() } catch { /* The browser may already have stopped listening. */ }
    }
    listen.disabled = index === steps.length
    status.textContent = ''
  }

  function render() {
    const step = steps[index]
    $('coach-progress').textContent = step ? 'Step ' + (index + 1) + ' of ' + steps.length : steps.length + ' steps complete'
    $('coach-step-title').textContent = step?.title || 'You’ve reached the end'
    $('coach-step-detail').textContent = step?.detail || 'Check the repair before putting the item back into use.'
    previous.disabled = index <= 0
    next.disabled = !step
    next.textContent = index === steps.length - 1 ? 'Finish steps' : 'Next step'
    speak.disabled = listen.disabled = !step
    answer.textContent = ''
  }

  function move(offset) {
    stopSpeech()
    index = Math.max(0, Math.min(steps.length, index + offset))
    render()
  }

  function readStep() {
    const step = steps[index]
    if (!step || speak.hidden) return
    stopSpeech()
    const reading = new SpeechSynthesisUtterance(step.title + '. ' + step.detail)
    utterance = reading
    reading.onend = reading.onerror = () => {
      if (utterance !== reading) return
      utterance = undefined
      speak.textContent = 'Read step'
    }
    speak.textContent = 'Stop reading'
    synth.speak(reading)
  }

  previous.addEventListener('click', () => move(-1))
  next.addEventListener('click', () => move(1))
  speak.addEventListener('click', () => utterance ? stopSpeech() : readStep())
  listen.addEventListener('click', () => {
    stopSpeech()
    const listening = new Recognition()
    recognition = listening
    listening.lang = document.documentElement.lang || 'en'
    listening.continuous = false
    listening.interimResults = false
    listening.onresult = event => {
      if (recognition !== listening) return
      const command = event.results[0][0].transcript.toLowerCase().trim().replace(/[.!?]+$/, '')
      if (command === 'next') move(1)
      else if (command === 'back') move(-1)
      else if (command !== 'repeat') {
        status.textContent = 'Say “next”, “back”, or “repeat”, or tap a step button.'
        return
      }
      status.textContent = ''
      readStep()
    }
    listening.onerror = () => {
      if (recognition === listening) status.textContent = 'Voice command was unavailable. Use the step buttons to continue.'
    }
    listening.onend = () => {
      if (recognition !== listening) return
      recognition = undefined
      listen.disabled = index === steps.length
      if (status.textContent === 'Listening…') status.textContent = ''
    }
    listen.disabled = true
    status.textContent = 'Listening…'
    try { listening.start() } catch { listening.onerror(); listening.onend() }
  })

  followUp.addEventListener('submit', async event => {
    event.preventDefault()
    const query = question.value.trim()
    if (!query || !askQuestion || ask.disabled) return
    const version = session
    const stepIndex = index
    ask.disabled = true
    answer.textContent = 'Looking at your repair…'
    try {
      const response = await askQuestion(query, steps[index])
      if (version === session && index === stepIndex) answer.textContent = response
    } catch (error) {
      if (version === session && index === stepIndex) answer.textContent = error.message || 'The parrot could not get an answer right now.'
    } finally {
      if (version === session) ask.disabled = false
    }
  })

  return {
    start(guide, followUpHandler) {
      stopVoice()
      steps = guide.steps
      index = 0
      session++
      askQuestion = followUpHandler
      ask.disabled = false
      followUp.hidden = !askQuestion
      $('coach-guide').textContent = guide.title
      $('coach-safety').textContent = guide.safety
      panel.hidden = false
      render()
      title.focus()
    },
    stopVoice
  }
}
