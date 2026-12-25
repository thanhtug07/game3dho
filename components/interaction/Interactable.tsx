// ============================================================================
// components/interaction/Interactable.tsx
// Component wrapper đăng ký vật thể có thể tương tác vào InteractionSystem.
// ============================================================================

'use client';

import { useEffect } from 'react';
import * as THREE from 'three';
import { useInteractionRegistry } from './InteractionSystem';

interface InteractableProps {
  id: string;
  position: [number, number, number];
  radius?: number;
  prompt: string;
  action: () => void;
  highlightMesh?: THREE.Mesh | null;
  enabled?: boolean;
}

export default function Interactable({
  id,
  position,
  radius = 2.5,
  prompt,
  action,
  highlightMesh = null,
  enabled = true,
}: InteractableProps) {
  const registry = useInteractionRegistry();

  useEffect(() => {
    if (!registry) return;
    registry.register({
      id,
      position,
      radius,
      prompt,
      action,
      highlightMesh,
      enabled,
    });
    return () => {
      registry.unregister(id);
    };
  }, [registry, id, position, radius, prompt, action, highlightMesh, enabled]);

  return null;
}
