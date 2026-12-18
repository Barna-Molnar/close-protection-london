import { config } from "@/config";

/** The "AB" monogram: double hairline brass square with "AB" in Caslon Display. */
export function Monogram() {
    return (
        <svg viewBox="0 0 44 44" aria-hidden="true" focusable="false">
            <rect x="1.5" y="1.5" width="41" height="41" fill="none" stroke="#B08D57" strokeWidth="1" />
            <rect x="5" y="5" width="34" height="34" fill="none" stroke="#B08D57" strokeWidth=".5" opacity=".6" />
            <text
                x="22"
                y="29"
                textAnchor="middle"
                fontFamily="Caslon Display, Georgia, serif"
                fontSize="19"
                fill="currentColor"
                letterSpacing="1"
            >
                AB
            </text>
        </svg>
    );
}

export default function Logo({ href }: { href: string }) {
    const { shortName, descriptor } = config.meta;
    return (
        <a className="mark" href={href}>
            <Monogram />
            <span>
                <b>{shortName}</b>
                <small>{descriptor}</small>
            </span>
        </a>
    );
}
