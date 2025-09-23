# HealthVault - Your Health Coverage, Simplified

HealthVault is a modern web application designed to give patients a clear, simple, and transparent way to track their insurance claims, view their coverage, and manage their health benefits.

## Features

- **Double-Layer Authentication**: Secure access to patient data using a two-step verification process, combining a traditional email and password login with a personal security question.
- **Identity Verification Flow**: A mandatory verification step after login where users can use mock Aadhar or DigiLocker credentials to check their insurance status.
- **Conditional User Journey**:
  - If insurance is found, users are shown their policy details and then directed to the main dashboard.
  - If no insurance is found, users are seamlessly redirected to a page where they can browse and choose from different insurance plans.
- **Simplified Claim Tracking**: A dedicated dashboard to view the status of all submitted claims—whether they are approved, under review, or rejected.
-   **Profile Completion Prompt**: New users are required to fill out their personal details after their first login, and existing users with incomplete profiles receive a persistent warning to encourage completion.
- **Smart Coverage Visualizer**: An interactive dashboard that visualizes policy limits and usage. Patients can easily see how much of their coverage they've used versus what's remaining for different categories like hospitalization, dental, and vision care.
- **Detailed Policy Information**: A centralized page that displays all critical policy details, including the insurance provider, policy number, coverage period, and a summary of covered services.
- **Responsive & Modern UI**: Built with a lightweight and progressive tech stack, ensuring the interface is fast, simple, and accessible on any device.

## How It Works

### Authentication & Verification

1.  **Sign Up**: New users create an account by providing an email, a secure password, and an answer to a security question ("What was the name of your first pet?").
2.  **Login**: Returning users log in with their email and password.
3.  **Security Verification**: After a successful password login, users must answer their pre-set security question.
4.  **Identity & Insurance Check**: After security verification, users land on an **Identity Verification** page.
    *   They simulate verifying their identity with Aadhar or DigiLocker.
    *   If an insurance policy is linked, its details are displayed, and the user proceeds to their dashboard.
    *   If no policy is found, the user is redirected to the **Buy Insurance** page.
5.  **Personal Details**: New users, upon reaching their dashboard for the first time, are required to fill out a personal details form. Existing users with incomplete profiles will see a warning until they complete it.
6.  **Logout**: A logout button is available in the user profile dropdown, which securely ends the session and returns the user to the homepage.

### Dashboard & Functionality

Once authenticated and verified, the user is taken to their personal dashboard, which serves as the central hub for all their insurance information:

- **Main Dashboard**: Provides a high-level overview, including total coverage usage, the number of pending and approved claims, and an out-of-pocket summary. It features the "Smart Coverage Visualizer" chart for a quick look at usage.
- **Claims Page**: Offers a detailed, tabular view of all historical claims, including the service, date, amount, and current status.
- **Coverage Page**: Breaks down the insurance coverage by category, showing the amount used versus the total limit for each with progress bars.
- **Policy Page**: Displays static but important details about the user's insurance plan.

## Tech Stack

- **Frontend**: Next.js (React Framework)
- **UI Components**: ShadCN UI
- **Styling**: Tailwind CSS
- **Authentication**: A prototype using `localStorage` to simulate a secure user session.
