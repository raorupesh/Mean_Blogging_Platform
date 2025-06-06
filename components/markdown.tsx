import ReactMarkdown from 'react-markdown'

interface MarkdownProps {
  content: string
  className?: string
}

export function Markdown({ content, className = '' }: MarkdownProps) {
  return (
    <div className={`markdown-content ${className}`}>
      <ReactMarkdown
        components={{
          h1: ({ node, ...props }) => (
            <h1 {...props} className="text-3xl font-bold mb-4 mt-8" />
          ),
          h2: ({ node, ...props }) => (
            <h2 {...props} className="text-2xl font-bold mb-3 mt-6" />
          ),
          h3: ({ node, ...props }) => (
            <h3 {...props} className="text-xl font-bold mb-3 mt-5" />
          ),
          p: ({ node, ...props }) => (
            <p {...props} className="mb-4 text-lg leading-relaxed" />
          ),
          ul: ({ node, ...props }) => (
            <ul {...props} className="list-disc pl-8 mb-4 text-lg" />
          ),
          ol: ({ node, ...props }) => (
            <ol {...props} className="list-decimal pl-8 mb-4 text-lg" />
          ),
          li: ({ node, ...props }) => (
            <li {...props} className="mb-1" />
          ),
          blockquote: ({ node, ...props }) => (
            <blockquote 
              {...props} 
              className="border-l-4 border-gray-300 pl-4 py-1 my-4 italic text-gray-700"
            />
          ),
          a: ({ node, ...props }) => (
            <a {...props} className="text-blue-600 hover:underline" />
          ),
          img: ({ node, ...props }) => (
            <img 
              {...props} 
              className="mx-auto my-6 max-w-full rounded-md" 
              alt={props.alt || "Image"} 
            />
          ),
          code: ({ node, className, children, ...props }) => {
            // For inline code
            if (className) {
              // For code blocks with language
              return (
                <code
                  {...props}
                  className="bg-gray-100 rounded px-1 py-0.5 text-sm font-mono"
                >
                  {children}
                </code>
              )
            }
            
            // For inline code
            return (
              <code
                {...props}
                className="bg-gray-100 rounded px-1 py-0.5 text-sm font-mono"
              >
                {children}
              </code>
            )
          },
          pre: ({ node, ...props }) => (
            <pre 
              {...props} 
              className="overflow-auto rounded-md bg-gray-900 p-4 my-4" 
            />
          ),
          hr: () => <hr className="my-8 border-t border-gray-300" />,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
