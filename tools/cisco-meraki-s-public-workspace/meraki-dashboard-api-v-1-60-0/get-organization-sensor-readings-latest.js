/**
 * Function to get the latest sensor readings for an organization from the Meraki Dashboard API.
 *
 * @param {Object} args - Arguments for the sensor readings request.
 * @param {string} args.organizationId - The ID of the organization.
 * @param {number} [args.perPage=1000] - The number of entries per page returned. Acceptable range is 3 - 1000. Default is 1000.
 * @param {string} [args.startingAfter] - A token used by the server to indicate the start of the page.
 * @param {string} [args.endingBefore] - A token used by the server to indicate the end of the page.
 * @param {Array<string>} [args.networkIds] - Optional parameter to filter readings by network.
 * @param {Array<string>} [args.serials] - Optional parameter to filter readings by sensor.
 * @param {Array<string>} [args.metrics] - Types of sensor readings to retrieve.
 * @returns {Promise<Object>} - The latest sensor readings for the organization.
 */
const executeFunction = async ({ organizationId, perPage = 1000, startingAfter, endingBefore, networkIds, serials, metrics }) => {
  const baseUrl = 'https://api.meraki.com/api/v1';
  const token = process.env.CISCO_MERAKI_S_PUBLIC_WORKSPACE_API_KEY;
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/organizations/${organizationId}/sensor/readings/latest`);
    if (perPage) url.searchParams.append('perPage', perPage);
    if (startingAfter) url.searchParams.append('startingAfter', startingAfter);
    if (endingBefore) url.searchParams.append('endingBefore', endingBefore);
    if (networkIds) url.searchParams.append('networkIds', networkIds.join(','));
    if (serials) url.searchParams.append('serials', serials.join(','));
    if (metrics) url.searchParams.append('metrics', metrics.join(','));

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
    console.error('Error fetching sensor readings:', error);
    return { error: 'An error occurred while fetching sensor readings.' };
  }
};

/**
 * Tool configuration for getting the latest sensor readings from the Meraki Dashboard API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'getOrganizationSensorReadingsLatest',
      description: 'Return the latest available reading for each metric from each sensor, sorted by sensor serial.',
      parameters: {
        type: 'object',
        properties: {
          organizationId: {
            type: 'string',
            description: 'The ID of the organization.'
          },
          perPage: {
            type: 'integer',
            description: 'The number of entries per page returned. Acceptable range is 3 - 1000. Default is 1000.'
          },
          startingAfter: {
            type: 'string',
            description: 'A token used by the server to indicate the start of the page.'
          },
          endingBefore: {
            type: 'string',
            description: 'A token used by the server to indicate the end of the page.'
          },
          networkIds: {
            type: 'array',
            items: {
              type: 'string'
            },
            description: 'Optional parameter to filter readings by network.'
          },
          serials: {
            type: 'array',
            items: {
              type: 'string'
            },
            description: 'Optional parameter to filter readings by sensor.'
          },
          metrics: {
            type: 'array',
            items: {
              type: 'string'
            },
            description: 'Types of sensor readings to retrieve.'
          }
        },
        required: ['organizationId']
      }
    }
  }
};

export { apiTool };