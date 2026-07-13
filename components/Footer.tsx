export default function Footer({ showHandle }: { showHandle: boolean }) {
  return (
    <div className="flex items-center justify-between border-t border-panelBorder px-8 py-4 text-sm text-textDim">
      <div>
        find me in:
        <span className="ml-3 inline-flex items-center gap-4 text-textMid">
         
          <a href="https://www.linkedin.com/in/mitu-barua-19a762160/" target="_blank" rel="noopener" title="LinkedIn" className="hover:text-amberBright">in</a>
          <a href="https://github.com/mituBarua" target="_blank" rel="noopener" title="GitHub" className="hover:text-amberBright">⌥</a>
        </span>
      </div>
      {showHandle && <div className="text-textMid">@mituBarua</div>}
    </div>
  );
}
