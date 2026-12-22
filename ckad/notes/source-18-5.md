[← Study index](README.md) · [Exercises](practice.md)

# Extended collection

[Browse the numbered revision cards](patterns.md)

[All sections](source-18.md) · Pages 261–325

### Page 261

<details>
<summary>HUGE USE CASES databases TCP services 948. EXEC PROBES Very important. H</summary>

~~~~text
HUGE USE CASES
databases
TCP services

948. EXEC PROBES
Very important.

HUGE PATTERN
         exec:
         command:

HUGE USE CASE
Internal app checks.

HUGE TRAP
Bad shell command syntax.

949. INITIALDELAYSECONDS
Very common.

HUGE PURPOSE
Wait before probe starts.

HUGE TRAP
Delay too short.

HUGE RESULT
Container killed before app fully starts.

950. PERIODSECONDS
Important.

HUGE ROLE
How often probe runs.

HUGE TRAP
Too frequent checks.

951. FAILURETHRESHOLD
Important.

HUGE ROLE
Failures before action triggered.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=261)

</details>

### Page 262

<details>
<summary>HUGE RESULT Higher threshold = more tolerant. 952. SUCCESSFUL READINESS</summary>

~~~~text
HUGE RESULT
Higher threshold = more tolerant.

952. SUCCESSFUL READINESS FLOW
Critical insight.

HUGE FLOW
Readiness succeeds
          → Pod added to endpoints
          → traffic allowed

HUGE CHECK
          k get endpoints

953. READINESS FAILURE SYMPTOMS
Very common.

HUGE SYMPTOMS
Service unreachable
Pod Running
endpoints empty

HUGE ROOT CAUSE
Readiness failing.

954. LIVENESS FAILURE SYMPTOMS
Very common.

HUGE SYMPTOMS
restarts increasing
CrashLoopBackOff

HUGE ROOT CAUSE
Bad liveness probe.

955. STARTUP PROBE SAVES APPS
Critical lesson.

HUGE REALITY
          Without startupProbe:

slow apps may restart forever

HUGE FIX
Add startupProbe.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=262)

</details>

### Page 263

<details>
<summary>956. FAST PROBE DEBUG FLOW Critical exam reflex. FLOW k describe pod k l</summary>

~~~~text
956. FAST PROBE DEBUG FLOW
Critical exam reflex.

FLOW
          k describe pod
          k logs
          k get endpoints

HUGE BENEFIT
Finds most probe failures quickly.

957. CURL INSIDE CONTAINER
Elite debugging trick.

HUGE COMMAND
          k exec -it pod -- sh
          then:
          curl localhost:8080/health

HUGE BENEFIT
Validate probe manually.

958. PROBES + SERVICES RELATIONSHIP
Critical insight.

HUGE RULE
          Readiness controls:

Service endpoints

HUGE RESULT
          Failing readiness:

removes Pod from traffic

959. MOST COMMON PROBE EXAM TRAPS
Very high frequency.

TOP TRAPS
wrong path
wrong port
initialDelay too short
liveness/readiness confusion

960. THE BIGGEST PROBE SECRET
Most CKAD probe failures are NOT Kubernetes complexity.
          They are usually:

wrong URL
wrong port
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=263)

</details>

### Page 264

<details>
<summary>bad timing probe type confusion The strongest candidates ALWAYS inspect:</summary>

~~~~text
bad timing
probe type confusion
         The strongest candidates ALWAYS inspect:
         k describe pod

FIRST.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=264)

</details>

### Page 265

<details>
<summary>CKAD Ultimate Survival Patterns — Part 48 The “StatefulSets mastery” pac</summary>

~~~~text
                    CKAD Ultimate Survival Patterns — Part 48
The “StatefulSets mastery” pack
StatefulSets are LESS frequent than Deployments in CKAD…
but when they appear, many candidates panic.
           In reality, StatefulSets mainly add:

identity
stable storage
ordered behavior

961. STATEFULSET = STATEFUL APPLICATIONS
Core concept.

HUGE USE CASES
databases
Kafka
Elasticsearch

HUGE DIFFERENCE
           Deployments are for:

stateless apps

962. STABLE POD NAMES
Critical concept.

HUGE RESULT
           Pods get predictable names:

web-0
web-1
web-2

HUGE BENEFIT
Stable identity.

963. STABLE STORAGE
Critical insight.

HUGE RULE
           Each Pod gets:

its own persistent volume

HUGE RESULT
Storage survives Pod restart.

964. ORDERED STARTUP
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=265)

</details>

### Page 266

<details>
<summary>Very important. HUGE FLOW web-0 → web-1 → web-2 HUGE RESULT Sequential s</summary>

~~~~text
Very important.

HUGE FLOW
web-0
         → web-1
         → web-2

HUGE RESULT
Sequential startup.

965. ORDERED TERMINATION
Important.

HUGE FLOW
web-2
         → web-1
         → web-0

HUGE BENEFIT
Safer shutdown.

966. HEADLESS SERVICE REQUIREMENT
One of the BIGGEST StatefulSet truths.

HUGE REQUIREMENT
         clusterIP: None

HUGE RESULT
Stable DNS per Pod.

967. STABLE DNS NAMES
Critical concept.

HUGE PATTERN
pod.service.namespace.svc.cluster.local

HUGE EXAMPLE
web-0.nginx.default.svc.cluster.local

968. VOLUMECLAIMTEMPLATES
Very important.

HUGE ROLE
Automatically creates PVCs.

HUGE PATTERN
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=266)

</details>

### Page 267

<details>
<summary>volumeClaimTemplates: HUGE RESULT Each Pod gets unique storage. 969. FAS</summary>

~~~~text
          volumeClaimTemplates:

HUGE RESULT
Each Pod gets unique storage.

969. FAST STATEFULSET DEBUG FLOW
Critical exam reflex.

FLOW
          k get sts
          k get pods
          k get pvc
          k describe pod

HUGE BENEFIT
Finds most failures quickly.

970. PVC PROBLEMS ARE VERY COMMON
Very important.

HUGE SYMPTOMS
Pod Pending
PVC Pending

HUGE CHECK
          k get pvc

971. SCALING DIFFERENCE
Critical insight.

HUGE DIFFERENCE
Deployment = random Pod identity
StatefulSet = stable identity

HUGE RESULT
Scaling preserves Pod numbering.

972. DELETING PODS
Important lesson.

HUGE RESULT
          Deleted StatefulSet Pod returns with:

same name
same storage

HUGE BENEFIT
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=267)

</details>

### Page 268

<details>
<summary>Persistent identity. 973. STATEFULSET UPDATE STRATEGY Important. HUGE DE</summary>

~~~~text
Persistent identity.

973. STATEFULSET UPDATE STRATEGY
Important.

HUGE DEFAULT
Rolling update in order.

HUGE FLOW
highest ordinal first

HUGE RESULT
Controlled upgrades.

974. PARALLEL POD MANAGEMENT
Advanced but useful.

HUGE OPTION
          podManagementPolicy: Parallel

HUGE RESULT
Pods start simultaneously.

975. EMPTYDIR INSIDE STATEFULSETS
Important distinction.

HUGE REALITY
emptyDir
still disappears on restart.

HUGE RULE
Need PVC for persistence.

976. SERVICE + STATEFULSET RELATIONSHIP
Critical insight.

HUGE FLOW
Headless Service
          → stable DNS
          → StatefulSet identity

HUGE RESULT
Broken Service breaks discovery.

977. FASTEST STATEFULSET TROUBLESHOOTING MINDSET
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=268)

</details>

### Page 269

<details>
<summary>Critical. THINK Do Pods: have stable identity? have PVCs? have DNS? star</summary>

~~~~text
Critical.

THINK
            Do Pods:

have stable identity?
have PVCs?
have DNS?
start in order?

978. MOST COMMON STATEFULSET EXAM TRAPS
Very high frequency.

TOP TRAPS
missing headless Service
PVC Pending
storage confusion
expecting Deployment behavior

979. VERIFYING STATEFULSET STORAGE
Critical habit.

HUGE COMMAND
            k get pvc

HUGE REALITY
            Most StatefulSet failures are:

storage failures

980. THE BIGGEST STATEFULSET SECRET
Most CKAD StatefulSet problems are NOT advanced Kubernetes magic.
            They are usually:

missing headless Service
PVC Pending
storage misconfiguration
DNS issues
            The strongest candidates ALWAYS verify:

identity + storage + DNS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=269)

</details>

### Page 270

<details>
<summary>CKAD Ultimate Survival Patterns — Part 49 The “SecurityContext &amp; permiss</summary>

~~~~text
                    CKAD Ultimate Survival Patterns — Part 49
The “SecurityContext & permissions mastery” pack
SecurityContext questions are VERY common in CKAD.
Most failures are NOT security expertise problems.
          They are usually:

permission
filesystem
or user ID issues

981. SECURITYCONTEXT CONTROLS PRIVILEGES
Core concept.

HUGE ROLE
          Defines:

how container runs

HUGE EXAMPLES
runAsUser
fsGroup
capabilities
readOnlyRootFilesystem

982. POD VS CONTAINER SECURITYCONTEXT
Critical distinction.

HUGE DIFFERENCE
Pod = all containers
Container = one container

HUGE TRAP
Wrong placement in YAML.

983. RUNASUSER
Very common.

HUGE PURPOSE
Run container as specific UID.

PATTERN
          securityContext:
          runAsUser: 1000

HUGE RESULT
Container avoids root.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=270)

</details>

### Page 271

<details>
<summary>984. PERMISSION DENIED ERRORS VERY HIGH frequency. HUGE SYMPTOMS permiss</summary>

~~~~text
984. PERMISSION DENIED ERRORS
VERY HIGH frequency.

HUGE SYMPTOMS
permission denied
cannot write
access refused

HUGE ROOT CAUSES
wrong UID
wrong fsGroup
read-only mount

985. FSGROUP
Critical concept.

HUGE ROLE
Controls shared volume group ownership.

PATTERN
         securityContext:
         fsGroup: 2000

HUGE BENEFIT
Containers can write to mounted volumes.

986. READONLYROOTFILESYSTEM
Important.

HUGE PURPOSE
Prevent root filesystem writes.

PATTERN
         readOnlyRootFilesystem: true

HUGE TRAP
         Apps trying to write:

/tmp
/logs
/cache

987. CAPABILITIES
Very important.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=271)

</details>

### Page 272

<details>
<summary>HUGE ROLE Grant Linux kernel privileges. PATTERN capabilities: add: - NE</summary>

~~~~text
HUGE ROLE
Grant Linux kernel privileges.

PATTERN
         capabilities:
         add:
- NET_ADMIN

HUGE USE CASES
NET_ADMIN
SYS_TIME

988. PRIVILEGED CONTAINERS
Important.

HUGE PATTERN
         privileged: true

HUGE REALITY
Container gets near-host access.

HUGE SECURITY RISK
Avoid unless required.

989. FAST SECURITY DEBUG FLOW
Critical exam reflex.

FLOW
         k describe pod
         k logs
         k exec

id
ls -l

HUGE BENEFIT
Finds permission issues quickly.

990. CHECK CONTAINER USER
Very important.

COMMAND
id
inside container.

HUGE BENEFIT
Shows active UID/GID.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=272)

</details>

### Page 273

<details>
<summary>991. VOLUME PERMISSION FAILURES Very common. HUGE SYMPTOMS app cannot wr</summary>

~~~~text
991. VOLUME PERMISSION FAILURES
Very common.

HUGE SYMPTOMS
app cannot write
startup failure

HUGE FIX
            Usually:

fsGroup

992. ROOT VS NON-ROOT
Critical concept.

HUGE REALITY
            Many modern images expect:

non-root execution

HUGE RESULT
Root assumptions may fail.

993. ALLOWPRIVILEGEESCALATION
Important.

HUGE PURPOSE
Controls privilege escalation.

PATTERN
            allowPrivilegeEscalation: false

HUGE SECURITY BENEFIT
Hardens containers.

994. SECURE EXAM MINDSET
Critical.

THINK
            Can app:
read?
write?
execute?
access volume?

995. YAML INDENTATION TRAPS
Very common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=273)

</details>

### Page 274

<details>
<summary>HUGE REALITY SecurityContext indentation errors: silently break config H</summary>

~~~~text
HUGE REALITY
            SecurityContext indentation errors:

silently break config

HUGE CHECK
            Use:
            kubectl explain pod.spec.containers.securityContext

996. EXEC INTO CONTAINER IS CRITICAL
Elite debugging habit.

HUGE COMMAND
            k exec -it pod -- sh

HUGE BENEFIT
Verify permissions directly.

997. FASTEST SECURITY TROUBLESHOOTING MINDSET
Critical.

THINK
Who is running?
What can they access?
What filesystem is writable?

998. MOST COMMON SECURITYCONTEXT EXAM TRAPS
Very high frequency.

TOP TRAPS
wrong indentation
missing fsGroup
permission denied
wrong UID

999. BIGGEST SECURITYCONTEXT EXAM PATTERN
            Most CKAD SecurityContext problems are:

volume permission failures
NOT advanced Linux security.

1000. THE BIGGEST SECURITYCONTEXT SECRET
Most CKAD SecurityContext failures are NOT complex security engineering.
            They are usually:

wrong UID
missing fsGroup
read-only filesystem
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=274)

</details>

### Page 275

<details>
<summary>permission mismatch The strongest candidates ALWAYS verify: user + files</summary>

~~~~text
permission mismatch
        The strongest candidates ALWAYS verify:

user + filesystem + mounted volume permissions
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=275)

</details>

### Page 276

<details>
<summary>CKAD Exam — Real Survival Guide Most Common Problems, Traps, Questions &amp;</summary>

~~~~text
CKAD Exam — Real Survival Guide
Most Common Problems, Traps, Questions & Fast Fix Workflows
This is the stuff that repeatedly appears in CKAD-style exams and mock exams.

The goal is:

See problem
Recognize pattern
Run exact checks
Fix fast
Move on

0. THE MOST IMPORTANT CKAD RULE
CKAD is mostly:

Debugging + verification + speed

NOT memorization.

1. MOST COMMON QUESTION TYPES (VERY IMPORTANT)
Pods / Deployments / Services ~90%
ConfigMaps / Secrets ~80%
Resource limits / requests ~70%
Probes ~70%
Multi-container Pods ~60%
RBAC basics ~50%
NetworkPolicy ~40%
Ingress ~40%
PVC / volumes ~40%
Helm ~30%
StatefulSet ~20%
CRDs / Operators ~10%

2. THE BIGGEST CKAD TRAP
WRONG CONTEXT

Before EVERY question:
     kubectl config current-context

Perfect answer in wrong cluster:

ZERO points

3. MOST COMMON REAL PROBLEM
SERVICE NOT WORKING

Symptoms:

curl fails
wget fails
No response
Timeout

80% cause:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=276)

</details>

### Page 277

<details>
<summary>Selector mismatch FIRST COMMANDS k get svc k describe svc k get endpoint</summary>

~~~~text
Selector mismatch

FIRST COMMANDS
      k get svc

      k describe svc

      k get endpoints

      k get pods --show-labels

If k get endpoints shows <none>

Usually:
Wrong selector ~80%
Pods not Ready ~15%
Wrong namespace ~5%

FAST FIX
      k describe svc

Compare with:
      k get pods --show-labels

4. POD RUNNING BUT APP STILL BROKEN
Usually:
READINESS PROBE

CHECK
      k get pods

If:
0/1
1/2

Then Pod not Ready.

NEXT COMMAND
      k describe pod <pod>

Read:
Readiness probe failed

5. CRASHLOOPBACKOFF
EXTREMELY common.

NEVER only:
      k logs pod

ALWAYS:
      k logs <pod> --previous

CHECK FLOW
      k describe pod

      k logs pod --previous

6. IMAGEPULLBACKOFF
CHECK
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=277)

</details>

### Page 278

<details>
<summary>k describe pod Most common: Wrong image/tag ~80% Exam trap: image: nginx</summary>

~~~~text
    k describe pod

Most common:
Wrong image/tag ~80%

Exam trap:
    image: nginxx

Should be:
    image: nginx

7. PENDING POD
FIRST COMMAND
    k describe pod

CHECK PVC
    k get pvc

If Pending:
storage issue.

8. NETWORKPOLICY
BIGGEST RULE

WHITELISTS

CHECK
    k describe netpol

    k get pods --show-labels

TEST DNS
    k exec pod -- nslookup kubernetes.default

Allow UDP/TCP 53.

9. INGRESS
CHECK FLOW
    k describe ingress

    k get svc

    k get endpoints

BIG TRAP

Service broken
NOT ingress

10. RBAC
THE COMMAND
    kubectl auth can-i

CHECK
    k describe rolebinding

11. CONFIGMAPS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=278)

</details>

### Page 279

<details>
<summary>VERIFY k exec pod -- env k exec pod -- ls /path 12. SECRETS VERIFY k get</summary>

~~~~text
VERIFY
     k exec pod -- env

     k exec pod -- ls /path

12. SECRETS
VERIFY
     k get secret secret-name -o yaml

Decode:
     echo VALUE | base64 -d

13. RESOURCE LIMITS
IMPORTANT

requests = minimum
limits = maximum

VERIFY
     k describe pod

14. RESOURCEQUOTA
CHECK
     k describe quota -n namespace

Most common fix:
Reduce requests/limits

15. MULTI-CONTAINER PODS
BIGGEST TRAP

InitContainer failed

CHECK
     k describe pod

Read:
Init Containers

16. VOLUME QUESTIONS
EmptyDir = temporary
PVC = persistent

VERIFY
     echo hello > /data/test

Restart Pod

If file disappears:
EmptyDir

17. HELM
IMPORTANT COMMANDS
     helm list
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=279)

</details>

### Page 280

<details>
<summary>helm install helm upgrade helm rollback helm status CHECK helm list -A 1</summary>

~~~~text
      helm install

      helm upgrade

      helm rollback

      helm status

CHECK
      helm list -A

18. MOST IMPORTANT DEBUGGING WORKFLOW
Step 1
      k get pods

Step 2
      k describe pod

Step 3
      k logs pod

If restart:
      k logs pod --previous

Step 4
      k get events

19. QUESTIONS ALMOST ALWAYS PRESENT
Pod creation
Deployment
Service
ConfigMap
Secret
Resource limits
Probes

20. QUESTIONS THAT ARE RARE
CRDs
Operators
Advanced scheduling
Advanced security

21. QUESTIONS THAT WASTE TIME
NetworkPolicy
Ingress
RBAC debugging

Do easier questions first.

22. BEST EXAM STRATEGY
FIRST PASS
Easy questions only
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=280)

</details>

### Page 281

<details>
<summary>SECOND PASS Debugging questions LAST PASS NetworkPolicy / hard RBAC 23.</summary>

~~~~text
SECOND PASS
Debugging questions

LAST PASS
NetworkPolicy / hard RBAC

23. GOLDEN COMMANDS TO MEMORIZE
    k get all

    k describe

    k logs

    k logs --previous

    k exec -it

    k get endpoints

    k get events

    kubectl explain

    kubectl auth can-i

24. THE REAL CKAD SECRET
People fail because:

panic
slow debugging
manual YAML writing

People pass because:

pattern recognition
fast verification
systematic debugging
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=281)

</details>

### Page 282

<details>
<summary>CKAD — The Ultimate “Most Common Problems &amp; Fixes” Guide The patterns th</summary>

~~~~text
CKAD — The Ultimate “Most Common Problems & Fixes” Guide

The patterns that cover MOST real exam debugging scenarios
If you master these workflows, you cover a massive part of CKAD troubleshooting.

The exam repeats the SAME patterns again and again.

1. SERVICE NOT WORKING

MOST COMMON CKAD PROBLEM
Symptoms

curl fails
wget fails
timeout
connection refused

FIRST COMMANDS
        k get svc

        k describe svc

        k get endpoints

        k get pods --show-labels

ROOT CAUSES

Selector mismatch ~80%
Pods not Ready ~15%
Wrong namespace ~5%

MOST COMMON FIX

Fix selector
        selector:

app: web
        labels:

app: nginx

Mismatch.

Fix labels or selector.

HUGE RULE

If:
        k get endpoints

shows:

<none>

then:

Service cannot reach Pods

2. POD RUNNING BUT APP STILL NOT WORKING
Symptoms

Pod Running
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=282)

</details>

### Page 283

<details>
<summary>But Service fails MOST COMMON CAUSE Readiness probe failing CHECK k get</summary>

~~~~text
But Service fails

MOST COMMON CAUSE

Readiness probe failing

CHECK
      k get pods

If:

0/1

or:

1/2

then Pod not Ready.

NEXT CHECK
      k describe pod

MOST COMMON FIXES

Wrong path → Fix /health
Wrong port → Match app port
App slow startup → Add initialDelaySeconds
Timeout too short → Increase timeout

3. CRASHLOOPBACKOFF
SUPER COMMON

FIRST RULE

Always use:
      k logs pod --previous

NOT only:
      k logs pod

ROOT CAUSES

App crash ~50%
Missing env vars ~20%
Bad command/args ~15%
Liveness probe ~10%
OOMKilled ~5%

CHECK FLOW
      k describe pod

      k logs pod --previous

4. IMAGEPULLBACKOFF
CHECK
      k describe pod

Read Events.

ROOT CAUSES

Wrong image/tag ~80%
Private registry auth ~15%
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=283)

</details>

### Page 284

<details>
<summary>Registry unavailable ~5% MOST COMMON FIX image: nginxx Should be: image:</summary>

~~~~text
Registry unavailable ~5%

MOST COMMON FIX
       image: nginxx

Should be:
       image: nginx

5. PENDING POD
FIRST CHECK
       k describe pod

ROOT CAUSES

PVC Pending ~40%
Not enough resources ~30%
Taints ~20%
Wrong nodeSelector ~10%

FIX FLOW

PVC issue:
       k get pvc

If Pending → storage problem.

Resource issue:

Insufficient cpu
Insufficient memory

Reduce requests.

Taint issue:

Need tolerations.

6. NETWORKPOLICY NOT WORKING
VERY COMMON HARD QUESTION

BIG RULE

NetworkPolicies are WHITELISTS

CHECK FLOW
       k describe netpol

       k get pods --show-labels

DNS TEST
       k exec pod -- nslookup kubernetes.default

If fails:

Allow port 53.

7. INGRESS NOT WORKING
ROOT CAUSES

Wrong host ~40%
Wrong service ~30%
No endpoints ~20%
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=284)

</details>

### Page 285

<details>
<summary>Wrong path ~10% CHECK FLOW k describe ingress k get svc k get endpoints</summary>

~~~~text
Wrong path ~10%

CHECK FLOW
      k describe ingress

      k get svc

      k get endpoints

BIGGEST TRAP

Ingress is fine.
Service behind ingress is broken.

8. CONFIGMAP ISSUES
CHECK
      k exec pod -- env

      k exec pod -- ls /path

FIX

Correct key/path.

9. SECRET ISSUES
CHECK
      k get secret -o yaml

Decode:
      echo VALUE | base64 -d

10. RESOURCE LIMITS / REQUESTS
BIGGEST TRAP

requests vs limits

CHECK
      k describe pod

FIX

Adjust values.

11. RESOURCEQUOTA FAILURES
Symptoms

Exceeded quota
Forbidden

CHECK
      k describe quota -n namespace

FIX

Reduce requests/limits.

12. RBAC ACCESS DENIED
THE COMMAND
      kubectl auth can-i
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=285)

</details>

### Page 286

<details>
<summary>CHECK FLOW k describe rolebinding kubectl auth can-i FIX Correct binding</summary>

~~~~text
CHECK FLOW
      k describe rolebinding

      kubectl auth can-i

FIX

Correct binding/namespace.

13. INITCONTAINER FAILURES
CHECK
      k describe pod

Look:

Init Containers

FIX

Fix InitContainer first.

14. VOLUME ISSUES
CHECK
      k describe pod

      k get pvc

FIX

Correct names/mounts.

15. MULTI-CONTAINER POD ISSUES
CHECK
      k describe pod

      k logs pod -c container

FIX

Verify shared EmptyDir.

16. PROBE FAILURES
Readiness = Controls traffic
Liveness = Restarts container
Startup = Protects slow apps

CHECK
      k describe pod

FIX

Correct endpoint/port/timing.

17. MOST IMPORTANT UNIVERSAL DEBUG FLOW
Step 1
      k get pods

Step 2
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=286)

</details>

### Page 287

<details>
<summary>k describe pod Step 3 k logs pod If restarting: k logs pod --previous St</summary>

~~~~text
      k describe pod

Step 3
      k logs pod

If restarting:
      k logs pod --previous

Step 4
      k get events

18. THE COMMANDS THAT SOLVE MOST OF CKAD
      k describe

      k logs

      k logs --previous

      k get endpoints

      k get events

      kubectl auth can-i

      kubectl explain

19. QUESTIONS ALMOST ALWAYS PRESENT
Pod
Deployment
Service
ConfigMap
Secret
Resources
Probes

20. QUESTIONS THAT COST THE MOST TIME
NetworkPolicy
Ingress
RBAC debugging

Do them LAST if stuck.

21. THE REAL SECRET TO PASS CKAD
You do NOT need to memorize Kubernetes deeply.

You need:

Pattern recognition
Fast verification
Systematic debugging

That’s what actually passes the exam.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=287)

</details>

### Page 288

<details>
<summary>No — for the CKAD exam, you should assume: You cannot rely on Windows sh</summary>

~~~~text
No — for the CKAD exam, you should assume:

You cannot rely on Windows shortcuts, AutoHotkey, external scripts, clipboard managers, macros, or
custom desktop automation.

The exam runs in a controlled browser environment, and external automation can violate exam rules.

What IS safe and normal is using shell aliases/functions inside the Linux terminal provided by the exam
environment.

These are commonly used and expected:

  alias k=kubectl

  export do="--dry-run=client -o yaml"

And optionally:

  alias kgp='kubectl get pods'

  alias kgs='kubectl get svc'

Best safe strategy for CKAD
At the START of the exam:

  alias k=kubectl

  export do="--dry-run=client -o yaml"

Then use:

  k run nginx --image=nginx $do > pod.yaml

This is:

Safe

Fast

Common

Exam-friendly

What you SHOULD practice instead
Build muscle memory for:

  k run
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=288)

</details>

### Page 289

<details>
<summary>k create deployment k expose kubectl explain kubectl auth can-i Because</summary>

~~~~text
 k create deployment

 k expose

 kubectl explain

 kubectl auth can-i

Because under stress:

automatic terminal habits
 > remembering syntax

BIG CKAD trick
If you practice these aliases for 1–2 weeks before the exam, they become almost unconscious.

That’s where the real speed comes from.

Not Windows automation.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=289)

</details>

### Page 290

<details>
<summary>These are commonly used and expected: alias k=kubectl export do=&quot;--dry-r</summary>

~~~~text
These are commonly used and expected:

 alias k=kubectl

 export do="--dry-run=client -o yaml"

And optionally:

 alias kgp='kubectl get pods'

 alias kgs='kubectl get svc'

Best safe strategy for CKAD
At the START of the exam:

 alias k=kubectl

 export do="--dry-run=client -o yaml"

Then use:

 k run nginx --image=nginx $do > pod.yaml

This is:

Safe
Fast
Common
Exam-friendly

What you SHOULD practice instead
Build muscle memory for:

 k run

 k create deployment

 k expose

 kubectl explain

 kubectl auth can-i

Because under stress:

automatic terminal habits
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=290)

</details>

### Page 291

<details>
<summary>&gt; remembering syntax BIG CKAD trick If you practice these aliases for 1–</summary>

~~~~text
 > remembering syntax

BIG CKAD trick
If you practice these aliases for 1–2 weeks before the exam, they become almost unconscious.

That’s where the real speed comes from.

Not Windows automation.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=291)

</details>

### Page 292

<details>
<summary>CKAD Exam Hacks &amp; Life Savers — ADHD Friendly This is the stuff that act</summary>

~~~~text
CKAD Exam Hacks & Life Savers — ADHD
Friendly

This is the stuff that actually saves points and time during the exam.

Not theory.

Not “learn Kubernetes deeply”.

This is:

How to survive the exam fast.

1. The REAL CKAD mindset

CKAD is NOT:

Can you memorize Kubernetes?

CKAD IS:

Can you create/fix/debug resources FAST?

2. The biggest CKAD secret

You do NOT need perfect YAML memory.

You need:

    kubectl

--dry-run=client

-o yaml

    kubectl explain
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=292)

</details>

### Page 293

<details>
<summary>These 2 commands carry the entire exam. 3. THE MOST IMPORTANT ALIAS Befo</summary>

~~~~text
These 2 commands carry the entire exam.

3. THE MOST IMPORTANT ALIAS

Before exam starts:

    alias k=kubectl

Massive time saver.

Optional:

    export do="--dry-run=client -o yaml"

Then:

    k run nginx --image=nginx $do > pod.yaml

Instead of:

    kubectl run nginx --image=nginx --dry-run=client -o yaml > pod.yaml

Over 20 questions:

Huge energy savings.

4. THE BIGGEST LIFE SAVER

NEVER WRITE YAML FROM SCRATCH

Bad:

Open empty file

Write entire YAML manually

You will:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=293)

</details>

### Page 294

<details>
<summary>Lose time Forget indentation Miss fields Make syntax mistakes Instead: A</summary>

~~~~text
Lose time

Forget indentation

Miss fields

Make syntax mistakes

Instead:

ALWAYS generate template

Pod:

      k run nginx --image=nginx $do > pod.yaml

Deployment:

      k create deployment web --image=nginx $do > deploy.yaml

Service:

      k expose deployment web --port=80 $do > svc.yaml

Then edit.

This alone can save:

20–30 minutes

5. kubectl explain = cheat code

Forgot YAML structure?

DON’T GOOGLE.

Use:

      kubectl explain pod.spec.containers.resources

Or:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=294)

</details>

### Page 295

<details>
<summary>kubectl explain deployment.spec.template.spec.containers.livenessProbe T</summary>

~~~~text
      kubectl explain deployment.spec.template.spec.containers.livenessProbe

This is MUCH faster than searching docs.

6. The CKAD exam pattern

Almost every question is:

Create

Fix

Debug

Verify

Not theory.

7. MOST COMMON CKAD QUESTION TYPES

A. Create Pod

Very common.

Example:

Create a pod nginx with image nginx:1.25

Fastest:

      k run nginx --image=nginx:1.25

B. Generate YAML and modify
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=295)

</details>

### Page 296

<details>
<summary>Example: Add resource limits Add securityContext Add ConfigMap Workflow:</summary>

~~~~text
Example:

Add resource limits

Add securityContext

Add ConfigMap

Workflow:

    k run nginx --image=nginx $do > pod.yaml

    vi pod.yaml

    k apply -f pod.yaml

C. Debug broken pod

VERY common.

Most important commands:

    k describe pod <pod>

    k logs <pod>

    k logs <pod> --previous

If CrashLoopBackOff:

    k logs <pod> --previous

This is HUGE.

D. Service not working

MOST COMMON ISSUE:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=296)

</details>

### Page 297

<details>
<summary>Selector mismatch Always check: k get svc k describe svc k get endpoints</summary>

~~~~text
Selector mismatch

Always check:

    k get svc

    k describe svc

    k get endpoints

    k get pods --show-labels

If endpoints show:

<none>

Your Service is not targeting Pods correctly.

E. Ingress not working

Always check:

    k describe ingress

    k get svc

    k get endpoints

Most common problems:

Wrong host

Wrong path

Wrong service name

No endpoints

F. RBAC
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=297)

</details>

### Page 298

<details>
<summary>THE command: kubectl auth can-i Example: kubectl auth can-i get pods \ -</summary>

~~~~text
THE command:

    kubectl auth can-i

Example:

    kubectl auth can-i get pods \

    --as=system:serviceaccount:dev:app-user \

-n dev

G. ConfigMap / Secret

Verification commands:

    k exec pod -- env

    k exec pod -- cat /path/file

H. Resource limits

Verify:

    k describe pod

Look for:

Requests:

Limits:

I. NetworkPolicy

Most important hack:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=298)

</details>

### Page 299

<details>
<summary>NetworkPolicies are whitelist rules. Once selected: Only explicitly allo</summary>

~~~~text
NetworkPolicies are whitelist rules.

Once selected:

Only explicitly allowed traffic works.

Verification:

    k get netpol

    k describe netpol

Testing:

    k run test --rm -it --image=busybox -- sh

Then inside:

    wget service-name

8. The BIGGEST debugging workflow

When something fails:

Step 1

    k get pods

Check:

STATUS

READY

RESTARTS

Step 2
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=299)

</details>

### Page 300

<details>
<summary>k describe pod &lt;pod&gt; Read: Events: Events solve HALF the exam. Step 3 k</summary>

~~~~text
    k describe pod <pod>

Read:

Events:

Events solve HALF the exam.

Step 3

    k logs <pod>

If restarting:

    k logs <pod> --previous

9. The GOLDEN CKAD COMMANDS

If you memorize ONLY these, you're already dangerous:

    k get all

    k describe pod

    k logs

    k exec -it

    k get events

    k get endpoints

    kubectl auth can-i

    kubectl explain
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=300)

</details>

### Page 301

<details>
<summary>10. Time management hack You have around: 2 hours 15–20 questions Meanin</summary>

~~~~text
10. Time management hack

You have around:

2 hours

15–20 questions

Meaning:

~6 minutes per question

Rule:

If stuck > 8 minutes:

SKIP.

Do not emotionally attach to one question.

11. The biggest zero-point mistake

WRONG CONTEXT.

Always:

    kubectl config current-context

Questions may switch clusters.

Perfect answer in wrong context:

ZERO points.

12. ADHD survival strategy

DO NOT try to remember everything.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=301)

</details>

### Page 302

<details>
<summary>Instead remember workflows. Example: Pod failing? → get pods → describe</summary>

~~~~text
Instead remember workflows.

Example:

Pod failing?

→ get pods

→ describe

→ logs

→ events

Service broken?

→ describe svc

→ get endpoints

→ labels

RBAC issue?

→ auth can-i

13. FASTEST YAML editing trick

Generate YAML:

    k run nginx --image=nginx $do > pod.yaml

Then:

    vi pod.yaml

Inside vim:

Shift + G

Jump to bottom instantly.

14. YAML indentation hack
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=302)

</details>

### Page 303

<details>
<summary>Most CKAD YAML errors: Bad indentation Rule: 2 spaces only NO tabs 15. T</summary>

~~~~text
Most CKAD YAML errors:

Bad indentation

Rule:

2 spaces only

NO tabs

15. The easiest points in the exam

Usually:

Pods

Deployments

Services

ConfigMaps

Secrets

Resource limits

Do these FIRST.

16. Hardest questions usually

Usually:

Ingress

NetworkPolicy

RBAC debugging

Multi-container pods

Leave for later if needed.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=303)

</details>

### Page 304

<details>
<summary>17. The hidden killer Readiness probes. Pod can be: Running BUT Service</summary>

~~~~text
17. The hidden killer

Readiness probes.

Pod can be:

Running

BUT Service still broken.

Why?

Pod is not Ready

Check:

      k get pods

If:

0/1

Check:

      k describe pod

18. The MOST important Service debugging
command

      k get endpoints

If:

<none>

Then:

Selector mismatch
Pods not Ready
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=304)

</details>

### Page 305

<details>
<summary>Wrong namespace 19. The easiest way to test networking Create temporary</summary>

~~~~text
Wrong namespace

19. The easiest way to test networking

Create temporary pod:

    k run test --rm -it --image=busybox -- sh

Inside:

    wget service-name

    nslookup service-name

This is a MASSIVE exam lifesaver.

20. CKAD mental model

Think:

Pods run applications

Services expose Pods

Ingress exposes Services

NetworkPolicy filters traffic

RBAC controls permissions

21. FAST verification habit

After EVERY task:

    k get
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=305)

</details>

### Page 306

<details>
<summary>k describe Do NOT trust yourself. Verify everything. 22. Most useful imp</summary>

~~~~text
    k describe

Do NOT trust yourself.

Verify everything.

22. Most useful imperative commands

Pod

    k run nginx --image=nginx

Deployment

    k create deployment web --image=nginx

Service

    k expose deployment web --port=80

Scale

    k scale deployment web --replicas=3

Update image

    k set image deployment/web nginx=nginx:1.25

Rollback

    k rollout undo deployment/web
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=306)

</details>

### Page 307

<details>
<summary>23. CKAD memory cards kubectl explain = YAML helper kubectl auth can-i =</summary>

~~~~text
23. CKAD memory cards

    kubectl explain

= YAML helper

    kubectl auth can-i

= RBAC verification

    kubectl get endpoints

= real Pod IPs behind Service

describe + logs + events

= debugging trio

--previous

= crashed container logs

24. Final exam survival rule

CKAD is NOT won by:

memorization

It is won by:

speed

verification

debugging workflow

That’s the real exam.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=307)

</details>

### Page 308

<details>
<summary>CKAD ADHD-Friendly Troubleshooting Cheat Sheet Fast Pattern Recognition</summary>

~~~~text
     CKAD ADHD-Friendly Troubleshooting
               Cheat Sheet
Fast Pattern Recognition for the Exam

The BIGGEST CKAD secret:
The exam is mostly repeated troubleshooting patterns.

Strong candidates think like this:

Symptom → probable root cause → exact command

1. Pending
         Symptom                 Pending

         Usually Means           Scheduler issue (resources, taints, PVC, selectors)

         First Command           k describe po

2. CrashLoopBackOff
         Symptom                 CrashLoopBackOff

         Usually Means           App starts then crashes

         First Command           k logs pod --previous

3. ImagePullBackOff
         Symptom                 ImagePullBackOff

         Usually Means           Wrong image/tag/auth issue

         First Command           k describe po

4. Running but NOT Ready
         Symptom                 Running but NOT Ready

         Usually Means           Readiness probe failing
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=308)

</details>

### Page 309

<details>
<summary>First Command k describe po 5. Restarts increasing Symptom Restarts incr</summary>

~~~~text
     First Command   k describe po

5. Restarts increasing
     Symptom         Restarts increasing

     Usually Means   Liveness probe or app crash

     First Command   k logs pod --previous

6. No endpoints
     Symptom         No endpoints

     Usually Means   Service selector mismatch

     First Command   k describe svc

7. Service unreachable
     Symptom         Service unreachable

     Usually Means   targetPort mismatch

     First Command   k describe svc

8. DNS failing
     Symptom         DNS failing

     Usually Means   CoreDNS or networking issue

     First Command   k exec -it pod -- nslookup kubernetes.default

9. Forbidden
     Symptom         Forbidden

     Usually Means   RBAC issue

     First Command   k auth can-i

10. PVC Pending
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=309)

</details>

### Page 310

<details>
<summary>Symptom PVC Pending Usually Means StorageClass/PV issue First Command k</summary>

~~~~text
      Symptom         PVC Pending

      Usually Means   StorageClass/PV issue

      First Command   k describe pvc

11. Rollout stuck
      Symptom         Rollout stuck

      Usually Means   Readiness/image/crash problem

      First Command   k rollout status deploy/app

12. ConfigMap changed but app same
      Symptom         ConfigMap changed but app same

      Usually Means   Pods need restart

      First Command   k rollout restart deploy/app

13. Permission denied
      Symptom         Permission denied

      Usually Means   securityContext/fs issue

      First Command   k exec -it pod -- sh

14. Init:0/1
      Symptom         Init:0/1

      Usually Means   Init container failing

      First Command   k logs pod -c init

15. Ingress not routing
      Symptom         Ingress not routing

      Usually Means   Service name/port mismatch

      First Command   k describe ingress
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=310)

</details>

### Page 311

<details>
<summary>16. OOMKilled Symptom OOMKilled Usually Means Memory limit exceeded Firs</summary>

~~~~text
16. OOMKilled
     Symptom         OOMKilled

     Usually Means   Memory limit exceeded

     First Command   k describe po

17. ContainerCreating forever
     Symptom         ContainerCreating forever

     Usually Means   Volume/network/image issue

     First Command   k describe po

18. Connection refused
     Symptom         Connection refused

     Usually Means   App not listening on correct port

     First Command   Check container port

19. CronJob not running
     Symptom         CronJob not running

     Usually Means   Bad schedule or suspended

     First Command   k describe cronjob
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=311)

</details>

### Page 312

<details>
<summary>The 5 Commands That Solve MOST CKAD Problems k get po k describe po k lo</summary>

~~~~text
 The 5 Commands That Solve MOST CKAD
              Problems
k get po

k describe po

k logs pod

k logs pod --previous

k get events --sort-by=.metadata.creationTimestamp

Master workflow:

STATUS → EVENTS → LOGS → LABELS → PORTS → PROBES → RBAC → NETWORKPOLICY

If you train these patterns until they become automatic, you become FAST in CKAD.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=312)

</details>

### Page 313

<details>
<summary>CKAD RBAC Revision — ADHD Friendly What is RBAC? RBAC = Role Based Acces</summary>

~~~~text
              CKAD RBAC Revision — ADHD Friendly

What is RBAC?

RBAC = Role Based Access Control

Role = permissions

RoleBinding = connects user/serviceaccount to Role

Core Objects

Role = namespace permissions

ClusterRole = cluster-wide permissions

RoleBinding = attach Role

ClusterRoleBinding = attach ClusterRole

Create ServiceAccount
          kubectl create sa dev-user

Verify:
          kubectl get sa

Create Role
          apiVersion: rbac.authorization.k8s.io/v1
          kind: Role
          metadata:
            namespace: dev
            name: pod-reader

          rules:
          - apiGroups: [""]
            resources: ["pods"]
            verbs: ["get", "list", "watch"]

Apply:
          kubectl apply -f role.yaml

Create RoleBinding
          apiVersion: rbac.authorization.k8s.io/v1
          kind: RoleBinding
          metadata:
            name: read-pods
            namespace: dev

          subjects:
          - kind: ServiceAccount
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=313)

</details>

### Page 314

<details>
<summary>name: dev-user namespace: dev roleRef: kind: Role name: pod-reader apiGr</summary>

~~~~text
            name: dev-user
            namespace: dev

         roleRef:
            kind: Role
            name: pod-reader

apiGroup: rbac.authorization.k8s.io

Verification
         kubectl auth can-i get pods --as=system:serviceaccount:dev:dev-user -n dev

Expected:

yes

ClusterRole
         apiVersion: rbac.authorization.k8s.io/v1
         kind: ClusterRole
         metadata:
            name: pod-reader-global

         rules:
         - apiGroups: [""]
            resources: ["pods"]
            verbs: ["get", "list", "watch"]

ClusterRoleBinding
         apiVersion: rbac.authorization.k8s.io/v1
         kind: ClusterRoleBinding
         metadata:
            name: global-read

         subjects:
         - kind: ServiceAccount
            name: dev-user
            namespace: dev

         roleRef:
            kind: ClusterRole
            name: pod-reader-global

apiGroup: rbac.authorization.k8s.io

Important Verbs

get = read one object

list = list objects

watch = watch changes

create = create

update = modify
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=314)

</details>

### Page 315

<details>
<summary>delete = delete Memory trick: get + list + watch = read-only Important C</summary>

~~~~text
delete = delete

Memory trick:

get + list + watch = read-only

Important Commands
        kubectl auth can-i create pods

        kubectl get role
        kubectl get rolebinding
        kubectl get clusterrole
        kubectl get clusterrolebinding

Common Mistakes

1. Wrong namespace

2. Wrong roleRef

3. Missing verbs

Final Memory Card

Role = namespace permissions

ClusterRole = cluster permissions

RoleBinding:

ServiceAccount ---> Role
        kubectl auth can-i

= BEST verification command
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=315)

</details>

### Page 316

<details>
<summary>CKAD Ultimate ADHD-Friendly Revision Guide The BIGGEST CKAD Secret: The</summary>

~~~~text
     CKAD Ultimate ADHD-Friendly Revision
                    Guide
The BIGGEST CKAD Secret:

The exam is mostly repeated troubleshooting patterns and YAML speed.

The strongest candidates do NOT overthink.

They instantly map:

SYMPTOM → ROOT CAUSE → COMMAND → FIX

1. CrashLoopBackOff
          Symptom               CrashLoopBackOff

          Usually Means         Application crashes after starting

          First Command         k logs pod --previous

          Typical Fix           Fix command, env vars, configs, ports

2. ImagePullBackOff
          Symptom               ImagePullBackOff

          Usually Means         Wrong image/tag/private registry

          First Command         k describe po

          Typical Fix           Correct image or registry credentials

3. Running but 0/1 Ready
          Symptom               Running but 0/1 Ready

          Usually Means         Readiness probe failing

          First Command         k describe po

          Typical Fix           Fix readiness path/port

4. Restarts increasing
          Symptom               Restarts increasing
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=316)

</details>

### Page 317

<details>
<summary>Usually Means Liveness probe or app crash First Command k logs pod --pre</summary>

~~~~text
      Usually Means   Liveness probe or app crash

      First Command   k logs pod --previous

      Typical Fix     Fix probe or app

5. Pending
      Symptom         Pending

      Usually Means   Scheduler issue/resources/PVC

      First Command   k describe po

      Typical Fix     Check events and scheduling

6. No endpoints
      Symptom         No endpoints

      Usually Means   Service selector mismatch

      First Command   k describe svc

      Typical Fix     Fix labels/selectors

7. Service unreachable
      Symptom         Service unreachable

      Usually Means   Wrong targetPort

      First Command   k describe svc

      Typical Fix     Fix targetPort

8. Forbidden
      Symptom         Forbidden

      Usually Means   RBAC problem

      First Command   k auth can-i

      Typical Fix     Fix Role/RoleBinding

9. PVC Pending
      Symptom         PVC Pending
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=317)

</details>

### Page 318

<details>
<summary>Usually Means No PV/StorageClass First Command k describe pvc Typical Fi</summary>

~~~~text
       Usually Means   No PV/StorageClass

       First Command   k describe pvc

       Typical Fix     Fix storage

10. Init:0/1
       Symptom         Init:0/1

       Usually Means   Init container failed

       First Command   k logs pod -c init-name

       Typical Fix     Fix init logic

11. OOMKilled
       Symptom         OOMKilled

       Usually Means   Memory limit exceeded

       First Command   k describe po

       Typical Fix     Increase memory

12. Ingress not routing
       Symptom         Ingress not routing

       Usually Means   Wrong backend service/port

       First Command   k describe ingress

       Typical Fix     Fix ingress backend

13. ContainerCreating
       Symptom         ContainerCreating

       Usually Means   Volume/network/image issue

       First Command   k describe po

       Typical Fix     Check events

14. DNS failing
       Symptom         DNS failing
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=318)

</details>

### Page 319

<details>
<summary>Usually Means CoreDNS/network issue First Command nslookup kubernetes.de</summary>

~~~~text
     Usually Means   CoreDNS/network issue

     First Command   nslookup kubernetes.default

     Typical Fix     Check DNS/netpol

15. Connection refused
     Symptom         Connection refused

     Usually Means   App not listening

     First Command   k exec -it pod -- sh

     Typical Fix     Fix app port
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=319)

</details>

### Page 320

<details>
<summary>The 15 Commands That Solve MOST CKAD Problems k get po k describe po k l</summary>

~~~~text
 The 15 Commands That Solve MOST CKAD
              Problems
k get po

k describe po

k logs pod

k logs pod --previous

k exec -it pod -- sh

k get events --sort-by=.metadata.creationTimestamp

k get svc

k describe svc

k get ingress

k describe ingress

k get pvc

k describe pvc

k rollout status deploy/app

k auth can-i

k get po --show-labels

           YAML Patterns You MUST Memorize
Pod Skeleton
apiVersion: v1
kind: Pod
metadata:
name: nginx
spec:
containers:
- name: nginx
image: nginx

Deployment Skeleton
apiVersion: apps/v1
kind: Deployment
metadata:
name: web
spec:
replicas: 3
selector:
matchLabels:
app: web
template:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=320)

</details>

### Page 321

<details>
<summary>metadata: labels: app: web spec: containers: - name: nginx image: nginx</summary>

~~~~text
metadata:
labels:
app: web
spec:
containers:
- name: nginx
image: nginx

Service Skeleton
apiVersion: v1
kind: Service
metadata:
name: web
spec:
selector:
app: web
ports:
- port: 80
targetPort: 8080

ConfigMap Environment Variable
env:
- name: DB_HOST
valueFrom:
configMapKeyRef:
name: app-config
key: db_host

Secret Environment Variable
env:
- name: PASSWORD
valueFrom:
secretKeyRef:
name: db-secret
key: password

Volume Mount
volumes:
- name: shared
emptyDir: {}

containers:
- volumeMounts:
- name: shared
mountPath: /data
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=321)

</details>

### Page 322

<details>
<summary>Imperative Commands = SPEED Create Pod k run nginx --image=nginx Create</summary>

~~~~text
            Imperative Commands = SPEED
Create Pod
k run nginx --image=nginx

Create Deployment
k create deploy web --image=nginx

Expose Deployment
k expose deploy web --port=80 --target-port=8080

Generate YAML
k create deploy web --image=nginx --dry-run=client -o yaml

Scale Deployment
k scale deploy web --replicas=5

Update Image
k set image deploy/web nginx=nginx:1.27

Restart Deployment
k rollout restart deploy/web

Rollback Deployment
k rollout undo deploy/web

Create ConfigMap
k create cm app --from-literal=env=prod

Create Secret
k create secret generic db --from-literal=password=admin
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=322)

</details>

### Page 323

<details>
<summary>CKAD Time Management Strategy FIRST PASS (easy points) • Imperative comm</summary>

~~~~text
               CKAD Time Management Strategy
FIRST PASS (easy points)
• Imperative commands
• Simple YAML fixes
• Deployments/services
• ConfigMaps/secrets

SECOND PASS
• NetworkPolicy
• Multi-container pods
• Probes
• Volumes

LAST 10 MINUTES
Run verification commands:
k get all -A

k get ingress

k get netpol

k get pvc

k get po -A

                     Most Common CKAD Traps
• Wrong namespace

• Service selector mismatch

• Wrong targetPort

• Image typo

• Wrong container name

• Probe checking wrong port

• Forgetting to apply YAML

• Wrong indentation in YAML

• Missing labels

• RBAC forbidden errors

THE MASTER CKAD MENTAL MODEL

STATUS
↓
EVENTS
↓
LOGS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=323)

</details>

### Page 324

<details>
<summary>↓ LABELS / SELECTORS ↓ PORTS ↓ PROBES ↓ RBAC ↓ NETWORKPOLICY</summary>

~~~~text
↓
LABELS / SELECTORS
↓
PORTS
↓
PROBES
↓
RBAC
↓
NETWORKPOLICY
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=324)

</details>

### Page 325

<details>
<summary>Kubernetes Ports Map — CKAD ADHD-Friendly Revision Sheet Deployment → Po</summary>

~~~~text
Kubernetes Ports Map — CKAD ADHD-Friendly Revision Sheet
         Deployment → Pod → Container → Service → port / targetPort / containerPort visual map
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=325)

</details>
