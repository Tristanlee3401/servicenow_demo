import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    acl_demo_create: {
                        table: 'sys_security_acl'
                        id: '0b7ed41ad35344aeaea34a5913e734e5'
                    }
                    acl_demo_delete: {
                        table: 'sys_security_acl'
                        id: 'a0b26b59959a48d5894bff2d47f2d81e'
                    }
                    acl_demo_read: {
                        table: 'sys_security_acl'
                        id: 'f7bea9ad92bf450fbc6f42377d28d1a3'
                    }
                    acl_demo_write: {
                        table: 'sys_security_acl'
                        id: 'fa9def67ab6545f49f070aa48a6bd082'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '9452ab69f67c45ac9b801fa3fee5b40d'
                    }
                    br0: {
                        table: 'sys_script'
                        id: '462ea690b05342ac99fa4e7ccdb5aeb8'
                        deleted: true
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: '23311cf35cfd42ae8d4bd8ec80a4361d'
                        deleted: true
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '037642a63f7d4cf7b2ad4dafc1d33c38'
                    }
                    src_server_script_js: {
                        table: 'sys_module'
                        id: '38710484f69f48ec89928434a836e6c9'
                        deleted: true
                    }
                }
                composite: [
                    {
                        table: 'sys_documentation'
                        id: '0698effa72864866a982a603323b893b'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '092c3a14b00040f0a9f910c255004152'
                        key: {
                            sys_security_acl: 'f7bea9ad92bf450fbc6f42377d28d1a3'
                            sys_user_role: {
                                id: '8f3282f51ea74369ac69529c5eb69952'
                                key: {
                                    name: 'x_snc_demo_sidebar.demo_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '12b38ee04edb494694763cdf5f4fe9b2'
                        key: {
                            name: 'x_snc_demo_sidebar.demo_maintainer'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1ba6dfc75c4e4aa5986491252939a5e6'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'persona_role'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2913638ebbbf4f668504b0960342cf89'
                        key: {
                            sys_security_acl: 'a0b26b59959a48d5894bff2d47f2d81e'
                            sys_user_role: {
                                id: '12b38ee04edb494694763cdf5f4fe9b2'
                                key: {
                                    name: 'x_snc_demo_sidebar.demo_maintainer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '297960c99cd34998af88b5a4ac0c5b5b'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'customer_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2eb872a1ad054926ad0fddf7fffae85b'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'scenario_title'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '37247ff6a6a14453b6bdbd00c87e322b'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'persona_name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4a951e53d205479592e5a9efbff65676'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'customer_logo'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '65ce74199fcf42e7a307ca39ca7d4b1d'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '67a6c83f233e4b77a3e9c7680a8110c5'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'layout'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '744abb8a917f42b3a2fcc96280e0f02b'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'flow_steps'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7960588dff2442e495b3e092482381db'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'scenario_subtitle'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7bcd1388e8f443249146e2f3c84abd9a'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7df812d30eac46cdad868e4f697a94d0'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'persona_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8585e6e1935947e7b59f05f3d5fc88c5'
                        key: {
                            sys_security_acl: '0b7ed41ad35344aeaea34a5913e734e5'
                            sys_user_role: {
                                id: '12b38ee04edb494694763cdf5f4fe9b2'
                                key: {
                                    name: 'x_snc_demo_sidebar.demo_maintainer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '8f3282f51ea74369ac69529c5eb69952'
                        key: {
                            name: 'x_snc_demo_sidebar.demo_user'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8fd6559ff254464a92365e5965f5be41'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'persona_photo'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '96c5f24ea70f4438a510d8187efd1f4c'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'layout'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '99f3d6c65c044dac8f2b03f33d372176'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'customer_name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9ea394ca405e45f5bb30bcadecbd21e4'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'scenario_title'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a0b3189a809548ba93513ca7a4fc530b'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'layout'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'b21b868b2de04f349fec0f7159aadf8b'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: 'b2232a38ab1b471db064cd85cd69caae'
                        key: {
                            role: {
                                id: '12b38ee04edb494694763cdf5f4fe9b2'
                                key: {
                                    name: 'x_snc_demo_sidebar.demo_maintainer'
                                }
                            }
                            contains: {
                                id: '8f3282f51ea74369ac69529c5eb69952'
                                key: {
                                    name: 'x_snc_demo_sidebar.demo_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b2ef482a34ad471d83f5c8475502acc6'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'scenario_subtitle'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b730abf455fd4223b9101b93a9d138ed'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'layout'
                            value: 'persona_card'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'cca3df5767cc44c4840873d69a91beab'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd262ad981d834468b468781149c295fc'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd696385ab9794ef49c5e24f6c85ece0b'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'customer_logo'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f385b7a7de3548f79dcebbec68a52709'
                        key: {
                            sys_security_acl: 'fa9def67ab6545f49f070aa48a6bd082'
                            sys_user_role: {
                                id: '12b38ee04edb494694763cdf5f4fe9b2'
                                key: {
                                    name: 'x_snc_demo_sidebar.demo_maintainer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f425f46e0ef041eeb5eb630ba5f8aa69'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'persona_role'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f4d55a70801a401890f03b72debead0c'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'persona_photo'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f7d5dd4caf7942adb1b4775218d645ce'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'layout'
                            value: 'scenario_flow'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f9ec4ee22a7d465aa8546513bf757e2c'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'flow_steps'
                        }
                    },
                ]
            }
        }
    }
}
