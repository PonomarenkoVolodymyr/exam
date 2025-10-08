


GET /api/patients/b170eff8-312e-4c04-b90e-27508b080915/episodes?page=1&page_size=500&managing_organization_id=e7373fb5-d098-43d8-9a90-abf0da092b60  HTTP/1.1
Host: api-preprod.ehealth.gov.ua
Authorization: Bearer MXpRcS9XT2hyZXlkNVJlQmZGOEJNUT09
API-key: ********************************
X-Custom-PSK: ********************************

Response code: 200

{
    "data": [
        {
            "care_manager": {
                "display_value": "Володимир Юрійович Пономаренко",
                "identifier": {
                    "type": {
                        "coding": [
                            {
                                "code": "employee",
                                "system": "eHealth\/resources"
                            }
                        ],
                        "text": null
                    },
                    "value": "bde65a88-abd2-4cb8-b93b-ae57f93dcf85"
                }
            },
            "closing_summary": null,
            "current_diagnoses": [
                {
                    "code": {
                        "coding": [
                            {
                                "code": "R05",
                                "system": "eHealth\/ICPC2\/condition_codes"
                            }
                        ],
                        "text": null
                    },
                    "condition": {
                        "display_value": null,
                        "identifier": {
                            "type": {
                                "coding": [
                                    {
                                        "code": "condition",
                                        "system": "eHealth\/resources"
                                    }
                                ],
                                "text": null
                            },
                            "value": "edb5c0fc-9b0a-4fc7-b95a-737333d31958"
                        }
                    },
                    "rank": 1,
                    "role": {
                        "coding": [
                            {
                                "code": "primary",
                                "system": "eHealth\/diagnosis_roles"
                            }
                        ],
                        "text": null
                    }
                }
            ],
            "diagnoses_history": [
                {
                    "date": "2025-10-01",
                    "diagnoses": [
                        {
                            "code": {
                                "coding": [
                                    {
                                        "code": "R05",
                                        "system": "eHealth\/ICPC2\/condition_codes"
                                    }
                                ],
                                "text": null
                            },
                            "condition": {
                                "display_value": null,
                                "identifier": {
                                    "type": {
                                        "coding": [
                                            {
                                                "code": "condition",
                                                "system": "eHealth\/resources"
                                            }
                                        ],
                                        "text": null
                                    },
                                    "value": "edb5c0fc-9b0a-4fc7-b95a-737333d31958"
                                }
                            },
                            "rank": 1,
                            "role": {
                                "coding": [
                                    {
                                        "code": "primary",
                                        "system": "eHealth\/diagnosis_roles"
                                    }
                                ],
                                "text": null
                            }
                        }
                    ],
                    "evidence": {
                        "display_value": null,
                        "identifier": {
                            "type": {
                                "coding": [
                                    {
                                        "code": "encounter",
                                        "system": "eHealth\/resources"
                                    }
                                ],
                                "text": null
                            },
                            "value": "a3df66bd-a179-4478-860b-be4c03a82f67"
                        }
                    },
                    "is_active": true
                }
            ],
            "explanatory_letter": null,
            "id": "dd459b7d-3e69-43a3-9625-d3c6624e3272",
            "inserted_at": "2025-10-01T09:40:53.293000Z",
            "managing_organization": {
                "display_value": "ЛИСЕНКО ВІТАЛІЙ ВАЛЕНТИНОВИЧ",
                "identifier": {
                    "type": {
                        "coding": [
                            {
                                "code": "legal_entity",
                                "system": "eHealth\/resources"
                            }
                        ],
                        "text": null
                    },
                    "value": "e7373fb5-d098-43d8-9a90-abf0da092b60"
                }
            },
            "name": "R05 Кашель",
            "period": {
                "end": null,
                "start": "2025-10-01T09:00:00Z"
            },
            "status": "active",
            "status_history": [
                {
                    "inserted_at": "2025-10-01T09:40:53.293000Z",
                    "inserted_by": "dbbeaf88-e6ad-4890-96e1-adc4840bd1d1",
                    "status": "active",
                    "status_reason": null
                }
            ],
            "status_reason": null,
            "type": {
                "code": "TREATMENT",
                "system": "eHealth\/episode_types"
            },
            "updated_at": "2025-10-01T09:40:53.293000Z"
        },
        {
            "care_manager": {
                "display_value": "Лікар Здоровий Новий",
                "identifier": {
                    "type": {
                        "coding": [
                            {
                                "code": "employee",
                                "system": "eHealth\/resources"
                            }
                        ],
                        "text": null
                    },
                    "value": "3fb71fd1-6aac-4230-aa67-a0929717c577"
                }
            },
            "closing_summary": null,
            "current_diagnoses": [
                {
                    "code": {
                        "coding": [
                            {
                                "code": "N89",
                                "system": "eHealth\/ICPC2\/condition_codes"
                            }
                        ],
                        "text": null
                    },
                    "condition": {
                        "display_value": null,
                        "identifier": {
                            "type": {
                                "coding": [
                                    {
                                        "code": "condition",
                                        "system": "eHealth\/resources"
                                    }
                                ],
                                "text": null
                            },
                            "value": "cb38cdfe-9aaa-11ef-9c5c-82f4859a870e"
                        }
                    },
                    "rank": 1,
                    "role": {
                        "coding": [
                            {
                                "code": "primary",
                                "system": "eHealth\/diagnosis_roles"
                            }
                        ],
                        "text": null
                    }
                }
            ],
            "diagnoses_history": [
                {
                    "date": "2024-10-29",
                    "diagnoses": [
                        {
                            "code": {
                                "coding": [
                                    {
                                        "code": "N89",
                                        "system": "eHealth\/ICPC2\/condition_codes"
                                    }
                                ],
                                "text": null
                            },
                            "condition": {
                                "display_value": null,
                                "identifier": {
                                    "type": {
                                        "coding": [
                                            {
                                                "code": "condition",
                                                "system": "eHealth\/resources"
                                            }
                                        ],
                                        "text": null
                                    },
                                    "value": "48672c55-95cf-11ef-9c5c-82f4859a870e"
                                }
                            },
                            "rank": 1,
                            "role": {
                                "coding": [
                                    {
                                        "code": "primary",
                                        "system": "eHealth\/diagnosis_roles"
                                    }
                                ],
                                "text": null
                            }
                        }
                    ],
                    "evidence": {
                        "display_value": null,
                        "identifier": {
                            "type": {
                                "coding": [
                                    {
                                        "code": "encounter",
                                        "system": "eHealth\/resources"
                                    }
                                ],
                                "text": null
                            },
                            "value": "48669f01-95cf-11ef-9c5c-82f4859a870e"
                        }
                    },
                    "is_active": true
                },
                {
                    "date": "2024-11-04",
                    "diagnoses": [
                        {
                            "code": {
                                "coding": [
                                    {
                                        "code": "N89",
                                        "system": "eHealth\/ICPC2\/condition_codes"
                                    }
                                ],
                                "text": null
                            },
                            "condition": {
                                "display_value": null,
                                "identifier": {
                                    "type": {
                                        "coding": [
                                            {
                                                "code": "condition",
                                                "system": "eHealth\/resources"
                                            }
                                        ],
                                        "text": null
                                    },
                                    "value": "cb38cdfe-9aaa-11ef-9c5c-82f4859a870e"
                                }
                            },
                            "rank": 1,
                            "role": {
                                "coding": [
                                    {
                                        "code": "primary",
                                        "system": "eHealth\/diagnosis_roles"
                                    }
                                ],
                                "text": null
                            }
                        }
                    ],
                    "evidence": {
                        "display_value": null,
                        "identifier": {
                            "type": {
                                "coding": [
                                    {
                                        "code": "encounter",
                                        "system": "eHealth\/resources"
                                    }
                                ],
                                "text": null
                            },
                            "value": "cb38108f-9aaa-11ef-9c5c-82f4859a870e"
                        }
                    },
                    "is_active": true
                }
            ],
            "explanatory_letter": null,
            "id": "48668ee6-95cf-11ef-9c5c-82f4859a870e",
            "inserted_at": "2024-10-29T08:24:58.183000Z",
            "managing_organization": {
                "display_value": "ЛИСЕНКО ВІТАЛІЙ ВАЛЕНТИНОВИЧ",
                "identifier": {
                    "type": {
                        "coding": [
                            {
                                "code": "legal_entity",
                                "system": "eHealth\/resources"
                            }
                        ],
                        "text": null
                    },
                    "value": "e7373fb5-d098-43d8-9a90-abf0da092b60"
                }
            },
            "name": "тестПМД4",
            "period": {
                "end": null,
                "start": "2024-10-29T08:22:45Z"
            },
            "status": "active",
            "status_history": [
                {
                    "inserted_at": "2024-10-29T08:24:58.183000Z",
                    "inserted_by": "f7bb4976-4a1a-478a-9d36-bb3980af0c2e",
                    "status": "active",
                    "status_reason": null
                }
            ],
            "status_reason": null,
            "type": {
                "code": "PHC",
                "system": "eHealth\/episode_types"
            },
            "updated_at": "2024-10-29T08:24:58.183000Z"
        },
        {
            "care_manager": {
                "display_value": "Віталій Норм Лисенко",
                "identifier": {
                    "type": {
                        "coding": [
                            {
                                "code": "employee",
                                "system": "eHealth\/resources"
                            }
                        ],
                        "text": null
                    },
                    "value": "3fb71fd1-6aac-4230-aa67-a0929717c577"
                }
            },
            "closing_summary": null,
            "current_diagnoses": [
                {
                    "code": {
                        "coding": [
                            {
                                "code": "R05",
                                "system": "eHealth\/ICPC2\/condition_codes"
                            }
                        ],
                        "text": null
                    },
                    "condition": {
                        "display_value": null,
                        "identifier": {
                            "type": {
                                "coding": [
                                    {
                                        "code": "condition",
                                        "system": "eHealth\/resources"
                                    }
                                ],
                                "text": null
                            },
                            "value": "60c16639-4773-4b49-b01a-f6ef939f88aa"
                        }
                    },
                    "rank": 1,
                    "role": {
                        "coding": [
                            {
                                "code": "primary",
                                "system": "eHealth\/diagnosis_roles"
                            }
                        ],
                        "text": null
                    }
                }
            ],
            "diagnoses_history": [
                {
                    "date": "2023-05-30",
                    "diagnoses": [
                        {
                            "code": {
                                "coding": [
                                    {
                                        "code": "R05",
                                        "system": "eHealth\/ICPC2\/condition_codes"
                                    }
                                ],
                                "text": null
                            },
                            "condition": {
                                "display_value": null,
                                "identifier": {
                                    "type": {
                                        "coding": [
                                            {
                                                "code": "condition",
                                                "system": "eHealth\/resources"
                                            }
                                        ],
                                        "text": null
                                    },
                                    "value": "60c16639-4773-4b49-b01a-f6ef939f88aa"
                                }
                            },
                            "rank": 1,
                            "role": {
                                "coding": [
                                    {
                                        "code": "primary",
                                        "system": "eHealth\/diagnosis_roles"
                                    }
                                ],
                                "text": null
                            }
                        }
                    ],
                    "evidence": {
                        "display_value": null,
                        "identifier": {
                            "type": {
                                "coding": [
                                    {
                                        "code": "encounter",
                                        "system": "eHealth\/resources"
                                    }
                                ],
                                "text": null
                            },
                            "value": "6d96de5e-2c21-4cd0-a918-ad3462a4e508"
                        }
                    },
                    "is_active": true
                }
            ],
            "explanatory_letter": null,
            "id": "d608dd07-de80-49a6-9d01-4b0b01fcfc55",
            "inserted_at": "2023-05-30T07:19:56.769000Z",
            "managing_organization": {
                "display_value": "ЛИСЕНКО ВІТАЛІЙ ВАЛЕНТИНОВИЧ",
                "identifier": {
                    "type": {
                        "coding": [
                            {
                                "code": "legal_entity",
                                "system": "eHealth\/resources"
                            }
                        ],
                        "text": null
                    },
                    "value": "e7373fb5-d098-43d8-9a90-abf0da092b60"
                }
            },
            "name": "Погане самопочуття",
            "period": {
                "end": null,
                "start": "2023-05-30T06:47:16Z"
            },
            "status": "active",
            "status_history": [
                {
                    "inserted_at": "2023-05-30T07:19:56.769000Z",
                    "inserted_by": "e4819310-04a0-485f-878e-3e4bb8700879",
                    "status": "active",
                    "status_reason": null
                }
            ],
            "status_reason": null,
            "type": {
                "code": "PHC",
                "system": "eHealth\/episode_types"
            },
            "updated_at": "2023-05-30T07:19:56.769000Z"
        },
        {
            "care_manager": {
                "display_value": "Віталій Норм Лисенко",
                "identifier": {
                    "type": {
                        "coding": [
                            {
                                "code": "employee",
                                "system": "eHealth\/resources"
                            }
                        ],
                        "text": null
                    },
                    "value": "8ee2b995-e6c1-46e9-aff1-62a17fea5c2d"
                }
            },
            "closing_summary": null,
            "current_diagnoses": [
                {
                    "code": {
                        "coding": [
                            {
                                "code": "R05",
                                "system": "eHealth\/ICPC2\/condition_codes"
                            }
                        ],
                        "text": null
                    },
                    "condition": {
                        "display_value": null,
                        "identifier": {
                            "type": {
                                "coding": [
                                    {
                                        "code": "condition",
                                        "system": "eHealth\/resources"
                                    }
                                ],
                                "text": null
                            },
                            "value": "f6624336-76f0-4ef7-bc2c-e63eaf22037b"
                        }
                    },
                    "rank": 1,
                    "role": {
                        "coding": [
                            {
                                "code": "primary",
                                "system": "eHealth\/diagnosis_roles"
                            }
                        ],
                        "text": null
                    }
                }
            ],
            "diagnoses_history": [
                {
                    "date": "2023-04-25",
                    "diagnoses": [
                        {
                            "code": {
                                "coding": [
                                    {
                                        "code": "R05",
                                        "system": "eHealth\/ICPC2\/condition_codes"
                                    }
                                ],
                                "text": null
                            },
                            "condition": {
                                "display_value": null,
                                "identifier": {
                                    "type": {
                                        "coding": [
                                            {
                                                "code": "condition",
                                                "system": "eHealth\/resources"
                                            }
                                        ],
                                        "text": null
                                    },
                                    "value": "f6624336-76f0-4ef7-bc2c-e63eaf22037b"
                                }
                            },
                            "rank": 1,
                            "role": {
                                "coding": [
                                    {
                                        "code": "primary",
                                        "system": "eHealth\/diagnosis_roles"
                                    }
                                ],
                                "text": null
                            }
                        }
                    ],
                    "evidence": {
                        "display_value": null,
                        "identifier": {
                            "type": {
                                "coding": [
                                    {
                                        "code": "encounter",
                                        "system": "eHealth\/resources"
                                    }
                                ],
                                "text": null
                            },
                            "value": "53c0b4f5-1e4f-447b-9f92-ec2e4fd22f42"
                        }
                    },
                    "is_active": true
                }
            ],
            "explanatory_letter": null,
            "id": "42d7eaea-318b-4110-88bf-43914b808a17",
            "inserted_at": "2023-04-25T09:14:18.503000Z",
            "managing_organization": {
                "display_value": "ЛИСЕНКО ВІТАЛІЙ ВАЛЕНТИНОВИЧ",
                "identifier": {
                    "type": {
                        "coding": [
                            {
                                "code": "legal_entity",
                                "system": "eHealth\/resources"
                            }
                        ],
                        "text": null
                    },
                    "value": "e7373fb5-d098-43d8-9a90-abf0da092b60"
                }
            },
            "name": "Кашель",
            "period": {
                "end": null,
                "start": "2023-04-25T09:08:56Z"
            },
            "status": "active",
            "status_history": [
                {
                    "inserted_at": "2023-04-25T09:14:18.503000Z",
                    "inserted_by": "e4819310-04a0-485f-878e-3e4bb8700879",
                    "status": "active",
                    "status_reason": null
                }
            ],
            "status_reason": null,
            "type": {
                "code": "PHC",
                "system": "eHealth\/episode_types"
            },
            "updated_at": "2023-04-25T09:14:18.503000Z"
        }
    ],
    "meta": {
        "code": 200,
        "type": "list",
        "url": "http:\/\/api-medical-events.me.svc.cluster.local\/api\/patients\/b170eff8-312e-4c04-b90e-27508b080915\/episodes",
        "request_id": "2260fac7-249f-4b16-85b3-69f685f812d9#411272"
    },
    "paging": {
        "total_pages": 1,
        "total_entries": 4,
        "page_size": 500,
        "page_number": 1
    }
}
