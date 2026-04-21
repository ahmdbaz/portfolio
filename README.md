# Cloud Portfolio Website

A personal portfolio hosted on AWS using S3, CloudFront, Lambda, API Gateway, and DynamoDB.

## Architecture
<img width="695" height="287" alt="portfolio-aws-architecture-diagram drawio" src="https://github.com/user-attachments/assets/a2811a2d-78f2-4681-aef3-7ecf762bce47" />


## Services Used
- S3 — static file hosting
- CloudFront — CDN and HTTPS
- Lambda — serverless visitor counter backend
- API Gateway — public HTTP endpoint for Lambda
- DynamoDB — stores visitor count

## Live Demo
https://d215qn37qcbox3.cloudfront.net

## What I Learned
- How to host a static site on S3 and serve it via CloudFront
- How IAM roles control permissions between AWS services
- How API Gateway, Lambda and DynamoDB work together
- How CORS works between a frontend and a serverless backend

## Challenges
- Bucket policy ARN had to match exactly including the auto-generated suffix
- CloudFront needed the S3 website endpoint not the bucket endpoint
- CloudFront caches files so updates require a manual invalidation after re-uploading to S3
