"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { applications } from "@/lib/data";
import type { PermissionNode } from "@/types";
import { TreeNode } from "./tree-node";

type CheckedState = {
  [key: string]: boolean;
};

type PermissionsTreeProps = {
    application: string;
};

export function PermissionsTree({ application }: PermissionsTreeProps) {
  const [checked, setChecked] = useState<CheckedState>({});
  const [expanded, setExpanded] = useState<{ [key: string]: boolean }>({});

  const permissionsData = applications[application] || [];

  useEffect(() => {
    // Reset state when application changes
    setChecked({});
    setExpanded(
      permissionsData.reduce((acc, node) => {
        acc[node.id] = true;
        return acc;
      }, {} as { [key: string]: boolean })
    );
  }, [application, permissionsData]);


  const { parentMap, allNodeIds } = useMemo(() => {
    const parentMap = new Map<string, string>();
    const allNodeIds: { [key: string]: string[] } = {};

    function traverse(node: PermissionNode, parentId?: string) {
      if (parentId) {
        parentMap.set(node.id, parentId);
      }
      if (node.children) {
        allNodeIds[node.id] = node.children.map(child => child.id);
        node.children.forEach(child => traverse(child, node.id));
      }
    }
    permissionsData.forEach(node => traverse(node));
    return { parentMap, allNodeIds };
  }, [permissionsData]);

  const handleCheck = useCallback((nodeId: string, isChecked: boolean) => {
    setChecked(prev => {
        const newChecked = { ...prev };

        function setDescendants(id: string, value: boolean) {
            newChecked[id] = value;
            if (allNodeIds[id]) {
                allNodeIds[id].forEach(childId => setDescendants(childId, value));
            }
        }
        setDescendants(nodeId, isChecked);

        let parentId = parentMap.get(nodeId);
        while (parentId) {
            const childIds = allNodeIds[parentId];
            const allChildrenChecked = childIds.every(childId => newChecked[childId]);
            newChecked[parentId] = allChildrenChecked;
            parentId = parentMap.get(parentId);
        }

        return newChecked;
    });
  }, [parentMap, allNodeIds]);
  
  const handleToggleExpand = (nodeId: string) => {
      setExpanded(prev => ({...prev, [nodeId]: !prev[nodeId]}));
  };

  return (
    <div className="space-y-1">
      {permissionsData.map((node) => (
        <TreeNode
          key={node.id}
          node={node}
          checkedState={checked}
          onCheck={handleCheck}
          expandedState={expanded}
          onToggleExpand={handleToggleExpand}
          allNodeIds={allNodeIds}
        />
      ))}
    </div>
  );
}