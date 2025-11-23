export interface PermissionNode {
  id: string;
  label: string;
  children?: PermissionNode[];
}

export interface ApplicationPermissions {
  [key: string]: PermissionNode[];
}