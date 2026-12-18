/*
 * Shows only the tabs of the chosen layout on the Demo Sidebar form.
 * Docs: npx @servicenow/sdk explain uipolicy-api
 */
import '@servicenow/sdk/global'
import { UiPolicy } from '@servicenow/sdk/core'
import { TABLE_NAME } from './names'

/*
 * The page shows one layout, so the other layout's fields only confuse.
 * A saved demo opens with the other layout hidden. A new choice undoes it.
 */
UiPolicy({
	$id: Now.ID['hide_scenario_flow_policy'],
	table: TABLE_NAME,
	shortDescription: 'Hide the flow tab for a persona card',
	conditions: 'layout=persona_card',
	runScripts: true,
	scriptTrue: `function onCondition() {
		g_form.setSectionDisplay('scenario_flow', false)
	}`,
	scriptFalse: `function onCondition() {
		g_form.setSectionDisplay('scenario_flow', true)
	}`,
	global: true,
	onLoad: true
})

UiPolicy({
	$id: Now.ID['hide_persona_card_policy'],
	table: TABLE_NAME,
	shortDescription: 'Hide out the persona tab for a scenario flow',
	conditions: 'layout=scenario_flow',
	runScripts: true,
	scriptTrue: `function onCondition() {
		g_form.setSectionDisplay('persona_card', false)
	}`,
	scriptFalse: `function onCondition() {
		g_form.setSectionDisplay('persona_card', true)
	}`,
	global: true,
	onLoad: true
})
