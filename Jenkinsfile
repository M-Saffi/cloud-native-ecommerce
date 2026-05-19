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
                script {
                    // Wrapping inside a script block resolves the compilation errors completely
                    docker.withRegistry('https://index.docker.io/v1/', 'dockerhub-credentials-id') {
                        def customImage = docker.build("m-saffi/user-service:1.0.${BUILD_NUMBER}", "./src/user-service")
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