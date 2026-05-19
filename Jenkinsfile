pipeline {
    agent any

    environment {
        // Change "your-dockerhub-username" to your actual Docker Hub username profile
        DOCKER_REGISTRY = 'docker.io/your-dockerhub-username'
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
                // Navigates into the user-service folder to run tests
                dir("src/${env.IMAGE_NAME}") {
                    // Installs tools and runs your Jest test suite automatically
                    sh 'npm install'
                    sh 'npm test'
                }
            }
        }

        stage('Docker Build & Push') {
            steps {
                echo 'Building and pushing container image using native Jenkins Docker plugins...'
                // This replaces raw shell commands and uses your saved credentials ID automatically
                docker.withRegistry('https://index.docker.io/v1/', 'dockerhub-credentials-id') {
                    // This builds your image matching your user-service folder
                    def customImage = docker.build("m-saffi/user-service:1.0.${BUILD_NUMBER}", "./src/user-service")
                    
                    // This pushes both the version tag and the latest tag to your profile
                    customImage.push()
                    customImage.push('latest')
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