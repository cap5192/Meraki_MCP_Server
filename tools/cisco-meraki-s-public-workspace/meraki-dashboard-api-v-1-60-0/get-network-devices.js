/**
 * Function to list the devices in a specified network using the Meraki Dashboard API.
 *
 * @param {Object} args - Arguments for the device listing.
 * @param {string} args.networkId - The ID of the network to list devices from.
 * @returns {Promise<Object>} - The result of the device listing.
 */
const executeFunction = async ({ networkId }) => {
  const baseUrl = 'https://api.meraki.com/api/v1';
  const token = process.env.CISCO_MERAKI_S_PUBLIC_WORKSPACE_API_KEY;
  try {
    // Construct the URL with the network ID
    const url = `${baseUrl}/networks/${networkId}/devices`;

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
    console.error('Error listing network devices:', error);
    return { error: 'An error occurred while listing network devices.' };
  }
};

/**
 * Tool configuration for listing devices in a network using the Meraki Dashboard API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'getNetworkDevices',
      description: 'List the devices in a network.',
      parameters: {
        type: 'object',
        properties: {
          networkId: {
            type: 'string',
            description: 'The ID of the network to list devices from.'
          }
        },
        required: ['networkId']
      }
    }
  }
};

export { apiTool };