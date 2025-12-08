<!-- Manual installation -->
- Install nodejs locally ()
- Clone the repo
- Install dependencies (npm install)
- Start the Db locally 
   - docker run -e POSTGRES_PASSWORD=tanush -d -p 5432:5432 postgres
   - GO to neon db and get the serverless backend
Change the .env file and update you DB credentials
- npx prisma migrate dev
- npx prisma generate
- npm run build
- npm run start

## Docker installation
- Install docker
- Create a network - docker network create user_project
- Start postgres
  - docker run --network user_project --name postgres -e POSTGRES_PASSWORD=mysecretpassword -d -p 
  5432:5432 postgres
- Build the image - docker build --network=host -t user-project .
<!-- Error You can make is that when connecting the database you need to connect to the name of the other container that you have create for this it was postgres remember -->
- Start the image - `docker run -e DATABASE_URL=postgresql://postgres:mysecretpassword@postgres:5432/
postgres --network user_project -p 3000:3000 user-project`

## Docker Compose installation steps
- Install docker, docker-compose
- Run `docker-compose up`