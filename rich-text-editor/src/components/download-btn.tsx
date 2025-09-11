export default function BtnDownload() {
    const IconDowloand: string = 'ri-file-download-line'
    const BtnCL: string = 'mt-5 text-[1.19rem] bg-emerald-400 duration-300 p-2 rounded-lg hover:bg-emerald-500 hover:cursor-pointer hover:animate-[shake-gentle_0.35s_infinite]'
    const downloand = () => {
        const editor = document.getElementById('text-space');
        if (!editor) return;

        const text = editor.innerText;

        const blob = new Blob([text], {
            type: "text/plain"
        });
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = 'rich-text.txt'
        a.click();

        URL.revokeObjectURL(url);
    }

    return (
        <button className={BtnCL} onClick={downloand}>
            Baixar Texto <i className={IconDowloand}></i>
        </button>
    );
}