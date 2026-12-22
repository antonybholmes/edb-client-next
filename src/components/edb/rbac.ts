import { IDBEntity } from '@/interfaces/database'

export const PERMISSION_ALL = '*:*'
export const ROLE_SUPER = 'SuperAccess::*:*'
export const ROLE_ADMIN = 'AdminAccess::*:*'
export const PERMISSION_ADMIN = '*:*'

export interface IRBACRole extends IDBEntity {
  permissions?: IDBEntity[]
}

export interface IRBACGroup extends IDBEntity {
  roles?: IRBACRole[]
}

export interface IRBACResults {
  groups: IRBACGroup[]
  roles: IRBACRole[]
  permissions: IDBEntity[]
}

export interface RolePermissions {
  name: string
  permissions: string[]
}

export function flattenGroups(groups: IRBACGroup[]): string[] {
  const flattened: string[] = []

  for (let group of groups) {
    for (let role of group?.roles || []) {
      for (let perm of role?.permissions || []) {
        flattened.push(`${group.name}::${role.name}::${perm.name}`)
        //fattened.push(
        //  `group=${group.name},role=${role.name},perm=${perm.resource}:${perm.action}`
        //)
      }
    }
  }

  return flattened
}

export function flattenRoles(
  groups: IRBACGroup[],
  opts: { groupPermissions?: boolean; groupResources?: boolean } = {}
): string[] {
  const { groupPermissions = true, groupResources = true } = opts

  if (!groups) {
    return []
  }

  const flattened: Set<string> = new Set<string>()

  for (let group of groups) {
    for (let role of group.roles) {
      if (groupPermissions) {
        if (groupResources) {
          const resources = new Map<string, Set<string>>()
          for (let perm of role.permissions) {
            const [resource, action] = parsePermission(perm.name)
            if (!resources.has(resource)) {
              resources.set(resource, new Set<string>())
            }
            resources.get(resource)!.add(action)
          }

          const perms = [...resources.keys()]
            .sort()
            .map(
              (resource) =>
                resource +
                ':' +
                [...resources.get(resource)!.values()].sort().join(',')
            )
            .join(',')
          flattened.add(`${role.name}::${perms}`)
        } else {
          const perms = [
            ...new Set<string>(role.permissions.map((perm) => perm.name)),
          ]
            .sort()
            .join(',')
          flattened.add(`${role.name}::${perms}`)
        }
      } else {
        for (let perm of role.permissions) {
          flattened.add(`${role.name}::${perm.name}`)
          //fattened.push(
          //  `group=${group.name},role=${role.name},perm=${perm.resource}:${perm.action}`
          //)
        }
      }
    }
  }

  return [...flattened].sort()
}

function parsePermission(permission: string) {
  return permission.split(':')
}
