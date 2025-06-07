import { NextResponse } from 'next/server';
import { createSwaggerSpec } from 'next-swagger-doc';

export async function GET() {
  const spec = createSwaggerSpec({
    apiFolder: 'app/api',
    definition: {
      openapi: '3.0.0',
      info: {
        title: 'Mean Inc. API',
        description: 'Complete API documentation for the Medium-like blogging platform including authentication, posts, bookmarks, calls, and more.',
        version: '1.0.0',
        contact: {
          name: 'API Support',
          email: 'contact@nandan.fyi'
        }
      },
      components: {
        securitySchemes: {
          cookieAuth: {
            type: 'apiKey',
            in: 'cookie',
            name: 'token',
            description: 'Session cookie for authentication'
          }
        },
        schemas: {
          User: {
            type: 'object',
            properties: {
              id: { type: 'string', description: 'User ID' },
              name: { type: 'string', description: 'User name' },
              email: { type: 'string', format: 'email', description: 'User email' },
              image: { type: 'string', description: 'User profile image URL' },
              createdAt: { type: 'string', format: 'date-time', description: 'User creation date' },
              updatedAt: { type: 'string', format: 'date-time', description: 'User last update date' }
            }
          },
          Post: {
            type: 'object',
            properties: {
              id: { type: 'string', description: 'Post ID' },
              title: { type: 'string', description: 'Post title' },
              content: { type: 'string', description: 'Post content' },
              excerpt: { type: 'string', description: 'Post excerpt' },
              published: { type: 'boolean', description: 'Post publication status' },
              authorId: { type: 'string', description: 'Author user ID' },
              createdAt: { type: 'string', format: 'date-time', description: 'Post creation date' },
              updatedAt: { type: 'string', format: 'date-time', description: 'Post last update date' },
              author: { $ref: '#/components/schemas/User' }
            }
          },
          Comment: {
            type: 'object',
            properties: {
              id: { type: 'string', description: 'Comment ID' },
              content: { type: 'string', description: 'Comment content' },
              postId: { type: 'string', description: 'Associated post ID' },
              authorId: { type: 'string', description: 'Comment author ID' },
              createdAt: { type: 'string', format: 'date-time', description: 'Comment creation date' },
              updatedAt: { type: 'string', format: 'date-time', description: 'Comment last update date' },
              author: { $ref: '#/components/schemas/User' }
            }
          },
          Bookmark: {
            type: 'object',
            properties: {
              id: { type: 'string', description: 'Bookmark ID' },
              userId: { type: 'string', description: 'User ID who bookmarked' },
              postId: { type: 'string', description: 'Bookmarked post ID' },
              createdAt: { type: 'string', format: 'date-time', description: 'Bookmark creation date' },
              post: { $ref: '#/components/schemas/Post' }
            }
          },
          Call: {
            type: 'object',
            properties: {
              id: { type: 'string', description: 'Call ID' },
              title: { type: 'string', description: 'Call title' },
              description: { type: 'string', description: 'Call description' },
              status: { 
                type: 'string', 
                enum: ['pending', 'accepted', 'rejected', 'completed'],
                description: 'Call status' 
              },
              createdAt: { type: 'string', format: 'date-time', description: 'Call creation date' },
              updatedAt: { type: 'string', format: 'date-time', description: 'Call last update date' }
            }
          },
          Error: {
            type: 'object',
            properties: {
              error: { type: 'string', description: 'Error message' },
              message: { type: 'string', description: 'Detailed error description' }
            }
          }
        }
      },
      security: [
        {
          cookieAuth: []
        }
      ]
    },
    // Exclude the swagger route itself from documentation
    exclude: ['/api/swagger']
  });

  return NextResponse.json(spec);
}