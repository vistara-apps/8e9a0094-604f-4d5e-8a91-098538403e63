import axios from 'axios';

const PINATA_API_KEY = process.env.PINATA_API_KEY;
const PINATA_SECRET_API_KEY = process.env.PINATA_SECRET_API_KEY;

/**
 * Pin JSON data to IPFS using Pinata
 */
export async function pinJSONToIPFS(jsonData: any, name: string) {
  try {
    const url = 'https://api.pinata.cloud/pinning/pinJSONToIPFS';
    
    const data = {
      pinataContent: jsonData,
      pinataMetadata: {
        name: name,
        keyvalues: {
          app: 'KnowYourRightsAI',
          type: 'rights-card'
        }
      },
      pinataOptions: {
        cidVersion: 0
      }
    };

    const response = await axios.post(url, data, {
      headers: {
        'Content-Type': 'application/json',
        'pinata_api_key': PINATA_API_KEY,
        'pinata_secret_api_key': PINATA_SECRET_API_KEY
      }
    });

    return {
      success: true,
      ipfsHash: response.data.IpfsHash,
      pinSize: response.data.PinSize,
      timestamp: response.data.Timestamp
    };
  } catch (error) {
    console.error('Error pinning JSON to IPFS:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

/**
 * Pin file to IPFS using Pinata
 */
export async function pinFileToIPFS(file: File, name: string) {
  try {
    const url = 'https://api.pinata.cloud/pinning/pinFileToIPFS';
    
    const formData = new FormData();
    formData.append('file', file);
    
    const metadata = JSON.stringify({
      name: name,
      keyvalues: {
        app: 'KnowYourRightsAI',
        type: 'rights-card-image'
      }
    });
    formData.append('pinataMetadata', metadata);

    const options = JSON.stringify({
      cidVersion: 0
    });
    formData.append('pinataOptions', options);

    const response = await axios.post(url, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'pinata_api_key': PINATA_API_KEY,
        'pinata_secret_api_key': PINATA_SECRET_API_KEY
      }
    });

    return {
      success: true,
      ipfsHash: response.data.IpfsHash,
      pinSize: response.data.PinSize,
      timestamp: response.data.Timestamp
    };
  } catch (error) {
    console.error('Error pinning file to IPFS:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

/**
 * Get IPFS gateway URL for a hash
 */
export function getIPFSUrl(hash: string): string {
  return `https://gateway.pinata.cloud/ipfs/${hash}`;
}

/**
 * Create a rights card and pin it to IPFS
 */
export async function createAndPinRightsCard(rightsData: any, state: string, language: string) {
  try {
    const rightsCard = {
      id: `${state}-${language}-${Date.now()}`,
      state,
      language,
      content: {
        rightsText: rightsData.rightsText,
        scriptToSay: rightsData.scriptToSay,
        scriptNotToSay: rightsData.scriptNotToSay
      },
      createdAt: new Date().toISOString(),
      app: 'KnowYourRightsAI',
      version: '1.0'
    };

    const result = await pinJSONToIPFS(rightsCard, `rights-card-${state}-${language}`);
    
    if (result.success) {
      return {
        success: true,
        rightsCard,
        ipfsHash: result.ipfsHash,
        url: getIPFSUrl(result.ipfsHash!)
      };
    } else {
      throw new Error(result.error);
    }
  } catch (error) {
    console.error('Error creating and pinning rights card:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}
