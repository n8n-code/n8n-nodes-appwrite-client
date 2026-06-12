import type { INodeProperties } from 'n8n-workflow';

export const functionsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Functions"
					]
				}
			},
			"options": [
				{
					"name": "Functions List Executions",
					"value": "Functions List Executions",
					"action": "List Executions",
					"description": "Get a list of all the current user function execution logs. You can use the query params to filter your results. On admin mode, this endpoint will return a list of all of the project's executions. [Learn more about different API modes](/docs/admin).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/functions/{{$parameter[\"functionId\"]}}/executions"
						}
					}
				},
				{
					"name": "Functions Create Execution",
					"value": "Functions Create Execution",
					"action": "Create Execution",
					"description": "Trigger a function execution. The returned object will return you the current execution status. You can ping the `Get Execution` endpoint to get updates on the current execution status. Once this endpoint is called, your function execution process will start asynchronously.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/functions/{{$parameter[\"functionId\"]}}/executions"
						}
					}
				},
				{
					"name": "Functions Get Execution",
					"value": "Functions Get Execution",
					"action": "Get Execution",
					"description": "Get a function execution log by its unique ID.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/functions/{{$parameter[\"functionId\"]}}/executions/{{$parameter[\"executionId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /functions/{functionId}/executions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Functions"
					],
					"operation": [
						"Functions List Executions"
					]
				}
			}
		},
		{
			"displayName": "Function ID",
			"name": "functionId",
			"required": true,
			"description": "Function unique ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Functions"
					],
					"operation": [
						"Functions List Executions"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "search",
			"description": "Search term to filter your list results. Max length: 256 chars.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Functions"
					],
					"operation": [
						"Functions List Executions"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Results limit value. By default will return maximum 25 results. Maximum of 100 results allowed per request.",
			"default": 25,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Functions"
					],
					"operation": [
						"Functions List Executions"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"description": "Results offset. The default value is 0. Use this param to manage pagination.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "offset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Functions"
					],
					"operation": [
						"Functions List Executions"
					]
				}
			}
		},
		{
			"displayName": "Order Type",
			"name": "orderType",
			"description": "Order result by ASC or DESC order.",
			"default": "ASC",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "orderType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Functions"
					],
					"operation": [
						"Functions List Executions"
					]
				}
			}
		},
		{
			"displayName": "X Appwrite JWT (Header)",
			"name": "security_jwt",
			"type": "string",
			"default": "",
			"description": "Your secret JSON Web Token",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-Appwrite-JWT": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Functions"
					],
					"operation": [
						"Functions List Executions"
					]
				}
			}
		},
		{
			"displayName": "X Appwrite Project (Header)",
			"name": "security_project",
			"type": "string",
			"default": "",
			"description": "Your project ID",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-Appwrite-Project": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Functions"
					],
					"operation": [
						"Functions List Executions"
					]
				}
			}
		},
		{
			"displayName": "POST /functions/{functionId}/executions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Functions"
					],
					"operation": [
						"Functions Create Execution"
					]
				}
			}
		},
		{
			"displayName": "Function ID",
			"name": "functionId",
			"required": true,
			"description": "Function unique ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Functions"
					],
					"operation": [
						"Functions Create Execution"
					]
				}
			}
		},
		{
			"displayName": "Data",
			"name": "data",
			"type": "string",
			"default": "",
			"description": "String of custom data to send to function.",
			"routing": {
				"send": {
					"property": "data",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Functions"
					],
					"operation": [
						"Functions Create Execution"
					]
				}
			}
		},
		{
			"displayName": "X Appwrite JWT (Header)",
			"name": "security_jwt",
			"type": "string",
			"default": "",
			"description": "Your secret JSON Web Token",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-Appwrite-JWT": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Functions"
					],
					"operation": [
						"Functions Create Execution"
					]
				}
			}
		},
		{
			"displayName": "X Appwrite Project (Header)",
			"name": "security_project",
			"type": "string",
			"default": "",
			"description": "Your project ID",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-Appwrite-Project": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Functions"
					],
					"operation": [
						"Functions Create Execution"
					]
				}
			}
		},
		{
			"displayName": "GET /functions/{functionId}/executions/{executionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Functions"
					],
					"operation": [
						"Functions Get Execution"
					]
				}
			}
		},
		{
			"displayName": "Function ID",
			"name": "functionId",
			"required": true,
			"description": "Function unique ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Functions"
					],
					"operation": [
						"Functions Get Execution"
					]
				}
			}
		},
		{
			"displayName": "Execution ID",
			"name": "executionId",
			"required": true,
			"description": "Execution unique ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Functions"
					],
					"operation": [
						"Functions Get Execution"
					]
				}
			}
		},
		{
			"displayName": "X Appwrite JWT (Header)",
			"name": "security_jwt",
			"type": "string",
			"default": "",
			"description": "Your secret JSON Web Token",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-Appwrite-JWT": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Functions"
					],
					"operation": [
						"Functions Get Execution"
					]
				}
			}
		},
		{
			"displayName": "X Appwrite Project (Header)",
			"name": "security_project",
			"type": "string",
			"default": "",
			"description": "Your project ID",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-Appwrite-Project": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Functions"
					],
					"operation": [
						"Functions Get Execution"
					]
				}
			}
		},
];
