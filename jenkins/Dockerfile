FROM docker:cli AS docker-cli
FROM node:22-bookworm-slim AS node-runtime
FROM sonarsource/sonar-scanner-cli:12.5.0.4351_8.5.0 AS sonar-scanner

FROM jenkins/jenkins:lts-jdk21

USER root

COPY --from=docker-cli /usr/local/bin/docker /usr/local/bin/docker
COPY --from=node-runtime /usr/local/ /usr/local/
COPY --from=sonar-scanner /opt/sonar-scanner/bin/ /opt/sonar-scanner/bin/
COPY --from=sonar-scanner /opt/sonar-scanner/conf/ /opt/sonar-scanner/conf/
COPY --from=sonar-scanner /opt/sonar-scanner/lib/ /opt/sonar-scanner/lib/

RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        ca-certificates \
        curl \
        git \
        python3 \
        python3-pip \
        python3-venv \
    && rm -rf /var/lib/apt/lists/*

ENV PATH="/opt/sonar-scanner/bin:${PATH}" \
    SONAR_USER_HOME=/var/jenkins_home/.sonar

COPY plugins.txt /usr/share/jenkins/ref/plugins.txt
RUN jenkins-plugin-cli --plugin-file /usr/share/jenkins/ref/plugins.txt

COPY init-admin.groovy /usr/share/jenkins/ref/init.groovy.d/10-create-local-admin.groovy

USER jenkins
