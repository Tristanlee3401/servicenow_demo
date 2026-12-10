(function () {
	var RECORD_IDENTIFIER_PATTERN = /^[0-9a-f]{32}$/
	var ATTACHMENT_URL_PREFIX = '/sys_attachment.do?sys_id='

	// Returns an empty string when the stored value is empty or not a 32-character hex id.
	function build_attachment_url(stored_value) {
		if (!RECORD_IDENTIFIER_PATTERN.test(String(stored_value || '')))
			return ''
		return ATTACHMENT_URL_PREFIX + stored_value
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

	data.flow_steps = demo_record.getValue('flow_steps')

	data.error_message = ''
})()
