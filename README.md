# Welcome to the agodrift project

## Project info

This is the frontend for the **agodrift** application.

## How can I edit this code?

There are several ways of editing your application.

**Use your agodrift development environment**

You can work on agodrift locally using your preferred tools and workflows.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes to your own git remote or hosting platform.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

You can deploy the agodrift frontend to your preferred hosting provider (for example Netlify, Vercel, Cloudflare Pages, etc.) using the standard Vite build output:

1. Run `npm install` in the `frontend` directory.
2. Run `npm run build` to create a production build in the `dist` folder.
3. Configure your hosting provider to serve the contents of `dist` as a static site.

## Can I connect a custom domain to my agodrift project?

Yes. Custom domain setup depends on the hosting provider you choose. Typically you will:

1. Add your domain in the hosting provider's dashboard.
2. Update your DNS records to point to the hosting provider.
3. Wait for propagation and verify HTTPS/SSL is enabled.
