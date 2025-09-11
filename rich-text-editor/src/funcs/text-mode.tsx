export default function TextMode(classe: string) {
    const selected = window.getSelection();

    if (!selected || selected.rangeCount === 0) return;

    const range = selected?.getRangeAt(0);

    if (selected.toString().length === 0) return;

    const span = document.createElement('span');
    span.className = classe

    try {
        range?.surroundContents(span);
    } catch {
        const frag = 
        range.extractContents()
        span.appendChild(frag)
        range.insertNode(span);
    }

    selected.removeAllRanges();
}