/* Small pieces of the drawn product UI on the landing page (Feature 041). */
/* eslint-disable @next/next/no-img-element -- local SVG icons at a fixed size; next/image adds nothing here */
import { STATUS_LABEL, type SampleStatus } from '../sample-data';

export function StatusChip({ status }: { status: SampleStatus }) {
  return (
    <span className="ui-chip" data-status={status}>
      {STATUS_LABEL[status]}
    </span>
  );
}

export function FileIcon({ kind }: { kind: 'pdf' | 'docx' }) {
  return (
    <img
      src={kind === 'pdf' ? '/assets/icons/pdf2.svg' : '/assets/icons/docx.svg'}
      alt={kind === 'pdf' ? 'PDF' : 'Word document'}
      width={28}
      height={28}
      loading="lazy"
    />
  );
}

export function BrandIcon({ name, size = 28 }: { name: 'chrome' | 'linkedin'; size?: number }) {
  return (
    <img
      src={`/assets/icons/${name}.svg`}
      alt={name === 'chrome' ? 'Chrome' : 'LinkedIn'}
      width={size}
      height={size}
      loading="lazy"
    />
  );
}
