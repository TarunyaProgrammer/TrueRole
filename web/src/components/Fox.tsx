import { existsSync } from "node:fs";
import { join } from "node:path";

import Image from "next/image";

/** Renders the mascot from public/fox-cut.png, or a labelled slot until that file exists. */
export function Fox({ className, alt }: { className: string; alt: string }) {
  if (!existsSync(join(process.cwd(), "public", "fox-cut.png"))) {
    return (
      <div className={`${className} fox-slot`}>
        <p>Fox image goes here: web/public/fox-cut.png</p>
      </div>
    );
  }
  return <Image src="/fox-cut.png" alt={alt} width={895} height={1150} className={className} preload />;
}
