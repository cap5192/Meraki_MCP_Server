/**
 * Function to fetch the health scores for all clients on a specified network.
 *
 * @param {Object} args - Arguments for the request.
 * @param {string} args.networkId - The ID of the network to fetch client health scores for.
 * @returns {Promise<Object>} - The health scores of clients on the specified network.
 */
const executeFunction = async ({ networkId }) => {
  const baseUrl = 'https://api.meraki.com/api/v1';
  const token = process.env.CISCO_MERAKI_S_PUBLIC_WORKSPACE_API_KEY;
  try {
    // Construct the URL with the network ID
    const url = `${baseUrl}/networks/${networkId}/wireless/clients/healthScores`;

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
    console.error('Error fetching client health scores:', error);
    return { error: 'An error occurred while fetching client health scores.' };
  }
};

/**
 * Tool configuration for fetching client health scores on a Meraki network.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'getNetworkWirelessClientsHealthScores',
      description: 'Fetch the health scores for all clients on this network.',
      parameters: {
        type: 'object',
        properties: {
          networkId: {
            type: 'string',
            description: 'The ID of the network to fetch client health scores for.'
          }
        },
        required: ['networkId']
      }
    }
  }
};

export { apiTool };