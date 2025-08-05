/**
 * Function to list the networks in an organization using the Meraki Dashboard API.
 *
 * @param {Object} args - Arguments for the network listing.
 * @param {string} args.organizationId - The ID of the organization.
 * @param {string} [args.configTemplateId] - Optional parameter to filter networks by config template ID.
 * @param {boolean} [args.isBoundToConfigTemplate] - Optional parameter to filter config template bound networks.
 * @param {string} [args.tags] - Optional parameter to filter networks by tags.
 * @param {string} [args.tagsFilterType] - Optional parameter to indicate whether to return networks with ANY or ALL of the included tags.
 * @param {string} [args.productTypes] - Optional parameter to filter networks by product type.
 * @param {number} [args.perPage] - The number of entries per page returned (default is 1000).
 * @param {string} [args.startingAfter] - Token used by the server to indicate the start of the page.
 * @param {string} [args.endingBefore] - Token used by the server to indicate the end of the page.
 * @returns {Promise<Array>} - The list of networks in the organization.
 */
const executeFunction = async ({ organizationId, configTemplateId, isBoundToConfigTemplate, tags, tagsFilterType, productTypes, perPage, startingAfter, endingBefore }) => {
  const baseUrl = 'https://api.meraki.com/api/v1';
  const token = process.env.CISCO_MERAKI_S_PUBLIC_WORKSPACE_API_KEY;

  try {
    // Construct the URL with path and query parameters
    const url = new URL(`${baseUrl}/organizations/${organizationId}/networks`);
    if (configTemplateId) url.searchParams.append('configTemplateId', configTemplateId);
    if (isBoundToConfigTemplate !== undefined) url.searchParams.append('isBoundToConfigTemplate', isBoundToConfigTemplate);
    if (tags) url.searchParams.append('tags', tags);
    if (tagsFilterType) url.searchParams.append('tagsFilterType', tagsFilterType);
    if (productTypes) url.searchParams.append('productTypes', productTypes);
    if (perPage) url.searchParams.append('perPage', perPage);
    if (startingAfter) url.searchParams.append('startingAfter', startingAfter);
    if (endingBefore) url.searchParams.append('endingBefore', endingBefore);

    // Set up headers for the request
    const headers = {
      'Accept': 'application/json',
      'Authorization': `Bearer ${token}`
    };

    // Perform the fetch request
    const response = await fetch(url.toString(), {
      method: 'GET',
      headers
    });

    // Check if the response was successful
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData);
    }

    // Parse and return the response data
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching organization networks:', error);
    return { error: 'An error occurred while fetching organization networks.' };
  }
};

/**
 * Tool configuration for listing networks in an organization using the Meraki Dashboard API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'getOrganizationNetworks',
      description: 'List the networks that the user has privileges on in an organization.',
      parameters: {
        type: 'object',
        properties: {
          organizationId: {
            type: 'string',
            description: 'The ID of the organization.'
          },
          configTemplateId: {
            type: 'string',
            description: 'Optional parameter to filter networks by config template ID.'
          },
          isBoundToConfigTemplate: {
            type: 'boolean',
            description: 'Optional parameter to filter config template bound networks.'
          },
          tags: {
            type: 'string',
            description: 'Optional parameter to filter networks by tags.'
          },
          tagsFilterType: {
            type: 'string',
            description: 'Optional parameter to indicate whether to return networks with ANY or ALL of the included tags.'
          },
          productTypes: {
            type: 'string',
            description: 'Optional parameter to filter networks by product type.'
          },
          perPage: {
            type: 'integer',
            description: 'The number of entries per page returned.'
          },
          startingAfter: {
            type: 'string',
            description: 'Token used by the server to indicate the start of the page.'
          },
          endingBefore: {
            type: 'string',
            description: 'Token used by the server to indicate the end of the page.'
          }
        },
        required: ['organizationId']
      }
    }
  }
};

export { apiTool };