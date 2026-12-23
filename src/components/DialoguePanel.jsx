import { speakerPortrait } from './hudAssets'
import './DialoguePanel.css'

// Satu popup untuk percakapan gameplay, prolog, dan cinematic.
export default function DialoguePanel({ speaker, text, itemIcon, portraitSet, hint, onContinue, auto = false, preserveFocus = false, className = '' }) {
  const portrait = speakerPortrait(speaker, portraitSet)
  return (
    <button
      type="button"
      className={`story-dialog${portrait ? ' story-dialog--portrait' : ''}${auto ? ' story-dialog--auto' : ''} ${className}`}
      tabIndex={auto ? -1 : undefined}
      onPointerDown={preserveFocus ? (event) => event.preventDefault() : undefined}
      onClick={auto ? undefined : onContinue}
    >
      <span className="story-dialog-name">{speaker}</span>
      {portrait && (portrait.sheet
        ? <span className="story-dialog-portrait story-dialog-portrait--sheet" style={{ backgroundImage: `url(${portrait.url})` }} aria-hidden="true" />
        : <img className={`story-dialog-portrait${portrait.framed ? ' story-dialog-portrait--framed' : ''}`} src={portrait.url} alt="" />)}
      {itemIcon && <img className="story-dialog-item" src={itemIcon} alt="Barang yang diserahkan" />}
      <span className="story-dialog-text" aria-live="polite"><span className="sr-only">{speaker}: </span>{text}</span>
      {!auto && <span className="story-dialog-next"><span aria-hidden="true">▷</span> Lanjut {hint && <small>{hint}</small>}</span>}
    </button>
  )
}
