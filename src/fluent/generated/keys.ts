import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    access_control_create: {
                        table: 'sys_security_acl'
                        id: '98cdb25ec885415785e88ddbb16c5f65'
                    }
                    access_control_delete: {
                        table: 'sys_security_acl'
                        id: 'c641425396534afb98439014007eca7c'
                    }
                    access_control_read: {
                        table: 'sys_security_acl'
                        id: '17c4d02eba8a463687280152ea3fc9bc'
                    }
                    access_control_write: {
                        table: 'sys_security_acl'
                        id: 'ed962f5045aa456ba449a4d53036664c'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'e85076d229824843bebe47cd68be9ed7'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '9fb2768035e346ee9be65af7858d5722'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '0daebe0fb2e6425b854e46b5536c3fdc'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'flow_steps'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '11126efe52f142f4b6ebf908fea7f7d1'
                        key: {
                            sys_security_acl: '17c4d02eba8a463687280152ea3fc9bc'
                            sys_user_role: {
                                id: 'a76f2cc9382048049a8c1bf30f433f8c'
                                key: {
                                    name: 'x_snc_demo_sidebar.demo_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '17f5f793fd49425b974676af57dc8579'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'persona_photo'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1903b32d6f8c4f8e95748e521ee3d6bf'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1f4b521566a4469ca946b9690087f912'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'persona_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '288cab43d5894fad83d27d38befff847'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'persona_role'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '2c636a6b8c6c4340945af743f3b16cb5'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'layout'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2fd8db48316c40c38a5cd34b850bb745'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'persona_role'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '30ae528b28a24d6c8c644642aaffc10b'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'customer_name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '30db74aeece64f2b824ce9f2402175a0'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'scenario_subtitle'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '347c1f4330054c3592019babba859bc6'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'customer_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3720ffd130f24db69c578270d86dcc15'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'scenario_title'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '377345ef183c43a68ffefa40c100c853'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'customer_logo'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '389cbca34b9045f9a29825ce78d2e8da'
                        key: {
                            sys_security_acl: 'c641425396534afb98439014007eca7c'
                            sys_user_role: {
                                id: 'be9a46b6cb9b4d059800e09e62367934'
                                key: {
                                    name: 'x_snc_demo_sidebar.demo_maintainer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '3a8fc78dc4924762b73c35bfedbf6bf2'
                        key: {
                            role: {
                                id: 'be9a46b6cb9b4d059800e09e62367934'
                                key: {
                                    name: 'x_snc_demo_sidebar.demo_maintainer'
                                }
                            }
                            contains: {
                                id: 'a76f2cc9382048049a8c1bf30f433f8c'
                                key: {
                                    name: 'x_snc_demo_sidebar.demo_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '52022a4e2c67475f97e1eb3cbdf0caa9'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'customer_logo'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '53fa8e11ef1943629a2de171f9615885'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6b9bb622946449039d393f5f5981fb7c'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'flow_steps'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '8dff723e86cd45539112ebd0e95319e2'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '94dd9cbaf5c2486faacb3dd425138252'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '993ead9ed52f4f209777f23e81718de8'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'scenario_subtitle'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'a76f2cc9382048049a8c1bf30f433f8c'
                        key: {
                            name: 'x_snc_demo_sidebar.demo_user'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bb3631b75ed842c6bc13cfd5e636025d'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bc00ab4e11d440ec8193c000989bdf3b'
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
                        id: 'bd1728df006a452ea983366fba68da7e'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'be9a46b6cb9b4d059800e09e62367934'
                        key: {
                            name: 'x_snc_demo_sidebar.demo_maintainer'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cbd0c499503b4bcca417e6fef2c1599f'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'layout'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cc6100b8ccd741beb99b6dc6a232267e'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'persona_photo'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd2a8ab4aa3eb4f2f856157f7c81572fd'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'layout'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'deac86b9ee2145f0a280f3b49b8519f1'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'scenario_title'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e3b53b06e58943d58bd056721b65d6f0'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'persona_name'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e7bbf88904ea4fafa47ebd548a62f761'
                        key: {
                            sys_security_acl: '98cdb25ec885415785e88ddbb16c5f65'
                            sys_user_role: {
                                id: 'be9a46b6cb9b4d059800e09e62367934'
                                key: {
                                    name: 'x_snc_demo_sidebar.demo_maintainer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f68d476a63454397aa127882f826410c'
                        key: {
                            sys_security_acl: 'ed962f5045aa456ba449a4d53036664c'
                            sys_user_role: {
                                id: 'be9a46b6cb9b4d059800e09e62367934'
                                key: {
                                    name: 'x_snc_demo_sidebar.demo_maintainer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f8964598689d4791b4595e5deede617d'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'layout'
                            value: 'persona_card'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                ]
            }
        }
    }
}
