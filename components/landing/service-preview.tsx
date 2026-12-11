import Image from "next/image"

export type ServiceKind = "brand" | "store" | "app"

const previewBody = "flex min-h-0 flex-1 flex-col gap-[1cqw] px-[2.2cqw] py-[1.6cqw]"
const masthead = "flex items-center justify-between text-[2.8cqw] font-semibold tracking-[-.05em]"
const caption = "font-[sans-serif] text-[1.35cqw] leading-[1.3] font-medium tracking-[.025em]"
const printTitle = "relative block font-[Georgia,serif] text-[6.1cqw] leading-[.9] font-medium tracking-[-.075em]"

export function ServicePreview({ kind }: { kind: ServiceKind }) {
  return (
    <div aria-hidden="true" className="@container grid h-[clamp(10rem,43svh,32rem)] place-items-center overflow-hidden rounded-[.6rem] bg-blue-200 data-[kind=store]:bg-blue-800 data-[kind=app]:bg-blue-100" data-kind={kind}>
      <div className="flex h-[83%] w-[79%] flex-col overflow-hidden rounded-lg bg-white text-blue-950 shadow-[0_1.2rem_2.5rem_rgb(0_0_0/.17)] max-[600px]:aspect-[1.55] max-[600px]:h-auto max-[600px]:w-[90%]">
        <div className="flex items-center gap-[.45cqw] border-b border-[#ddd] bg-[#f4f4f4] px-[1.5cqw] py-[1cqw] *:aspect-square *:w-[.65cqw] *:rounded-full *:bg-[#aaa]"><i /><i /><i /></div>
        {kind === "brand" && <div className={previewBody}>
          <div className={masthead}>Forma<span className={caption}>Architecture studio</span></div>
          <div className="relative flex-1 overflow-hidden bg-[#ddd]">
            <Image src="/studio/gallery.webp" fill sizes="55vw" alt="" className="object-cover grayscale" />
            <strong className={`${printTitle} p-[2cqw] text-[#141414]`}>Space &amp;<br /><em>Structure</em></strong>
          </div>
        </div>}
        {kind === "store" && <div className={previewBody}>
          <div className={masthead}>Field Editions<span className={caption}>Print collection</span></div>
          <div className="grid min-h-0 flex-1 grid-cols-[1.3fr_1fr] gap-[3cqw] bg-blue-50 p-[2cqw]">
            <div className="relative border-[1cqw] border-white shadow-[0_.4cqw_1.3cqw_#0003]">
              <Image src="/studio/landscape.jpg" fill sizes="32vw" alt="" className="object-cover grayscale" />
            </div>
            <div>
              <small className={caption}>Fine art print</small>
              <strong className={`${printTitle} my-[.9cqw]`}>Alpine<br /><em>study.</em></strong>
              <span className={caption}>Archival paper</span>
            </div>
          </div>
        </div>}
        {kind === "app" && <div className={`${previewBody} bg-blue-950 text-white`}>
          <div className={masthead}>Studio Desk<span className={caption}>Workspace</span></div>
          <strong className="text-[3.8cqw] tracking-[-.05em]">Project overview</strong>
          <div className="grid grid-cols-3 gap-[1cqw] text-[1.5cqw]">
            {[["Planning","Creative brief","Site map"],["In progress","Page layouts","Prototype"],["Review","Brand system","Assets"]].map(([label, ...tasks]) => (
              <div key={label} className="grid gap-[.7cqw] rounded-[.6cqw] bg-white/12 p-[1cqw]">
                <b>{label}</b>
                {tasks.map(task => <span key={task} className="rounded-[.4cqw] bg-white p-[1.15cqw] text-blue-950">{task}</span>)}
              </div>
            ))}
          </div>
        </div>}
      </div>
    </div>
  )
}
