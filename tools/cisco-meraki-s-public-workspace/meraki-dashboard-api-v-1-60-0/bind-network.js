/**
 * Function to bind a network to a template in the Meraki Dashboard.
 *
 * @param {Object} args - Arguments for the binding operation.
 * @param {string} args.networkId - The ID of the network to bind.
 * @param {string} args.configTemplateId - The ID of the configuration template to bind to the network.
 * @param {boolean} args.autoBind - Indicates whether to automatically bind the network.
 * @returns {Promise<Object>} - The result of the binding operation.
 */
const executeFunction = async ({ networkId, configTemplateId, autoBind }) => {
  const baseUrl = 'https://api.meraki.com/api/v1';
  const token = process.env.CISCO_MERAKI_S_PUBLIC_WORKSPACE_API_KEY;

  try {
    // Construct the URL for the binding operation
    const url = `${baseUrl}/networks/${networkId}/bind`;

    // Set up headers for the request
    const headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Authorization': `Bearer ${token}`
    };

    // Prepare the body of the request
    const body = JSON.stringify({
      configTemplateId,
      autoBind
    });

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
    console.error('Error binding network to template:', error);
    return { error: 'An error occurred while binding the network to the template.' };
  }
};

/**
 * Tool configuration for binding a network to a template in the Meraki Dashboard.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'bindNetwork',
      description: 'Bind a network to a template in the Meraki Dashboard.',
      parameters: {
        type: 'object',
        properties: {
          networkId: {
            type: 'string',
            description: 'The ID of the network to bind.'
          },
          configTemplateId: {
            type: 'string',
            description: 'The ID of the configuration template to bind to the network.'
          },
          autoBind: {
            type: 'boolean',
            description: 'Indicates whether to automatically bind the network.'
          }
        },
        required: ['networkId', 'configTemplateId', 'autoBind']
      }
    }
  }
};

export { apiTool };