(function () {
	// A sys_id is always 32 hex characters, so this one pattern checks the url parameter and the image ids.
	var RECORD_IDENTIFIER_PATTERN = /^[0-9a-f]{32}$/
	var ATTACHMENT_URL_PREFIX = '/sys_attachment.do?sys_id='
	var MAXIMUM_STEP_COUNT = 30
	var MAXIMUM_FIELD_LENGTH = 80
	var DEFAULT_ICON = 'document'
	var KNOWN_ICON_NAMES = ['document', 'user', 'check', 'cart', 'ticket', 'truck']

	// Returns an empty string when the stored value is empty or not a 32-character hex id.
	function build_attachment_url(stored_value) {
		if (!RECORD_IDENTIFIER_PATTERN.test(String(stored_value || '')))
			return ''
		return ATTACHMENT_URL_PREFIX + stored_value
	}

	// Trims whitespace and cuts the text to the field limit. A missing value becomes an empty string.
	function clean_field(raw_text) {
		return String(raw_text || '').trim().substring(0, MAXIMUM_FIELD_LENGTH)
	}

	// One line is "Step name | Actor | Role note | Icon". A line without a step name is skipped.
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

	// Deny by default: every early return below leaves this message in place.
	data.error_message = 'This demo is not available.'

	// Anything that is not a 32-character hex id is refused before the database is asked.
	var demo_record_identifier = String($sp.getParameter('demo') || '')
	if (!RECORD_IDENTIFIER_PATTERN.test(demo_record_identifier))
		return

	// GlideRecordSecure applies the ACLs, so a user without demo_user gets nothing.
	var demo_record = new GlideRecordSecure('x_2342387_sidebar_demo')
	if (!demo_record.get(demo_record_identifier))
		return

	// getValue returns "1" for a ticked Active box. An inactive demo looks the same as a missing one.
	if (demo_record.getValue('active') !== '1')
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
