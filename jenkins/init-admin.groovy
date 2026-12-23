import hudson.model.User
import hudson.security.FullControlOnceLoggedInAuthorizationStrategy
import hudson.security.HudsonPrivateSecurityRealm
import jenkins.model.Jenkins

def jenkins = Jenkins.get()
def adminId = System.getenv("JENKINS_ADMIN_ID")
def adminPassword = System.getenv("JENKINS_ADMIN_PASSWORD")

if (!adminId || !adminPassword) {
    throw new IllegalStateException("Jenkins bootstrap admin credentials are required")
}

if (adminPassword.getBytes(java.nio.charset.StandardCharsets.UTF_8).length > 72) {
    throw new IllegalArgumentException("JENKINS_ADMIN_PASSWORD must not exceed 72 UTF-8 bytes")
}

def realm = jenkins.getSecurityRealm()
if (!(realm instanceof HudsonPrivateSecurityRealm)) {
    realm = new HudsonPrivateSecurityRealm(false)
    jenkins.setSecurityRealm(realm)
}

if (User.getById(adminId, false) == null) {
    realm.createAccount(adminId, adminPassword)
}

def authorization = new FullControlOnceLoggedInAuthorizationStrategy()
authorization.setAllowAnonymousRead(false)
jenkins.setAuthorizationStrategy(authorization)
jenkins.save()
