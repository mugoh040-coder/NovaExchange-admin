# Crypto Referral Platform

## Overview
The Crypto Referral Platform is a web application designed to facilitate cryptocurrency-related tasks and GACHA package purchases through a referral-based system. Users can complete tasks to earn rewards and purchase packages that yield daily returns.

## Features
- **User Authentication**: Secure login and registration for users.
- **Task Management**: Users can view, create, and manage tasks.
- **GACHA Packages**: Users can purchase GACHA packages ranging from 25 USDT to 990 USDT, with each package providing daily returns.
- **Admin Panel**: Admins can manage users, tasks, and packages through a dedicated admin interface.
- **Cryptocurrency Rates**: Real-time cryptocurrency rates displayed for users.
- **Referral System**: Users can earn rewards through referrals.

## Project Structure
```
crypto-referral-platform
├── src
│   ├── backend
│   │   ├── server.ts
│   │   ├── controllers
│   │   │   ├── auth.controller.ts
│   │   │   ├── admin.controller.ts
│   │   │   ├── tasks.controller.ts
│   │   │   ├── packages.controller.ts
│   │   │   └── payments.controller.ts
│   │   ├── routes
│   │   │   └── index.ts
│   │   ├── models
│   │   │   ├── user.model.ts
│   │   │   ├── task.model.ts
│   │   │   ├── package.model.ts
│   │   │   └── transaction.model.ts
│   │   ├── services
│   │   │   ├── crypto.service.ts
│   │   │   ├── auth.service.ts
│   │   │   └── admin.service.ts
│   │   ├── utils
│   │   │   └── gmail-oauth.ts
│   │   └── config
│   │       └── index.ts
│   ├── frontend
│   │   ├── pages
│   │   │   ├── index.tsx
│   │   │   ├── about.tsx
│   │   │   ├── tasks.tsx
│   │   │   ├── packages.tsx
│   │   │   ├── wallet.tsx
│   │   │   └── admin
│   │   │       └── index.tsx
│   │   ├── components
│   │   │   ├── Header.tsx
│   │   │   ├── PackageCard.tsx
│   │   │   ├── TaskCard.tsx
│   │   │   ├── WalletActions.tsx
│   │   │   └── CryptoRates.tsx
│   │   └── styles
│   │       └── globals.css
│   └── shared
│       └── types
│           └── index.ts
├── data
│   └── packages.seed.ts
├── scripts
│   └── migrate.ts
├── package.json
├── tsconfig.json
├── .env.example
└── README.md
```

## Installation
1. Clone the repository:
   ```
   git clone https://github.com/yourusername/crypto-referral-platform.git
   ```
2. Navigate to the project directory:
   ```
   cd crypto-referral-platform
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Set up environment variables by copying `.env.example` to `.env` and filling in the required values.

## Usage
1. Start the backend server:
   ```
   npm run start:dev
   ```
2. Open the frontend application in your browser:
   ```
   http://localhost:3000
   ```

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any suggestions or improvements.

## License
This project is licensed under the MIT License. See the LICENSE file for details.