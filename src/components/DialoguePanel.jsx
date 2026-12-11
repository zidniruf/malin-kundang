import { speakerPortrait } from './hudAssets'
import './DialoguePanel.css'

// Satu popup untuk percakapan gameplay, prolog, dan cinematic.
export default function DialoguePanel({ speaker, text, itemIcon, hint, onContinue, preserveFocus = false, className = '' }) {
  const portrait = speakerPortrait(speaker)
  return (
    <button
      type="button"
      className={`story-dialog${portrait ? ' story-dialog--portrait' : ''} ${className}`}
      onPointerDown={preserveFocus ? (event) => event.preventDefault() : undefined}
      onClick={onContinue}
    >
      <span className="story-dialog-name">{speaker}</span>
      {portrait && (portrait.sheet
        ? <span className="story-dialog-portrait story-dialog-portrait--sheet" style={{ backgroundImage: `url(${portrait.url})` }} aria-hidden="true" />
        : <img className="story-dialog-portrait" src={portrait.url} alt="" />)}
      {itemIcon && <img className="story-dialog-item" src={itemIcon} alt="Barang yang diserahkan" />}
      <span className="story-dialog-text" aria-live="polite"><span className="sr-only">{speaker}: </span>{text}</span>
      <span className="story-dialog-next"><span aria-hidden="true">▷</span> Lanjut {hint && <small>{hint}</small>}</span>
    </button>
  )
}
