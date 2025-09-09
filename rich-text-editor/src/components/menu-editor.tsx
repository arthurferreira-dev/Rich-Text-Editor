import ArrayIndex from "../funcs/calc";

export default function MenuEditorPainel() {
    const Icons: string[] = ['ri-text', 'ri-bold'];

    return (
        <div id="painel-controls">
            <i className={`${Icons[ArrayIndex(Icons, Icons.length)]} font-semibold`}></i>
            <i className={`${Icons[ArrayIndex(Icons, 1)]} font-semibold`}></i>
        </div>
    );
}