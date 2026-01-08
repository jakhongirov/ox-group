project:
name: OX GROUP – NestJS Backend Test Task
description: >
Backend API built with NestJS for OX GROUP technical test.
Includes authentication, role-based access control, Prisma ORM,
and integration with OX external API.

requirements:
node: ">= 18"
database: "PostgreSQL >= 13"
package_manager: "npm or yarn"

setup:
install_dependencies:
command: npm install

environment_variables:
description: Create a .env file in the project root
variables:
PORT: 3000
JWT_SECRET: supersecretkey
DATABASE_URL: postgresql://username:password@localhost:5432/ox-group?schema=public

database:
migrations:
commands: - npx prisma migrate dev --name init - npx prisma generate

run:
development:
command: npm run start:dev
url: http://localhost:3000

api_endpoints:
auth: - method: POST
path: /auth/login
description: Login with email, generate OTP - method: POST
path: /auth/verify
description: Verify OTP and receive JWT token

company: - method: POST
path: /register-company
description: >
Register or attach a company using OX token and subdomain.
Assigns admin or manager role accordingly. - method: DELETE
path: /company/:id
description: Delete a company (admin only)

products: - method: GET
path: /products
query:
page: number
size: number (max 20)
description: Fetch products from OX API (manager only)

ox_api:
base_url: https://{subdomain}.ox-sys.com/{endpoint}
headers:
Accept: application/json
Authorization: Bearer <token>

notes:

- API returns JSON responses only
- Role-based access control is implemented (admin, manager)
- Custom decorators and guards are used
- Project is production-ready for the test task
