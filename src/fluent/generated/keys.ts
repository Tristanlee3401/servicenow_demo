import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    access_control_create: {
                        table: 'sys_security_acl'
                        id: '3211cc1fcac24d88820043aa00a8fd78'
                    }
                    access_control_delete: {
                        table: 'sys_security_acl'
                        id: '7f8060c7c03949978f70ba036da10fa7'
                    }
                    access_control_read: {
                        table: 'sys_security_acl'
                        id: 'ebdf918b81fc4d0bab2ac0d925ff61f9'
                    }
                    access_control_write: {
                        table: 'sys_security_acl'
                        id: 'eeba235ba4c8458d92b3cad05a63320d'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '1e6cc6fc6b244b14a36f788f85f68d66'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '1a1343b9466645cd9c4a67f649a3379f'
                    }
                    sidebar_column: {
                        table: 'sp_column'
                        id: '11ec85214d1b4a8989f4f77fe6920028'
                    }
                    sidebar_container: {
                        table: 'sp_container'
                        id: 'cdc4f9251a554e109927c9c88ed45113'
                    }
                    sidebar_instance: {
                        table: 'sp_instance'
                        id: 'f9bbc045d83641179c212d5e8fc25a03'
                    }
                    sidebar_portal: {
                        table: 'sp_portal'
                        id: '85845d4cfc5447379a3227c1b78da3b4'
                    }
                    sidebar_row: {
                        table: 'sp_row'
                        id: '754b154db55445faa07cf79942975bee'
                    }
                    sidebar_theme: {
                        table: 'sp_theme'
                        id: '05f61b16951348a8bdcd1188e84b40ae'
                    }
                    sidebar_widget: {
                        table: 'sp_widget'
                        id: '136cb67e4a0746aea9da2e40a0087b02'
                    }
                }
                composite: [
                    {
                        table: 'sys_documentation'
                        id: '0ad54fa41952497c93991b0cd4b23deb'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'customer_logo'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '0deebb86c2c240db8b4dafcf3716f97f'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '10c916c86c3c4695b8ca0234c7e7a101'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '12253175002746dc8c695202109b637c'
                        key: {
                            role: {
                                id: '6d32614467d9454e9c274f25ad27b5d8'
                                key: {
                                    name: 'x_snc_demo_sidebar.demo_maintainer'
                                }
                            }
                            contains: {
                                id: '974f74855fe649fc81d2c499b85322a0'
                                key: {
                                    name: 'x_snc_demo_sidebar.demo_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '145dad2cd89f4982ab815fbb1942f2d9'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'persona_role'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1890421f81df4d87bc80690586c026c8'
                        key: {
                            sys_security_acl: 'ebdf918b81fc4d0bab2ac0d925ff61f9'
                            sys_user_role: {
                                id: '974f74855fe649fc81d2c499b85322a0'
                                key: {
                                    name: 'x_snc_demo_sidebar.demo_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '23392c7a3e924c0e8502fca8766d1db1'
                        key: {
                            sys_security_acl: '3211cc1fcac24d88820043aa00a8fd78'
                            sys_user_role: {
                                id: '6d32614467d9454e9c274f25ad27b5d8'
                                key: {
                                    name: 'x_snc_demo_sidebar.demo_maintainer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '27690407ee64495ab711d7ca104592da'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'layout'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '31099d78e6e4446ea9ba411b4d3eb031'
                        key: {
                            sys_security_acl: 'eeba235ba4c8458d92b3cad05a63320d'
                            sys_user_role: {
                                id: '6d32614467d9454e9c274f25ad27b5d8'
                                key: {
                                    name: 'x_snc_demo_sidebar.demo_maintainer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3aaf11c8c931493886bf52d76bd07774'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'scenario_subtitle'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '470333f58dff4bcf9de41ed4d687394d'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'scenario_subtitle'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '50c2a053cf5c4199928ff0f1031b6b57'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'layout'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '51ca7f3acd374839ac98fc2a6b079fba'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'persona_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6b8581e12d53436e84dff2b37592a556'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'flow_steps'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '6d32614467d9454e9c274f25ad27b5d8'
                        key: {
                            name: 'x_snc_demo_sidebar.demo_maintainer'
                        }
                    },
                    {
                        table: 'sp_page'
                        id: '7651e06ae4374b6f91c07cd3ffd2e19f'
                        key: {
                            id: 'x_snc_demo_sidebar_home'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '78beff2204994d33b5ee9d082635b3d3'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '88a86d85531244ae866360ec4206d97a'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '8f03390a3edb4498955b714db768757b'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '973900b1f29e4ecfb76662fe1f59a9c8'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'scenario_title'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '974f74855fe649fc81d2c499b85322a0'
                        key: {
                            name: 'x_snc_demo_sidebar.demo_user'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9bc8f7e984614ffdbdc834282a04d4d0'
                        key: {
                            sys_security_acl: '7f8060c7c03949978f70ba036da10fa7'
                            sys_user_role: {
                                id: '6d32614467d9454e9c274f25ad27b5d8'
                                key: {
                                    name: 'x_snc_demo_sidebar.demo_maintainer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'acdb946fd3b34b9994436100af0e64d0'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'layout'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b0d0f1b92f6e4977aa9538472f59b957'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'persona_photo'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b3318a8d04ee4b9b985b4f922aa00de6'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'flow_steps'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bbb18d188d4a4a79a2b7062166481bb1'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'be5e63e9eb6b47e4a27c7121188cc531'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'customer_name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ca6878ba911e4daf99dc5ee1bc321a79'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'persona_role'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ce5135af8ca941f393dd770ea4b502ec'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'layout'
                            value: 'persona_card'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd916c4df246d4f41b7cd99f0f2ca8b8f'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'scenario_title'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e41788fa47ca43a39b798b3e083e2dcb'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'customer_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e5fa709dfc2e4103bc1ad69f529f6d58'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'persona_photo'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ea0a5aed18ea4a35b394fe658413a746'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'persona_name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ec64bf915f794afcbf588fc05d595ba6'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'customer_logo'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f0614851a4e7404981cfcc54fa39ceef'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'layout'
                            value: 'scenario_flow'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                ]
            }
        }
    }
}
