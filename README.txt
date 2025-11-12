Pratiksha Portfolio - Node.js + Express ready for AWS Elastic Beanstalk deployment

How to run locally:
1. cd into the project folder
2. npm install
3. npm start
4. Visit http://localhost:8080

How to deploy to Elastic Beanstalk:
1. Zip the CONTENTS of this folder (server.js, package.json, public/, etc.)
   - Important: zip the contents, not the outer folder
2. In AWS Elastic Beanstalk console, create an application with Platform = Node.js
3. Upload and Deploy the zip
4. Ensure environment health becomes Green and open the provided URL

Notes:
- Contact form writes messages to messages.txt in the project root on the server.
- You can replace public/ files with your real portfolio files.
