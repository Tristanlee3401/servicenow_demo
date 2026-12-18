(function () {
	var ATTACHMENT_URL_PREFIX = '/sys_attachment.do?sys_id='
	var MAXIMUM_STEP_COUNT = 30
	var MAXIMUM_FIELD_LENGTH = 80
	var DEFAULT_ICON = 'document'

	/*
	 * Font Awesome 4.7 classes. The instance already serves the font.
	 * The keys are the names a consultant types in the Icon position.
	 */
	var ICON_CLASS_BY_NAME = {
		document: 'fa-file-text-o',
		user: 'fa-user',
		check: 'fa-check',
		cart: 'fa-shopping-cart',
		ticket: 'fa-ticket',
		truck: 'fa-truck'
	}

	// Returns the value as text. A missing value becomes an empty string.
	function to_text(value) {
		return String(value || '')
	}

	// Returns a field as plain text that fits the sidebar.
	function clean_field(raw_text) {
		var trimmed_text = to_text(raw_text).trim()
		return trimmed_text.substring(0, MAXIMUM_FIELD_LENGTH)
	}

	/*
	 * Returns the download address for the attachment stored in a field,
	 * or an empty string when the field holds none.
	 * The id is encoded so an odd stored value cannot change the address.
	 */
	function read_attachment_url(record, field_name) {
		var stored_value = record.getValue(field_name)
		if (stored_value)
			return ATTACHMENT_URL_PREFIX +
				encodeURIComponent(stored_value)
		return ''
	}

	/*
	 * One line is "Step name | Actor | Role note | Icon". A line without
	 * a step name is skipped, so one bad line cannot break the page.
	 */
	function parse_flow_step(line) {
		var fields = line.split('|')
		var step_name = clean_field(fields[0])
		var is_blank = step_name === ''
		if (is_blank)
			return null

		var requested_icon_name = clean_field(fields[3]).toLowerCase()
		var icon_class = ICON_CLASS_BY_NAME[DEFAULT_ICON]

		// An inherited name such as "constructor" must not count.
		if (ICON_CLASS_BY_NAME.hasOwnProperty(requested_icon_name))
			icon_class = ICON_CLASS_BY_NAME[requested_icon_name]

		return {
			step_name: step_name,
			actor: clean_field(fields[1]),
			role_note: clean_field(fields[2]),
			icon_class: icon_class
		}
	}

	// Returns the clean steps, capped so the sidebar stays short.
	function parse_flow_steps(flow_steps_text) {
		var steps = []
		var lines = to_text(flow_steps_text).split(/\r?\n/)
		for (var index = 0; index < lines.length; index++) {
			if (steps.length >= MAXIMUM_STEP_COUNT)
				break

			var step = parse_flow_step(lines[index])
			if (step !== null)
				steps.push(step)
		}
		return steps
	}

	/*
	 * Deny by default: the page shows this message unless the checks
	 * below pass.
	 */
	data.error_message = 'This demo is not available.'

	/*
	 * Refuses an empty parameter. The lookup below decides whether any
	 * other value is a real demo.
	 */
	var demo_record_identifier = to_text($sp.getParameter('demo'))
	var is_empty = demo_record_identifier === ''
	if (is_empty)
		return

	/*
	 * GlideRecordSecure applies the ACLs, so a user without demo_user
	 * gets nothing. The table name is the same as TABLE_NAME in names.ts.
	 * The SDK copies this file as text into the widget, so it keeps
	 * its own copy.
	 */
	var demo_record = new GlideRecordSecure('x_2342387_sidebar_demo')
	var is_missing = !demo_record.get(demo_record_identifier)
	if (is_missing)
		return

	/*
	 * An inactive demo is treated as missing, so a retired demo does not
	 * show.
	 */
	var is_inactive = demo_record.getValue('active') !== '1'
	if (is_inactive)
		return

	data.layout = demo_record.getValue('layout')
	data.customer_name = demo_record.getValue('customer_name')
	data.customer_logo_url = read_attachment_url(demo_record,
		'customer_logo')

	data.persona_name = demo_record.getValue('persona_name')
	data.persona_role = demo_record.getValue('persona_role')
	data.persona_photo_url = read_attachment_url(demo_record,
		'persona_photo')

	data.scenario_title = demo_record.getValue('scenario_title')
	data.scenario_subtitle = demo_record.getValue('scenario_subtitle')
	data.flow_steps = parse_flow_steps(demo_record.getValue('flow_steps'))

	data.error_message = ''
})()
