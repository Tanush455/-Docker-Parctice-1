<!-- Manual installation -->
- Install nodejs locally ()
- Clone the repo
- Install dependencies (npm install)
- Start the Db locally 
   - docker run -e POSTGRES_PASSWORD=tanush -d -p 5432:5432 postgres
   - GO to neon db and get the serverless backend
_CHange the .env file and update you DB credentials
- npx prisma migrate dev
- npx prisma generate
- npm run build
- npm run start

## DOCKER INSTALLATIONS
  - Install Docker
  - Start postgres
    - docker run  -e POSTGRES_PASSWORD=mysecretpassword -d -p 5432:5432 postgres
  - Build the image - 'docker build --network=host -t user-project .'
  - Start the image - 'docker run  -p 3000:3000 user-porject


## DOCKER COMPOSE

 - Install docker, docker-compse
 - RUN 'docker-compose up'