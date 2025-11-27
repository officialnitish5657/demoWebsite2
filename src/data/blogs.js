export const blogs = [
    {
        id: 1,
        slug: 'getting-started-nextjs-14',
        title: 'Getting Started with Next.js 14',
        excerpt: 'Learn how to build modern web applications with the latest version of Next.js, featuring Server Components and the App Router.',
        content: `
      Next.js 14 introduces a stable App Router and simplified data fetching. In this guide, we'll explore the key features that make Next.js the go-to framework for React developers.
      
      ## Server Components
      React Server Components allow you to write UI that can be rendered and optionally cached on the server. In Next.js, the rendering work is further split by route segments to enable streaming and partial rendering.
      
      ## App Router
      The App Router is a new paradigm for building applications using Next.js. It uses a file-system based router where folders define routes.
      
      ## Data Fetching
      Data fetching in Next.js 14 is built on top of the web \`fetch\` API and React Server Components. You can fetch data directly in your components without needing \`useEffect\` or external libraries.
    `,
        date: 'Nov 26, 2025',
        readTime: '5 min read',
        category: 'Development',
    },
    {
        id: 2,
        slug: 'power-of-css-modules',
        title: 'The Power of CSS Modules',
        excerpt: 'Why CSS Modules are still a great choice for styling React applications in 2025, offering scoped styles and zero runtime overhead.',
        content: `
      CSS Modules allow you to write CSS that is scoped locally to the component by default. This avoids naming collisions and makes your code more maintainable.
      
      ## Benefits
      - **Scoped Styles**: No more global namespace pollution.
      - **Zero Runtime Overhead**: Styles are compiled at build time.
      - **Familiar Syntax**: Write standard CSS with all its features.
      
      ## Usage in Next.js
      Next.js has built-in support for CSS Modules using the \`.module.css\` extension.
    `,
        date: 'Nov 20, 2025',
        readTime: '4 min read',
        category: 'CSS',
    },
    {
        id: 3,
        slug: 'mastering-framer-motion',
        title: 'Mastering Framer Motion',
        excerpt: 'A comprehensive guide to creating smooth and complex animations in React using Framer Motion.',
        content: `
      Framer Motion is a production-ready motion library for React. It powers the amazing animations you see on this portfolio website.
      
      ## Key Concepts
      - **motion component**: The core of the library. It's a DOM primitive optimised for 60fps animation.
      - **AnimatePresence**: Allows components to animate out when they're removed from the React tree.
      - **Layout Animations**: Automatically animate layout changes with the \`layout\` prop.
    `,
        date: 'Nov 15, 2025',
        readTime: '8 min read',
        category: 'Animation',
    },
    {
        id: 4,
        slug: 'building-accessible-web-apps',
        title: 'Building Accessible Web Apps',
        excerpt: 'Best practices for ensuring your web applications are accessible to everyone, including users with disabilities.',
        content: `
      Web accessibility (a11y) is the practice of ensuring there are no barriers that prevent interaction with, or access to, websites on the World Wide Web by people with physical disabilities, situational disabilities, and socio-economic restrictions on bandwidth and speed.
      
      ## Checklist
      - Use semantic HTML.
      - Ensure sufficient color contrast.
      - Provide alternative text for images.
      - Support keyboard navigation.
    `,
        date: 'Nov 10, 2025',
        readTime: '6 min read',
        category: 'Accessibility',
    },
];
