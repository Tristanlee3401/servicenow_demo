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
                    package_json: {
                        table: 'sys_module'
                        id: '52c0ddb0b5ab44e59f2819c53548bf24'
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
                        table: 'sys_dictionary'
                        id: '0d40a187c84f464eb628ab6d79b3069c'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'scenario_subtitle'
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
                        table: 'sys_dictionary'
                        id: '1a546cb6fb6e44bf80582223ad8e173d'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'active'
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
                        table: 'sys_documentation'
                        id: '42fa46d297f244f79d002d8f7d6eb3ff'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'NULL'
                            language: 'en'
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
                        table: 'sys_documentation'
                        id: '54106cfd296b40609256eafd1c059a83'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'customer_logo'
                            language: 'en'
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
                        table: 'sys_documentation'
                        id: '82dc3bf477dd478dad9d7da3450c8617'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'persona_role'
                            language: 'en'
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
                        table: 'sys_documentation'
                        id: 'acb14818dd1640eeb1d45e3bfa87dfa3'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'flow_steps'
                            language: 'en'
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
                        table: 'sys_dictionary'
                        id: 'f76a9cf1481e4e5ab02715bd8d9fbdf7'
                        key: {
                            name: 'x_2342387_sidebar_demo'
                            element: 'persona_name'
                        }
                    },
                ]
            }
        }
    }
}
