#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema, ErrorCode, McpError, } from '@modelcontextprotocol/sdk/types.js';
import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();
// Tool definitions
const FIND_WORK_EMAIL_TOOL = {
    name: 'icypeas_find_work_email',
    description: 'Find a work email using name and company information.',
    inputSchema: {
        type: 'object',
        properties: {
            firstname: {
                type: 'string',
                description: 'The first name of the person',
            },
            lastname: {
                type: 'string',
                description: 'The last name of the person',
            },
            domainOrCompany: {
                type: 'string',
                description: 'The domain or company name',
            }
        },
        required: ['firstname', 'lastname', 'domainOrCompany'],
    },
};
const FIND_PEOPLE_COUNT_TOOL = {
    name: 'icypeas_find_people_count',
    description: 'Count people/contacts matching specific filters in the Icypeas database. ' +
        'Use this to validate how many decision-makers exist for an ICP (e.g. CTOs at SaaS companies in the US). ' +
        'Returns the total count of matching people WITHOUT charges. ' +
        'Combine filters to narrow down your ideal buyer persona.',
    inputSchema: {
        type: 'object',
        properties: {
            currentJobTitle: {
                type: 'object',
                description: 'Filter by current job title. E.g. {"include": ["CTO", "VP of Engineering"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Job titles to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Job titles to exclude' },
                },
            },
            pastJobTitle: {
                type: 'object',
                description: 'Filter by previous job titles. E.g. {"include": ["Developer", "Engineer"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Past titles to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Past titles to exclude' },
                },
            },
            currentCompanyName: {
                type: 'object',
                description: 'Filter by current employer name. E.g. {"include": ["Google", "Microsoft"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Company names to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Company names to exclude' },
                },
            },
            pastCompanyName: {
                type: 'object',
                description: 'Filter by previous employer name. E.g. {"include": ["Amazon"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Past company names to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Past company names to exclude' },
                },
            },
            currentCompanyWebsite: {
                type: 'object',
                description: 'Filter by current company domain. E.g. {"include": ["icypeas.com"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Domains to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Domains to exclude' },
                },
            },
            school: {
                type: 'object',
                description: 'Filter by educational institution. E.g. {"include": ["Stanford", "MIT"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Schools to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Schools to exclude' },
                },
            },
            skills: {
                type: 'object',
                description: 'Filter by professional skills. E.g. {"include": ["JavaScript", "Delphi", ".NET"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Skills to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Skills to exclude' },
                },
            },
            languages: {
                type: 'object',
                description: 'Filter by languages spoken. E.g. {"include": ["EN", "Spanish"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Languages to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Languages to exclude' },
                },
            },
            location: {
                type: 'object',
                description: 'Filter by geographic location. Use country codes (US, FR, MX) or city/region names. E.g. {"include": ["US", "UK"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Locations to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Locations to exclude' },
                },
            },
            keyword: {
                type: 'object',
                description: 'Full-profile keyword search across name, headline, summary, and experience. E.g. {"include": ["SaaS", "B2B"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Keywords to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Keywords to exclude' },
                },
            },
            firstname: {
                type: 'object',
                description: 'Filter by first name. E.g. {"include": ["John"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'First names to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'First names to exclude' },
                },
            },
            lastname: {
                type: 'object',
                description: 'Filter by last name. E.g. {"include": ["Doe"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Last names to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Last names to exclude' },
                },
            },
        },
        required: [],
    },
};
const FIND_COMPANIES_COUNT_TOOL = {
    name: 'icypeas_find_companies_count',
    description: 'Count companies matching specific filters in the Icypeas database. ' +
        'Use this to validate ICP market size (TAM) before launching campaigns. ' +
        'Returns the total count of matching companies WITHOUT charges. ' +
        'Combine filters to narrow down your ideal customer profile.',
    inputSchema: {
        type: 'object',
        properties: {
            industry: {
                type: 'object',
                description: 'Industry/sector filter. Examples: "Software development", "Real Estate", "Financial Services", "Healthcare". Use include to target, exclude to remove.',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Industries to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Industries to exclude' },
                },
            },
            location: {
                type: 'object',
                description: 'HQ location filter. Use country codes (US, FR, MX, BR, DE) or city/region names. E.g. {"include": ["US", "UK"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Locations to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Locations to exclude' },
                },
            },
            headcount_min: {
                type: 'number',
                description: 'Minimum number of employees (inclusive). E.g. 50',
            },
            headcount_max: {
                type: 'number',
                description: 'Maximum number of employees (exclusive). E.g. 500',
            },
            type: {
                type: 'object',
                description: 'Company type. Values: "Privately Held", "Public Company", "Nonprofit", "Educational Institution", "Government Agency", "Self-Employed", "Partnership"',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Types to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Types to exclude' },
                },
            },
            keyword: {
                type: 'object',
                description: 'Full-profile keyword search across company name, description, and specialties. E.g. {"include": ["SaaS", "AI", "machine learning"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Keywords to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Keywords to exclude' },
                },
            },
            name: {
                type: 'object',
                description: 'Filter by company name. E.g. {"include": ["Apple", "Google"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Names to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Names to exclude' },
                },
            },
            domain: {
                type: 'object',
                description: 'Filter by company domain. Use domain format, not URLs. E.g. {"include": ["google.com"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Domains to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Domains to exclude' },
                },
            },
        },
        required: [],
    },
};
const FIND_COMPANIES_TOOL = {
    name: 'icypeas_find_companies',
    description: '⚠️ COSTS CREDITS - Use icypeas_find_companies_count first (free) and confirm with user before calling this. ' +
        'Returns actual company data including URNs (numeric IDs). ' +
        'Use the URNs to then search people at those companies via icypeas_find_people with currentCompanyUrn filter. ' +
        'Workflow: 1) count → 2) confirm with user → 3) find companies → 4) extract URNs → 5) find people by URN.',
    inputSchema: {
        type: 'object',
        properties: {
            industry: {
                type: 'object',
                description: 'Industry/sector filter. E.g. {"include": ["Software development", "Manufacturing"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Industries to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Industries to exclude' },
                },
            },
            location: {
                type: 'object',
                description: 'HQ location filter. Use country codes (US, FR, MX). E.g. {"include": ["US"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Locations to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Locations to exclude' },
                },
            },
            headcount_min: {
                type: 'number',
                description: 'Minimum number of employees (inclusive). E.g. 50',
            },
            headcount_max: {
                type: 'number',
                description: 'Maximum number of employees (exclusive). E.g. 500',
            },
            type: {
                type: 'object',
                description: 'Company type. Values: "Privately Held", "Public Company", "Nonprofit", etc.',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Types to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Types to exclude' },
                },
            },
            keyword: {
                type: 'object',
                description: 'Full-profile keyword search. E.g. {"include": ["SaaS", "B2B"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Keywords to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Keywords to exclude' },
                },
            },
            name: {
                type: 'object',
                description: 'Filter by company name. E.g. {"include": ["Apple"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Names to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Names to exclude' },
                },
            },
            domain: {
                type: 'object',
                description: 'Filter by company domain. E.g. {"include": ["google.com"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Domains to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Domains to exclude' },
                },
            },
            limit: {
                type: 'number',
                description: 'Max results to return (default 50, max 200)',
            },
            offset: {
                type: 'number',
                description: 'Number of results to skip for pagination (default 0)',
            },
        },
        required: [],
    },
};
const FIND_PEOPLE_TOOL = {
    name: 'icypeas_find_people',
    description: '⚠️ COSTS CREDITS - Use icypeas_find_people_count first (free) and confirm with user before calling this. ' +
        'Returns actual people/contact data. ' +
        'PRIMARY USE CASE: Pass currentCompanyUrn (up to 200 company URNs from icypeas_find_companies) to find decision-makers at specific companies. ' +
        'This enables cross-filtering: company filters (industry, size) → company URNs → people at those companies (by title, skills). ' +
        'Workflow: 1) find_companies_count → 2) find_companies (get URNs) → 3) find_people with currentCompanyUrn.',
    inputSchema: {
        type: 'object',
        properties: {
            currentCompanyUrn: {
                type: 'object',
                description: 'Filter by company URN IDs (from icypeas_find_companies results). Max 200 URNs. ' +
                    'E.g. {"include": ["12345", "67890"]}. This is the PRIMARY way to cross-reference company and people searches.',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Company URNs to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Company URNs to exclude' },
                },
            },
            currentJobTitle: {
                type: 'object',
                description: 'Filter by current job title. E.g. {"include": ["CTO", "VP of Engineering"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Job titles to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Job titles to exclude' },
                },
            },
            pastJobTitle: {
                type: 'object',
                description: 'Filter by previous job titles. E.g. {"include": ["Developer"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Past titles to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Past titles to exclude' },
                },
            },
            currentCompanyName: {
                type: 'object',
                description: 'Filter by current employer name. E.g. {"include": ["Google"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Company names to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Company names to exclude' },
                },
            },
            pastCompanyName: {
                type: 'object',
                description: 'Filter by previous employer name.',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Past company names to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Past company names to exclude' },
                },
            },
            currentCompanyWebsite: {
                type: 'object',
                description: 'Filter by current company domain.',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Domains to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Domains to exclude' },
                },
            },
            school: {
                type: 'object',
                description: 'Filter by educational institution.',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Schools to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Schools to exclude' },
                },
            },
            skills: {
                type: 'object',
                description: 'Filter by professional skills. E.g. {"include": ["Delphi", ".NET"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Skills to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Skills to exclude' },
                },
            },
            languages: {
                type: 'object',
                description: 'Filter by languages spoken.',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Languages to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Languages to exclude' },
                },
            },
            location: {
                type: 'object',
                description: 'Filter by geographic location. E.g. {"include": ["US"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Locations to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Locations to exclude' },
                },
            },
            keyword: {
                type: 'object',
                description: 'Full-profile keyword search. E.g. {"include": ["SaaS"]}',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Keywords to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Keywords to exclude' },
                },
            },
            firstname: {
                type: 'object',
                description: 'Filter by first name.',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'First names to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'First names to exclude' },
                },
            },
            lastname: {
                type: 'object',
                description: 'Filter by last name.',
                properties: {
                    include: { type: 'array', items: { type: 'string' }, description: 'Last names to include' },
                    exclude: { type: 'array', items: { type: 'string' }, description: 'Last names to exclude' },
                },
            },
            limit: {
                type: 'number',
                description: 'Max results to return (default 50, max 200)',
            },
            offset: {
                type: 'number',
                description: 'Number of results to skip for pagination (default 0)',
            },
        },
        required: [],
    },
};
// Type guards
function isFindWorkEmailParams(args) {
    if (typeof args !== 'object' ||
        args === null ||
        !('firstname' in args) ||
        typeof args.firstname !== 'string' ||
        !('lastname' in args) ||
        typeof args.lastname !== 'string' ||
        !('domainOrCompany' in args) ||
        typeof args.domainOrCompany !== 'string') {
        return false;
    }
    return true;
}
function isFindPeopleCountParams(args) {
    return typeof args === 'object' && args !== null;
}
function isFindCompaniesCountParams(args) {
    return typeof args === 'object' && args !== null;
}
function isFindCompaniesParams(args) {
    return typeof args === 'object' && args !== null;
}
function isFindPeopleParams(args) {
    return typeof args === 'object' && args !== null;
}
// Server implementation
const server = new Server({
    name: 'icypeas-mcp',
    version: '1.2.0',
}, {
    capabilities: {
        tools: {},
        logging: {},
    },
});
// Get API key from environment variables
const ICYPEAS_API_KEY = process.env.ICYPEAS_API_KEY;
const ICYPEAS_API_URL = 'https://app.icypeas.com/api';
// Check if API key is provided
if (!ICYPEAS_API_KEY) {
    console.error('Error: ICYPEAS_API_KEY environment variable is required');
    process.exit(1);
}
// Configuration for retries and monitoring
const CONFIG = {
    retry: {
        maxAttempts: Number(process.env.ICYPEAS_RETRY_MAX_ATTEMPTS) || 3,
        initialDelay: Number(process.env.ICYPEAS_RETRY_INITIAL_DELAY) || 1000,
        maxDelay: Number(process.env.ICYPEAS_RETRY_MAX_DELAY) || 10000,
        backoffFactor: Number(process.env.ICYPEAS_RETRY_BACKOFF_FACTOR) || 2,
    },
};
// Initialize Axios instance for API requests
const apiClient = axios.create({
    baseURL: ICYPEAS_API_URL,
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `${ICYPEAS_API_KEY}`
    }
});
let isStdioTransport = false;
function safeLog(level, data) {
    if (isStdioTransport) {
        console.error(`[${level}] ${typeof data === 'object' ? JSON.stringify(data) : data}`);
    }
    else {
        server.sendLoggingMessage({ level, data });
    }
}
// Add utility function for delay
function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
// Function to poll for email search results
async function pollForEmailSearchResults(searchId, maxAttempts = 10, intervalMs = 3000, initialDelayMs = 5000) {
    safeLog('info', `Waiting initial delay of ${initialDelayMs}ms before polling`);
    await delay(initialDelayMs);
    let attempts = 0;
    while (attempts < maxAttempts) {
        attempts++;
        safeLog('info', `Polling attempt ${attempts}/${maxAttempts}`);
        const response = await apiClient.post('/bulk-single-searchs/read', { id: searchId });
        if (response.data.success &&
            response.data.items.length > 0 &&
            !['NONE', 'SCHEDULED', 'IN_PROGRESS'].includes(response.data.items[0].status)) {
            return response.data;
        }
        if (attempts >= maxAttempts) {
            return response.data;
        }
        await delay(intervalMs);
    }
    throw new Error('Max polling attempts reached');
}
// Add retry logic with exponential backoff
async function withRetry(operation, context, attempt = 1) {
    try {
        return await operation();
    }
    catch (error) {
        const isRateLimit = error instanceof Error &&
            (error.message.includes('rate limit') || error.message.includes('429'));
        if (isRateLimit && attempt < CONFIG.retry.maxAttempts) {
            const delayMs = Math.min(CONFIG.retry.initialDelay *
                Math.pow(CONFIG.retry.backoffFactor, attempt - 1), CONFIG.retry.maxDelay);
            safeLog('warning', `Rate limit hit for ${context}. Attempt ${attempt}/${CONFIG.retry.maxAttempts}. Retrying in ${delayMs}ms`);
            await delay(delayMs);
            return withRetry(operation, context, attempt + 1);
        }
        throw error;
    }
}
// Build the query object for find-people/count from user-friendly params
function buildPeopleQuery(args) {
    const query = {};
    const filterFields = [
        'currentJobTitle', 'pastJobTitle', 'currentCompanyName', 'pastCompanyName',
        'currentCompanyWebsite', 'school', 'skills', 'languages',
        'location', 'keyword', 'firstname', 'lastname',
    ];
    for (const field of filterFields) {
        const value = args[field];
        if (value && typeof value === 'object' && ('include' in value || 'exclude' in value)) {
            query[field] = value;
        }
    }
    // Add currentCompanyUrn if present (for FindPeopleParams)
    if ('currentCompanyUrn' in args) {
        const urnValue = args.currentCompanyUrn;
        if (urnValue && typeof urnValue === 'object' && ('include' in urnValue || 'exclude' in urnValue)) {
            query.currentCompanyUrn = urnValue;
        }
    }
    return query;
}
// Build the query object for find-companies/count from user-friendly params
function buildCompaniesQuery(args) {
    const query = {};
    const filterFields = [
        'industry', 'location', 'type', 'keyword', 'name', 'domain',
    ];
    for (const field of filterFields) {
        const value = args[field];
        if (value && typeof value === 'object' && ('include' in value || 'exclude' in value)) {
            query[field] = value;
        }
    }
    // Build headcount range filter
    if (args.headcount_min !== undefined || args.headcount_max !== undefined) {
        const headcount = {};
        if (args.headcount_min !== undefined) {
            headcount['>='] = args.headcount_min;
        }
        if (args.headcount_max !== undefined) {
            headcount['<'] = args.headcount_max;
        }
        query.headcount = headcount;
    }
    return query;
}
// Tool handlers
server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: [
        FIND_WORK_EMAIL_TOOL,
        FIND_COMPANIES_COUNT_TOOL,
        FIND_PEOPLE_COUNT_TOOL,
        FIND_COMPANIES_TOOL,
        FIND_PEOPLE_TOOL,
    ],
}));
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const startTime = Date.now();
    try {
        const { name, arguments: args } = request.params;
        safeLog('info', `[${new Date().toISOString()}] Received request for tool: ${name}`);
        if (!args) {
            throw new Error('No arguments provided');
        }
        switch (name) {
            case 'icypeas_find_work_email': {
                if (!isFindWorkEmailParams(args)) {
                    throw new McpError(ErrorCode.InvalidParams, 'Invalid arguments for icypeas_find_work_email');
                }
                try {
                    const payload = {
                        firstname: args.firstname,
                        lastname: args.lastname,
                        domainOrCompany: args.domainOrCompany
                    };
                    safeLog('info', 'Initiating email search with payload: ' + JSON.stringify(payload));
                    const searchResponse = await withRetry(async () => apiClient.post('/email-search', payload), 'initiate email search');
                    if (!searchResponse.data.success || !searchResponse.data.item._id) {
                        throw new Error('Failed to initiate email search: ' + JSON.stringify(searchResponse.data));
                    }
                    const searchId = searchResponse.data.item._id;
                    safeLog('info', `Email search initiated with ID: ${searchId}`);
                    safeLog('info', `Initiating polling for results with search ID: ${searchId}`);
                    const searchResult = await pollForEmailSearchResults(searchId, 10, 3000, 5000);
                    let formattedResponse;
                    if (searchResult.success &&
                        searchResult.items.length > 0 &&
                        searchResult.items[0].results &&
                        searchResult.items[0].results.emails &&
                        searchResult.items[0].results.emails.length > 0) {
                        formattedResponse = {
                            success: true,
                            person: {
                                firstname: searchResult.items[0].results.firstname,
                                lastname: searchResult.items[0].results.lastname,
                                fullname: searchResult.items[0].results.fullname,
                                gender: searchResult.items[0].results.gender
                            },
                            emails: searchResult.items[0].results.emails.map(email => ({
                                email: email.email,
                                certainty: email.certainty,
                                provider: email.mxProvider
                            })),
                            status: searchResult.items[0].status
                        };
                    }
                    else if (searchResult.items.length > 0) {
                        formattedResponse = {
                            success: true,
                            person: {
                                firstname: args.firstname,
                                lastname: args.lastname,
                                fullname: `${args.firstname} ${args.lastname}`
                            },
                            emails: [],
                            status: searchResult.items[0].status,
                            message: "No emails found or search still in progress"
                        };
                    }
                    else {
                        formattedResponse = {
                            success: false,
                            message: "Failed to retrieve email search results",
                            rawResponse: searchResult
                        };
                    }
                    return {
                        content: [
                            {
                                type: 'text',
                                text: JSON.stringify(formattedResponse, null, 2),
                            },
                        ],
                        isError: false,
                    };
                }
                catch (error) {
                    const errorMessage = axios.isAxiosError(error)
                        ? `API Error: ${error.response?.data?.message || error.message}`
                        : `Error: ${error instanceof Error ? error.message : String(error)}`;
                    return {
                        content: [{ type: 'text', text: errorMessage }],
                        isError: true,
                    };
                }
            }
            case 'icypeas_find_people_count': {
                if (!isFindPeopleCountParams(args)) {
                    throw new McpError(ErrorCode.InvalidParams, 'Invalid arguments for icypeas_find_people_count');
                }
                try {
                    const query = buildPeopleQuery(args);
                    safeLog('info', 'Finding people count with query: ' + JSON.stringify(query));
                    const response = await withRetry(async () => apiClient.post('/find-people/count', { query }), 'find people count');
                    const result = {
                        success: response.data.success,
                        total: response.data.total,
                        query_used: query,
                    };
                    if (!response.data.success) {
                        result.error = response.data.message || response.data.error || 'Unknown error';
                        result.api_response = response.data;
                        safeLog('warning', 'find-people/count returned success:false - ' + JSON.stringify(response.data));
                    }
                    return {
                        content: [
                            {
                                type: 'text',
                                text: JSON.stringify(result, null, 2),
                            },
                        ],
                        isError: !response.data.success,
                    };
                }
                catch (error) {
                    const errorDetail = axios.isAxiosError(error)
                        ? {
                            message: error.message,
                            status: error.response?.status,
                            statusText: error.response?.statusText,
                            api_error: error.response?.data,
                        }
                        : { message: error instanceof Error ? error.message : String(error) };
                    return {
                        content: [{ type: 'text', text: JSON.stringify({ success: false, error: errorDetail }, null, 2) }],
                        isError: true,
                    };
                }
            }
            case 'icypeas_find_companies_count': {
                if (!isFindCompaniesCountParams(args)) {
                    throw new McpError(ErrorCode.InvalidParams, 'Invalid arguments for icypeas_find_companies_count');
                }
                try {
                    const query = buildCompaniesQuery(args);
                    safeLog('info', 'Finding companies count with query: ' + JSON.stringify(query));
                    const response = await withRetry(async () => apiClient.post('/find-companies/count', { query }), 'find companies count');
                    const result = {
                        success: response.data.success,
                        total: response.data.total,
                        query_used: query,
                    };
                    if (!response.data.success) {
                        result.error = response.data.message || response.data.error || 'Unknown error';
                        result.api_response = response.data;
                        safeLog('warning', 'find-companies/count returned success:false - ' + JSON.stringify(response.data));
                    }
                    return {
                        content: [
                            {
                                type: 'text',
                                text: JSON.stringify(result, null, 2),
                            },
                        ],
                        isError: !response.data.success,
                    };
                }
                catch (error) {
                    const errorDetail = axios.isAxiosError(error)
                        ? {
                            message: error.message,
                            status: error.response?.status,
                            statusText: error.response?.statusText,
                            api_error: error.response?.data,
                        }
                        : { message: error instanceof Error ? error.message : String(error) };
                    return {
                        content: [{ type: 'text', text: JSON.stringify({ success: false, error: errorDetail }, null, 2) }],
                        isError: true,
                    };
                }
            }
            case 'icypeas_find_companies': {
                if (!isFindCompaniesParams(args)) {
                    throw new McpError(ErrorCode.InvalidParams, 'Invalid arguments for icypeas_find_companies');
                }
                try {
                    const query = buildCompaniesQuery(args);
                    const limit = Math.min(Number(args.limit) || 50, 200);
                    const offset = Number(args.offset) || 0;
                    safeLog('info', 'Finding companies with query: ' + JSON.stringify(query) + `, limit: ${limit}, offset: ${offset}`);
                    const payload = { query, limit };
                    if (offset > 0) {
                        payload.offset = offset;
                    }
                    safeLog('info', 'find-companies payload: ' + JSON.stringify(payload));
                    const response = await withRetry(async () => apiClient.post('/find-companies', payload), 'find companies');
                    safeLog('info', 'find-companies response keys: ' + JSON.stringify(Object.keys(response.data)));
                    const result = {
                        success: response.data.success,
                        total: response.data.total,
                        companies: response.data.leads || response.data.items || response.data.results || response.data.data || [],
                        limit,
                        offset,
                        query_used: query,
                    };
                    if (response.data.pagination) {
                        result.pagination = response.data.pagination;
                    }
                    if (!response.data.success) {
                        result.error = response.data.message || response.data.error || 'Unknown error';
                        result.api_response = response.data;
                        safeLog('warning', 'find-companies returned success:false - ' + JSON.stringify(response.data));
                    }
                    return {
                        content: [
                            {
                                type: 'text',
                                text: JSON.stringify(result, null, 2),
                            },
                        ],
                        isError: !response.data.success,
                    };
                }
                catch (error) {
                    const errorDetail = axios.isAxiosError(error)
                        ? {
                            message: error.message,
                            status: error.response?.status,
                            statusText: error.response?.statusText,
                            api_error: error.response?.data,
                        }
                        : { message: error instanceof Error ? error.message : String(error) };
                    return {
                        content: [{ type: 'text', text: JSON.stringify({ success: false, error: errorDetail }, null, 2) }],
                        isError: true,
                    };
                }
            }
            case 'icypeas_find_people': {
                if (!isFindPeopleParams(args)) {
                    throw new McpError(ErrorCode.InvalidParams, 'Invalid arguments for icypeas_find_people');
                }
                try {
                    const query = buildPeopleQuery(args);
                    const limit = Math.min(Number(args.limit) || 50, 200);
                    const offset = Number(args.offset) || 0;
                    safeLog('info', 'Finding people with query: ' + JSON.stringify(query) + `, limit: ${limit}, offset: ${offset}`);
                    const payload = { query, limit };
                    if (offset > 0) {
                        payload.offset = offset;
                    }
                    safeLog('info', 'find-people payload: ' + JSON.stringify(payload));
                    const response = await withRetry(async () => apiClient.post('/find-people', payload), 'find people');
                    safeLog('info', 'find-people response keys: ' + JSON.stringify(Object.keys(response.data)));
                    const result = {
                        success: response.data.success,
                        total: response.data.total,
                        people: response.data.leads || response.data.items || response.data.results || response.data.data || [],
                        limit,
                        offset,
                        query_used: query,
                    };
                    if (response.data.pagination) {
                        result.pagination = response.data.pagination;
                    }
                    if (!response.data.success) {
                        result.error = response.data.message || response.data.error || 'Unknown error';
                        result.api_response = response.data;
                        safeLog('warning', 'find-people returned success:false - ' + JSON.stringify(response.data));
                    }
                    return {
                        content: [
                            {
                                type: 'text',
                                text: JSON.stringify(result, null, 2),
                            },
                        ],
                        isError: !response.data.success,
                    };
                }
                catch (error) {
                    const errorDetail = axios.isAxiosError(error)
                        ? {
                            message: error.message,
                            status: error.response?.status,
                            statusText: error.response?.statusText,
                            api_error: error.response?.data,
                        }
                        : { message: error instanceof Error ? error.message : String(error) };
                    return {
                        content: [{ type: 'text', text: JSON.stringify({ success: false, error: errorDetail }, null, 2) }],
                        isError: true,
                    };
                }
            }
            default:
                return {
                    content: [
                        { type: 'text', text: `Unknown tool: ${name}` },
                    ],
                    isError: true,
                };
        }
    }
    catch (error) {
        safeLog('error', {
            message: `Request failed: ${error instanceof Error ? error.message : String(error)}`,
            tool: request.params.name,
            arguments: request.params.arguments,
            timestamp: new Date().toISOString(),
            duration: Date.now() - startTime,
        });
        return {
            content: [
                {
                    type: 'text',
                    text: `Error: ${error instanceof Error ? error.message : String(error)}`,
                },
            ],
            isError: true,
        };
    }
    finally {
        safeLog('info', `Request completed in ${Date.now() - startTime}ms`);
    }
});
// Server startup
async function runServer() {
    try {
        console.error('Initializing Icypeas MCP Server...');
        const transport = new StdioServerTransport();
        isStdioTransport = transport instanceof StdioServerTransport;
        if (isStdioTransport) {
            console.error('Running in stdio mode, logging will be directed to stderr');
        }
        await server.connect(transport);
        safeLog('info', 'Icypeas MCP Server initialized successfully');
        safeLog('info', `Configuration: API URL: ${ICYPEAS_API_URL}`);
        console.error('Icypeas MCP Server running on stdio');
    }
    catch (error) {
        console.error('Fatal error running server:', error);
        process.exit(1);
    }
}
runServer().catch((error) => {
    console.error('Fatal error running server:', error);
    process.exit(1);
});
//# sourceMappingURL=index.js.map