# Mean

A Medium-like blogging platform with authentication and call scheduling features built with Next.js, Neon PostgreSQL, and Resend.

## Features

- **User Authentication**: Sign up, login, and profile management
- **Blog Posts**: Create, read, update, and delete blog posts with markdown support
- **Call Scheduling**: Schedule calls with authors and receive email notifications
- **API Documentation**: Swagger/OpenAPI documentation for all APIs
- **Comments System**: Add, edit, and delete comments on posts
- **Bookmarking**: Save and organize favorite posts
- **User Profiles**: View author profiles and their published content
- **Responsive Design**: Mobile-friendly interface with adaptive layout
- **Rich Text Editor**: Markdown editor with preview functionality
- **Image Upload**: Support for post cover images via UploadThing
- **Real-time Feedback**: Toast notifications for user actions
- **Tags System**: Categorize and filter posts by tags

## Tech Stack

- **Frontend**: Next.js 14 with App Router, React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Middleware for authentication
- **Database**: Neon PostgreSQL with Drizzle ORM
- **Authentication**: JWT-based authentication with HTTP-only cookies
- **Email**: Resend for transactional emails
- **State Management**: React Context API and Hooks
- **UI Components**: shadcn/ui components with Radix UI primitives
- **Media Storage**: UploadThing for image uploads
- **Documentation**: Swagger/OpenAPI for API documentation
- **Styling**: TailwindCSS with custom theme, CSS variables for dark/light mode
- **Forms**: React Hook Form for form validation and submission

## Getting Started

### Prerequisites

- Node.js 18+
- Neon PostgreSQL database
- Resend API key

### Environment Variables

Create a `.env.local` file with the following variables:

\`\`\`
DATABASE_URL=your_neon_database_url
RESEND_API_KEY=your_resend_api_key
JWT_SECRET=your_jwt_secret
NEXT_PUBLIC_APP_URL=http://localhost:3000
\`\`\`

### Installation

1. Clone the repository
2. Install dependencies:
   \`\`\`
   npm install
   \`\`\`
3. Run the development server:
   \`\`\`
   npm run dev
   \`\`\`
4. Open [http://localhost:3000](http://localhost:3000) in your browser

## API Documentation

The API documentation is available at [http://localhost:3000/api-docs](http://localhost:3000/api-docs) when running the application.

## Deployment

This project can be deployed on Vercel:

1. Push your code to a GitHub repository
2. Import the repository in Vercel
3. Configure the environment variables
4. Deploy

## Requirements
- [x] Your system should at least have a web-based user interface.

- [x] Your system should provide at least one form to query data (text, video, profile, etc.) from the system.
E.g., query text/photo/items using keywords, categories, etc.

- [x] Your system should provide at least one page to display a specific entity.
E.g., display the home page and the timeline for a user, etc.
You system must store data with at least one type of relational database.
E.g., MySQL, PostgreSQL, etc.

- [x] You should design the data model and the schema for the database.
- [x] You are free to also use other type of databases/storage if needed, but you must use at least one type of relational database.

- [x] Your system should provide at least one form to create, update, and delete data (text, video, profile, etc.) in the system.
E.g., create, update, and delete text/photo/items using keywords, categories, etc.

- [x] Your system should provide APIs via HTTP for potential third-party applications.

- [x] APIs should also be documented, preferably available alongside the API itself (think swagger/ OpenAPI)
Your system should support user authentication and authorization.
E.g., user login, user registration, etc.

## License

MIT
