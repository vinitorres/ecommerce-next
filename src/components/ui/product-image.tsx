"use client"

import Image from "next/image"
import { useState } from "react"

interface ProductImageProps {
    src: string
    alt: string
    fill?: boolean
    className?: string
    width?: number
    height?: number
}

export function ProductImage({ src, alt, fill, className, width, height }: ProductImageProps) {
    const [imgSrc, setImgSrc] = useState(src || "/placeholder.svg")

    return (
        <Image
            src={imgSrc}
            alt={alt}
            fill={fill}
            width={width}
            height={height}
            className={className}
            onError={() => {
                setImgSrc("/placeholder.svg")
            }}
        />
    )
}
