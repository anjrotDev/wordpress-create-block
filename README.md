# WordPress Gutenberg Block YouTube Tutorial

This is a custom dynamic Gutenberg block created for a YouTube tutorial. It's built using React, PHP, SCSS, and the official `@wordpress/create-block` scaffolding tool.

## YouTube Tutorial

Check out the step-by-step tutorial for creating this custom block on YouTube:

[![WordPress + React: Crea un Bloque Dinámico desde Cero (Grilla de Posts)](https://img.youtube.com/vi/Q9gx8dqZP8I/maxresdefault.jpg)](https://youtu.be/Q9gx8dqZP8I "WordPress + React: Crea un Bloque Dinámico desde Cero (Grilla de Posts)")

Don't forget to like, subscribe, and leave a comment if you find the tutorial helpful!

## Features

- Dynamic Post Grid generation fetching data with `@wordpress/core-data`
- Frontend rendering handled by PHP and `WP_Query`
- Custom Sidebar Controls (`InspectorControls` and `RangeControl`) to adjust the number of visible posts
- Security implementations using `wp_kses_post()`
- Modern styling with SCSS applied seamlessly to both the editor and frontend

## Prerequisites

Before you begin, ensure you have met the following requirements:

- Node.js installed (version 14.0.0 or higher)
- npm (Node Package Manager) installed
- A local WordPress environment (such as [LocalWP](https://localwp.com/), XAMPP, or Docker)

## Installation & Setup

1. Navigate to your local WordPress plugins directory using your terminal:

   ```bash
   cd path/to/your/wordpress/wp-content/plugins
   git clone https://github.com/anjrotDev/wordpress-create-block
   ```

2. Navigate to the project directory:

   ```bash
   cd wordpress-create-block
   ```

3. Install the required dependencies (this installs @wordpress/scripts and Webpack under the hood):

   ```bash
   npm install
   ```

4. Start the development server to compile the React and SCSS code in real-time:

   ```bash
   npm  start
   ```

5. Log in to your WordPress Admin Dashboard, navigate to Plugins, and activate the plugin. You will now find the block available in your Gutenberg block inserter!

### Production Note:

When you are ready to deploy this block to a live server, make sure to stop the dev server and run npm run build to generate the optimized, minified production assets.
