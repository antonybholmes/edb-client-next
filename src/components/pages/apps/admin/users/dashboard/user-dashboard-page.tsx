'use client'

import {
  API_ADMIN_GROUPS_URL,
  API_ADMIN_USERS_URL,
  DEFAULT_EDB_USER,
  INewUser,
  type IEdbUser,
} from '@/components/edb/edb'

import { useEffect, useState } from 'react'

import { PaginationComponent } from '@/components/pagination-component'
import { TEXT_OK } from '@/consts'
import { PenIcon } from '@/icons/pen-icon'
import { PlusIcon } from '@/icons/plus-icon'
import { TrashIcon } from '@/icons/trash-icon'
import { VCenterRow } from '@/layout/v-center-row'
import { Button } from '@/themed/baseui/button'
import {
  columnResizingFeature,
  columnSizingFeature,
  createColumnHelper,
  tableFeatures,
} from '@tanstack/react-table'

import { CenterCol } from '@/components/layout/center-col'

import { BaseCol } from '@/layout/base-col'

import { ClientLayout } from '@/app/client-layout'
import { useEdbAuth } from '@/components/edb/auth/edb-auth'
import { AdminLayout } from '@/layouts/admin-layout'
import { httpFetch } from '@/lib/http/http-fetch'
import { csfrWithTokenHeaders } from '@/lib/http/urls'

import { useDialogs } from '@/components/dialogs/dialogs'

import { getCSRFToken } from '@/components/edb/auth/csrf'
import { useAppInfo } from '@/components/edb/edb-settings'
import { flattenGroups, IRBACResults } from '@/components/edb/rbac'
import { AppInfoButton } from '@/components/header/app-info-button'
import { HeaderPortal } from '@/components/header/header-portal'
import { newUuid } from '@/lib/id'
import { Toast } from '@base-ui/react/toast'

import { HCenterCol } from '@/components/layout/h-center-col'

import { IRecordsPage, IRecordStats } from '@/interfaces/database'
import { QueryBuilder } from '@/lib/http/query'
import { useQuery } from '@tanstack/react-query'
import { format } from 'date-fns'
import { ResizeTable } from '../../../jobs/dashboard/resize-table'
import APP_INFO from './manifest.json'
import { UsersDialogsRoot, useUserDialogs } from './users-dialogs'

export interface IUserSearchResults {
  users: IEdbUser[]
  stats: IRecordStats
}

const features = tableFeatures({ columnResizingFeature, columnSizingFeature })

const columnHelper = createColumnHelper<typeof features, IEdbUser>()

export function AdminUserDashboardPage() {
  const { fetchAccessToken } = useEdbAuth()

  const { add: addToast } = Toast.useToastManager()

  const { open: openDialogs } = useDialogs()
  const { open: openUserDialog } = useUserDialogs()
  const { setAppInfo } = useAppInfo()

  const [page, setPage] = useState<IRecordsPage>({ page: 1, pageSize: 20 })

  useEffect(() => {
    setAppInfo(APP_INFO)
  }, [setAppInfo])

  const { data: rbac } = useQuery({
    queryKey: ['groups'],
    queryFn: async () => {
      const accessToken = await fetchAccessToken()

      const csrfToken = await getCSRFToken()

      const res = await httpFetch.getJson<{ data: IRBACResults }>(
        API_ADMIN_GROUPS_URL,
        {
          headers: csfrWithTokenHeaders(csrfToken, accessToken),
        }
      )

      return res.data
    },
  })

  const { data: userSearchResults, refetch: refreshUsers } = useQuery({
    queryKey: ['users', page.page, page.pageSize],
    queryFn: async () => {
      const accessToken = await fetchAccessToken()

      const csrfToken = await getCSRFToken()

      const queryParams = new QueryBuilder()
      queryParams.append('page_size', page.pageSize)
      queryParams.append('page', page.page)

      const res = await httpFetch.getJson<{ data: IUserSearchResults }>(
        `${API_ADMIN_USERS_URL}?${queryParams.toString()}`,
        {
          //body: { offset: (page - 1) * itemsPerPage, records: itemsPerPage },
          headers: csfrWithTokenHeaders(csrfToken, accessToken),
        }
      )

      return res.data
    },
  })

  // useEffect(() => {
  //   if (!user) {
  //     return
  //   }

  //   form.reset({
  //     ...user,
  //   })
  // }, [user])

  const columns = [
    // columnHelper.accessor((row) => row, {
    //   id: 'user',
    //   header: 'User',
    //   cell: (props) => (
    //     <BaseCol className="text-xs gap-0.5 truncate">
    //       <p className="font-semibold">{props.getValue().username}</p>
    //       <p title={props.getValue().id}>{props.getValue().id}</p>
    //     </BaseCol>
    //   ),
    // }),

    // columnHelper.accessor('username', {
    //   header: 'Username',
    // }),

    columnHelper.accessor('email', {
      header: 'Email',
    }),

    columnHelper.accessor('access', {
      id: 'groups',
      header: 'Groups',
      cell: (props) => (
        <BaseCol className="gap-y-0.5">
          {props.getValue().groups.map((group) => (
            <div key={group.id} className="truncate" title={group.name}>
              {group.name}
            </div>
          ))}
        </BaseCol>
      ),
    }),

    columnHelper.accessor('access', {
      id: 'roles',
      header: 'Roles',
      cell: (props) => (
        <BaseCol className="gap-y-0.5">
          {props
            .getValue()
            .roles.map((role) => role.name)
            .flat()
            .map((role) => (
              <div key={role} className="truncate" title={role}>
                {role}
              </div>
            ))}
        </BaseCol>
      ),
    }),

    columnHelper.accessor('access', {
      id: 'permissions',
      header: 'Permissions',
      cell: (props) => (
        <BaseCol className="gap-y-0.5">
          {props
            .getValue()
            .permissions.map((p) => p.name)
            .flat()
            .map((role) => (
              <div key={role} className="truncate" title={role}>
                {role}
              </div>
            ))}
        </BaseCol>
      ),
    }),

    columnHelper.accessor('logins', {
      id: 'logins',
      header: 'Logins',
      cell: (props) => (
        <BaseCol className="gap-y-0.5">
          {(props.getValue() ?? []).map((l) => (
            <div key={l.id} className="truncate" title={l.created}>
              {l.ip} {format(l.created, 'yyyy-MM-dd HH:mm:ss')}
            </div>
          ))}
        </BaseCol>
      ),
    }),

    columnHelper.display({
      id: 'edit',
      header: 'Actions',
      cell: ({ row }) => (
        <VCenterRow className="gap-x-2 justify-end">
          <button
            title="Edit user"
            onClick={() => {
              openUserDialog({
                type: 'edit-user',
                payload: {
                  title: 'Edit User',
                  user: row.original,
                  groups: rbac?.groups ?? [],
                  callback: (user: INewUser) => {
                    updateUser(user)
                  },
                },
              })
            }}
            className="group"
          >
            <PenIcon
              fill="fill-foreground/25"
              className="group-hover:fill-foreground"
            />
          </button>

          <button
            title="Delete user"
            onClick={() => {
              openDialogs({
                variant: 'warning',
                payload: {
                  title: 'Delete User',
                  content: `Are you sure you want to delete user ${row.original.name} (${row.original.id})?`,
                  callback: (r) => {
                    if (r === TEXT_OK) {
                      deleteUser(row.original)
                    }
                  },
                },
              })
            }}
            className="group"
          >
            <TrashIcon />
          </button>
        </VCenterRow>
      ),
    }),
  ]

  const smallColumns = [
    columnHelper.accessor((row) => row, {
      header: 'User Info',
      cell: (props) => (
        <BaseCol className="gap-y-3 text-sm truncate">
          <span className="font-bold">{props.getValue().id}</span>
          <span>{props.getValue().email}</span>
          {props.getValue().name && <span>{props.getValue().name}</span>}

          {props
            .getValue()
            .access.groups.map((group) => flattenGroups([group]))
            .flat()
            .map((group) => (
              <div key={group} className="truncate">
                {group}
              </div>
            ))}
        </BaseCol>
      ),
    }),

    columnHelper.accessor((row) => row, {
      id: 'edit',
      header: '',
      cell: (props) => (
        <VCenterRow className="gap-x-3 justify-end">
          <button
            title="Edit user"
            onClick={() => {
              openUserDialog({
                type: 'edit-user',
                payload: {
                  title: 'Edit User',
                  user: props.getValue(),
                  groups: rbac?.groups ?? [],
                  callback: (user: INewUser) => {
                    updateUser(user)
                  },
                },
              })
            }}
            className="group"
          >
            <PenIcon
              fill="fill-foreground/25"
              className="group-hover:fill-foreground"
            />
          </button>

          <button title="Delete user" onClick={() => {}} className="group">
            <TrashIcon />
          </button>
        </VCenterRow>
      ),
    }),
  ]

  async function newUser(user: INewUser) {
    const accessToken = await fetchAccessToken()

    if (!accessToken) {
      return
    }

    const csrfToken = await getCSRFToken()

    try {
      await httpFetch.post(API_ADMIN_USERS_URL, {
        body: { ...user },
        headers: csfrWithTokenHeaders(csrfToken, accessToken),
      })

      // force refresh
      refreshUsers()
    } catch {
      console.error('error making new user')
    }
  }

  async function updateUser(user: INewUser) {
    const accessToken = await fetchAccessToken()

    if (!accessToken) {
      return
    }

    const csrfToken = await getCSRFToken()

    try {
      await httpFetch.put(`${API_ADMIN_USERS_URL}/${user.id}`, {
        body: { ...user, groups: user.selectedGroups },
        headers: csfrWithTokenHeaders(csrfToken, accessToken),
      })

      refreshUsers()

      addToast({
        id: newUuid(),
        title: 'User updated',
      })
    } catch (err) {
      console.error(err)
    }
  }

  async function deleteUser(user: IEdbUser) {
    const accessToken = await fetchAccessToken()

    if (!accessToken) {
      return
    }

    const csrfToken = await getCSRFToken()

    try {
      await httpFetch.delete(`${API_ADMIN_USERS_URL}/${user.id}`, {
        headers: csfrWithTokenHeaders(csrfToken, accessToken),
      })

      refreshUsers()
    } catch (err) {
      console.error(err)
    }
  }

  // doesn't seem to like it when there is no data in the table
  // so only render table when we've loaded something. This is
  // similar to using an isMounted flag except we can use an
  // existing variable to do the same thing without an extra
  // useState

  return (
    <>
      <HeaderPortal>
        <>
          {/* <AppHeaderIcon /> */}
          <AppInfoButton />
        </>
      </HeaderPortal>

      <UsersDialogsRoot />

      <AdminLayout title="Users">
        <CenterCol className="grow">
          <BaseCol className="w-9/10 gap-y-2 grow">
            <VCenterRow>
              <Button
                //variant="theme"
                //rounded="full"
                onClick={() => {
                  openUserDialog({
                    type: 'edit-user',
                    payload: {
                      title: 'New User',
                      user: { ...DEFAULT_EDB_USER },
                      groups: rbac?.groups ?? [],
                      callback: (user: INewUser) => {
                        newUser(user)
                      },
                    },
                  })
                }}
                className="text-sm px-3"
              >
                <PlusIcon /> <span>New User</span>
              </Button>
            </VCenterRow>
            <ResizeTable
              data={userSearchResults?.users ?? []}
              columns={columns}
              //className="min-h-dvh"
            />

            <HCenterCol className="text-xs">
              <PaginationComponent
                rounded="full"
                currentPage={page.page}
                setCurrentPage={(p) => {
                  setPage({ ...page, page: p })
                }}
                itemsPerPage={page.pageSize}
                itemCount={userSearchResults?.stats.count ?? 0}
              />
            </HCenterCol>
          </BaseCol>
        </CenterCol>
      </AdminLayout>
    </>
  )
}

export function AdminUserDashboardQueryPage() {
  return (
    <ClientLayout>
      <AdminUserDashboardPage />
    </ClientLayout>
  )
}
