/**
 * Function to list the MR SSIDs in a network using the Meraki Dashboard API.
 *
 * @param {Object} args - Arguments for the request.
 * @param {string} args.networkId - The ID of the network to retrieve SSIDs for.
 * @returns {Promise<Object>} - The list of SSIDs in the specified network.
 */
const executeFunction = async ({ networkId }) => {
  const baseUrl = 'https://api.meraki.com/api/v1';
  const token = process.env.CISCO_MERAKI_S_PUBLIC_WORKSPACE_API_KEY;

  try {
    // Construct the URL with the network ID
    const url = `${baseUrl}/networks/${networkId}/wireless/ssids`;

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
    console.error('Error retrieving SSIDs:', error);
    return { error: 'An error occurred while retrieving SSIDs.' };
  }
};

/**
 * Tool configuration for listing MR SSIDs in a network using the Meraki Dashboard API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'getNetworkWirelessSsids',
      description: 'List the MR SSIDs in a network.',
      parameters: {
        type: 'object',
        properties: {
          networkId: {
            type: 'string',
            description: 'The ID of the network to retrieve SSIDs for.'
          }
        },
        required: ['networkId']
      }
    }
  }
};

export { apiTool };