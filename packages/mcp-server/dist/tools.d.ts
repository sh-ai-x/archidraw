import { z } from "zod";
import type { SceneStore } from "@archidraw/store";
export declare const CreateInput: z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"rectangle">;
}, "passthrough", z.ZodTypeAny, z.objectOutputType<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"rectangle">;
}, z.ZodTypeAny, "passthrough">, z.objectInputType<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"rectangle">;
}, z.ZodTypeAny, "passthrough">>, z.ZodObject<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"ellipse">;
}, "passthrough", z.ZodTypeAny, z.objectOutputType<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"ellipse">;
}, z.ZodTypeAny, "passthrough">, z.objectInputType<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"ellipse">;
}, z.ZodTypeAny, "passthrough">>, z.ZodObject<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"diamond">;
}, "passthrough", z.ZodTypeAny, z.objectOutputType<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"diamond">;
}, z.ZodTypeAny, "passthrough">, z.objectInputType<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"diamond">;
}, z.ZodTypeAny, "passthrough">>, z.ZodObject<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"group">;
}, "passthrough", z.ZodTypeAny, z.objectOutputType<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"group">;
}, z.ZodTypeAny, "passthrough">, z.objectInputType<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"group">;
}, z.ZodTypeAny, "passthrough">>, z.ZodObject<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"line">;
    points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, "many">;
}, "passthrough", z.ZodTypeAny, z.objectOutputType<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"line">;
    points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, "many">;
}, z.ZodTypeAny, "passthrough">, z.objectInputType<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"line">;
    points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, "many">;
}, z.ZodTypeAny, "passthrough">>, z.ZodObject<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"arrow">;
    points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, "many">;
    startBinding: z.ZodNullable<z.ZodObject<{
        elementId: z.ZodString;
        focus: z.ZodNumber;
        gap: z.ZodNumber;
        fixedPoint: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    }, "strip", z.ZodTypeAny, {
        elementId: string;
        focus: number;
        gap: number;
        fixedPoint?: [number, number] | undefined;
    }, {
        elementId: string;
        focus: number;
        gap: number;
        fixedPoint?: [number, number] | undefined;
    }>>;
    endBinding: z.ZodNullable<z.ZodObject<{
        elementId: z.ZodString;
        focus: z.ZodNumber;
        gap: z.ZodNumber;
        fixedPoint: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    }, "strip", z.ZodTypeAny, {
        elementId: string;
        focus: number;
        gap: number;
        fixedPoint?: [number, number] | undefined;
    }, {
        elementId: string;
        focus: number;
        gap: number;
        fixedPoint?: [number, number] | undefined;
    }>>;
    startArrowhead: z.ZodNullable<z.ZodEnum<["arrow", "bar", "dot", "triangle"]>>;
    endArrowhead: z.ZodNullable<z.ZodEnum<["arrow", "bar", "dot", "triangle"]>>;
}, "passthrough", z.ZodTypeAny, z.objectOutputType<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"arrow">;
    points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, "many">;
    startBinding: z.ZodNullable<z.ZodObject<{
        elementId: z.ZodString;
        focus: z.ZodNumber;
        gap: z.ZodNumber;
        fixedPoint: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    }, "strip", z.ZodTypeAny, {
        elementId: string;
        focus: number;
        gap: number;
        fixedPoint?: [number, number] | undefined;
    }, {
        elementId: string;
        focus: number;
        gap: number;
        fixedPoint?: [number, number] | undefined;
    }>>;
    endBinding: z.ZodNullable<z.ZodObject<{
        elementId: z.ZodString;
        focus: z.ZodNumber;
        gap: z.ZodNumber;
        fixedPoint: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    }, "strip", z.ZodTypeAny, {
        elementId: string;
        focus: number;
        gap: number;
        fixedPoint?: [number, number] | undefined;
    }, {
        elementId: string;
        focus: number;
        gap: number;
        fixedPoint?: [number, number] | undefined;
    }>>;
    startArrowhead: z.ZodNullable<z.ZodEnum<["arrow", "bar", "dot", "triangle"]>>;
    endArrowhead: z.ZodNullable<z.ZodEnum<["arrow", "bar", "dot", "triangle"]>>;
}, z.ZodTypeAny, "passthrough">, z.objectInputType<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"arrow">;
    points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, "many">;
    startBinding: z.ZodNullable<z.ZodObject<{
        elementId: z.ZodString;
        focus: z.ZodNumber;
        gap: z.ZodNumber;
        fixedPoint: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    }, "strip", z.ZodTypeAny, {
        elementId: string;
        focus: number;
        gap: number;
        fixedPoint?: [number, number] | undefined;
    }, {
        elementId: string;
        focus: number;
        gap: number;
        fixedPoint?: [number, number] | undefined;
    }>>;
    endBinding: z.ZodNullable<z.ZodObject<{
        elementId: z.ZodString;
        focus: z.ZodNumber;
        gap: z.ZodNumber;
        fixedPoint: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    }, "strip", z.ZodTypeAny, {
        elementId: string;
        focus: number;
        gap: number;
        fixedPoint?: [number, number] | undefined;
    }, {
        elementId: string;
        focus: number;
        gap: number;
        fixedPoint?: [number, number] | undefined;
    }>>;
    startArrowhead: z.ZodNullable<z.ZodEnum<["arrow", "bar", "dot", "triangle"]>>;
    endArrowhead: z.ZodNullable<z.ZodEnum<["arrow", "bar", "dot", "triangle"]>>;
}, z.ZodTypeAny, "passthrough">>, z.ZodObject<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"freedraw">;
    points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, "many">;
    simulatePressure: z.ZodBoolean;
    lastCommittedPoint: z.ZodNullable<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
}, "passthrough", z.ZodTypeAny, z.objectOutputType<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"freedraw">;
    points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, "many">;
    simulatePressure: z.ZodBoolean;
    lastCommittedPoint: z.ZodNullable<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
}, z.ZodTypeAny, "passthrough">, z.objectInputType<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"freedraw">;
    points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, "many">;
    simulatePressure: z.ZodBoolean;
    lastCommittedPoint: z.ZodNullable<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
}, z.ZodTypeAny, "passthrough">>, z.ZodObject<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"text">;
    fontSize: z.ZodNumber;
    fontFamily: z.ZodNumber;
    text: z.ZodString;
    textAlign: z.ZodEnum<["left", "center", "right"]>;
    verticalAlign: z.ZodEnum<["top", "middle", "bottom"]>;
    containerId: z.ZodNullable<z.ZodString>;
    originalText: z.ZodString;
    lineHeight: z.ZodNumber;
    baseline: z.ZodNumber;
}, "passthrough", z.ZodTypeAny, z.objectOutputType<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"text">;
    fontSize: z.ZodNumber;
    fontFamily: z.ZodNumber;
    text: z.ZodString;
    textAlign: z.ZodEnum<["left", "center", "right"]>;
    verticalAlign: z.ZodEnum<["top", "middle", "bottom"]>;
    containerId: z.ZodNullable<z.ZodString>;
    originalText: z.ZodString;
    lineHeight: z.ZodNumber;
    baseline: z.ZodNumber;
}, z.ZodTypeAny, "passthrough">, z.objectInputType<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"text">;
    fontSize: z.ZodNumber;
    fontFamily: z.ZodNumber;
    text: z.ZodString;
    textAlign: z.ZodEnum<["left", "center", "right"]>;
    verticalAlign: z.ZodEnum<["top", "middle", "bottom"]>;
    containerId: z.ZodNullable<z.ZodString>;
    originalText: z.ZodString;
    lineHeight: z.ZodNumber;
    baseline: z.ZodNumber;
}, z.ZodTypeAny, "passthrough">>, z.ZodObject<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"image">;
    fileId: z.ZodNullable<z.ZodString>;
    status: z.ZodEnum<["pending", "saved", "error"]>;
    scale: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
}, "passthrough", z.ZodTypeAny, z.objectOutputType<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"image">;
    fileId: z.ZodNullable<z.ZodString>;
    status: z.ZodEnum<["pending", "saved", "error"]>;
    scale: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
}, z.ZodTypeAny, "passthrough">, z.objectInputType<{
    id: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    angle: z.ZodNumber;
    strokeColor: z.ZodString;
    backgroundColor: z.ZodString;
    fillStyle: z.ZodEnum<["solid", "hachure", "cross-hatch", "zigzag"]>;
    strokeWidth: z.ZodNumber;
    strokeStyle: z.ZodEnum<["solid", "dashed", "dotted"]>;
    roughness: z.ZodNumber;
    opacity: z.ZodNumber;
    groupIds: z.ZodNullable<z.ZodArray<z.ZodString, "many">>;
    frameId: z.ZodNullable<z.ZodString>;
    index: z.ZodNullable<z.ZodString>;
    roundness: z.ZodNullable<z.ZodObject<{
        type: z.ZodNumber;
        seed: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        type: number;
        seed?: number | undefined;
    }, {
        type: number;
        seed?: number | undefined;
    }>>;
    seed: z.ZodNumber;
    versionNonce: z.ZodNumber;
    isDeleted: z.ZodBoolean;
    boundElements: z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["arrow", "text"]>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "arrow" | "text";
    }, {
        id: string;
        type: "arrow" | "text";
    }>, "many">>;
    updated: z.ZodNumber;
    link: z.ZodNullable<z.ZodString>;
    locked: z.ZodBoolean;
} & {
    type: z.ZodLiteral<"image">;
    fileId: z.ZodNullable<z.ZodString>;
    status: z.ZodEnum<["pending", "saved", "error"]>;
    scale: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
}, z.ZodTypeAny, "passthrough">>]>;
export declare const UpdateInput: z.ZodObject<{
    id: z.ZodString;
    patch: z.ZodRecord<z.ZodString, z.ZodUnknown>;
}, "strip", z.ZodTypeAny, {
    id: string;
    patch: Record<string, unknown>;
}, {
    id: string;
    patch: Record<string, unknown>;
}>;
export declare const DeleteInput: z.ZodObject<{
    id: z.ZodString;
}, "strip", z.ZodTypeAny, {
    id: string;
}, {
    id: string;
}>;
export declare const QueryInput: z.ZodObject<{
    filter: z.ZodOptional<z.ZodObject<{
        type: z.ZodOptional<z.ZodString>;
        ids: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        bounds: z.ZodOptional<z.ZodObject<{
            x: z.ZodNumber;
            y: z.ZodNumber;
            width: z.ZodNumber;
            height: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            x: number;
            y: number;
            width: number;
            height: number;
        }, {
            x: number;
            y: number;
            width: number;
            height: number;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type?: string | undefined;
        ids?: string[] | undefined;
        bounds?: {
            x: number;
            y: number;
            width: number;
            height: number;
        } | undefined;
    }, {
        type?: string | undefined;
        ids?: string[] | undefined;
        bounds?: {
            x: number;
            y: number;
            width: number;
            height: number;
        } | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    filter?: {
        type?: string | undefined;
        ids?: string[] | undefined;
        bounds?: {
            x: number;
            y: number;
            width: number;
            height: number;
        } | undefined;
    } | undefined;
}, {
    filter?: {
        type?: string | undefined;
        ids?: string[] | undefined;
        bounds?: {
            x: number;
            y: number;
            width: number;
            height: number;
        } | undefined;
    } | undefined;
}>;
export declare const GroupInput: z.ZodObject<{
    ids: z.ZodArray<z.ZodString, "many">;
    groupId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    ids: string[];
    groupId: string;
}, {
    ids: string[];
    groupId: string;
}>;
export declare const AlignInput: z.ZodObject<{
    ids: z.ZodArray<z.ZodString, "many">;
    alignment: z.ZodEnum<["left", "center", "right", "top", "middle", "bottom"]>;
}, "strip", z.ZodTypeAny, {
    ids: string[];
    alignment: "left" | "center" | "right" | "top" | "middle" | "bottom";
}, {
    ids: string[];
    alignment: "left" | "center" | "right" | "top" | "middle" | "bottom";
}>;
export declare const ClearInput: z.ZodObject<{
    confirm: z.ZodLiteral<true>;
}, "strip", z.ZodTypeAny, {
    confirm: true;
}, {
    confirm: true;
}>;
export declare const ExportInput: z.ZodObject<{
    format: z.ZodEnum<["json", "svg", "png"]>;
}, "strip", z.ZodTypeAny, {
    format: "json" | "svg" | "png";
}, {
    format: "json" | "svg" | "png";
}>;
export declare function registerTools(server: any, store: SceneStore): void;
//# sourceMappingURL=tools.d.ts.map