pipeline {
    agent any

    environment {
        DOCKER_REGISTRY = 'docker.io/m-saffi'
        IMAGE_NAME      = 'user-service'
        IMAGE_TAG       = "1.0.${BUILD_NUMBER}"
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Pulling the latest source code from GitHub...'
                checkout scm
            }
        }

        stage('Code Testing') {
            agent {
                // This tells Jenkins to spin up a pre-built Node container just for testing!
                docker { 
                    image 'node:18-alpine' 
                }
            }
            steps {
                echo 'Executing Red-Green-Refactor Automation Tests inside Node container...'
                dir("src/${env.IMAGE_NAME}") {
                    // Clean and simple shell execution commands
                    sh 'npm install'
                    sh 'npm test'
                }
            }
        }

        stage('Docker Build & Push') {
            steps {
                echo 'Building and pushing container image...'
                script {
                    docker.withRegistry('https://index.docker.io/v1/', 'dockerhub-credentials-id') {
                        def customImage = docker.build("${env.DOCKER_REGISTRY}/${env.IMAGE_NAME}:${env.IMAGE_TAG}", "./src/${env.IMAGE_NAME}")
                        customImage.push()
                        customImage.push('latest')
                    }
                }
            }
        }
    }

    post {
        success {
            echo 'Pipeline Execution Completed Successfully!'
        }
        failure {
            echo 'Pipeline Failed! Halting deployment steps...'
        }
    }
}