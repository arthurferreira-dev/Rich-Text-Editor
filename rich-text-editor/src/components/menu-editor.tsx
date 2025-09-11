import ArrayIndex from "../funcs/calc";
import TextMode from "../funcs/text-mode";

export default function MenuEditorPainel() {
    const Icons: string[] = ['ri-text', 'ri-bold', 'ri-italic', 'ri-underline', 'ri-strikethrough'];
    const IconsCL: string = 'font-semibold text-xl max-[501px]:text-2xl';
    const painelCL: string = 'bg-[#FFF] p-2 w-[500px] flex justify-center items-center gap-3 rounded-top-lg'

    return (
        <div id="painel-controls" className={painelCL}>
            <i className={`${Icons[ArrayIndex(Icons, Icons.length)]} ${IconsCL}`} onClick={() => TextMode('not-italic font-normal no-underline')}/>
            <i className={`${Icons[ArrayIndex(Icons, Icons.length - 1)]} ${IconsCL}`} onClick={() => TextMode('font-semibold')}/>
            <i className={`${Icons[ArrayIndex(Icons, Icons.length - 2)]} ${IconsCL}`} onClick={() => TextMode('italic')}/>
            <i className={`${Icons[ArrayIndex(Icons, Icons.length - 3)]} ${IconsCL}`} onClick={() => TextMode('underline')}/>
            <i className={`${Icons[ArrayIndex(Icons, Icons.length - 4)]} ${IconsCL}`} onClick={() => TextMode('line-through')}/>
        </div>
    );
}