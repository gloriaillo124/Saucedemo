pipeline {
    agent {
        docker {
            image 'cypress/browsers:node-20.9.0-chrome-118.0.5993.70-1-ff-118.0.2'
            args '--entrypoint='
        }
    }

    parameters {
        choice(name: 'BROWSER', choices: ['chrome', 'firefox'], description: 'Choisir le navigateur')
        choice(name: 'TEST_TYPE', choices: ['@smoke', '@e2e', '@regression'], description: 'Choisir le type de tests à exécuter')
    }

    stages {
        stage('Install dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Run Cypress tests') {
            steps {
                script {
                    echo "Lancement des tests avec navigateur=${params.BROWSER} et tags=${params.TEST_TYPE}"
                    sh "npx cypress run --browser ${params.BROWSER} --env grepTags=${params.TEST_TYPE}"
                }
            }
        }
    }
}
