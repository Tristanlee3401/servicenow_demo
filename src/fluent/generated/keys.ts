import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '9452ab69f67c45ac9b801fa3fee5b40d'
                    }
                    br0: {
                        table: 'sys_script'
                        id: '462ea690b05342ac99fa4e7ccdb5aeb8'
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: '23311cf35cfd42ae8d4bd8ec80a4361d'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '037642a63f7d4cf7b2ad4dafc1d33c38'
                    }
                    src_server_script_js: {
                        table: 'sys_module'
                        id: '38710484f69f48ec89928434a836e6c9'
                    }
                }
            }
        }
    }
}
