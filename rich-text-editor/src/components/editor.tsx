import MenuEditorPainel from "./menu-editor";

export default function EditorContainer() {
    return (
        <div id="editor-text">
            <MenuEditorPainel/>
            <div id="text-space" contentEditable="true" spellCheck="false"/>
        </div>
    );
}