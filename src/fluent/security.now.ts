import '@servicenow/sdk/global'
import { Role, Acl } from '@servicenow/sdk/core'

const TABLE_NAME = 'x_snc_demo_sidebar_demo'

export const demo_user = Role({
    name: 'x_snc_demo_sidebar.demo_user',
    description: 'Can read demo sidebars and open the sidebar page.',
})

export const demo_maintainer = Role({
    name: 'x_snc_demo_sidebar.demo_maintainer',
    description: 'Can create, edit and delete demo sidebars. Includes demo_user.',
    containsRoles: [demo_user],
})

Acl({
    $id: Now.ID['access_control_read'],
    type: 'record',
    table: TABLE_NAME,
    operation: 'read',
    roles: [demo_user],
    decisionType: 'allow',
    active: true,
    adminOverrides: true,
    description: 'Read demo sidebars',
})

Acl({
    $id: Now.ID['access_control_create'],
    type: 'record',
    table: TABLE_NAME,
    operation: 'create',
    roles: [demo_maintainer],
    decisionType: 'allow',
    active: true,
    adminOverrides: true,
    description: 'Create demo sidebars',
})

Acl({
    $id: Now.ID['access_control_write'],
    type: 'record',
    table: TABLE_NAME,
    operation: 'write',
    roles: [demo_maintainer],
    decisionType: 'allow',
    active: true,
    adminOverrides: true,
    description: 'Edit demo sidebars',
})

Acl({
    $id: Now.ID['access_control_delete'],
    type: 'record',
    table: TABLE_NAME,
    operation: 'delete',
    roles: [demo_maintainer],
    decisionType: 'allow',
    active: true,
    adminOverrides: true,
    description: 'Delete demo sidebars',
})
