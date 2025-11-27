export const projects = [
    {
        id: 'e-commerce-platform',
        title: 'E-Commerce Platform',
        description: 'A full-featured online store built with Next.js, Stripe, and Tailwind CSS. Includes cart functionality, user authentication, and payment processing.',
        fullDescription: `
      This e-commerce platform is a comprehensive solution for online businesses. It features a modern, responsive design and a seamless checkout experience.
      
      Key features include:
      - **User Authentication**: Secure login and registration using NextAuth.js.
      - **Product Management**: Admin dashboard for adding and editing products.
      - **Shopping Cart**: Real-time cart updates with local storage persistence.
      - **Payment Processing**: Integrated Stripe checkout for secure payments.
      - **Order History**: Users can view their past orders and status.
      
      The project demonstrates proficiency in building full-stack applications with Next.js and handling complex state management.
    `,
        tags: ['Next.js', 'Stripe', 'Tailwind', 'PostgreSQL'],
        link: '#',
        images: ['/placeholder-1.jpg', '/placeholder-2.jpg'] // Placeholders
    },
    {
        id: 'task-management-app',
        title: 'Task Management App',
        description: 'A productivity tool for teams with real-time updates, drag-and-drop interface, and team collaboration features.',
        fullDescription: `
      A collaborative task management tool designed to help teams stay organized. It offers a Trello-like board interface with drag-and-drop capabilities.
      
      Key features include:
      - **Real-time Updates**: Changes are reflected instantly across all connected clients using Firebase.
      - **Drag and Drop**: Intuitive interface for moving tasks between columns.
      - **Team Collaboration**: Assign tasks to team members and add comments.
      - **Labels and Filters**: Organize tasks with custom labels and filter by various criteria.
    `,
        tags: ['React', 'Firebase', 'Material UI', 'Redux'],
        link: '#',
        images: []
    },
    {
        id: 'portfolio-website',
        title: 'Portfolio Website',
        description: 'A modern portfolio website with smooth animations, dark mode, and responsive design. Built with Next.js and Framer Motion.',
        fullDescription: `
      This very website! It showcases my work and skills in a clean, professional manner.
      
      Key features include:
      - **Responsive Design**: Looks great on all devices.
      - **Dark Mode**: Sleek dark theme for a premium feel.
      - **Smooth Animations**: Page transitions and scroll effects using Framer Motion.
      - **Dynamic Content**: Blog and project pages are generated dynamically.
    `,
        tags: ['Next.js', 'Framer Motion', 'CSS Modules'],
        link: '#',
        images: []
    },
    {
        id: 'weather-dashboard',
        title: 'Weather Dashboard',
        description: 'Real-time weather dashboard using OpenWeatherMap API. Features location detection and 5-day forecast.',
        fullDescription: `
      A simple yet effective weather dashboard that provides real-time weather information for any location.
      
      Key features include:
      - **Location Search**: Search for weather by city name.
      - **Geolocation**: Automatically detect user's location.
      - **5-Day Forecast**: View weather predictions for the upcoming week.
      - **Dynamic Backgrounds**: Background changes based on current weather conditions.
    `,
        tags: ['JavaScript', 'API', 'CSS3'],
        link: '#',
        images: []
    },
    {
        id: 'social-media-dashboard',
        title: 'Social Media Dashboard',
        description: 'Analytics dashboard for social media accounts. Visualizes data with charts and graphs.',
        fullDescription: `
      An analytics dashboard that aggregates data from multiple social media platforms.
      
      Key features include:
      - **Data Visualization**: Interactive charts and graphs using Chart.js.
      - **Multi-Platform Support**: Connect accounts from Twitter, Facebook, and Instagram.
      - **Export Reports**: Download analytics reports in PDF or CSV format.
    `,
        tags: ['React', 'Chart.js', 'Node.js'],
        link: '#',
        images: []
    },
    {
        id: 'chat-application',
        title: 'Chat Application',
        description: 'Real-time chat application with private messaging and group channels. Uses WebSockets for instant communication.',
        fullDescription: `
      A real-time messaging application similar to Slack or Discord.
      
      Key features include:
      - **Instant Messaging**: Low-latency message delivery using Socket.io.
      - **Private & Group Chats**: Create one-on-one or group conversations.
      - **File Sharing**: Send images and documents.
      - **User Status**: See who is online or offline.
    `,
        tags: ['Socket.io', 'Express', 'MongoDB'],
        link: '#',
        images: []
    },
];
