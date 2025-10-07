import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUp } from "lucide-react"
import { addPropertyControls, ControlType } from "framer"

export default function BalloonBackToTop({
    balloonColor = "#FF6B9D",
    textColor = "#FFFFFF",
    stringColor = "#FF6B9D",
    balloonSize = 80,
    stringLength = 60,
    position = "right",
    displayOption = "both",
    customText = "TOP",
    fontFamily,
    fontWeight = "700",
    fontSize = 12,
    arrowSize = 28,
    scrollThreshold = 300,
}) {
    const [isVisible, setIsVisible] = useState(false)
    const [isAnimating, setIsAnimating] = useState(false)
    const [isPopped, setIsPopped] = useState(false)

    // Resolve font properties from ControlType.Font
    const resolvedFontFamily = () => {
        if (!fontFamily)
            return {
                family: "Inter",
                weight: fontWeight || 700,
                style: "normal",
            }
        if (typeof fontFamily === "string")
            return {
                family: fontFamily,
                weight: fontWeight || 700,
                style: "normal",
            }
        return {
            family: fontFamily.fontFamily || "Inter",
            weight:
                fontFamily.fontWeight || fontFamily.weight || fontWeight || 700,
            style: fontFamily.fontStyle || "normal",
        }
    }

    const resolvedFont = resolvedFontFamily()

    useEffect(() => {
        const handleScroll = () => {
            if (typeof window === "undefined") return

            if (window.scrollY > scrollThreshold && !isAnimating) {
                setIsVisible(true)
            } else if (window.scrollY <= scrollThreshold) {
                setIsVisible(false)
            }
        }

        window.addEventListener("scroll", handleScroll)
        handleScroll()

        return () => window.removeEventListener("scroll", handleScroll)
    }, [isAnimating, scrollThreshold])

    const handleClick = () => {
        if (typeof window === "undefined") return

        setIsAnimating(true)

        // Smooth scroll to top
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        })

        // Wait for scroll to complete, then pop
        setTimeout(() => {
            setIsPopped(true)
            setTimeout(() => {
                setIsAnimating(false)
                setIsPopped(false)
                setIsVisible(false)
            }, 400)
        }, 1200)
    }

    const positionStyles =
        position === "left"
            ? { left: "2rem", right: "auto" }
            : { right: "2rem", left: "auto" }

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    animate={{
                        opacity: isAnimating ? 0 : 1,
                        y: isAnimating ? -2000 : 0,
                        scale: isPopped ? 0 : 1,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{
                        duration: isAnimating ? 1.2 : 0.3,
                        ease: isAnimating ? "easeIn" : "easeOut",
                    }}
                    style={{
                        position: "fixed",
                        bottom: "2rem",
                        ...positionStyles,
                        zIndex: 1000,
                        cursor: isAnimating ? "default" : "pointer",
                    }}
                    onClick={!isAnimating ? handleClick : undefined}
                >
                    {/* Balloon */}
                    <div
                        style={{
                            position: "relative",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                        }}
                    >
                        <motion.div
                            animate={
                                isAnimating
                                    ? {
                                          rotate: [0, -5, 5, -5, 5, 0],
                                      }
                                    : {}
                            }
                            transition={{
                                duration: 0.5,
                                repeat: isAnimating ? 1 : 0,
                            }}
                            style={{
                                width: `${balloonSize}px`,
                                height: `${balloonSize * 1.2}px`,
                                background: `radial-gradient(circle at 35% 30%, ${balloonColor}, ${balloonColor})`,
                                borderRadius:
                                    "45% 45% 48% 48% / 52% 52% 48% 48%",
                                position: "relative",
                                boxShadow: `
                  inset -10px -10px 20px rgba(0,0,0,0.15),
                  0 15px 35px rgba(0,0,0,0.3),
                  0 5px 15px rgba(0,0,0,0.2)
                `,
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: "0.25rem",
                                transform: "perspective(400px) rotateX(5deg)",
                            }}
                        >
                            {/* Shine effect */}
                            <div
                                style={{
                                    position: "absolute",
                                    top: "20%",
                                    left: "30%",
                                    width: "35%",
                                    height: "40%",
                                    background: "rgba(255,255,255,0.5)",
                                    borderRadius: "50%",
                                    filter: "blur(10px)",
                                }}
                            />

                            {/* Secondary shine */}
                            <div
                                style={{
                                    position: "absolute",
                                    top: "12%",
                                    left: "22%",
                                    width: "20%",
                                    height: "25%",
                                    background: "rgba(255,255,255,0.7)",
                                    borderRadius: "50%",
                                    filter: "blur(5px)",
                                }}
                            />

                            {/* Content on balloon */}
                            <div
                                style={{
                                    position: "relative",
                                    zIndex: 1,
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    gap: "0.15rem",
                                }}
                            >
                                {(displayOption === "arrow" ||
                                    displayOption === "both") && (
                                    <ArrowUp
                                        size={arrowSize}
                                        color={textColor}
                                        strokeWidth={3}
                                    />
                                )}
                                {(displayOption === "text" ||
                                    displayOption === "both") && (
                                    <span
                                        style={{
                                            color: textColor,
                                            fontWeight: resolvedFont.weight,
                                            fontStyle: resolvedFont.style,
                                            fontFamily: resolvedFont.family,
                                            fontSize: `${fontSize}px`,
                                            textAlign: "center",
                                            lineHeight: 1,
                                            textShadow:
                                                "0 1px 2px rgba(0,0,0,0.2)",
                                        }}
                                    >
                                        {customText}
                                    </span>
                                )}
                            </div>
                        </motion.div>

                        {/* Knot at bottom of balloon */}
                        <div
                            style={{
                                width: `${balloonSize * 0.15}px`,
                                height: `${balloonSize * 0.2}px`,
                                background: stringColor,
                                borderRadius: "50%",
                                marginTop: `-${balloonSize * 0.05}px`,
                                boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
                                filter: "brightness(0.85)",
                            }}
                        />

                        {/* Curvy String */}
                        <svg
                            width="4"
                            height={stringLength}
                            viewBox={`0 0 4 ${stringLength}`}
                            style={{
                                overflow: "visible",
                                filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.1))",
                                marginTop: "-2px",
                            }}
                        >
                            <path
                                d={`M 2 0 Q 8 ${stringLength * 0.25}, 2 ${stringLength * 0.5} Q -4 ${stringLength * 0.75}, 2 ${stringLength}`}
                                stroke={stringColor}
                                strokeWidth="2"
                                fill="none"
                                opacity="0.8"
                            />
                        </svg>
                    </div>

                    {/* Pop effect */}
                    {isPopped && (
                        <>
                            {[...Array(8)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ scale: 0, x: 0, y: 0 }}
                                    animate={{
                                        scale: [0, 1, 0],
                                        x: Math.cos((i * Math.PI * 2) / 8) * 50,
                                        y: Math.sin((i * Math.PI * 2) / 8) * 50,
                                    }}
                                    transition={{ duration: 0.4 }}
                                    style={{
                                        position: "absolute",
                                        top: "50%",
                                        left: "50%",
                                        width: "8px",
                                        height: "8px",
                                        background: balloonColor,
                                        borderRadius: "50%",
                                    }}
                                />
                            ))}
                        </>
                    )}
                </motion.div>
            )}
        </AnimatePresence>
    )
}

// Add property controls for Framer
addPropertyControls(BalloonBackToTop, {
    balloonColor: {
        type: ControlType.Color,
        title: "Balloon Color",
        defaultValue: "#FF6B9D",
    },
    textColor: {
        type: ControlType.Color,
        title: "Text Color",
        defaultValue: "#FFFFFF",
    },
    stringColor: {
        type: ControlType.Color,
        title: "String Color",
        defaultValue: "#FF6B9D",
    },
    balloonSize: {
        type: ControlType.Number,
        title: "Balloon Size",
        defaultValue: 80,
        min: 35,
        max: 120,
        step: 5,
        unit: "px",
    },
    stringLength: {
        type: ControlType.Number,
        title: "String Length",
        defaultValue: 60,
        min: 20,
        max: 150,
        step: 5,
        unit: "px",
    },
    position: {
        type: ControlType.Enum,
        title: "Position",
        options: ["left", "right"],
        optionTitles: ["Bottom Left", "Bottom Right"],
        defaultValue: "right",
    },
    displayOption: {
        type: ControlType.Enum,
        title: "Display",
        options: ["arrow", "text", "both"],
        optionTitles: ["Arrow Only", "Text Only", "Arrow + Text"],
        defaultValue: "both",
    },
    arrowSize: {
        type: ControlType.Number,
        title: "Arrow Size",
        min: 12,
        max: 64,
        step: 2,
        defaultValue: 28,
        unit: "px",
        hidden(props) {
            return props.displayOption === "text"
        },
    },
    customText: {
        type: ControlType.String,
        title: "Custom Text",
        defaultValue: "TOP",
        hidden(props) {
            return props.displayOption === "arrow"
        },
    },
    fontFamily: {
        type: ControlType.Font,
        title: "Font",
        hidden(props) {
            return props.displayOption === "arrow"
        },
    },
    fontWeight: {
        type: ControlType.Enum,
        title: "Font Weight",
        options: [
            "100",
            "200",
            "300",
            "400",
            "500",
            "600",
            "700",
            "800",
            "900",
        ],
        optionTitles: [
            "Thin",
            "Extra Light",
            "Light",
            "Regular",
            "Medium",
            "Semi Bold",
            "Bold",
            "Extra Bold",
            "Black",
        ],
        defaultValue: "700",
        hidden(props) {
            return props.displayOption === "arrow"
        },
    },
    fontSize: {
        type: ControlType.Number,
        title: "Font Size",
        min: 8,
        max: 48,
        step: 1,
        defaultValue: 12,
        unit: "px",
        hidden(props) {
            return props.displayOption === "arrow"
        },
    },
    scrollThreshold: {
        type: ControlType.Number,
        title: "Scroll Threshold",
        defaultValue: 300,
        min: 100,
        max: 1000,
        step: 50,
        unit: "px",
    },
})
