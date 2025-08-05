/**
 * Function to fetch the wireless health scores for a given access point on a Cisco Meraki network.
 *
 * @param {Object} args - Arguments for the health score retrieval.
 * @param {string} args.serial - The serial number of the device.
 * @returns {Promise<Object>} - The health scores of the specified device.
 */
const executeFunction = async ({ serial }) => {
  const baseUrl = 'https://api.meraki.com/api/v1';
  const token = process.env.CISCO_MERAKI_S_PUBLIC_WORKSPACE_API_KEY;
  try {
    // Construct the URL with the device serial
    const url = `${baseUrl}/devices/${serial}/wireless/healthScores`;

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
    console.error('Error fetching wireless health scores:', error);
    return { error: 'An error occurred while fetching wireless health scores.' };
  }
};

/**
 * Tool configuration for fetching wireless health scores on Cisco Meraki.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'getDeviceWirelessHealthScores',
      description: 'Fetch the health scores for a given AP on this network.',
      parameters: {
        type: 'object',
        properties: {
          serial: {
            type: 'string',
            description: 'The serial number of the device.'
          }
        },
        required: ['serial']
      }
    }
  }
};

export { apiTool };