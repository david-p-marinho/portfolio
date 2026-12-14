interface PlanetIconProps {
    variant?: "line" | "fill";
    color?: string;
    size?: number;
}

export function PlanetIcon({
    variant = "line",
    color = "currentColor",
    size = 24,
}: PlanetIconProps) {
    const isFill = variant === "fill";

    return (
        <svg
            className="absolute"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width={size}
            height={size}
            color={color}
        >
            {/* Anel */}
            <ellipse
                cx="12"
                cy="12"
                rx="10"
                ry="4.1"
                transform="rotate(-25 12 12)"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
            />

            {/* Planeta */}
            <circle
                cx="12"
                cy="12"
                r="5.5"
                fill="currentColor"
                fillOpacity={isFill ? 1 : 0}
                stroke="currentColor"
                strokeWidth="1.6"
                className="transition-all duration-300 ease-in-out"
            />
        </svg>
    );
}