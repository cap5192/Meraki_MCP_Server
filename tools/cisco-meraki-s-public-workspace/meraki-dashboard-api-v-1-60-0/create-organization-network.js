/**
 * Function to create a network in a specified organization using the Meraki Dashboard API.
 *
 * @param {Object} args - Arguments for creating the network.
 * @param {string} args.organizationId - The ID of the organization where the network will be created.
 * @param {string} args.name - The name of the network.
 * @param {Array<string>} args.productTypes - An array of product types for the network.
 * @param {Array<string>} [args.tags] - An optional array of tags for the network.
 * @param {string} [args.timeZone] - The time zone for the network.
 * @param {string} [args.copyFromNetworkId] - An optional network ID to copy settings from.
 * @param {string} [args.notes] - Optional notes for the network.
 * @returns {Promise<Object>} - The result of the network creation.
 */
const executeFunction = async ({ organizationId, name, productTypes, tags = [], timeZone, copyFromNetworkId, notes }) => {
  const baseUrl = 'https://api.meraki.com/api/v1';
  const token = process.env.CISCO_MERAKI_S_PUBLIC_WORKSPACE_API_KEY;

  try {
    // Construct the URL for the API request
    const url = `${baseUrl}/organizations/${organizationId}/networks`;

    // Prepare the request body
    const body = JSON.stringify({
      name,
      productTypes,
      tags,
      timeZone,
      copyFromNetworkId,
      notes
    });

    // Set up headers for the request
    const headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Authorization': `Bearer ${token}`
    };

    // Perform the fetch request
    const response = await fetch(url, {
      method: 'POST',
      headers,
      body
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
    console.error('Error creating network:', error);
    return { error: 'An error occurred while creating the network.' };
  }
};

/**
 * Tool configuration for creating a network in an organization using the Meraki Dashboard API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'createOrganizationNetwork',
      description: 'Create a network in a specified organization.',
      parameters: {
        type: 'object',
        properties: {
          organizationId: {
            type: 'string',
            description: 'The ID of the organization where the network will be created.'
          },
          name: {
            type: 'string',
            description: 'The name of the network.'
          },
          productTypes: {
            type: 'array',
            items: {
              type: 'string'
            },
            description: 'An array of product types for the network.'
          },
          tags: {
            type: 'array',
            items: {
              type: 'string'
            },
            description: 'An optional array of tags for the network.'
          },
          timeZone: {
            type: 'string',
            description: 'The time zone for the network.'
          },
          copyFromNetworkId: {
            type: 'string',
            description: 'An optional network ID to copy settings from.'
          },
          notes: {
            type: 'string',
            description: 'Optional notes for the network.'
          }
        },
        required: ['organizationId', 'name', 'productTypes']
      }
    }
  }
};

export { apiTool };