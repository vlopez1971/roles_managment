"use client";

import { useMemo } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import type { PermissionNode } from "@/types";
import { ChevronRight, Folder, File, FolderOpen } from "lucide-react";
import { cn } from "@/lib/utils";

type CheckedState = { [key: string]: boolean };

type TreeNodeProps = {
  node: PermissionNode;
  checkedState: CheckedState;
  onCheck: (nodeId: string, isChecked: boolean) => void;
  expandedState: { [key: string]: boolean };
  onToggleExpand: (nodeId: string) => void;
  allNodeIds: { [key: string]: string[] };
};

export function TreeNode({
  node,
  checkedState,
  onCheck,
  expandedState,
  onToggleExpand,
  allNodeIds,
}: TreeNodeProps) {
  const isChecked = !!checkedState[node.id];
  const isExpanded = !!expandedState[node.id];
  const hasChildren = node.children && node.children.length > 0;

  const isIndeterminate = useMemo(() => {
    if (!hasChildren) return false;
    const childIds = allNodeIds[node.id] || [];
    const checkedChildrenCount = childIds.filter(id => checkedState[id]).length;
    return checkedChildrenCount > 0 && checkedChildrenCount < childIds.length;
  }, [hasChildren, allNodeIds, node.id, checkedState]);

  const Icon = hasChildren ? (isExpanded ? FolderOpen : Folder) : File;

  return (
    <div>
      <div className="flex items-center space-x-2 py-1.5 px-2 rounded-md hover:bg-muted transition-colors">
        <button
          onClick={() => hasChildren && onToggleExpand(node.id)}
          className={cn("p-0.5 rounded-sm hover:bg-muted-foreground/20", !hasChildren && "invisible")}
          aria-label={isExpanded ? "Collapse node" : "Expand node"}
        >
          <ChevronRight
            className={cn(
              "h-4 w-4 text-muted-foreground transition-transform",
              isExpanded && "rotate-90"
            )}
          />
        </button>

        <Checkbox
          id={node.id}
          checked={isIndeterminate ? "indeterminate" : isChecked}
          onCheckedChange={(checked) => onCheck(node.id, checked === true)}
        />
        <Icon className="h-4 w-4 text-accent" />
        <label
          htmlFor={node.id}
          className="text-sm font-medium select-none cursor-pointer"
        >
          {node.label}
        </label>
      </div>

      {isExpanded && hasChildren && (
        <div className="pl-5 ml-[13px] border-l-2 border-dashed">
          {node.children?.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              checkedState={checkedState}
              onCheck={onCheck}
              expandedState={expandedState}
              onToggleExpand={onToggleExpand}
              allNodeIds={allNodeIds}
            />
          ))}
        </div>
      )}
    </div>
  );
}
