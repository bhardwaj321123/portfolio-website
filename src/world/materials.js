import { MeshStandardMaterial, MeshPhysicalMaterial } from "three";

// Shared by many parts, so the graphics card has fewer materials to switch between.
export const brass = new MeshStandardMaterial({ color: "#d9a441", metalness: 1, roughness: 0.24 });
export const darkBrass = new MeshStandardMaterial({ color: "#6e4524", metalness: 1, roughness: 0.38 });
export const ivory = new MeshPhysicalMaterial({ color: "#fff1dc", roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.15 });
export const coral = new MeshPhysicalMaterial({ color: "#e14f3a", roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.1 });
export const teal = new MeshPhysicalMaterial({ color: "#13756b", roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.1 });
export const stone = new MeshStandardMaterial({ color: "#38223a", roughness: 0.62, metalness: 0.1 });
export const ink = new MeshPhysicalMaterial({ color: "#2a1a2e", roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.2 });
