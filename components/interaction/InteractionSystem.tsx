// ============================================================================
// components/interaction/InteractionSystem.tsx
// Hệ thống tương tác: mỗi frame quét tất cả Interactable đang enabled,
// kiểm tra khoảng cách <= radius và góc nhìn dot > 0.85,
// highlight mesh gần nhất và lắng nghe phím E để kích hoạt action().
// ============================================================================

'use client';

import React, { createContext, useContext, useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore } from '@/lib/store/useGameStore';

export interface InteractableItem {
  id: string;
  position: [number, number, number];
  radius: number;
  prompt: string;
  action: () => void;
  highlightMesh?: THREE.Mesh | null;
  enabled: boolean;
}

interface InteractionContextValue {
  register: (item: InteractableItem) => void;
  unregister: (id: string) => void;
}

const InteractionContext = createContext<InteractionContextValue | null>(null);

export function useInteractionRegistry() {
  return useContext(InteractionContext);
}

export function InteractionProvider({ children }: { children: React.ReactNode }) {
  const itemsRef = useRef<Map<string, InteractableItem>>(new Map());
  const focusedRef = useRef<InteractableItem | null>(null);
  const lastHighlightedRef = useRef<THREE.Mesh | null>(null);

  const register = (item: InteractableItem) => {
    itemsRef.current.set(item.id, item);
  };

  const unregister = (id: string) => {
    itemsRef.current.delete(id);
  };

  return (
    <InteractionContext.Provider value={{ register, unregister }}>
      <InteractionScanner
        itemsRef={itemsRef}
        focusedRef={focusedRef}
        lastHighlightedRef={lastHighlightedRef}
      />
      {children}
    </InteractionContext.Provider>
  );
}

function InteractionScanner({
  itemsRef,
  focusedRef,
  lastHighlightedRef,
}: {
  itemsRef: React.MutableRefObject<Map<string, InteractableItem>>;
  focusedRef: React.MutableRefObject<InteractableItem | null>;
  lastHighlightedRef: React.MutableRefObject<THREE.Mesh | null>;
}) {
  const { camera } = useThree();
// SỬA Ở PROMPT 4: Bỏ hoàn toàn highlight emissive để không chỉ ra vật quan trọng
  const phase = useGameStore((s) => s.phase);
  const examiningId = useGameStore((s) => s.examiningId);
  const notebookOpen = useGameStore((s) => s.notebookOpen);
  const deductionOpen = useGameStore((s) => s.deductionOpen);
  const setFocusedPrompt = useGameStore((s) => s.setFocusedPrompt);

  const forwardVec = useRef(new THREE.Vector3());
  const toItemVec = useRef(new THREE.Vector3());
  const itemPosVec = useRef(new THREE.Vector3());

  // Lắng nghe phím E để kích hoạt focused.action()
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const s = useGameStore.getState();
      if (
        e.code === 'KeyE' &&
        s.phase === 'playing' &&
        !s.examiningId &&
        !s.notebookOpen &&
        !s.deductionOpen
      ) {
        if (focusedRef.current && focusedRef.current.enabled) {
          focusedRef.current.action();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [focusedRef]);

  useFrame(() => {
    if (phase !== 'playing' || examiningId !== null || notebookOpen || deductionOpen) {
      if (focusedRef.current) {
        focusedRef.current = null;
        setFocusedPrompt(null);
      }
      return;
    }

    // Lấy hướng nhìn (forward vector) của camera
    camera.getWorldDirection(forwardVec.current);

    let closest: InteractableItem | null = null;
    let closestDist = Infinity;

    itemsRef.current.forEach((item) => {
      if (!item.enabled) return;
      itemPosVec.current.set(item.position[0], item.position[1], item.position[2]);
      const dist = camera.position.distanceTo(itemPosVec.current);
      if (dist <= item.radius) {
        toItemVec.current.subVectors(itemPosVec.current, camera.position).normalize();
        const dot = forwardVec.current.dot(toItemVec.current);
        // Trong góc nhìn (dot > 0.85)
        if (dot > 0.85 && dist < closestDist) {
          closest = item;
          closestDist = dist;
        }
      }
    });

    if (closest) {
      const target = closest as InteractableItem;
      if (focusedRef.current?.id !== target.id || focusedRef.current?.prompt !== target.prompt) {
        setFocusedPrompt(target.prompt);
      }
      focusedRef.current = target;
    } else {
      if (focusedRef.current !== null) {
        focusedRef.current = null;
        setFocusedPrompt(null);
      }
    }
  });

  return null;
}
