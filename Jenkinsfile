pipeline {
    agent any

    // This tells Jenkins to inject the NodeJS plugin tool we configured
    tools {
        nodejs 'node-18'
    }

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
            steps {
                echo 'Executing Red-Green-Refactor Automation Tests...'
                dir("src/${env.IMAGE_NAME}") {
                    // This block forces Jenkins to explicitly load 'npm' for these tasks
                    nodejs('node-18') {
                        sh 'npm install'
                        sh 'npm test'
                    }
                }
            }
        }

        stage('Docker Build & Push') {
            steps {
                echo 'Building and pushing container image using native Jenkins Docker plugins...'
                script {
                    // Uses your saved Docker Hub credentials safely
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