/*
 * The cross-scope permission the sidebar widget needs, shipped in code.
 *
 * Docs: npx @servicenow/sdk explain crossscopeprivilege-api
 */
import '@servicenow/sdk/global'
import { CrossScopePrivilege } from '@servicenow/sdk/core'

/*
 * The permission the widget needs to call GlideRecordSecure.getValue.
 * Declared here so a new instance has it without waiting for the platform.
 */
export const record_value_privilege = CrossScopePrivilege({
	$id: Now.ID['record_value_privilege'],
	operation: 'execute',
	status: 'allowed',
	targetName: 'GlideRecordSecure.getValue',
	targetScope: 'global',
	targetType: 'scriptable'
})
