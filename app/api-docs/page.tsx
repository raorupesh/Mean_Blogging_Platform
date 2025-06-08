'use client';

import { useEffect, useState } from 'react';
import SwaggerUI from 'swagger-ui-react';
import 'swagger-ui-react/swagger-ui.css';

function ApiDoc() {
  const [spec, setSpec] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSwaggerSpec = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch('/openapi.json', {
          credentials: 'include'
        });
        
        if (!response.ok) {
          throw new Error(`Failed to fetch API specification: ${response.status} ${response.statusText}`);
        }
        
        const data = await response.json();
        setSpec(data);
      } catch (err) {
        console.error('Error fetching Swagger spec:', err);
        setError(err instanceof Error ? err.message : 'Failed to load API documentation');
      } finally {
        setLoading(false);
      }
    };

    fetchSwaggerSpec();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading API Documentation...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Failed to Load Documentation</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!spec) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-gray-600">No API specification available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="border-b border-gray-200 bg-gray-50 px-6 py-4">
        <h1 className="text-2xl font-bold text-gray-900">API Documentation</h1>
      </div>
      <SwaggerUI 
        spec={spec} 
        supportedSubmitMethods={['get', 'post', 'put', 'patch', 'delete']}
        requestInterceptor={(request) => {
          // Ensure cookies are included in requests
          request.credentials = 'include';
          // Add withCredentials for axios-like behavior
          if (request.loadSpec) {
            request.withCredentials = true;
          }
          return request;
        }}
        responseInterceptor={(response) => {
          return response;
        }}
        onComplete={(system) => {
          // Configure swagger to include credentials
          if (system && system.fn && system.fn.fetch) {
            const originalFetch = system.fn.fetch;
            system.fn.fetch = (url: any, options: any = {}) => {
              return originalFetch(url, {
                ...options,
                credentials: 'include'
              });
            };
          }
        }}
        tryItOutEnabled={true}
        persistAuthorization={true}
        withCredentials={true}
      />
    </div>
  );
}

export default ApiDoc;