/**
 * Function to get an overview of the license state for an organization in the Meraki Dashboard API.
 *
 * @param {Object} args - Arguments for the request.
 * @param {string} args.organizationId - The ID of the organization to retrieve license information for.
 * @returns {Promise<Object>} - The result of the license overview request.
 */
const executeFunction = async ({ organizationId }) => {
  const baseUrl = 'https://api.meraki.com/api/v1';
  const token = process.env.CISCO_MERAKI_S_PUBLIC_WORKSPACE_API_KEY;
  try {
    // Construct the URL with the organization ID
    const url = `${baseUrl}/organizations/${organizationId}/licenses/overview`;

    // Set up headers for the request
    const headers = {
      'Accept': 'application/json',
      'Authorization': `Bearer ${token}`
    };

    // Perform the fetch request
    const response = await fetch(url, {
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
    console.error('Error retrieving organization licenses overview:', error);
    return { error: 'An error occurred while retrieving the organization licenses overview.' };
  }
};

/**
 * Tool configuration for getting organization licenses overview in the Meraki Dashboard API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'getOrganizationLicensesOverview',
      description: 'Get an overview of the license state for an organization.',
      parameters: {
        type: 'object',
        properties: {
          organizationId: {
            type: 'string',
            description: 'The ID of the organization to retrieve license information for.'
          }
        },
        required: ['organizationId']
      }
    }
  }
};

export { apiTool };