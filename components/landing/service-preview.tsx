import Image from "next/image"
import styles from "./service-preview.module.css"

export type ServiceKind = "brand" | "store" | "app"

export function ServicePreview({ kind }: { kind: ServiceKind }) {
  return (
    <div aria-hidden="true" className={styles.stage} data-kind={kind}>
      <div className={styles.window}>
        <div className={styles.toolbar}><i /><i /><i /></div>
        {kind === "brand" && <div className={styles.editorial}>
          <div className={styles.masthead}>Forma<span>Architecture studio</span></div>
          <div className={styles.editorialPhoto}><Image src="/studio/gallery.webp" fill sizes="55vw" alt="" /><strong>Space &amp;<br /><em>Structure</em></strong></div>
        </div>}
        {kind === "store" && <div className={styles.shop}>
          <div className={styles.masthead}>Field Editions<span>Print collection</span></div>
          <div className={styles.product}>
            <div className={styles.print}><Image src="/studio/landscape.jpg" fill sizes="32vw" alt="" /></div>
            <div><small>Fine art print</small><strong>Alpine<br /><em>study.</em></strong><span>Archival paper</span></div>
          </div>
        </div>}
        {kind === "app" && <div className={styles.workspace}>
          <div className={styles.masthead}>Studio Desk<span>Workspace</span></div>
          <strong>Project overview</strong>
          <div className={styles.board}>{[["Planning","Creative brief","Site map"],["In progress","Page layouts","Prototype"],["Review","Brand system","Assets"]].map(([label,...tasks])=><div key={label}><b>{label}</b>{tasks.map(task=><span key={task}>{task}</span>)}</div>)}</div>
        </div>}
      </div>
    </div>
  )
}
