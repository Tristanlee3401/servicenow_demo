(function () {
	var ATTACHMENT_URL_PREFIX = '/sys_attachment.do?sys_id='
	var MAXIMUM_STEP_COUNT = 30
	var MAXIMUM_FIELD_LENGTH = 80
	var DEFAULT_ICON = 'document'
	var KNOWN_ICON_NAMES = ['document', 'user', 'check', 'cart', 'ticket', 'truck']

	// Returns the download address for a stored attachment id, or an empty string when there is none.
	// The id is encoded so an odd stored value cannot change the address.
	function build_attachment_url(stored_value) {
		if (stored_value)
			return ATTACHMENT_URL_PREFIX + encodeURIComponent(stored_value)
		return ''
	}

	// Returns a field as plain text that fits the sidebar. A missing value becomes an empty string.
	function clean_field(raw_text) {
		return String(raw_text || '').trim().substring(0, MAXIMUM_FIELD_LENGTH)
	}

	// One line is "Step name | Actor | Role note | Icon".
	// A line without a step name is skipped, so one bad line cannot break the page.
	function parse_flow_step(line) {
		var fields = line.split('|')
		var step_name = clean_field(fields[0])
		if (step_name === '')
			return null

		var icon_name = clean_field(fields[3]).toLowerCase()
		if (KNOWN_ICON_NAMES.indexOf(icon_name) === -1)
			icon_name = DEFAULT_ICON

		return {
			step_name: step_name,
			actor: clean_field(fields[1]),
			role_note: clean_field(fields[2]),
			icon_name: icon_name
		}
	}

	// Returns the clean steps, capped so the sidebar stays short.
	function parse_flow_steps(flow_steps_text) {
		var steps = []
		var lines = String(flow_steps_text || '').split(/\r?\n/)
		for (var line_index = 0; line_index < lines.length; line_index++) {
			if (steps.length >= MAXIMUM_STEP_COUNT)
				break

			var step = parse_flow_step(lines[line_index])
			if (step === null)
				continue
			steps.push(step)
		}
		return steps
	}

	// Deny by default: the page shows this message unless the checks below pass.
	data.error_message = 'This demo is not available.'

	// Refuses an empty parameter. The lookup below decides whether any other value is a real demo.
	var demo_record_identifier = String($sp.getParameter('demo') || '')
	if (demo_record_identifier === '')
		return

	// GlideRecordSecure applies the ACLs, so a user without demo_user gets nothing.
	// The table name is the same as TABLE_NAME in names.ts.
	// The SDK copies this file as text into the widget, so it keeps its own copy.
	var demo_record = new GlideRecordSecure('x_2342387_sidebar_demo')
	var is_found = demo_record.get(demo_record_identifier)
	if (!is_found)
		return

	// An inactive demo is treated as missing, so a retired demo does not show.
	var is_active = demo_record.getValue('active') === '1'
	if (!is_active)
		return

	data.layout = demo_record.getValue('layout')
	data.customer_name = demo_record.getValue('customer_name')
	data.customer_logo_url = build_attachment_url(demo_record.getValue('customer_logo'))
	data.persona_name = demo_record.getValue('persona_name')
	data.persona_role = demo_record.getValue('persona_role')
	data.persona_photo_url = build_attachment_url(demo_record.getValue('persona_photo'))
	data.scenario_title = demo_record.getValue('scenario_title')
	data.scenario_subtitle = demo_record.getValue('scenario_subtitle')
	data.flow_steps = parse_flow_steps(demo_record.getValue('flow_steps'))

	data.error_message = ''
})()
