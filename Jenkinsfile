pipeline {
    agent any

    environment {
        DOCKER_REGISTRY = 'msaffi' // Your exact Docker Hub username profile path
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
    agent any // Switch away from the "docker" agent block to bypass the permission barrier
    steps {
        echo 'Executing Red-Green-Refactor Automation Tests inside temporary Node container...'
        dir('src/user-service') {
            // Run the Node container directly via standard shell, mounting your working folder
            sh 'docker run --rm -v "$(pwd)":/usr/src/app -w /usr/src/app node:18-alpine sh -c "npm install && npm test"'
        }
    }
}

        stage('Docker Build & Push') {
            steps {
                echo 'Building and pushing container image to Docker Hub...'
                script {
                    // Leaving the registry URL as empty string '' forces it to target Docker Hub cleanly without doubling path prefixes
                    docker.withRegistry('', 'dockerhub-credentials-id') {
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