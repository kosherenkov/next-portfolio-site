import Image from "next/image";

export default function Badge() {
  return (
    <div className="pf-badge">
      <i className="pf-badge-strap" aria-hidden="true" />
      <div className="pf-badge-card">
        <Image
          src="/14.jpg"
          alt="Portrait of Artem Kosherenkov"
          width={419}
          height={537}
          sizes="208px"
          priority
        />
        <b className="label">Artem Kosherenkov</b>
        <span className="small">Ivano-Frankivsk</span>
      </div>
    </div>
  );
}
