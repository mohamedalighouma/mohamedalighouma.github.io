[← Study index](README.md) · [Exercises](practice.md)

# Collected notes

[Browse the numbered revision cards](patterns.md)

[All sections](source-17.md) · Pages 261–275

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

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=261)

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

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=262)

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

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=263)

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

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=264)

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

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=265)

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

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=266)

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

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=267)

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

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=268)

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

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=269)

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

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=270)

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

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=271)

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

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=272)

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

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=273)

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

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=274)

</details>

### Page 275

<details>
<summary>permission mismatch The strongest candidates ALWAYS verify: user + files</summary>

~~~~text
permission mismatch
        The strongest candidates ALWAYS verify:

user + filesystem + mounted volume permissions
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged.pdf#page=275)

</details>
