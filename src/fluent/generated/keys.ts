import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    access_control_create: {
                        table: 'sys_security_acl'
                        id: 'f30964e1fdb743d79561c742db3ccba5'
                    }
                    access_control_delete: {
                        table: 'sys_security_acl'
                        id: '1ab27295a29c43d09b90414fbf4f7678'
                    }
                    access_control_read: {
                        table: 'sys_security_acl'
                        id: '28f9db93cda144aeb7e13e4b98d719b2'
                    }
                    access_control_write: {
                        table: 'sys_security_acl'
                        id: '6397a564ca7b47bc938dba1a376e6a5e'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '95c365e6d3f84a4b9bd3d90023c1758a'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'a49d894c713f4f478a91400879e76d16'
                    }
                }
                composite: [
                    {
                        table: 'sys_documentation'
                        id: '161143073de94b7abdada523f7c9c8f5'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'flow_steps'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1d3fd8f1efad463383743fca5cce62e2'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'layout'
                            value: 'persona_card'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '22fc1714cfbd470ba83c075b51e9b68e'
                        key: {
                            name: 'x_snc_demo_sidebar.demo_user'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2df276c0d7af4c73a5fb088d7f52c6ff'
                        key: {
                            sys_security_acl: 'f30964e1fdb743d79561c742db3ccba5'
                            sys_user_role: {
                                id: '90410208f86d42eebf595c3282c000c9'
                                key: {
                                    name: 'x_snc_demo_sidebar.demo_maintainer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '31da4130872d4c4bbe1266bcf6142746'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3fba5b50fda44820880b150fe30fcfd9'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'customer_logo'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '406a871580244f1e9598aec1941289cc'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'persona_name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '46fc5db5737441fa8f89c725d1b31075'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '4fab493c9ca842fea85b43489cd60364'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'layout'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '523c3156a02f4e1da01934eefce47573'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'persona_role'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5d5283989c504a789ef4c73d770ca686'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'persona_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6dbe8e41f8844cc69054aef3f7ab88e3'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'layout'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6ff6512d89374aac857a85fc8b18b736'
                        key: {
                            sys_security_acl: '1ab27295a29c43d09b90414fbf4f7678'
                            sys_user_role: {
                                id: '90410208f86d42eebf595c3282c000c9'
                                key: {
                                    name: 'x_snc_demo_sidebar.demo_maintainer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '78f51b939b24427cb24ce3fad3da9ea2'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'customer_logo'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7a08eb3c4d6b483da016ccb195d36a2b'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'scenario_subtitle'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7c9dc8e4bba1417fbb1f66fcc8217ec8'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'customer_name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '80309f93fc7b457584bcead012621a62'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'persona_photo'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '84266514488b4da29f18430bdf96897e'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'persona_photo'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8fe27af9034448f9a56ec94657a4fb4a'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '90410208f86d42eebf595c3282c000c9'
                        key: {
                            name: 'x_snc_demo_sidebar.demo_maintainer'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '90f06be2bb5c43be876bfe1f7fb6a25b'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a623ad6bb9e8430a93ba95dec2153d11'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'scenario_title'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b4f747bef044494e9a1544dc9e4ffbc7'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'persona_role'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'b53f8e6542ee4be4be4fd2e3a149b8ab'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'b5a76eebeca14c29aac984363ebe8a6f'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bc0a3cb0a61e40b595d79373e7dd8719'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'layout'
                            value: 'scenario_flow'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c682af0d282148f093582d0abae6ac3d'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'scenario_title'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd1fb8c27ef214627be0eb5cb231e8e3e'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'customer_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd5987bd1021e4e21920996c811eb51b0'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'layout'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e2a81af7d13849288016c9d72cb84e7c'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'flow_steps'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ed4404d543064370af21105d85f0b570'
                        key: {
                            sys_security_acl: '28f9db93cda144aeb7e13e4b98d719b2'
                            sys_user_role: {
                                id: '22fc1714cfbd470ba83c075b51e9b68e'
                                key: {
                                    name: 'x_snc_demo_sidebar.demo_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f43c7e4cab5746368acfa76cda0fbe62'
                        key: {
                            name: 'x_snc_demo_sidebar_demo'
                            element: 'scenario_subtitle'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f7a943090eb648a8ba7df593f339a664'
                        key: {
                            sys_security_acl: '6397a564ca7b47bc938dba1a376e6a5e'
                            sys_user_role: {
                                id: '90410208f86d42eebf595c3282c000c9'
                                key: {
                                    name: 'x_snc_demo_sidebar.demo_maintainer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: 'f848ab7b65384739b1c0d4a6ab514969'
                        key: {
                            role: {
                                id: '90410208f86d42eebf595c3282c000c9'
                                key: {
                                    name: 'x_snc_demo_sidebar.demo_maintainer'
                                }
                            }
                            contains: {
                                id: '22fc1714cfbd470ba83c075b51e9b68e'
                                key: {
                                    name: 'x_snc_demo_sidebar.demo_user'
                                }
                            }
                        }
                    },
                ]
            }
        }
    }
}
