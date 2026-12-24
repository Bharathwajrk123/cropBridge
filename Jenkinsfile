pipeline {
    agent any

    options {
        disableConcurrentBuilds()
        skipDefaultCheckout(true)
        timeout(time: 45, unit: 'MINUTES')
    }

    triggers {
        githubPush()
    }

    parameters {
        booleanParam(
            name: 'PUBLISH_IMAGES',
            defaultValue: true,
            description: 'Push built images to Docker Hub after all checks pass.'
        )
        string(
            name: 'DOCKERHUB_NAMESPACE',
            defaultValue: 'waj489',
            description: 'Docker Hub namespace; confirm repository names before enabling publishing.'
        )
        booleanParam(
            name: 'UPDATE_GITOPS',
            defaultValue: true,
            description: 'Update GitOps manifests after images are published.'
        )
        string(
            name: 'GITOPS_REPOSITORY_URL',
            defaultValue: 'https://github.com/Bharathwajrk123/cropbridge-gitops.git',
            description: 'GitOps repository URL; external changes are disabled by default.'
        )
        string(
            name: 'GITOPS_BRANCH',
            defaultValue: 'main',
            description: 'GitOps branch to update.'
        )
        string(
            name: 'GITOPS_MANIFEST_PATH',
            defaultValue: 'kubernetes',
            description: 'Directory containing Kubernetes YAML manifests.'
        )
    }

    environment {
        SONAR_HOST_URL = 'http://sonarqube:9000'
        SONAR_USER_HOME = '/var/jenkins_home/.sonar'
    }

    stages {
        stage('Checkout') {
            steps {
                script {
                    def checkoutInfo = checkout scm
                    env.GIT_COMMIT = checkoutInfo.GIT_COMMIT
                    if (!env.GIT_COMMIT) {
                        error('Checkout did not provide a Git commit SHA.')
                    }
                    env.IMAGE_TAG = env.GIT_COMMIT.take(12)
                }
            }
        }

        stage('Install Dependencies') {
            steps {
                sh '''
                    set -eu
                    npm ci --prefix api
                    npm ci --prefix client
                    python3 -m venv ml-service/.venv
                    ml-service/.venv/bin/python -m pip install \
                        -r ml-service/requirements-test.txt
                '''
            }
        }

        stage('Lint and Build') {
            steps {
                sh '''
                    set -eu
                    npm run lint --prefix client
                    npm run build --prefix client
                    node --check api/index.js
                    ml-service/.venv/bin/python -m compileall -q \
                        ml-service/app.py ml-service/train_xgboost_model.py
                '''
            }
        }

        stage('Automated Tests') {
            steps {
                sh '''
                    set -eu
                    npm run test:coverage --prefix api
                    npm run test:coverage --prefix client
                    PYTHONPATH="$WORKSPACE/ml-service" \
                        ml-service/.venv/bin/python -m pytest \
                        --cov-config=ml-service/.coveragerc \
                        --cov \
                        --cov-report=xml:ml-service/coverage.xml \
                        --cov-report=term \
                        ml-service/tests ci/tests
                '''
            }
        }

        stage('SonarQube Analysis') {
            steps {
                withCredentials([
                    string(
                        credentialsId: 'sonarqube-analysis-token',
                        variable: 'SONAR_TOKEN'
                    )
                ]) {
                    sh '''
                        set +x
                        sonar-scanner \
                            -Dsonar.host.url="$SONAR_HOST_URL" \
                            -Dsonar.token="$SONAR_TOKEN"
                    '''
                }
            }
        }

        stage('Quality Gate') {
            steps {
                sh 'test -s .scannerwork/report-task.txt'
                echo 'SonarScanner is configured to wait for the Sonar way quality gate; a failed gate fails the analysis stage.'
            }
        }

        stage('Docker Image Build') {
            steps {
                sh '''
                    set -eu
                    docker build -t "cropbridge-api:$IMAGE_TAG" ./api
                    docker build -t "cropbridge-frontend:$IMAGE_TAG" ./client
                    docker build -t "cropbridge-ml-service:$IMAGE_TAG" ./ml-service
                '''
            }
        }

        stage('Docker Image Push') {
            when {
                expression { params.PUBLISH_IMAGES }
            }
            steps {
                script {
                    def namespace = params.DOCKERHUB_NAMESPACE.trim().toLowerCase()
                    if (!(namespace ==~ /[a-z0-9][a-z0-9._-]{0,62}/)) {
                        error('Set a valid Docker Hub namespace before enabling image publishing.')
                    }
                    env.DOCKERHUB_NAMESPACE = namespace
                }
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-token',
                        usernameVariable: 'DOCKERHUB_USER',
                        passwordVariable: 'DOCKERHUB_TOKEN'
                    )
                ]) {
                    sh '''
                        set +x
                        printf '%s' "$DOCKERHUB_TOKEN" |
                            docker login --username "$DOCKERHUB_USER" --password-stdin
                        trap 'docker logout >/dev/null 2>&1 || true' EXIT
                        for service in api frontend ml-service; do
                            docker tag \
                                "cropbridge-$service:$IMAGE_TAG" \
                                "$DOCKERHUB_NAMESPACE/cropbridge-$service:$IMAGE_TAG"
                            docker push \
                                "$DOCKERHUB_NAMESPACE/cropbridge-$service:$IMAGE_TAG"
                        done
                    '''
                }
            }
        }

        stage('GitOps Repository Update') {
            when {
                expression { params.UPDATE_GITOPS }
            }
            steps {
                script {
                    if (!params.PUBLISH_IMAGES) {
                        error('Enable image publishing before updating GitOps manifests.')
                    }
                    if (!params.GITOPS_REPOSITORY_URL?.trim()) {
                        error('Set the GitOps repository URL before enabling GitOps updates.')
                    }
                    if (!(params.GITOPS_BRANCH ==~ /[A-Za-z0-9._\/-]+/) ||
                        params.GITOPS_BRANCH.contains('..')) {
                        error('Set a valid GitOps branch name.')
                    }
                    if (!(params.GITOPS_MANIFEST_PATH ==~ /[A-Za-z0-9._\/-]+/) ||
                        params.GITOPS_MANIFEST_PATH.contains('..')) {
                        error('Set a safe relative Kubernetes manifest directory.')
                    }
                    env.DOCKERHUB_NAMESPACE = params.DOCKERHUB_NAMESPACE.trim().toLowerCase()
                    env.GITOPS_BRANCH_NAME = params.GITOPS_BRANCH
                    env.GITOPS_MANIFEST_DIR = params.GITOPS_MANIFEST_PATH
                }
                withCredentials([
                    gitUsernamePassword(
                        credentialsId: 'gitops-write-token',
                        gitToolName: 'Default'
                    )
                ]) {
                    dir('gitops') {
                        checkout([
                            $class: 'GitSCM',
                            branches: [[name: "*/${env.GITOPS_BRANCH_NAME}"]],
                            userRemoteConfigs: [[
                                credentialsId: 'gitops-write-token',
                                url: params.GITOPS_REPOSITORY_URL
                            ]]
                        ])
                        sh '''
                            set -eu
                            "$WORKSPACE/ml-service/.venv/bin/python" \
                                "$WORKSPACE/ci/update_gitops_images.py" \
                                --manifest-dir "$GITOPS_MANIFEST_DIR" \
                                --namespace "$DOCKERHUB_NAMESPACE" \
                                --tag "$IMAGE_TAG"
                            git config user.name "CropBridge Jenkins"
                            git config user.email "jenkins@localhost"
                            git add -- "$GITOPS_MANIFEST_DIR"
                            if ! git diff --cached --quiet; then
                                git commit -m "Update CropBridge images to $IMAGE_TAG"
                                git push origin "HEAD:$GITOPS_BRANCH_NAME"
                            else
                                echo "GitOps manifests already reference this image tag."
                            fi
                        '''
                    }
                }
            }
        }

        stage('Pipeline Status and Cleanup') {
            steps {
                echo "CI checks and local image builds completed for ${env.GIT_COMMIT}."
            }
        }
    }

    post {
        success {
            echo 'CropBridge CI pipeline completed successfully.'
        }
        failure {
            echo 'CropBridge CI pipeline failed; review the stage output above.'
        }
        always {
            cleanWs(deleteDirs: true, disableDeferredWipeout: true, notFailBuild: true)
        }
    }
}
