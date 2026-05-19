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

        stage('Docker Build & Tag') {
            steps {
                echo 'Building and Tagging the Docker Image...'
                sh "docker build -t ${DOCKER_REGISTRY}/${IMAGE_NAME}:${IMAGE_TAG} ./src/${IMAGE_NAME}"
                sh "docker tag ${DOCKER_REGISTRY}/${IMAGE_NAME}:${IMAGE_TAG} ${DOCKER_REGISTRY}/${IMAGE_NAME}:latest"
            }
        }

        stage('Push to Docker Hub') {
            steps {
                echo 'Securely authenticating and pushing image to public registry...'
                withCredentials([usernamePassword(credentialsId: 'dockerhub-credentials-id', usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_PASS')]) {
                    sh "echo \$DOCKER_PASS | docker login -u \$DOCKER_USER --password-stdin"
                    sh "docker push ${DOCKER_REGISTRY}/${IMAGE_NAME}:${IMAGE_TAG}"
                    sh "docker push ${DOCKER_REGISTRY}/${IMAGE_NAME}:latest"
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