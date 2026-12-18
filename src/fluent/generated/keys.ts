import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    access_control_create: {
                        table: 'sys_security_acl'
                        id: 'bf1578367e374f76bb77162ac2c27de2'
                    }
                    access_control_delete: {
                        table: 'sys_security_acl'
                        id: '8bcbeef036af4f37b30c713be4594b53'
                    }
                    access_control_read: {
                        table: 'sys_security_acl'
                        id: 'e9f5ce8e2bae4c1a8ec57a2faf63d1f8'
                    }
                    access_control_write: {
                        table: 'sys_security_acl'
                        id: '32ca742b0b7646ea87f42f7096e8a8ed'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '518a054cf9284e51872a910c6864282d'
                    }
                    demo_sidebar_list_module: {
                        table: 'sys_app_module'
                        id: '3683f2cadb8649bba197a92286bd7bd5'
                    }
                    demo_sidebar_menu: {
                        table: 'sys_app_application'
                        id: '6484bd24293b454b9badf03b2bd72aaa'
                    }
                    flow_steps_note: {
                        table: 'sys_ui_annotation'
                        id: 'f82f209bd4be46d38e1b335bb19e277a'
                    }
                    icons_note: {
                        table: 'sys_ui_annotation'
                        id: '582e30faf5a64b07979f68d7ced22177'
                    }
                    open_sidebar: {
                        table: 'sys_ui_action'
                        id: '9ab7f67f5a684b84ab225c68cf449121'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '52c0ddb0b5ab44e59f2819c53548bf24'
                    }
                    record_value_privilege: {
                        table: 'sys_scope_privilege'
                        id: '74f2cb047208442c9b9199e414b107f8'
                    }
                    sidebar_column: {
                        table: 'sp_column'
                        id: '989c512e00814213ac48df6bd548cb28'
                    }
                    sidebar_container: {
                        table: 'sp_container'
                        id: '159dd115fef540d49c7076562b9e74e9'
                    }
                    sidebar_instance: {
                        table: 'sp_instance'
                        id: '48a98ccd276b4b7181726522dba6bcf2'
                    }
                    sidebar_portal: {
                        table: 'sp_portal'
                        id: '3744857c5d0a46a5b02aac1d4a81771f'
                    }
                    sidebar_row: {
                        table: 'sp_row'
                        id: '76ebb17e01d34e58b399cbc0c59f769b'
                    }
                    sidebar_theme: {
                        table: 'sp_theme'
                        id: '25fec2088c3f46d59f6fdb09e81fd943'
                    }
                    sidebar_widget: {
                        table: 'sp_widget'
                        id: 'e947f0b3bace4f0ca9c4b69e25940f32'
                    }
                }
                composite: [
                    {
                        table: 'sys_documentation'
                        id: '00bfa0ac9f964924aa434f5bf044bc6b'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'layout'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '03b5dd63c7364bd0840ec8ca0da7d62b'
                        key: {
                            sys_ui_section: {
                                id: '51828db6b61d45a4ba1a3695b41d04ee'
                                key: {
                                    name: 'x_2342387_sidebar_demo'
                                    caption: 'Persona card'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'persona_photo'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '050bdb218e9d4582a9c2f688bca2e1a1'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'persona_photo'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '06e9bf4f170e4be78615129f2ab20c42'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'flow_steps'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '09007503d39f4744be4d1ed5d75352ec'
                        key: {
                            sys_ui_form: {
                                id: '798f2a7569864f449686be9c5736b84e'
                                key: {
                                    name: 'x_2342387_sidebar_demo'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '51828db6b61d45a4ba1a3695b41d04ee'
                                key: {
                                    name: 'x_2342387_sidebar_demo'
                                    caption: 'Persona card'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0d40a187c84f464eb628ab6d79b3069c'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'scenario_subtitle'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '0e66cc6eb2804076a2d7f1d094962fa5'
                        deleted: true
                        key: {
                            table: 'x_2342387_sidebar_demo'
                            short_description: 'Grey out the flow fields for a persona card'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '0e9b7cd8451d404db058162c6ffe5f06'
                        deleted: true
                        key: {
                            sys_ui_form: {
                                id: '798f2a7569864f449686be9c5736b84e'
                                key: {
                                    name: 'x_2342387_sidebar_demo'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '5faabceeaec14fb7abcd45fb4200f52e'
                                key: {
                                    name: 'x_2342387_sidebar_demo'
                                    caption: 'Persona, card'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1467b5751f4c4156823422c6c878d64c'
                        key: {
                            sys_security_acl: '8bcbeef036af4f37b30c713be4594b53'
                            sys_user_role: {
                                id: '47c11385b00047ba872dc88ca1888a5a'
                                key: {
                                    name: 'x_2342387_sidebar.demo_maintainer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '199cb819487943108717db5b92a233f7'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '5faabceeaec14fb7abcd45fb4200f52e'
                                key: {
                                    name: 'x_2342387_sidebar_demo'
                                    caption: 'Persona, card'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'persona_photo'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1a546cb6fb6e44bf80582223ad8e173d'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1f58ddb9c3fc44eaaa6d11e452e1852a'
                        key: {
                            sys_ui_section: {
                                id: '579c32467b1c41a898917391575b9868'
                                key: {
                                    name: 'x_2342387_sidebar_demo'
                                    caption: 'Customer'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'layout'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '2017f7f1215047269a7e0932c2f93a1b'
                        key: {
                            name: 'x_2342387_sidebar.demo_user'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '20869fb0f5ac4ef796805cd59f1f5b30'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '5faabceeaec14fb7abcd45fb4200f52e'
                                key: {
                                    name: 'x_2342387_sidebar_demo'
                                    caption: 'Persona, card'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'persona_role'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '24f1dda74fce4741b1b291b0837eccf8'
                        key: {
                            sys_ui_section: {
                                id: 'fc3c25f3a8094e539e1e7bf6d9fade1a'
                                key: {
                                    name: 'x_2342387_sidebar_demo'
                                    caption: 'Scenario flow'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'flow_steps'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '286b1e5401754cc4a4f2d3f110ce594b'
                        key: {
                            sys_ui_section: {
                                id: '51828db6b61d45a4ba1a3695b41d04ee'
                                key: {
                                    name: 'x_2342387_sidebar_demo'
                                    caption: 'Persona card'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'persona_name'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '2b4b97be545849b794e73e094cfd448d'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: '0e66cc6eb2804076a2d7f1d094962fa5'
                                key: {
                                    table: 'x_2342387_sidebar_demo'
                                    short_description: 'Grey out the flow fields for a persona card'
                                }
                            }
                            field: 'flow_steps'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '35be69e90fd64b3bbc7015c4cc27c41c'
                        key: {
                            role: {
                                id: '47c11385b00047ba872dc88ca1888a5a'
                                key: {
                                    name: 'x_2342387_sidebar.demo_maintainer'
                                }
                            }
                            contains: {
                                id: '2017f7f1215047269a7e0932c2f93a1b'
                                key: {
                                    name: 'x_2342387_sidebar.demo_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '39e381b6786b4e589370037e157caf39'
                        key: {
                            sys_ui_section: {
                                id: 'fc3c25f3a8094e539e1e7bf6d9fade1a'
                                key: {
                                    name: 'x_2342387_sidebar_demo'
                                    caption: 'Scenario flow'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'scenario_title'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '3d93f3d7a81e4c0f889f5a0f419dcf93'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: '0e66cc6eb2804076a2d7f1d094962fa5'
                                key: {
                                    table: 'x_2342387_sidebar_demo'
                                    short_description: 'Grey out the flow fields for a persona card'
                                }
                            }
                            field: 'scenario_subtitle'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3edca05b61144ba18fa0670a83803433'
                        key: {
                            sys_ui_section: {
                                id: '51828db6b61d45a4ba1a3695b41d04ee'
                                key: {
                                    name: 'x_2342387_sidebar_demo'
                                    caption: 'Persona card'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'persona_role'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '42d70090f3d44ed3b7435c47d78cf606'
                        key: {
                            sys_ui_form: {
                                id: '798f2a7569864f449686be9c5736b84e'
                                key: {
                                    name: 'x_2342387_sidebar_demo'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'fc3c25f3a8094e539e1e7bf6d9fade1a'
                                key: {
                                    name: 'x_2342387_sidebar_demo'
                                    caption: 'Scenario flow'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '42fa46d297f244f79d002d8f7d6eb3ff'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '44e2f250db0344168c3e3ede2628099f'
                        key: {
                            sys_ui_section: {
                                id: 'fc3c25f3a8094e539e1e7bf6d9fade1a'
                                key: {
                                    name: 'x_2342387_sidebar_demo'
                                    caption: 'Scenario flow'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'f82f209bd4be46d38e1b335bb19e277a'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '47c11385b00047ba872dc88ca1888a5a'
                        key: {
                            name: 'x_2342387_sidebar.demo_maintainer'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '482a090a5c9e4213b075bac7943b079e'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '5faabceeaec14fb7abcd45fb4200f52e'
                                key: {
                                    name: 'x_2342387_sidebar_demo'
                                    caption: 'Persona, card'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'persona_name'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4bb8f9c3f6e346e991587fa2d381c844'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'layout'
                            value: 'scenario_flow'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '4fefeb37ccbf4193af7b0d234bd63c55'
                        key: {
                            table: 'x_2342387_sidebar_demo'
                            short_description: 'Hide the flow tab for a persona card'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '501a3968746e4f2792274bc39af96650'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'persona_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5076181b74e84824bbe1c4474aaca11f'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'persona_photo'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '51828db6b61d45a4ba1a3695b41d04ee'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            caption: 'Persona card'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '54106cfd296b40609256eafd1c059a83'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'customer_logo'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '579c32467b1c41a898917391575b9868'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            caption: 'Customer'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '5faabceeaec14fb7abcd45fb4200f52e'
                        deleted: true
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            caption: 'Persona, card'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '611e660a06964908a5899642b38fbd0d'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'customer_logo'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '61e04f170a234ef5ae91c9d759c84bb4'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'layout'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6ac8818fa10c4f23a239baab202b6ded'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'customer_name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7066168b3c0e47969df9182df35f1bf0'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'customer_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '798f2a7569864f449686be9c5736b84e'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7f24913da1d044959d372c9f4f56aa11'
                        key: {
                            sys_ui_section: {
                                id: '579c32467b1c41a898917391575b9868'
                                key: {
                                    name: 'x_2342387_sidebar_demo'
                                    caption: 'Customer'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'customer_name'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '81cbbf32788a4ecbace3a0557c2c2cfc'
                        key: {
                            sys_ui_section: {
                                id: '579c32467b1c41a898917391575b9868'
                                key: {
                                    name: 'x_2342387_sidebar_demo'
                                    caption: 'Customer'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '82dc3bf477dd478dad9d7da3450c8617'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'persona_role'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '851f71ce609e41b18cacfa1f61f46949'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: '0e66cc6eb2804076a2d7f1d094962fa5'
                                key: {
                                    table: 'x_2342387_sidebar_demo'
                                    short_description: 'Grey out the flow fields for a persona card'
                                }
                            }
                            field: 'scenario_title'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '928001d1bdb24e4e9814b7a4b1d62ebc'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'scenario_title'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '956101cfaf0841d4a7abcd64d1e73275'
                        key: {
                            table: 'x_2342387_sidebar_demo'
                            short_description: 'Hide out the persona tab for a scenario flow'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '994fe98fd93d4fdf9aed213f2810ea03'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: 'a60f1ef0d403474a9475e6b6044d320e'
                                key: {
                                    table: 'x_2342387_sidebar_demo'
                                    short_description: 'Hide the flow fields for a persona card'
                                }
                            }
                            field: 'scenario_subtitle'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '99b51af87c4f4897b6d918949ab8418c'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a293e88451a04176b1b14345b826ce14'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'a60f1ef0d403474a9475e6b6044d320e'
                        deleted: true
                        key: {
                            table: 'x_2342387_sidebar_demo'
                            short_description: 'Hide the flow fields for a persona card'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'acb14818dd1640eeb1d45e3bfa87dfa3'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'flow_steps'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b487e4e3b53a4a5e9116579c0a90f2bf'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'fc3c25f3a8094e539e1e7bf6d9fade1a'
                                key: {
                                    name: 'x_2342387_sidebar_demo'
                                    caption: 'Scenario flow'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'scenario_substitle'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b49b5ec80f18493aaaf2e8c3f712783a'
                        key: {
                            sys_ui_section: {
                                id: '579c32467b1c41a898917391575b9868'
                                key: {
                                    name: 'x_2342387_sidebar_demo'
                                    caption: 'Customer'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'customer_logo'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'b65bb22c4cd34a8d8d0bfccdbdb512fc'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: 'e06ced189faa4e6d8583c75146658762'
                                key: {
                                    table: 'x_2342387_sidebar_demo'
                                    short_description: 'Hide out the persona fields for a scenario flow'
                                }
                            }
                            field: 'persona_role'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'b9107cc614ba49a980c2a46d21d0785a'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bf43e2d3f48f4f41a29f6bd7ae3975d6'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'persona_role'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'bfe4041a1b8d43e0a0dac96aa7c9628c'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: 'a60f1ef0d403474a9475e6b6044d320e'
                                key: {
                                    table: 'x_2342387_sidebar_demo'
                                    short_description: 'Hide the flow fields for a persona card'
                                }
                            }
                            field: 'scenario_title'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c82a5cd11dff4cf1b453e0141d0fa836'
                        key: {
                            sys_security_acl: 'bf1578367e374f76bb77162ac2c27de2'
                            sys_user_role: {
                                id: '47c11385b00047ba872dc88ca1888a5a'
                                key: {
                                    name: 'x_2342387_sidebar.demo_maintainer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'cd664002a0824b48bc6e6f6c8da8c800'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: 'f0c7695b4a804319b60f29bf021d2552'
                                key: {
                                    table: 'x_2342387_sidebar_demo'
                                    short_description: 'Grey out the persona fields for a scenario flow'
                                }
                            }
                            field: 'persona_role'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'ce3fe8feaa3d4dd5bd7b61767c1ad06f'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'layout'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ce89c66b402b4a9cb9cc0aa4b97ce789'
                        key: {
                            sys_security_acl: 'e9f5ce8e2bae4c1a8ec57a2faf63d1f8'
                            sys_user_role: {
                                id: '2017f7f1215047269a7e0932c2f93a1b'
                                key: {
                                    name: 'x_2342387_sidebar.demo_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cf45ce69e0ca4e0692d327708cc9e2a6'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'scenario_subtitle'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sp_page'
                        id: 'd53f2d86f191432dab7478685218d54d'
                        key: {
                            id: 'x_2342387_sidebar_home'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd632baff9f4742baa970b3021fcbcf56'
                        key: {
                            sys_security_acl: '32ca742b0b7646ea87f42f7096e8a8ed'
                            sys_user_role: {
                                id: '47c11385b00047ba872dc88ca1888a5a'
                                key: {
                                    name: 'x_2342387_sidebar.demo_maintainer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd71d0313ba7a4536b6ecc524bd94df84'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ddf2f09bb6ac4a1fb12a9071710b0316'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'scenario_title'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'deadf9bfb35c46289ec6471701a2fcbe'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: 'f0c7695b4a804319b60f29bf021d2552'
                                key: {
                                    table: 'x_2342387_sidebar_demo'
                                    short_description: 'Grey out the persona fields for a scenario flow'
                                }
                            }
                            field: 'persona_photo'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'dfb2847d64884a7a8112430d9a199553'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'fc3c25f3a8094e539e1e7bf6d9fade1a'
                                key: {
                                    name: 'x_2342387_sidebar_demo'
                                    caption: 'Scenario flow'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'flow_stpes'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'e06ced189faa4e6d8583c75146658762'
                        deleted: true
                        key: {
                            table: 'x_2342387_sidebar_demo'
                            short_description: 'Hide out the persona fields for a scenario flow'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'e3c6fe6b850a4e0bac9d20a2e3a40920'
                        key: {
                            sys_ui_form: {
                                id: '798f2a7569864f449686be9c5736b84e'
                                key: {
                                    name: 'x_2342387_sidebar_demo'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '579c32467b1c41a898917391575b9868'
                                key: {
                                    name: 'x_2342387_sidebar_demo'
                                    caption: 'Customer'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e776dbb0ae0e44c6bb600fb1cde342fa'
                        key: {
                            sys_ui_section: {
                                id: 'fc3c25f3a8094e539e1e7bf6d9fade1a'
                                key: {
                                    name: 'x_2342387_sidebar_demo'
                                    caption: 'Scenario flow'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'scenario_subtitle'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'e9991b08bdaf4d1299237dc94526b29d'
                        key: {
                            sys_ui_action: '9ab7f67f5a684b84ab225c68cf449121'
                            sys_user_role: {
                                id: '2017f7f1215047269a7e0932c2f93a1b'
                                key: {
                                    name: 'x_2342387_sidebar.demo_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'ec0c5e6a35904517a479339542adc2ba'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: 'f0c7695b4a804319b60f29bf021d2552'
                                key: {
                                    table: 'x_2342387_sidebar_demo'
                                    short_description: 'Grey out the persona fields for a scenario flow'
                                }
                            }
                            field: 'persona_name'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'eeed469beed34dc68d61203fa3ad40f1'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: 'e06ced189faa4e6d8583c75146658762'
                                key: {
                                    table: 'x_2342387_sidebar_demo'
                                    short_description: 'Hide out the persona fields for a scenario flow'
                                }
                            }
                            field: 'persona_name'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'f0c7695b4a804319b60f29bf021d2552'
                        deleted: true
                        key: {
                            table: 'x_2342387_sidebar_demo'
                            short_description: 'Grey out the persona fields for a scenario flow'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f336c5fe73dc4120b2c09b990a087ac1'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'layout'
                            value: 'persona_card'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f574df5489df448fb5cd1a14466e5c5b'
                        key: {
                            sys_ui_section: {
                                id: 'fc3c25f3a8094e539e1e7bf6d9fade1a'
                                key: {
                                    name: 'x_2342387_sidebar_demo'
                                    caption: 'Scenario flow'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '582e30faf5a64b07979f68d7ced22177'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'f762ed9e9d1f49e69380f15f2df99091'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: 'e06ced189faa4e6d8583c75146658762'
                                key: {
                                    table: 'x_2342387_sidebar_demo'
                                    short_description: 'Hide out the persona fields for a scenario flow'
                                }
                            }
                            field: 'persona_photo'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f76a9cf1481e4e5ab02715bd8d9fbdf7'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'persona_name'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'f968775d09864d62b37da5befdbf6a78'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: 'a60f1ef0d403474a9475e6b6044d320e'
                                key: {
                                    table: 'x_2342387_sidebar_demo'
                                    short_description: 'Hide the flow fields for a persona card'
                                }
                            }
                            field: 'flow_steps'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'fc3c25f3a8094e539e1e7bf6d9fade1a'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            caption: 'Scenario flow'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                ]
            }
        }
    }
}
