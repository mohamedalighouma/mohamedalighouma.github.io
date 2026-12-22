[← Study index](README.md) · [Exercises](practice.md)

# Full study archive

[All sections](source-00.md) · Pages 196–260

### Page 196

<details>
<summary>Cause Frequency OOMKilled ~20% FIRST COMMAND k logs pod --previous Bash</summary>

~~~~text
Cause                                         Frequency

OOMKilled                                     ~20%

FIRST COMMAND

   k logs pod --previous
         Bash

HUGE TRAP
People debug current container instead of previous crashed container.

45. SERVICE WORKS INSIDE CLUSTER BUT NOT OUTSIDE

MOST COMMON CAUSES
Cause                                              Frequency

Wrong Service type                                 ~70%

Wrong NodePort                                     ~20%

Firewall/cloud issue                               ~10%

CHECK

   k get svc
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=66)

</details>

### Page 197

<details>
<summary>IMPORTANT ClusterIP: Internal only NodePort: External access via nodeIP:</summary>

~~~~text
IMPORTANT
ClusterIP:

   Internal only

NodePort:

   External access via nodeIP:port

LoadBalancer:

   Cloud external access

HUGE TRAP
Trying to access:

   ClusterIP

from outside cluster.

46. POD CANNOT RESOLVE SERVICE NAME

CHECK

   k exec pod -- nslookup service-name
         Bash

MOST COMMON CAUSES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=67)

</details>

### Page 198

<details>
<summary>Cause Frequency Wrong namespace ~50% DNS blocked ~30% Typo ~20% IMPORTAN</summary>

~~~~text
Cause                                Frequency

Wrong namespace                      ~50%

DNS blocked                          ~30%

Typo                                 ~20%

IMPORTANT
Inside same namespace:

   mysql

works.

Other namespace:

   mysql.default.svc.cluster.local

needed.

47. EMPTYDIR QUESTIONS
VERY common.

BIG RULE

   EmptyDir dies with Pod

COMMON EXAM TRAPS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=68)

</details>

### Page 199

<details>
<summary>Trap Frequency Expect persistence ~60% Wrong mountPath ~25% Wrong volume</summary>

~~~~text
Trap                  Frequency

Expect persistence    ~60%

Wrong mountPath       ~25%

Wrong volume name     ~15%

CHECK

   k describe pod
         Bash

FIX
Correct:

   volumes:
   volumeMounts:
         YAML

48. PVC QUESTIONS

BIG RULE
PVC = persistent.

MOST COMMON ISSUE

   PVC Pending
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=69)

</details>

### Page 200

<details>
<summary>CHECK k get pvc k describe pvc Bash MOST COMMON CAUSES Cause Frequency N</summary>

~~~~text
CHECK

   k get pvc
   k describe pvc
         Bash

MOST COMMON CAUSES
Cause                           Frequency

No StorageClass                 ~50%

No matching PV                  ~30%

Wrong access mode               ~20%

FIX
Correct:

   storageClassName
   accessModes
   resources.requests.storage
         YAML

49. MULTI-CONTAINER POD QUESTIONS
VERY common in CKAD.

BIGGEST TRAP
Wrong container logs.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=70)

</details>

### Page 201

<details>
<summary>CHECK k logs pod -c container-name Bash IMPORTANT Without: -c Bash you m</summary>

~~~~text
CHECK

   k logs pod -c container-name
         Bash

IMPORTANT
Without:

   -c
         Bash

you may debug wrong container.

50. SIDECAR QUESTIONS

BIG RULE
Sidecar shares volume.

MOST COMMON ISSUE
Shared volume missing.

CHECK

   k describe pod
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=71)

</details>

### Page 202

<details>
<summary>FIX Add: emptyDir: YAML 51. INITCONTAINER QUESTIONS VERY common. BIG RUL</summary>

~~~~text
FIX
Add:

   emptyDir:
         YAML

51. INITCONTAINER QUESTIONS
VERY common.

BIG RULE
Main container waits for InitContainer.

SYMPTOM

   Pod stuck Init:0/1

CHECK

   k describe pod
         Bash

MOST COMMON CAUSES
Cause                                     Frequency

Bad command                               ~50%

Waiting forever                           ~30%
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=72)

</details>

### Page 203

<details>
<summary>Cause Frequency Missing dependency ~20% FIX Fix InitContainer FIRST. 52.</summary>

~~~~text
Cause                      Frequency

Missing dependency         ~20%

FIX
Fix InitContainer FIRST.

52. CONFIGMAP VOLUME QUESTIONS
VERY common.

BIG RULE
Each key becomes a file.

EXAMPLE
ConfigMap:

   foo=lala
   bar=lolo
         YAML

Mounted path:

   /etc/config

Files:

   /etc/config/foo
   /etc/config/bar
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=73)

</details>

### Page 204

<details>
<summary>HUGE TRAP People expect env vars automatically. CHECK k exec pod -- ls /</summary>

~~~~text
HUGE TRAP
People expect env vars automatically.

CHECK

   k exec pod -- ls /etc/config
         Bash

53. SECRET ENV QUESTIONS
VERY common.

BIGGEST TRAP
Wrong key name.

CHECK

   k get secret -o yaml
         Bash

VERIFY INSIDE POD

   k exec pod -- env
         Bash

54. RBAC QUESTIONS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=74)

</details>

### Page 205

<details>
<summary>THE GOLDEN COMMAND kubectl auth can-i Bash MOST COMMON EXAM SCENARIOS Sc</summary>

~~~~text
THE GOLDEN COMMAND

   kubectl auth can-i
         Bash

MOST COMMON EXAM SCENARIOS
Scenario                          Frequency

SA cannot list pods               HIGH

Wrong RoleBinding                 HIGH

Wrong namespace                   HIGH

CHECK FLOW

   k describe role
   k describe rolebinding
   kubectl auth can-i
         Bash

HUGE TRAP
RoleBinding namespace mismatch.

55. RESOURCE REQUESTS/LIMITS QUESTIONS
VERY common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=75)

</details>

### Page 206

<details>
<summary>BIG RULE Requests: minimum guaranteed Limits: maximum allowed MOST COMMO</summary>

~~~~text
BIG RULE
Requests:

   minimum guaranteed

Limits:

   maximum allowed

MOST COMMON ISSUES
Issue                      Frequency

OOMKilled                  ~60%

Unschedulable              ~40%

CHECK

   k describe pod
         Bash

IMPORTANT

   OOMKilled

means limit too low.

56. LIMITRANGE QUESTIONS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=76)

</details>

### Page 207

<details>
<summary>PURPOSE Default namespace limits. MOST COMMON TRAP Pod created without l</summary>

~~~~text
PURPOSE
Default namespace limits.

MOST COMMON TRAP
Pod created without limits.

Namespace rejects Pod.

CHECK

   k describe limitrange
         Bash

57. RESOURCEQUOTA QUESTIONS

PURPOSE
Namespace-wide resource cap.

ERROR

   Exceeded quota

CHECK

   k describe quota
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=77)

</details>

### Page 208

<details>
<summary>FIX Reduce requests/limits. 58. NETWORKPOLICY QUESTIONS One of the MOST</summary>

~~~~text
FIX
Reduce requests/limits.

58. NETWORKPOLICY QUESTIONS
One of the MOST dangerous topics.

BIGGEST TRAP
Policy selector matches NO pods.

CHECK

   k get pods --show-labels
   k describe netpol
         Bash

SECOND BIGGEST TRAP
DNS blocked.

CHECK

   k exec pod -- nslookup kubernetes.default
         Bash

THIRD BIGGEST TRAP
Ingress allowed.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=78)

</details>

### Page 209

<details>
<summary>Egress forgotten. IMPORTANT Policies can affect BOTH directions. 59. ING</summary>

~~~~text
Egress forgotten.

IMPORTANT
Policies can affect BOTH directions.

59. INGRESS QUESTIONS

BIGGEST TRAP
Ingress backend service wrong.

CHECK

   k describe ingress
         Bash

THEN

   k get svc
   k get endpoints
         Bash

IMPORTANT
Most Ingress failures are actually:

   Service failures
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=79)

</details>

### Page 210

<details>
<summary>60. THE BIGGEST UNIVERSAL CKAD HACK When confused: ALWAYS DO THIS k get</summary>

~~~~text
60. THE BIGGEST UNIVERSAL CKAD HACK
When confused:

ALWAYS DO THIS

   k get pods
   k describe pod
   k logs pod
   k get svc
   k get endpoints
   k get events

This solves MOST exam issues.

61. THE MOST IMPORTANT CKAD PATTERNS

Pod issue?

   describe + logs

Service issue?

   endpoints + labels

RBAC issue?

   auth can-i
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=80)

</details>

### Page 211

<details>
<summary>Network issue? nslookup + wget Restart issue? logs --previous 62. THE RE</summary>

~~~~text
Network issue?

   nslookup + wget

Restart issue?

   logs --previous

62. THE REAL EXAM SECRET
CKAD is mostly:

   Recognizing repeated failure patterns

NOT advanced Kubernetes theory.

That’s why:

   fast debugging workflow

is the REAL superpower.

                                 Sources

                                                            Give me more

CKAD Ultimate Survival Patterns — Part 4
The sneaky exam traps that make people lose 20–40 minutes
This section is about:

   The “looks correct but still broken” situations
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=81)

</details>

### Page 212

<details>
<summary>These are VERY common in CKAD-style labs. 63. EVERYTHING LOOKS CORRECT…</summary>

~~~~text
These are VERY common in CKAD-style labs.

63. EVERYTHING LOOKS CORRECT… BUT SERVICE STILL
FAILS

CHECK THIS IMMEDIATELY

   k get endpoints
         Bash

WHY?
Because:

   Endpoints = REAL Pods behind Service

IMPORTANT
Service may exist.

Pods may exist.

BUT:

   Endpoints empty

means:

   Service has no working backend

64. POD READY = FALSE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=82)

</details>

### Page 213

<details>
<summary>VERY common hidden issue. CHECK k get pods Bash Look carefully: READY IM</summary>

~~~~text
VERY common hidden issue.

CHECK

   k get pods
         Bash

Look carefully:

   READY

IMPORTANT

   1/1 = Ready
   0/1 = Not Ready

HUGE TRAP
People only look at:

   STATUS=Running

Wrong.

65. WRONG CONTAINER DEBUGGING
VERY common with multi-container Pods.

HUGE TRAP
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=83)

</details>

### Page 214

<details>
<summary>Bash k logs pod shows wrong container. FIX k logs pod -c container-name</summary>

~~~~text
       Bash
   k logs pod

shows wrong container.

FIX

   k logs pod -c container-name
         Bash

CHECK CONTAINERS

   k describe pod
         Bash

66. PORT FORWARDING QUESTIONS
Sometimes appears.

BIG RULE
Port-forward bypasses Service problems.

TEST

   k port-forward pod/nginx 8080:80
         Bash

Then:

   localhost:8080
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=84)

</details>

### Page 215

<details>
<summary>HUGE DEBUGGING HACK If port-forward works: App is healthy Problem likely</summary>

~~~~text
HUGE DEBUGGING HACK
If port-forward works:

   App is healthy

Problem likely:

   Service
   Ingress
   NetworkPolicy

67. WRONG NAMESPACE
One of the BIGGEST hidden traps.

SYMPTOMS

   Resource not found

even though you created it.

CHECK

   kubectl config view --minify
         Bash

or:

   k get pods -A
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=85)

</details>

### Page 216

<details>
<summary>MOST COMMON MISTAKES Mistake Frequency Secret wrong namespace HIGH Servi</summary>

~~~~text
MOST COMMON MISTAKES
Mistake                                Frequency

Secret wrong namespace                 HIGH

Service wrong namespace                HIGH

RoleBinding wrong namespace            HIGH

FIX
Use:

   -n namespace
         Bash

68. SECRET EXISTS BUT APP STILL FAILS

BIGGEST TRAP
Wrong secret key.

CHECK

   k get secret secret-name -o yaml
         Bash

VERIFY KEY
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=86)

</details>

### Page 217

<details>
<summary>data: password: YAML NOT: passwd: YAML FIX Correct: secretKeyRef: key: Y</summary>

~~~~text
   data:
         password:
          YAML

NOT:

   passwd:
          YAML

FIX
Correct:

   secretKeyRef:
         key:
          YAML

69. CONFIGMAP EXISTS BUT ENV VAR EMPTY

BIGGEST TRAP
Using:

   env:
          YAML

instead of:

   envFrom:
          YAML

or opposite.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=87)

</details>

### Page 218

<details>
<summary>CHECK INSIDE POD k exec pod -- env Bash FIX Use correct injection type.</summary>

~~~~text
CHECK INSIDE POD

   k exec pod -- env
         Bash

FIX
Use correct injection type.

70. WRONG YAML INDENTATION
One of the BIGGEST CKAD killers.

HUGE RULE

   2 spaces
   NO tabs

MOST COMMON INDENTATION ERRORS
Area                               Frequency

volumeMounts                       VERY HIGH

env                                VERY HIGH

probes                             HIGH

resources                          HIGH

HUGE LIFE SAVER
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=88)

</details>

### Page 219

<details>
<summary>Generate YAML FIRST. 71. PROBE CONFIGURATION TRAPS VERY common. WRONG li</summary>

~~~~text
Generate YAML FIRST.

71. PROBE CONFIGURATION TRAPS
VERY common.

WRONG

   livenessProbe:
         YAML

checking endpoint that becomes healthy after 60 seconds.

RESULT
Container killed before startup.

FIX
Add:

   initialDelaySeconds
         YAML

or:

   startupProbe
         YAML

HUGE RULE
StartupProbe protects slow apps.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=89)

</details>

### Page 220

<details>
<summary>72. STARTUPPROBE QUESTIONS Appearing more frequently. PURPOSE Delay live</summary>

~~~~text
72. STARTUPPROBE QUESTIONS
Appearing more frequently.

PURPOSE
Delay liveness checks until app starts.

MOST COMMON TRAP
People only configure liveness.

RESULT
Infinite restart loop.

FIX
Add:

   startupProbe:
         YAML

73. WRONG COMMAND / ARGS
VERY common.

EXAMPLE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=90)

</details>

### Page 221

<details>
<summary>command: [&quot;sleep&quot;] YAML args: [&quot;hello&quot;] Container crashes. CHECK k logs</summary>

~~~~text
   command: ["sleep"]
         YAML
   args: ["hello"]

Container crashes.

CHECK

   k logs pod --previous
         Bash

FIX
Correct command.

74. OOMKILLED
VERY important.

SYMPTOM

   Reason: OOMKilled

MEANING
Memory limit too low.

CHECK

   k describe pod
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=91)

</details>

### Page 222

<details>
<summary>FIX Increase: resources: limits: memory: YAML 75. UNSCHEDULABLE PODS CHE</summary>

~~~~text
FIX
Increase:

   resources:
         limits:
          memory:
          YAML

75. UNSCHEDULABLE PODS

CHECK

   k describe pod
          Bash

MOST COMMON MESSAGES

   Insufficient cpu
   Insufficient memory

FIX
Reduce requests.

76. TAINTS & TOLERATIONS
Sometimes appears.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=92)

</details>

### Page 223

<details>
<summary>BIG RULE Taints repel Pods. CHECK NODE k describe node Bash CHECK FOR No</summary>

~~~~text
BIG RULE
Taints repel Pods.

CHECK NODE

   k describe node
         Bash

CHECK FOR

   NoSchedule

FIX
Add toleration.

77. NETWORKPOLICY DNS TRAP
One of the BIGGEST hidden killers.

SYMPTOMS

   wget service-name fails

but Service itself works.

REAL ISSUE
DNS blocked.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=93)

</details>

### Page 224

<details>
<summary>TEST k exec pod -- nslookup kubernetes.default Bash FIX Allow: 53 TCP/UD</summary>

~~~~text
TEST

   k exec pod -- nslookup kubernetes.default
         Bash

FIX
Allow:

   53 TCP/UDP

78. WRONG LABELS
Labels are EVERYTHING in Kubernetes.

AFFECTS
Component                                       Uses labels

Service                                         YES

Deployment                                      YES

NetworkPolicy                                   YES

RBAC selectors                                  Sometimes

Ingress backends indirectly                     YES

HUGE RULE
When things fail:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=94)

</details>

### Page 225

<details>
<summary>k get pods --show-labels Bash 79. DEPLOYMENT EXISTS BUT NO PODS CHECK k</summary>

~~~~text
   k get pods --show-labels
         Bash

79. DEPLOYMENT EXISTS BUT NO PODS

CHECK

   k get deployment
   k describe deployment
         Bash

MOST COMMON CAUSES
Cause                         Frequency

Bad image                     ~40%

Bad selector                  ~30%

Resource issue                ~20%

Security issue                ~10%

CHECK REPLICASET

   k get rs
         Bash

80. REPLICASET EXISTS BUT NO PODS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=95)

</details>

### Page 226

<details>
<summary>CHECK EVENTS k describe rs Bash COMMON CAUSES Cause Frequency Scheduling</summary>

~~~~text
CHECK EVENTS

   k describe rs
         Bash

COMMON CAUSES
Cause                     Frequency

Scheduling issue          HIGH

Quota issue               HIGH

Admission issue           MEDIUM

81. ADMISSION CONTROL FAILURES
Less common but nasty.

SYMPTOMS

   Forbidden
   violates policy

MOST COMMON CAUSES
Cause                            Frequency

Missing runAsNonRoot             HIGH

Privileged container             HIGH
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=96)

</details>

### Page 227

<details>
<summary>Cause Frequency Missing limits MEDIUM FIX Add: securityContext: YAML 82.</summary>

~~~~text
Cause                                    Frequency

Missing limits                           MEDIUM

FIX
Add:

   securityContext:
         YAML

82. SERVICEACCOUNT QUESTIONS
Very common.

BIG RULE
Pods use default SA unless specified.

CHECK

   k describe pod
         Bash

Look:

   Service Account:

HUGE TRAP
Wrong namespace ServiceAccount.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=97)

</details>

### Page 228

<details>
<summary>83. HELM QUESTIONS Sometimes appears. MOST IMPORTANT COMMANDS helm list</summary>

~~~~text
83. HELM QUESTIONS
Sometimes appears.

MOST IMPORTANT COMMANDS

   helm list
   helm status
   helm history
   helm rollback
         Bash

HUGE TRAP
Wrong namespace.

CHECK

   helm list -A
         Bash

84. CRONJOB QUESTIONS
Very common trick.

HUGE TIME WASTER
Waiting for schedule.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=98)

</details>

### Page 229

<details>
<summary>FAST TEST kubectl create job --from=cronjob/name test-job Bash 85. kubec</summary>

~~~~text
FAST TEST

    kubectl create job --from=cronjob/name test-job
         Bash

85. kubectl explain — THE EXAM WEAPON
Forgot YAML structure?

USE

    kubectl explain pod.spec.containers.resources
         Bash

HUGE ADVANTAGE
Faster than docs.

86. THE MOST IMPORTANT UNIVERSAL CHECKLIST
When ANYTHING fails:

1

    k get pods
         Bash

2
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=99)

</details>

### Page 230

<details>
<summary>k describe pod Bash 3 k logs pod Bash If restart: k logs pod --previous</summary>

~~~~text
    k describe pod
         Bash

3

    k logs pod
         Bash

If restart:

    k logs pod --previous
         Bash

4

    k get svc
    k get endpoints
         Bash

5

    k get events
         Bash

6

    kubectl auth can-i
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=100)

</details>

### Page 231

<details>
<summary>87. THE MOST IMPORTANT EXAM SECRET CKAD is mostly: Repeated debugging pa</summary>

~~~~text
87. THE MOST IMPORTANT EXAM SECRET
CKAD is mostly:

   Repeated debugging patterns

NOT deep Kubernetes theory.

People who pass fastest:

   recognize patterns instantly

                                  Sources

                                                         Give me more

CKAD Ultimate Survival Patterns — Part 5
The ultra-common “I lost 30 minutes for nothing” traps
This part is focused on:

   The mistakes that LOOK advanced
   but are actually tiny Kubernetes details

These are incredibly common in CKAD labs.

88. POD CAN’T CONNECT TO SERVICE

FIRST QUESTION
Does DNS work?
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=101)

</details>

### Page 232

<details>
<summary>TEST k exec pod -- nslookup service-name Bash IF DNS FAILS Most common c</summary>

~~~~text
TEST

   k exec pod -- nslookup service-name
         Bash

IF DNS FAILS
Most common causes:
Cause                                      Frequency

Wrong namespace                            ~50%

NetworkPolicy blocks DNS                   ~40%

Typo                                       ~10%

IF DNS WORKS
Then test:

   k exec pod -- wget -qO- service-name
         Bash

IF wget FAILS
Then usually:
Cause                                      Frequency

Service endpoints empty                    ~70%

Wrong targetPort                           ~20%

NetworkPolicy                              ~10%
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=102)

</details>

### Page 233

<details>
<summary>CHECK k get endpoints Bash 89. POD CAN RESOLVE DNS BUT CONNECTION REFUSE</summary>

~~~~text
CHECK

   k get endpoints
         Bash

89. POD CAN RESOLVE DNS BUT CONNECTION REFUSED

HUGE CLUE
DNS works.

Network works.

BUT app not listening.

MOST COMMON CAUSES
Cause                         Frequency

Wrong targetPort              ~60%

App crashed                   ~25%

App listens different port    ~15%

CHECK

   k describe svc
   k describe pod
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=103)

</details>

### Page 234

<details>
<summary>HUGE TRAP Service: targetPort: 8080 YAML Container: containerPort: 80 YA</summary>

~~~~text
HUGE TRAP
Service:

   targetPort: 8080
         YAML

Container:

   containerPort: 80
         YAML

Mismatch.

90. APP WORKS LOCALLY BUT NOT THROUGH SERVICE

BIGGEST HIDDEN ISSUE
App binds only:

   127.0.0.1

instead of:

   0.0.0.0

RESULT
Pod itself works internally.

Service cannot reach app.

CHECK
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=104)

</details>

### Page 235

<details>
<summary>k logs pod Bash or app config. 91. DEPLOYMENT HAS AVAILABLE REPLICAS = 0</summary>

~~~~text
   k logs pod
         Bash

or app config.

91. DEPLOYMENT HAS AVAILABLE REPLICAS = 0

CHECK

   k describe deployment
         Bash

ROOT CAUSES
Cause                              Frequency

Readiness failing                  ~50%

Pods crashing                      ~30%

Image issue                        ~20%

HUGE LESSON
Deployment exists ≠ app healthy.

92. REPLICASET KEEPS CREATING/DELETING PODS

MOST COMMON CAUSES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=105)

</details>

### Page 236

<details>
<summary>Cause Frequency CrashLoopBackOff ~50% Failed probes ~30% OOMKilled ~20%</summary>

~~~~text
Cause                      Frequency

CrashLoopBackOff           ~50%

Failed probes              ~30%

OOMKilled                  ~20%

CHECK

   k get pods -w
         Bash

Watch lifecycle.

93. READINESS VS LIVENESS CONFUSION
EXTREMELY IMPORTANT.

READINESS
Controls:

   traffic

LIVENESS
Controls:

   restart
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=106)

</details>

### Page 237

<details>
<summary>HUGE EXAM TRAP Using liveness for startup delays. RESULT Container resta</summary>

~~~~text
HUGE EXAM TRAP
Using liveness for startup delays.

RESULT
Container restarts forever.

FIX
Use:

   startupProbe:
         YAML

or:

   initialDelaySeconds:
         YAML

94. STARTUPPROBE SAVES EVERYTHING

WHEN TO USE
Slow startup apps.

BIG RULE
StartupProbe disables liveness until startup succeeds.

HUGE BENEFIT
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=107)

</details>

### Page 238

<details>
<summary>Prevents restart loops. 95. PROBE PATH TRAPS Very common. EXAMPLE Applic</summary>

~~~~text
Prevents restart loops.

95. PROBE PATH TRAPS
Very common.

EXAMPLE
Application endpoint:

   /healthz

Probe checks:

   /health

RESULT
Probe fails forever.

CHECK

   k describe pod
         Bash

FIX
Correct path.

96. WRONG CONTAINER NAME
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=108)

</details>

### Page 239

<details>
<summary>VERY common. SYMPTOMS container not found CHECK k describe pod Bash FIX</summary>

~~~~text
VERY common.

SYMPTOMS

   container not found

CHECK

   k describe pod
         Bash

FIX
Use exact container name:

   k logs pod -c exact-name
         Bash

97. EMPTYDIR SHARING FAILS

ROOT CAUSES
Cause                          Frequency

Different volume names         ~60%

Wrong mountPath                ~40%
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=109)

</details>

### Page 240

<details>
<summary>CHECK k describe pod Bash HUGE RULE Containers MUST mount same volume na</summary>

~~~~text
CHECK

   k describe pod
         Bash

HUGE RULE
Containers MUST mount same volume name.

98. CONFIGMAP NOT UPDATING INSIDE POD
Rare but tricky.

IMPORTANT
Environment variables do NOT auto-refresh.

BUT
Mounted ConfigMap volumes usually update automatically.

HUGE LESSON
Injection type                               Auto update

env                                          NO

mounted volume                               YES

99. SECRET ENV VAR NOT PRESENT
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=110)

</details>

### Page 241

<details>
<summary>MOST COMMON CAUSES Cause Frequency Wrong key ~50% Wrong secret name ~30%</summary>

~~~~text
MOST COMMON CAUSES
Cause                             Frequency

Wrong key                         ~50%

Wrong secret name                 ~30%

Typo                              ~20%

CHECK

   k get secret -o yaml
         Bash

VERIFY INSIDE POD

   k exec pod -- env
         Bash

100. NETWORKPOLICY ALLOWS INGRESS BUT NOT
EGRESS
VERY COMMON hidden issue.

RESULT
Pod receives traffic.

BUT cannot call other services.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=111)

</details>

### Page 242

<details>
<summary>CHECK k describe netpol Bash HUGE LESSON Policies affect BOTH: Ingress E</summary>

~~~~text
CHECK

   k describe netpol
         Bash

HUGE LESSON
Policies affect BOTH:

   Ingress
   Egress

101. POD CAN’T PULL PRIVATE IMAGE

ROOT CAUSES
Cause                         Frequency

Missing imagePullSecrets      ~80%

Wrong registry secret         ~20%

CHECK

   k describe pod
         Bash

FIX
Add:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=112)

</details>

### Page 243

<details>
<summary>imagePullSecrets: YAML 102. PVC MOUNT FAILS CHECK k describe pod Bash MO</summary>

~~~~text
   imagePullSecrets:
         YAML

102. PVC MOUNT FAILS

CHECK

   k describe pod
         Bash

MOST COMMON CAUSES
Cause                      Frequency

PVC Pending                ~60%

Wrong claimName            ~30%

Wrong access mode          ~10%

CHECK

   k get pvc
         Bash

103. JOB NEVER COMPLETES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=113)

</details>

### Page 244

<details>
<summary>CHECK k logs job/name Bash ROOT CAUSES Cause Frequency Infinite loop ~50</summary>

~~~~text
CHECK

   k logs job/name
         Bash

ROOT CAUSES
Cause                      Frequency

Infinite loop              ~50%

Wrong command              ~30%

App waiting forever        ~20%

HUGE RULE
Jobs should:

   finish and exit

104. CRONJOB DOESN’T RUN

BIGGEST TIME WASTER
Waiting.

FASTEST TEST

         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=114)

</details>

### Page 245

<details>
<summary>kubectl create job --from=cronjob/name test 105. ROLEBINDING LOOKS CORRE</summary>

~~~~text
   kubectl create job --from=cronjob/name test

105. ROLEBINDING LOOKS CORRECT BUT ACCESS DENIED
VERY common.

MOST COMMON CAUSES
Cause                                             Frequency

Wrong namespace                                   ~50%

Wrong ServiceAccount                              ~30%

Wrong RoleRef                                     ~20%

CHECK

   k describe rolebinding
         Bash

VERIFY

   kubectl auth can-i
         Bash

106. SERVICEACCOUNT TOKEN QUESTIONS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=115)

</details>

### Page 246

<details>
<summary>CHECK k exec pod -- ls /var/run/secrets/kubernetes.io/serviceaccount Bas</summary>

~~~~text
CHECK

   k exec pod -- ls /var/run/secrets/kubernetes.io/serviceaccount
         Bash

IMPORTANT
Modern Kubernetes uses projected tokens.

107. RESOURCEQUOTA BLOCKS EVERYTHING

SYMPTOMS

   Forbidden
   Exceeded quota

CHECK

   k describe quota
         Bash

MOST COMMON FIX
Reduce requests.

108. LIMITRANGE REJECTS POD
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=116)

</details>

### Page 247

<details>
<summary>SYMPTOMS must specify limits CHECK k describe limitrange Bash FIX Add: r</summary>

~~~~text
SYMPTOMS

    must specify limits

CHECK

    k describe limitrange
         Bash

FIX
Add:

    resources:
         YAML

109. THE MOST IMPORTANT SERVICE DEBUGGING FLOW
ALWAYS:

1

    k get svc
         Bash

2

         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=117)

</details>

### Page 248

<details>
<summary>k get endpoints 3 k get pods --show-labels Bash 4 k describe svc Bash 11</summary>

~~~~text
    k get endpoints

3

    k get pods --show-labels
         Bash

4

    k describe svc
         Bash

110. THE MOST IMPORTANT POD DEBUGGING FLOW
ALWAYS:

1

    k get pods
         Bash

2

    k describe pod
         Bash

3
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=118)

</details>

### Page 249

<details>
<summary>k logs pod Bash 4 If restart: k logs pod --previous Bash 111. THE BIGGES</summary>

~~~~text
    k logs pod
         Bash

4
If restart:

    k logs pod --previous
         Bash

111. THE BIGGEST CKAD EXAM SECRET
The exam is mostly:

    Repeated troubleshooting patterns

NOT advanced Kubernetes engineering.

The people who become FAST are the people who instantly think:

    “No endpoints → selector problem”
    “CrashLoopBackOff → logs --previous”
    “Forbidden → RBAC or quota”
    “Running but not Ready → readiness probe”

                                  Sources

                                                                 Give me more

CKAD Ultimate Survival Patterns — Part 6
The “instant recognition” guide for exam speed
This part is about becoming FAST.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=119)

</details>

### Page 250

<details>
<summary>The goal: See symptom Instantly know likely cause Run shortest debug pat</summary>

~~~~text
The goal:

   See symptom
   Instantly know likely cause
   Run shortest debug path
   Fix quickly

That’s how people finish early.

112. IF YOU SEE “CrashLoopBackOff”
Your brain should instantly think:

   logs --previous

NOT THIS

   k logs pod
         Bash

THIS

   k logs pod --previous
         Bash

WHY?
Because current container already restarted.

Previous logs contain real crash.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=120)

</details>

### Page 251

<details>
<summary>MOST COMMON ROOT CAUSES Cause Frequency Wrong command ~35% Missing env v</summary>

~~~~text
MOST COMMON ROOT CAUSES
Cause                         Frequency

Wrong command                 ~35%

Missing env vars              ~30%

Probe failure                 ~20%

OOMKilled                     ~15%

113. IF YOU SEE “Running” BUT APP FAILS
Instantly think:

      Readiness probe

CHECK

      k get pods
            Bash

If:

      0/1

or:

      1/2

then:

      Pod not Ready
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=121)

</details>

### Page 252

<details>
<summary>114. IF YOU SEE “&lt;none&gt;” IN ENDPOINTS Instantly think: Selector mismatch</summary>

~~~~text
114. IF YOU SEE “<none>” IN ENDPOINTS
Instantly think:

   Selector mismatch

CHECK

   k get pods --show-labels
   k describe svc
         Bash

ROOT CAUSES
Cause                          Frequency

Wrong labels                   ~80%

Pods not Ready                 ~15%

Wrong namespace                ~5%

115. IF YOU SEE “ImagePullBackOff”
Instantly think:

   Image typo

CHECK

         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=122)

</details>

### Page 253

<details>
<summary>k describe pod Read Events. MOST COMMON ISSUE image: nginxx YAML 116. IF</summary>

~~~~text
   k describe pod

Read Events.

MOST COMMON ISSUE

   image: nginxx
         YAML

116. IF YOU SEE “OOMKilled”
Instantly think:

   memory limit too low

CHECK

   k describe pod
         Bash

FIX
Increase:

   limits.memory
         YAML

117. IF YOU SEE “Pending”
Instantly think:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=123)

</details>

### Page 254

<details>
<summary>PVC Resources Taints FIRST COMMAND k describe pod Bash MOST COMMON CAUSE</summary>

~~~~text
   PVC
   Resources
   Taints

FIRST COMMAND

   k describe pod
         Bash

MOST COMMON CAUSES
Cause                          Frequency

PVC Pending                    ~40%

Insufficient CPU/memory        ~35%

Taints                         ~15%

NodeSelector mismatch          ~10%

118. IF NETWORKPOLICY FAILS
Instantly think:

   DNS blocked
   Selector mismatch

TEST DNS

         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=124)

</details>

### Page 255

<details>
<summary>k exec pod -- nslookup kubernetes.default HUGE TRAP Policy allows ingres</summary>

~~~~text
   k exec pod -- nslookup kubernetes.default

HUGE TRAP
Policy allows ingress.

But egress blocked.

119. IF INGRESS RETURNS 404
Instantly think:

   Wrong host/path

TEST

   curl -H "Host: example.com" http://IP
         Bash

HUGE TRAP
Forgetting Host header.

120. IF RBAC FAILS
Instantly think:

   kubectl auth can-i

CHECK
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=125)

</details>

### Page 256

<details>
<summary>kubectl auth can-i get pods \ --as system:serviceaccount:dev:app Bash RO</summary>

~~~~text
   kubectl auth can-i get pods \
   --as system:serviceaccount:dev:app
         Bash

ROOT CAUSES
Cause                                   Frequency

Wrong namespace                         ~40%

Wrong binding                           ~35%

Wrong SA                                ~25%

121. IF CONFIGMAP DOESN’T WORK
Instantly think:

   Wrong key
   Wrong mount
   env vs envFrom

CHECK

   k exec pod -- env
   k exec pod -- ls /path
         Bash

122. IF SECRET DOESN’T WORK
Instantly think:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=126)

</details>

### Page 257

<details>
<summary>Wrong key Wrong secret name CHECK k get secret -o yaml Bash 123. IF SERV</summary>

~~~~text
   Wrong key
   Wrong secret name

CHECK

   k get secret -o yaml
         Bash

123. IF SERVICE EXISTS BUT CONNECTION REFUSED
Instantly think:

   targetPort mismatch

CHECK

   k describe svc
   k describe pod
         Bash

HUGE TRAP

   targetPort: 8080
         YAML

Container actually listens:

   containerPort: 80
         YAML
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=127)

</details>

### Page 258

<details>
<summary>124. IF MULTI-CONTAINER POD FAILS Instantly think: Wrong container logs</summary>

~~~~text
124. IF MULTI-CONTAINER POD FAILS
Instantly think:

   Wrong container logs
   Shared volume issue

CHECK

   k logs pod -c container
         Bash

HUGE TRAP
Debugging wrong container wastes HUGE time.

125. IF INITCONTAINER STUCK
Instantly think:

   Main container waits forever

CHECK

   k describe pod
         Bash

Look:

   Init Containers
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=128)

</details>

### Page 259

<details>
<summary>MOST COMMON ISSUES Cause Frequency Bad command ~50% Waiting forever ~30%</summary>

~~~~text
MOST COMMON ISSUES
Cause                             Frequency

Bad command                       ~50%

Waiting forever                   ~30%

Missing dependency                ~20%

126. IF SERVICEACCOUNT ACCESS FAILS
Instantly think:

   RoleBinding namespace

CHECK

   k describe rolebinding
         Bash

HUGE TRAP
RoleBinding in wrong namespace.

127. IF POD CANNOT WRITE FILES
Instantly think:

   runAsUser
   fsGroup
   readonly mount
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=129)

</details>

### Page 260

<details>
<summary>CHECK k exec pod -- id k exec pod -- ls -l Bash 128. IF HPA DOESN’T SCAL</summary>

~~~~text
CHECK

   k exec pod -- id
   k exec pod -- ls -l
         Bash

128. IF HPA DOESN’T SCALE
Instantly think:

   No CPU requests
   metrics-server

CHECK

   k top pods
         Bash

HUGE RULE
HPA requires CPU requests.

129. IF CRONJOB DOESN’T RUN
DO NOT WAIT.

TEST
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=130)

</details>
