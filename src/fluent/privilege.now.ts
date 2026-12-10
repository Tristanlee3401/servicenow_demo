// The cross-scope permission the sidebar widget needs, shipped in code.
// Docs: npx @servicenow/sdk explain crossscopeprivilege-api
import '@servicenow/sdk/global'
import { CrossScopePrivilege } from '@servicenow/sdk/core'

// The instance auto-created this record on the first page load, Declaring it here means a
// reviewer's instance does not depend on auto-grant to run the widget.
export const record_value_privilege = CrossScopePrivilege({
	$id: Now.ID['record_value_privilege'],
	operation: 'execute',
	status: 'allowed',
	targetName: 'GlideRecordSecure.getValue',
	targetScope: 'global',
	targetType: 'scriptable',
})
	
