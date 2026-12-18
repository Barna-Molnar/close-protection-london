import type { ResponsiveImage as Img } from "@/config/types";

type Props = {
    image: Img;
    sizes: string;
    className?: string;
    /** Above-the-fold LCP image: eager + high priority. Everything else is lazy. */
    priority?: boolean;
    /** Pass true for purely decorative images (rendered with alt=""). */
    decorative?: boolean;
};

export const srcSet = (img: Img) => img.widths.map((w) => `${img.base}-${w}.webp ${w}w`).join(", ");

export default function ResponsiveImage({ image, sizes, className, priority = false, decorative = false }: Props) {
    return (
        <picture>
            <source type="image/webp" srcSet={srcSet(image)} sizes={sizes} />
            <img
                className={className}
                src={`${image.base}-${image.width}.jpg`}
                width={image.width}
                height={image.height}
                alt={decorative ? "" : image.alt}
                loading={priority ? "eager" : "lazy"}
                decoding={priority ? "sync" : "async"}
                {...(priority ? { fetchpriority: "high" } : {})}
            />
        </picture>
    );
}
