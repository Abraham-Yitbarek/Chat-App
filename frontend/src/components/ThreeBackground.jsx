
import { useMemo } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import * as THREE from "three";

const COLORS = {
    blue: "#8299b2",
    sage: "#91a99a",
    lavender: "#a99bb8",
    rose: "#bd999b",
    sand: "#c2ad96",
};

const createBubbleShape = () => {
    const shape = new THREE.Shape();

    shape.moveTo(-0.55, 0.42);
    shape.lineTo(0.55, 0.42);
    shape.quadraticCurveTo(0.78, 0.42, 0.78, 0.2);
    shape.lineTo(0.78, -0.2);
    shape.quadraticCurveTo(0.78, -0.42, 0.55, -0.42);
    shape.lineTo(-0.25, -0.42);
    shape.lineTo(-0.62, -0.68);
    shape.lineTo(-0.52, -0.42);
    shape.lineTo(-0.55, -0.42);
    shape.quadraticCurveTo(-0.78, -0.42, -0.78, -0.2);
    shape.lineTo(-0.78, 0.2);
    shape.quadraticCurveTo(-0.78, 0.42, -0.55, 0.42);

    return shape;
};

const ChatBubble = ({
    position,
    scale = 1,
    color,
    rotation = 0,
    opacity = 0.2,
}) => {
    const shape = useMemo(() => createBubbleShape(), []);

    return (
        <group position={position} scale={scale} rotation={[0, 0, rotation]}>
            <mesh>
                <shapeGeometry args={[shape, 24]} />
                <meshBasicMaterial
                    color={color}
                    transparent
                    opacity={opacity}
                    side={THREE.DoubleSide}
                    depthWrite={false}
                />
            </mesh>

            {[-0.34, 0, 0.34].map((x, index) => (
                <mesh key={index} position={[x, 0, 0.02]}>
                    <circleGeometry args={[0.045, 24]} />
                    <meshBasicMaterial
                        color={color}
                        transparent
                        opacity={0.75}
                        depthWrite={false}
                    />
                </mesh>
            ))}
        </group>
    );
};

const FlatCircle = ({
    position,
    size,
    color,
    opacity = 0.15,
}) => (
    <mesh position={position}>
        <circleGeometry args={[size, 64]} />
        <meshBasicMaterial
            color={color}
            transparent
            opacity={opacity}
            depthWrite={false}
        />
    </mesh>
);

const FlatRing = ({
    position,
    size,
    color,
    opacity = 0.3,
}) => (
    <mesh position={position}>
        <ringGeometry args={[size * 0.84, size, 80]} />
        <meshBasicMaterial
            color={color}
            transparent
            opacity={opacity}
            side={THREE.DoubleSide}
            depthWrite={false}
        />
    </mesh>
);

const DecorativeDot = ({
    position,
    color,
    size = 0.045,
    opacity = 0.6,
}) => (
    <mesh position={position}>
        <circleGeometry args={[size, 24]} />
        <meshBasicMaterial
            color={color}
            transparent
            opacity={opacity}
            depthWrite={false}
        />
    </mesh>
);

const Sparkle = ({
    position,
    color,
    size = 0.12,
}) => (
    <group position={position}>
        <mesh>
            <planeGeometry args={[size * 0.22, size * 2.2]} />
            <meshBasicMaterial
                color={color}
                transparent
                opacity={0.55}
                depthWrite={false}
            />
        </mesh>

        <mesh rotation={[0, 0, Math.PI / 2]}>
            <planeGeometry args={[size * 0.22, size * 2.2]} />
            <meshBasicMaterial
                color={color}
                transparent
                opacity={0.55}
                depthWrite={false}
            />
        </mesh>
    </group>
);

const BackgroundScene = () => {
    const viewport = useThree((state) => state.viewport);

    const left = -viewport.width / 2;
    const right = viewport.width / 2;
    const top = viewport.height / 2;
    const bottom = -viewport.height / 2;

    return (
        <>
            {/* Soft ambient color fields */}
            <FlatCircle
                position={[left + 0.9, top - 0.8, -3]}
                size={1.2}
                color={COLORS.blue}
                opacity={0.055}
            />

            <FlatCircle
                position={[right - 0.8, bottom + 0.9, -3]}
                size={1.45}
                color={COLORS.sage}
                opacity={0.065}
            />

            <FlatCircle
                position={[right - 1.1, top - 0.7, -3]}
                size={0.65}
                color={COLORS.lavender}
                opacity={0.075}
            />

            <FlatCircle
                position={[left + 0.8, bottom + 0.8, -3]}
                size={0.75}
                color={COLORS.rose}
                opacity={0.045}
            />

            {/* Main floating chat bubbles */}
            <ChatBubble
                position={[left + 1.5, top - 1.8, 0]}
                scale={0.85}
                color={COLORS.blue}
                rotation={0.12}
                opacity={0.19}
            />

            <ChatBubble
                position={[right - 1.5, top - 2.1, 0]}
                scale={0.62}
                color={COLORS.lavender}
                rotation={-0.12}
                opacity={0.18}
            />

            <ChatBubble
                position={[left + 1.8, bottom + 1.6, 0]}
                scale={0.65}
                color={COLORS.rose}
                rotation={-0.1}
                opacity={0.16}
            />

            <ChatBubble
                position={[right - 1.7, bottom + 2, 0]}
                scale={0.9}
                color={COLORS.sage}
                rotation={0.1}
                opacity={0.18}
            />

            {/* Smaller distant bubbles */}
            <ChatBubble
                position={[left + 3.8, top - 3.8, -1]}
                scale={0.32}
                color={COLORS.sand}
                rotation={0.15}
                opacity={0.12}
            />

            <ChatBubble
                position={[right - 4, bottom + 3.5, -1]}
                scale={0.38}
                color={COLORS.blue}
                rotation={-0.1}
                opacity={0.13}
            />

            {/* Decorative rings */}
            <FlatRing
                position={[left + 2.8, 0.1, -1]}
                size={0.4}
                color={COLORS.sand}
                opacity={0.3}
            />

            <FlatRing
                position={[right - 2.8, bottom + 1.6, -1]}
                size={0.55}
                color={COLORS.blue}
                opacity={0.28}
            />

            <FlatRing
                position={[left + 4.1, bottom + 2.8, -1]}
                size={0.24}
                color={COLORS.lavender}
                opacity={0.25}
            />

            <FlatRing
                position={[right - 4.2, top - 3.5, -1]}
                size={0.3}
                color={COLORS.rose}
                opacity={0.25}
            />

            {/* Decorative dots */}
            <DecorativeDot
                position={[left + 2.7, top - 2.8, 0]}
                color={COLORS.rose}
                size={0.055}
            />

            <DecorativeDot
                position={[right - 2.4, top - 3, 0]}
                color={COLORS.sage}
                size={0.07}
            />

            <DecorativeDot
                position={[left + 3.3, bottom + 2.6, 0]}
                color={COLORS.lavender}
                size={0.06}
            />

            <DecorativeDot
                position={[right - 3.4, bottom + 2.8, 0]}
                color={COLORS.sand}
                size={0.055}
            />

            <DecorativeDot
                position={[left + 4.5, top - 1.3, 0]}
                color={COLORS.blue}
                size={0.035}
            />

            <DecorativeDot
                position={[right - 4.8, bottom + 1.2, 0]}
                color={COLORS.rose}
                size={0.04}
            />

            {/* Small sparkle details */}
            <Sparkle
                position={[left + 3.3, top - 1.7, 0]}
                color={COLORS.sand}
                size={0.12}
            />

            <Sparkle
                position={[right - 3.2, bottom + 2.7, 0]}
                color={COLORS.lavender}
                size={0.15}
            />

            <Sparkle
                position={[left + 2.9, bottom + 3.5, 0]}
                color={COLORS.sage}
                size={0.09}
            />
        </>
    );
};

const ThreeBackground = () => (
    <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
        <Canvas
            orthographic
            camera={{ position: [0, 0, 10], zoom: 75 }}
            dpr={[1, 1.5]}
            gl={{
                alpha: true,
                antialias: true,
                powerPreference: "low-power",
            }}
            style={{
                pointerEvents: "none",
                background: "transparent",
            }}
        >
            <BackgroundScene />
        </Canvas>
    </div>
);

export default ThreeBackground;