/**
 * Function to get the L3 firewall rules for a specified MX network.
 *
 * @param {Object} args - Arguments for the request.
 * @param {string} args.networkId - The ID of the network to retrieve firewall rules for.
 * @returns {Promise<Object>} - The L3 firewall rules for the specified network.
 */
const executeFunction = async ({ networkId }) => {
  const baseUrl = 'https://api.meraki.com/api/v1';
  const token = process.env.CISCO_MERAKI_S_PUBLIC_WORKSPACE_API_KEY;
  try {
    // Construct the URL with the network ID
    const url = `${baseUrl}/networks/${networkId}/appliance/firewall/l3FirewallRules`;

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
    console.error('Error fetching L3 firewall rules:', error);
    return { error: 'An error occurred while fetching L3 firewall rules.' };
  }
};

/**
 * Tool configuration for getting L3 firewall rules from a Meraki network.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'getNetworkApplianceFirewallL3FirewallRules',
      description: 'Return the L3 firewall rules for an MX network.',
      parameters: {
        type: 'object',
        properties: {
          networkId: {
            type: 'string',
            description: 'The ID of the network to retrieve firewall rules for.'
          }
        },
        required: ['networkId']
      }
    }
  }
};

export { apiTool };