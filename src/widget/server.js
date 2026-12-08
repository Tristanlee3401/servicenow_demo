(function () {
    var RECORD_IDENTIFIER_PATTERN = /^[0-9a-f]{32}$/
    data.error_message = 'This demo is not available.'

    var demo_record_identifier = String($sp.getParameter('demo') || '')
    if (!RECORD_IDENTIFIER_PATTERN.test(demo_record_identifier))
        return

    var demo_record = new GlideRecordSecure('x_snc_demo_sidebar_demo')
    if (!demo_record.get(demo_record_identifier))
        return

    data.layout = demo_record.getValue('layout')
    data.customer_name = demo_record.getValue('customer_name')
    data.active_raw = demo_record.getValue('active')
    data.customer_logo_raw = demo_record.getValue('customer_logo')
    data.persona_photo_raw = demo_record.getValue('persona_photo')
    data.flow_steps = demo_record.getValue('flow_steps')

    data,error_message = ''
})()
