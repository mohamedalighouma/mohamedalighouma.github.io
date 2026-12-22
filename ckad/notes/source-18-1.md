[← Study index](README.md) · [Exercises](practice.md)

# Extended collection

[Browse the numbered revision cards](patterns.md)

[All sections](source-18.md) · Pages 1–65

### Page 1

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

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=1)

</details>

### Page 2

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

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=2)

</details>

### Page 3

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

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=3)

</details>

### Page 4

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

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=4)

</details>

### Page 5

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

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=5)

</details>

### Page 6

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

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=6)

</details>

### Page 7

<details>
<summary>CKAD Ultimate Survival Patterns — Part 2 The hidden traps, repeated exam</summary>

~~~~text
CKAD Ultimate Survival Patterns — Part 2
The hidden traps, repeated exam tricks, and “why is this broken?” scenarios
These are the things that repeatedly waste time in CKAD.

If you recognize them instantly:

You become VERY fast.

22. SERVICE EXISTS BUT NO TRAFFIC
Endpoints EXIST.

But app still fails.

MOST COMMON CAUSES

Wrong targetPort ~60%
App listening different port ~30%
App binds localhost only ~10%

CHECK
      k describe svc

      k describe pod

IMPORTANT
      targetPort: 8080

      containerPort: 80

Mismatch.

FIX

Match ports.

23. DNS NOT WORKING
Symptoms

nslookup fails
service-name unresolved

CHECK
      k exec pod -- nslookup kubernetes.default

ROOT CAUSES

NetworkPolicy blocks DNS ~50%
Wrong service name ~40%
Wrong namespace ~10%

FIX

Allow UDP/TCP 53

IMPORTANT TRAP

mysql

works.

Cross-namespace:
      mysql.default.svc.cluster.local

needed.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=7)

</details>

### Page 8

<details>
<summary>24. ENV VARIABLE NOT PRESENT Symptoms App crashes Missing configuration</summary>

~~~~text
24. ENV VARIABLE NOT PRESENT
Symptoms

App crashes
Missing configuration

CHECK
      k exec pod -- env

ROOT CAUSES

Wrong key ~50%
Wrong ConfigMap name ~30%
Forgot envFrom ~20%

FIX

Verify:
      configMapKeyRef:

vs:
      configMapRef:

BIG difference.

25. SECRET MOUNTED BUT FILE EMPTY
CHECK
      k exec pod -- ls /mount

      k exec pod -- cat /mount/file

FIX

Correct secret key names.

26. DEPLOYMENT UPDATE NOT WORKING
CHECK
      k rollout status deployment/web

FIX FLOW
      k get pods

      k describe pod

      k logs pod

HUGE TRAP

READY 0/3

Meaning rollout failed.

27. HPA NOT SCALING
CHECK
      k top pods

IMPORTANT

HPA requires CPU requests.

Without CPU requests:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=8)

</details>

### Page 9

<details>
<summary>No scaling 28. POD CANNOT WRITE FILES CHECK k exec pod -- id k exec pod</summary>

~~~~text
No scaling

28. POD CANNOT WRITE FILES
CHECK
      k exec pod -- id

      k exec pod -- ls -l

FIX
      fsGroup:

      runAsUser:

29. SECURITYCONTEXT QUESTIONS
MOST COMMON TASKS
      runAsUser

runAsNonRoot
drop capabilities
privileged false

CHECK
      k exec pod -- id

FIX
      securityContext:

      runAsUser: 1000

30. CAPABILITIES QUESTIONS
MOST COMMON
      drop:

- ALL

or:
      add:

- NET_ADMIN

HUGE TRAP

Wrong indentation.

CHECK
      k get pod -o yaml

31. LIVENESS PROBE KILLS HEALTHY APP
Symptoms

Restart count increasing

CHECK
      k describe pod

Read:

Liveness probe failed

FIX
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=9)

</details>

### Page 10

<details>
<summary>Increase delay. 32. POD CAN’T START AFTER NODE RESTART BIG LESSON EmptyD</summary>

~~~~text
Increase delay.

32. POD CAN’T START AFTER NODE RESTART
BIG LESSON

EmptyDir is temporary

33. DAEMONSET QUESTIONS
BIG RULE

1 Pod per Node

CHECK
      k get ds

      k get pods -o wide

FIX

Add tolerations.

34. STATEFULSET QUESTIONS
BIG RULE

0→1→2

CHECK
      k get pvc

35. JOB FAILS
CHECK
      k logs job/name

ROOT CAUSES

Bad command ~70%
Wrong image ~20%
Missing dependency ~10%

36. CRONJOB NOT RUNNING
BIGGEST TRAP

People wait.

DON’T.

TEST MANUALLY
      kubectl create job --from=cronjob/myjob test

37. INGRESS RETURNS 404
ROOT CAUSES

Wrong host ~50%
Wrong path ~30%
Service broken ~20%

TEST
      curl -H "Host: example.com" http://IP

HUGE TRAP
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=10)

</details>

### Page 11

<details>
<summary>You MUST send Host header. 38. YAML GENERATION HACK NEVER START EMPTY Al</summary>

~~~~text
You MUST send Host header.

38. YAML GENERATION HACK
NEVER START EMPTY

Always:
         k run nginx --image=nginx --dry-run=client -o yaml

BIG TIME SAVER

You avoid:

apiVersion mistakes
indentation mistakes
field mistakes

39. kubectl explain = EXAM CHEATCODE
USE
         kubectl explain pod.spec.containers.livenessProbe

HUGE ADVANTAGE

Faster than docs.

40. THE MOST IMPORTANT CKAD SKILL
NOT YAML.

NOT theory.

It is:

Fast systematic debugging

THE UNIVERSAL EXAM FLOW

1
         k get pods

2
         k describe pod

3
         k logs pod

If restart:
         k logs pod --previous

4
         k get svc

         k get endpoints

5
         kubectl auth can-i

41. BIGGEST EXAM TIME WASTERS
Writing YAML manually
Forgetting context
Ignoring Events
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=11)

</details>

### Page 12

<details>
<summary>Not checking endpoints Debugging randomly 42. MOST IMPORTANT COMMANDS IN</summary>

~~~~text
Not checking endpoints
Debugging randomly

42. MOST IMPORTANT COMMANDS IN ENTIRE CKAD
    k describe

    k logs

    k logs --previous

    k get endpoints

    k get events

    kubectl explain

    kubectl auth can-i

If you master these:

You can solve most CKAD debugging questions.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=12)

</details>

### Page 13

<details>
<summary>CKAD Ultimate Survival Patterns — Part 3 The “hidden killer” scenarios t</summary>

~~~~text
CKAD Ultimate Survival Patterns — Part 3
The “hidden killer” scenarios that repeatedly appear in CKAD labs & exams
This part focuses on:

The weird bugs
The sneaky traps
The time-killers
The “everything looks correct but still broken”

These are the things that separate:

pass
vs
panic

43. POD IS RUNNING BUT CONTAINER NOT READY
Symptoms

STATUS = Running
READY = 0/1

IMPORTANT

Running ≠ Ready

CHECK
       k describe pod

Look for:

Readiness probe failed

FIX
       path:

       port:

       initialDelaySeconds:

HUGE CKAD LESSON

Services ONLY send traffic to:

Ready Pods

44. POD KEEPS RESTARTING
CHECK
       k get pods

Look:

RESTARTS

FIRST COMMAND
       k logs pod --previous

HUGE TRAP

People debug current container instead of previous crashed container.

45. SERVICE WORKS INSIDE CLUSTER BUT NOT OUTSIDE
CHECK
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=13)

</details>

### Page 14

<details>
<summary>k get svc IMPORTANT ClusterIP = Internal only NodePort = External access</summary>

~~~~text
      k get svc

IMPORTANT

ClusterIP = Internal only
NodePort = External access via nodeIP:port
LoadBalancer = Cloud external access

HUGE TRAP

Trying to access ClusterIP from outside cluster.

46. POD CANNOT RESOLVE SERVICE NAME
CHECK
      k exec pod -- nslookup service-name

IMPORTANT

mysql

works.

Cross-namespace:
      mysql.default.svc.cluster.local

needed.

47. EMPTYDIR QUESTIONS
BIG RULE

EmptyDir dies with Pod

CHECK
      k describe pod

FIX
      volumes:

      volumeMounts:

48. PVC QUESTIONS
BIG RULE

PVC = persistent.

MOST COMMON ISSUE

PVC Pending

CHECK
      k get pvc

      k describe pvc

FIX
      storageClassName

      accessModes

      resources.requests.storage

49. MULTI-CONTAINER POD QUESTIONS
BIGGEST TRAP
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=14)

</details>

### Page 15

<details>
<summary>Wrong container logs. CHECK k logs pod -c container-name IMPORTANT Witho</summary>

~~~~text
Wrong container logs.

CHECK
      k logs pod -c container-name

IMPORTANT

Without:
      -c

you may debug wrong container.

50. SIDECAR QUESTIONS
BIG RULE

Sidecar shares volume.

CHECK
      k describe pod

FIX
      emptyDir:

51. INITCONTAINER QUESTIONS
BIG RULE

Main container waits for InitContainer.

SYMPTOM

Pod stuck Init:0/1

CHECK
      k describe pod

FIX

Fix InitContainer FIRST.

52. CONFIGMAP VOLUME QUESTIONS
BIG RULE

Each key becomes a file.

EXAMPLE

foo=lala
bar=lolo

Mounted path:
      /etc/config

Files:
      /etc/config/foo

      /etc/config/bar

HUGE TRAP

People expect env vars automatically.

CHECK
      k exec pod -- ls /etc/config
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=15)

</details>

### Page 16

<details>
<summary>53. SECRET ENV QUESTIONS BIGGEST TRAP Wrong key name. CHECK k get secret</summary>

~~~~text
53. SECRET ENV QUESTIONS
BIGGEST TRAP

Wrong key name.

CHECK
     k get secret -o yaml

VERIFY INSIDE POD
     k exec pod -- env

54. RBAC QUESTIONS
THE GOLDEN COMMAND
     kubectl auth can-i

CHECK FLOW
     k describe role

     k describe rolebinding

     kubectl auth can-i

HUGE TRAP

RoleBinding namespace mismatch.

55. RESOURCE REQUESTS/LIMITS QUESTIONS
BIG RULE

Requests = minimum guaranteed
Limits = maximum allowed

CHECK
     k describe pod

IMPORTANT

OOMKilled means limit too low.

56. LIMITRANGE QUESTIONS
PURPOSE

Default namespace limits.

MOST COMMON TRAP

Pod created without limits.

Namespace rejects Pod.

CHECK
     k describe limitrange

57. RESOURCEQUOTA QUESTIONS
PURPOSE

Namespace-wide resource cap.

ERROR

Exceeded quota

CHECK
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=16)

</details>

### Page 17

<details>
<summary>k describe quota FIX Reduce requests/limits. 58. NETWORKPOLICY QUESTIONS</summary>

~~~~text
      k describe quota

FIX

Reduce requests/limits.

58. NETWORKPOLICY QUESTIONS
BIGGEST TRAP

Policy selector matches NO pods.

CHECK
      k get pods --show-labels

      k describe netpol

SECOND BIGGEST TRAP

DNS blocked.

CHECK
      k exec pod -- nslookup kubernetes.default

THIRD BIGGEST TRAP

Ingress allowed.
Egress forgotten.

IMPORTANT

Policies can affect BOTH directions.

59. INGRESS QUESTIONS
BIGGEST TRAP

Ingress backend service wrong.

CHECK
      k describe ingress

THEN
      k get svc

      k get endpoints

IMPORTANT

Most Ingress failures are actually:

Service failures

60. THE BIGGEST UNIVERSAL CKAD HACK
ALWAYS DO THIS
      k get pods

      k describe pod

      k logs pod

      k get svc

      k get endpoints

      k get events

This solves MOST exam issues.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=17)

</details>

### Page 18

<details>
<summary>61. THE MOST IMPORTANT CKAD PATTERNS Pod issue? describe + logs Service</summary>

~~~~text
61. THE MOST IMPORTANT CKAD PATTERNS
Pod issue?

describe + logs

Service issue?

endpoints + labels

RBAC issue?

auth can-i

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=18)

</details>

### Page 19

<details>
<summary>CKAD Ultimate Survival Patterns — Part 4 The sneaky exam traps that make</summary>

~~~~text
CKAD Ultimate Survival Patterns — Part 4
The sneaky exam traps that make people lose 20–40 minutes
This section is about:

The “looks correct but still broken” situations

63. EVERYTHING LOOKS CORRECT… BUT SERVICE STILL FAILS
CHECK THIS IMMEDIATELY
      k get endpoints

WHY?

Endpoints = REAL Pods behind Service

IMPORTANT

Endpoints empty

means:

Service has no working backend

64. POD READY = FALSE
CHECK
      k get pods

Look carefully:

READY

IMPORTANT

1/1 = Ready
0/1 = Not Ready

HUGE TRAP

People only look at:

STATUS=Running

65. WRONG CONTAINER DEBUGGING
HUGE TRAP
      k logs pod

shows wrong container.

FIX
      k logs pod -c container-name

CHECK CONTAINERS
      k describe pod

66. PORT FORWARDING QUESTIONS
BIG RULE

Port-forward bypasses Service problems.

TEST
      k port-forward pod/nginx 8080:80
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=19)

</details>

### Page 20

<details>
<summary>Then: localhost:8080 HUGE DEBUGGING HACK If port-forward works: App is h</summary>

~~~~text
Then:
       localhost:8080

HUGE DEBUGGING HACK

If port-forward works:

App is healthy

Problem likely:

Service
Ingress
NetworkPolicy

67. WRONG NAMESPACE
SYMPTOMS

Resource not found

CHECK
       kubectl config view --minify

or:
       k get pods -A

FIX
       -n namespace

68. SECRET EXISTS BUT APP STILL FAILS
BIGGEST TRAP

Wrong secret key.

CHECK
       k get secret secret-name -o yaml

VERIFY KEY
       data:

       password:

NOT:
       passwd:

FIX
       secretKeyRef:

key:

69. CONFIGMAP EXISTS BUT ENV VAR EMPTY
BIGGEST TRAP
       env:

instead of:
       envFrom:

CHECK INSIDE POD
       k exec pod -- env
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=20)

</details>

### Page 21

<details>
<summary>FIX Use correct injection type. 70. WRONG YAML INDENTATION HUGE RULE 2 s</summary>

~~~~text
FIX

Use correct injection type.

70. WRONG YAML INDENTATION
HUGE RULE

2 spaces
NO tabs

MOST COMMON ERRORS

volumeMounts
env
probes
resources

HUGE LIFE SAVER

Generate YAML FIRST.

71. PROBE CONFIGURATION TRAPS
WRONG
      livenessProbe:

checking endpoint healthy after 60 seconds.

RESULT

Container killed before startup.

FIX

initialDelaySeconds

or:
      startupProbe

HUGE RULE

StartupProbe protects slow apps.

72. STARTUPPROBE QUESTIONS
PURPOSE

Delay liveness checks until app starts.

MOST COMMON TRAP

Only configuring liveness.

RESULT

Infinite restart loop.

FIX
      startupProbe:

73. WRONG COMMAND / ARGS
EXAMPLE
      command: ["sleep"]

      args: ["hello"]

CHECK
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=21)

</details>

### Page 22

<details>
<summary>k logs pod --previous FIX Correct command. 74. OOMKILLED SYMPTOM Reason:</summary>

~~~~text
      k logs pod --previous

FIX

Correct command.

74. OOMKILLED
SYMPTOM

Reason: OOMKilled

MEANING

Memory limit too low.

CHECK
      k describe pod

FIX
      resources:

      limits:

      memory:

75. UNSCHEDULABLE PODS
CHECK
      k describe pod

MOST COMMON MESSAGES

Insufficient cpu
Insufficient memory

FIX

Reduce requests.

76. TAINTS & TOLERATIONS
BIG RULE

Taints repel Pods.

CHECK NODE
      k describe node

CHECK FOR

NoSchedule

FIX

Add toleration.

77. NETWORKPOLICY DNS TRAP
SYMPTOMS

wget service-name fails

REAL ISSUE

DNS blocked.

TEST
      k exec pod -- nslookup kubernetes.default
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=22)

</details>

### Page 23

<details>
<summary>FIX 53 TCP/UDP 78. WRONG LABELS Labels are EVERYTHING in Kubernetes. HUG</summary>

~~~~text
FIX
      53 TCP/UDP

78. WRONG LABELS
Labels are EVERYTHING in Kubernetes.

HUGE RULE

When things fail:
      k get pods --show-labels

79. DEPLOYMENT EXISTS BUT NO PODS
CHECK
      k get deployment

      k describe deployment

CHECK REPLICASET
      k get rs

80. REPLICASET EXISTS BUT NO PODS
CHECK EVENTS
      k describe rs

81. ADMISSION CONTROL FAILURES
SYMPTOMS

Forbidden
violates policy

FIX
      securityContext:

82. SERVICEACCOUNT QUESTIONS
BIG RULE

Pods use default SA unless specified.

CHECK
      k describe pod

Look:

Service Account:

HUGE TRAP

Wrong namespace ServiceAccount.

83. HELM QUESTIONS
MOST IMPORTANT COMMANDS
      helm list

      helm status

      helm history
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=23)

</details>

### Page 24

<details>
<summary>helm rollback CHECK helm list -A 84. CRONJOB QUESTIONS HUGE TIME WASTER</summary>

~~~~text
      helm rollback

CHECK
      helm list -A

84. CRONJOB QUESTIONS
HUGE TIME WASTER

Waiting for schedule.

FAST TEST
      kubectl create job --from=cronjob/name test-job

85. kubectl explain — THE EXAM WEAPON
USE
      kubectl explain pod.spec.containers.resources

HUGE ADVANTAGE

Faster than docs.

86. THE MOST IMPORTANT UNIVERSAL CHECKLIST
1
      k get pods

2
      k describe pod

3
      k logs pod

If restart:
      k logs pod --previous

4
      k get svc

      k get endpoints

5
      k get events

6
      kubectl auth can-i

87. THE MOST IMPORTANT EXAM SECRET
CKAD is mostly:

Repeated debugging patterns

NOT deep Kubernetes theory.

People who pass fastest:

recognize patterns instantly
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=24)

</details>

### Page 25

<details>
<summary>CKAD Ultimate Survival Patterns — Part 5 The ultra-common “I lost 30 min</summary>

~~~~text
CKAD Ultimate Survival Patterns — Part 5
The ultra-common “I lost 30 minutes for nothing” traps
This part is focused on:

The mistakes that LOOK advanced
but are actually tiny Kubernetes details

88. POD CAN’T CONNECT TO SERVICE
FIRST QUESTION

Does DNS work?

TEST
     k exec pod -- nslookup service-name

IF DNS FAILS

Wrong namespace ~50%
NetworkPolicy blocks DNS ~40%
Typo ~10%

IF DNS WORKS
     k exec pod -- wget -qO- service-name

IF wget FAILS

Service endpoints empty ~70%
Wrong targetPort ~20%
NetworkPolicy ~10%

CHECK
     k get endpoints

89. POD CAN RESOLVE DNS BUT CONNECTION REFUSED
HUGE CLUE

DNS works.
Network works.
BUT app not listening.

CHECK
     k describe svc

     k describe pod

HUGE TRAP
     targetPort: 8080

     containerPort: 80

Mismatch.

90. APP WORKS LOCALLY BUT NOT THROUGH SERVICE
BIGGEST HIDDEN ISSUE
     127.0.0.1

instead of:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=25)

</details>

### Page 26

<details>
<summary>0.0.0.0 RESULT Service cannot reach app. CHECK k logs pod 91. DEPLOYMENT</summary>

~~~~text
      0.0.0.0

RESULT

Service cannot reach app.

CHECK
      k logs pod

91. DEPLOYMENT HAS AVAILABLE REPLICAS = 0
CHECK
      k describe deployment

ROOT CAUSES

Readiness failing ~50%
Pods crashing ~30%
Image issue ~20%

HUGE LESSON

Deployment exists ≠ app healthy.

92. REPLICASET KEEPS CREATING/DELETING PODS
CHECK
      k get pods -w

Watch lifecycle.

93. READINESS VS LIVENESS CONFUSION
READINESS

traffic

LIVENESS

restart

HUGE EXAM TRAP

Using liveness for startup delays.

FIX
      startupProbe:

or:
      initialDelaySeconds:

94. STARTUPPROBE SAVES EVERYTHING
WHEN TO USE

Slow startup apps.

BIG RULE

StartupProbe disables liveness until startup succeeds.

95. PROBE PATH TRAPS
EXAMPLE
      /healthz

Probe checks:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=26)

</details>

### Page 27

<details>
<summary>/health RESULT Probe fails forever. CHECK k describe pod FIX Correct pat</summary>

~~~~text
      /health

RESULT

Probe fails forever.

CHECK
      k describe pod

FIX

Correct path.

96. WRONG CONTAINER NAME
SYMPTOMS

container not found

CHECK
      k describe pod

FIX
      k logs pod -c exact-name

97. EMPTYDIR SHARING FAILS
ROOT CAUSES

Different volume names ~60%
Wrong mountPath ~40%

CHECK
      k describe pod

HUGE RULE

Containers MUST mount same volume name.

98. CONFIGMAP NOT UPDATING INSIDE POD
IMPORTANT

Environment variables do NOT auto-refresh.

BUT

Mounted ConfigMap volumes usually update automatically.

HUGE LESSON
      env = NO auto update

      mounted volume = YES auto update

99. SECRET ENV VAR NOT PRESENT
CHECK
      k get secret -o yaml

VERIFY INSIDE POD
      k exec pod -- env

100. NETWORKPOLICY ALLOWS INGRESS BUT NOT EGRESS
RESULT
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=27)

</details>

### Page 28

<details>
<summary>Pod receives traffic. BUT cannot call other services. CHECK k describe n</summary>

~~~~text
Pod receives traffic.
BUT cannot call other services.

CHECK
      k describe netpol

HUGE LESSON

Policies affect BOTH:

Ingress
Egress

101. POD CAN’T PULL PRIVATE IMAGE
CHECK
      k describe pod

FIX
      imagePullSecrets:

102. PVC MOUNT FAILS
CHECK
      k describe pod

      k get pvc

103. JOB NEVER COMPLETES
CHECK
      k logs job/name

HUGE RULE

Jobs should:

finish and exit

104. CRONJOB DOESN’T RUN
BIGGEST TIME WASTER

Waiting.

FASTEST TEST
      kubectl create job --from=cronjob/name test

105. ROLEBINDING LOOKS CORRECT BUT ACCESS DENIED
CHECK
      k describe rolebinding

VERIFY
      kubectl auth can-i

106. SERVICEACCOUNT TOKEN QUESTIONS
CHECK
      k exec pod -- ls /var/run/secrets/kubernetes.io/serviceaccount
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=28)

</details>

### Page 29

<details>
<summary>IMPORTANT Modern Kubernetes uses projected tokens. 107. RESOURCEQUOTA BL</summary>

~~~~text
IMPORTANT

Modern Kubernetes uses projected tokens.

107. RESOURCEQUOTA BLOCKS EVERYTHING
SYMPTOMS

Forbidden
Exceeded quota

CHECK
      k describe quota

FIX

Reduce requests.

108. LIMITRANGE REJECTS POD
SYMPTOMS

must specify limits

CHECK
      k describe limitrange

FIX
      resources:

109. THE MOST IMPORTANT SERVICE DEBUGGING FLOW
1
      k get svc

2
      k get endpoints

3
      k get pods --show-labels

4
      k describe svc

110. THE MOST IMPORTANT POD DEBUGGING FLOW
1
      k get pods

2
      k describe pod

3
      k logs pod

4

If restart:
      k logs pod --previous

111. THE BIGGEST CKAD EXAM SECRET
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=29)

</details>

### Page 30

<details>
<summary>The exam is mostly: Repeated troubleshooting patterns NOT advanced Kuber</summary>

~~~~text
The exam is mostly:

Repeated troubleshooting patterns

NOT advanced Kubernetes engineering.

FAST THINKING:

“No endpoints → selector problem”
“CrashLoopBackOff → logs --previous”
“Forbidden → RBAC or quota”
“Running but not Ready → readiness probe”
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=30)

</details>

### Page 31

<details>
<summary>CKAD Ultimate Survival Patterns — Part 6 The “instant recognition” guide</summary>

~~~~text
CKAD Ultimate Survival Patterns — Part 6
The “instant recognition” guide for exam speed
The goal:

See symptom
Instantly know likely cause
Run shortest debug path
Fix quickly

112. IF YOU SEE “CrashLoopBackOff”
Instantly think:

logs --previous

NOT THIS
      k logs pod

THIS
      k logs pod --previous

WHY?

Current container already restarted.

113. IF YOU SEE “Running” BUT APP FAILS
Instantly think:

Readiness probe

CHECK
      k get pods

If:

0/1

or:

1/2

then:

Pod not Ready

114. IF YOU SEE “” IN ENDPOINTS
Instantly think:

Selector mismatch

CHECK
      k get pods --show-labels

      k describe svc

115. IF YOU SEE “ImagePullBackOff”
Instantly think:

Image typo

CHECK
      k describe pod
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=31)

</details>

### Page 32

<details>
<summary>Example: image: nginxx 116. IF YOU SEE “OOMKilled” Instantly think: memo</summary>

~~~~text
Example:
      image: nginxx

116. IF YOU SEE “OOMKilled”
Instantly think:

memory limit too low

CHECK
      k describe pod

FIX
      limits.memory

117. IF YOU SEE “Pending”
Instantly think:

PVC
Resources
Taints

FIRST COMMAND
      k describe pod

118. IF NETWORKPOLICY FAILS
Instantly think:

DNS blocked
Selector mismatch

TEST DNS
      k exec pod -- nslookup kubernetes.default

HUGE TRAP

Ingress allowed.
Egress blocked.

119. IF INGRESS RETURNS 404
Instantly think:

Wrong host/path

TEST
      curl -H "Host: example.com" http://IP

HUGE TRAP

Forgetting Host header.

120. IF RBAC FAILS
Instantly think:
      kubectl auth can-i

CHECK
      kubectl auth can-i get pods \

--as system:serviceaccount:dev:app
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=32)

</details>

### Page 33

<details>
<summary>121. IF CONFIGMAP DOESN’T WORK Instantly think: Wrong key Wrong mount en</summary>

~~~~text
121. IF CONFIGMAP DOESN’T WORK
Instantly think:

Wrong key
Wrong mount
env vs envFrom

CHECK
     k exec pod -- env

     k exec pod -- ls /path

122. IF SECRET DOESN’T WORK
Instantly think:

Wrong key
Wrong secret name

CHECK
     k get secret -o yaml

123. IF SERVICE EXISTS BUT CONNECTION REFUSED
Instantly think:
     targetPort mismatch

CHECK
     k describe svc

     k describe pod

HUGE TRAP
     targetPort: 8080

     containerPort: 80

124. IF MULTI-CONTAINER POD FAILS
Instantly think:

Wrong container logs
Shared volume issue

CHECK
     k logs pod -c container

125. IF INITCONTAINER STUCK
Instantly think:

Main container waits forever

CHECK
     k describe pod

Look:

Init Containers

126. IF SERVICEACCOUNT ACCESS FAILS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=33)

</details>

### Page 34

<details>
<summary>Instantly think: RoleBinding namespace CHECK k describe rolebinding 127.</summary>

~~~~text
Instantly think:

RoleBinding namespace

CHECK
     k describe rolebinding

127. IF POD CANNOT WRITE FILES
Instantly think:
     runAsUser

     fsGroup

     readonly mount

CHECK
     k exec pod -- id

     k exec pod -- ls -l

128. IF HPA DOESN’T SCALE
Instantly think:

No CPU requests
metrics-server

CHECK
     k top pods

HUGE RULE

HPA requires CPU requests.

129. IF CRONJOB DOESN’T RUN
DO NOT WAIT.

TEST
     kubectl create job --from=cronjob/name test

130. IF YAML KEEPS BREAKING
Instantly think:

Generate YAML first

NEVER START EMPTY
     k run nginx --image=nginx \

--dry-run=client -o yaml

HUGE TIME SAVER

Avoids:

indentation mistakes
apiVersion mistakes
structure mistakes

131. THE BIGGEST EXAM PATTERN
Most questions are really:

Find mismatch
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=34)

</details>

### Page 35

<details>
<summary>Examples: Service = selector vs labels Probe = path vs app Secret = key</summary>

~~~~text
Examples:

Service = selector vs labels
Probe = path vs app
Secret = key vs reference
RBAC = namespace vs binding
Volume = volume name vs mount
NetworkPolicy = selector vs labels

132. THE FASTEST UNIVERSAL DEBUGGING METHOD
1
      k get pods

2
      k describe pod

3
      k logs pod

If restart:
      k logs pod --previous

4
      k get svc

      k get endpoints

5
      k get events

6
      kubectl auth can-i

133. THE MOST IMPORTANT CKAD COMMANDS
      k describe

      k logs

      k logs --previous

      k get endpoints

      k get events

      kubectl explain

      kubectl auth can-i

These solve MOST exam issues.

134. THE REAL DIFFERENCE BETWEEN PASS & FAIL
Failing candidates:

debug randomly
panic
rewrite YAML manually

Passing candidates:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=35)

</details>

### Page 36

<details>
<summary>recognize patterns instantly</summary>

~~~~text
recognize patterns instantly
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=36)

</details>

### Page 37

<details>
<summary>CKAD Ultimate Survival Patterns — Part 7 The “exam muscle memory” pack G</summary>

~~~~text
CKAD Ultimate Survival Patterns — Part 7
The “exam muscle memory” pack
Goal:

Reduce thinking
Increase reflexes

135. THE “SERVICE BROKEN” REFLEX
ALWAYS
    k get svc

    k get endpoints

WHY?

Service without endpoints = useless

136. THE “POD BROKEN” REFLEX
ALWAYS
    k describe pod

WHY?

Events section solves MANY questions.

COMMON GOLDEN ERRORS

ErrImagePull = Bad image
ImagePullBackOff = Pull failed
OOMKilled = Memory issue
FailedScheduling = Resource issue
FailedMount = Volume issue

137. THE “APP CRASHING” REFLEX
ALWAYS
    k logs pod --previous

HUGE TRAP

People waste time with:
    k describe pod

before checking logs.

138. THE “NETWORK BROKEN” REFLEX
STEP 1
    nslookup service-name

STEP 2
    wget -qO- service-name

STEP 3
    k get endpoints

THIS FLOW SOLVES MOST NETWORK QUESTIONS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=37)

</details>

### Page 38

<details>
<summary>139. THE “RBAC BROKEN” REFLEX ALWAYS kubectl auth can-i EXAMPLE kubectl</summary>

~~~~text
139. THE “RBAC BROKEN” REFLEX
ALWAYS
     kubectl auth can-i

EXAMPLE
     kubectl auth can-i list pods \

--as system:serviceaccount:dev:app

140. THE “YAML BROKEN” REFLEX
NEVER WRITE FROM SCRATCH

ALWAYS GENERATE
     k run nginx --image=nginx \

--dry-run=client -o yaml

WHY?

Avoids:
indentation
wrong apiVersion
wrong structure

141. THE “PROBE BROKEN” REFLEX
CHECK
     k describe pod

LOOK FOR

Readiness probe failed
Liveness probe failed

HUGE RULE
     readiness = traffic

     liveness = restart

     startup = startup protection

142. THE “PVC BROKEN” REFLEX
ALWAYS
     k get pvc

IF

Pending

then Pod probably also Pending.

143. THE “CONFIGMAP BROKEN” REFLEX
CHECK ENV
     k exec pod -- env

CHECK FILES
     k exec pod -- ls /path

HUGE TRAP
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=38)

</details>

### Page 39

<details>
<summary>env: vs envFrom: 144. THE “SECRET BROKEN” REFLEX CHECK SECRET k get secr</summary>

~~~~text
      env:

vs
      envFrom:

144. THE “SECRET BROKEN” REFLEX
CHECK SECRET
      k get secret -o yaml

VERIFY
      k exec pod -- env

or:
      k exec pod -- cat /mount/file

145. THE “INGRESS BROKEN” REFLEX
STEP 1
      k describe ingress

STEP 2
      k get svc

STEP 3
      k get endpoints

HUGE LESSON

Most Ingress failures are actually:

Service failures

146. THE “NETWORKPOLICY BROKEN” REFLEX
STEP 1
      k describe netpol

STEP 2
      k get pods --show-labels

STEP 3
      nslookup kubernetes.default

BIGGEST HIDDEN ISSUE

DNS blocked.

147. THE “WRONG NAMESPACE” REFLEX
ALWAYS CHECK
      kubectl config view --minify

HUGE EXAM KILLER

Working in wrong namespace/context.

148. THE “RESOURCE ISSUE” REFLEX
CHECK
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=39)

</details>

### Page 40

<details>
<summary>k describe pod LOOK FOR Insufficient cpu Insufficient memory OOMKilled H</summary>

~~~~text
        k describe pod

LOOK FOR

Insufficient cpu
Insufficient memory
OOMKilled

HUGE RULE

Pending = requests too high
OOMKilled = limit too low

149. THE “INITCONTAINER STUCK” REFLEX
CHECK
        k describe pod

LOOK FOR

Init:

HUGE RULE

Main container waits for init success.

150. THE “EMPTYDIR” REFLEX
RULE

EmptyDir dies with Pod

HUGE EXAM TRAP

Expecting persistence.

151. THE “SERVICEACCOUNT” REFLEX
CHECK
        k describe pod

LOOK FOR

Service Account:

HUGE TRAP

Wrong namespace ServiceAccount.

152. THE “HELM ISSUE” REFLEX
CHECK
        helm list -A

        helm status release

HUGE TRAP

Wrong namespace.

153. THE “CRONJOB ISSUE” REFLEX
NEVER WAIT

TEST IMMEDIATELY
        kubectl create job --from=cronjob/name test

154. THE “LABELS ARE EVERYTHING” RULE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=40)

</details>

### Page 41

<details>
<summary>Kubernetes is mostly: selectors matching labels CHECK LABELS k get pods</summary>

~~~~text
Kubernetes is mostly:

selectors matching labels

CHECK LABELS
      k get pods --show-labels

155. THE BIGGEST YAML TIME SAVER
USE
      kubectl explain

EXAMPLES
      kubectl explain pod.spec.containers

      kubectl explain deployment.spec.strategy

      kubectl explain pod.spec.volumes

MUCH FASTER THAN SEARCHING DOCS

156. THE BIGGEST CKAD EXAM SECRET
The exam rewards:

pattern recognition speed

NOT memorizing theory.

FASTEST CANDIDATE REFLEXES

CrashLoopBackOff = logs --previous
Empty endpoints = selector mismatch
Forbidden = RBAC/quota
Running not Ready = readiness probe
Pending = PVC/resources
Connection refused = targetPort mismatch
Ingress 404 = wrong host/path
NetworkPolicy fail = DNS blocked
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=41)

</details>

### Page 42

<details>
<summary>CKAD Ultimate Survival Patterns — Part 8 The “EXAM QUESTIONS THAT KEEP C</summary>

~~~~text
CKAD Ultimate Survival Patterns — Part 8
The “EXAM QUESTIONS THAT KEEP COMING BACK”
The goal:

When you see the question,
you already know the answer path.

157. “FIX THE BROKEN SERVICE”
FASTEST DEBUG FLOW
      k get svc

      k get endpoints

      k describe svc

      k get pods --show-labels

HUGE LESSON

Endpoints tell the truth

158. “FIX THE CRASHING POD”
FASTEST COMMAND
      k logs pod --previous

MOST COMMON ROOT CAUSES

Wrong command
Missing env var
Probe failure
      OOMKilled

HUGE EXAM TRAP

Logs solve faster than reading YAML.

159. “CONFIGURE A READINESS PROBE”
BIG RULE

Readiness controls:
      traffic

DEBUG
      k describe pod

LOOK FOR

Readiness probe failed

160. “FIX THE NETWORKPOLICY”
REALITY

Usually only:

selector mismatch

or:

DNS blocked
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=42)

</details>

### Page 43

<details>
<summary>DEBUG FLOW k describe netpol k get pods --show-labels k exec pod -- nslo</summary>

~~~~text
DEBUG FLOW
      k describe netpol

      k get pods --show-labels

      k exec pod -- nslookup kubernetes.default

HUGE TRAP

DNS needs port 53.

161. “CREATE A CONFIGMAP AND USE IT”
VERIFY
      k exec pod -- env

or:
      k exec pod -- ls /config

USUAL TRAPS

Wrong key
      env vs envFrom

Wrong mountPath

162. “CREATE A SECRET AND CONSUME IT”
BIGGEST TRAP

Wrong secret key.

VERIFY SECRET
      k get secret -o yaml

VERIFY POD
      k exec pod -- env

163. “FIX THE INGRESS”
DEBUG FLOW
      k describe ingress

      k get svc

      k get endpoints

HUGE RULE

Most Ingress issues are actually:

Service issues

164. “FIX THE RBAC”
GOLDEN COMMAND
      kubectl auth can-i

FAST CHECK
      kubectl auth can-i get pods \

--as system:serviceaccount:dev:app

COMMON ROOT CAUSES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=43)

</details>

### Page 44

<details>
<summary>Wrong namespace Wrong RoleBinding Wrong ServiceAccount 165. “FIX THE RES</summary>

~~~~text
Wrong namespace
Wrong RoleBinding
Wrong ServiceAccount

165. “FIX THE RESOURCE LIMITS”
SYMPTOMS
     OOMKilled

     Pending

Exceeded quota

DEBUG
     k describe pod

     k describe quota

HUGE RULE
     OOMKilled = limit too low

     Pending = request too high

166. “FIX THE PVC”
BIGGEST ISSUE

PVC Pending

CHECK
     k get pvc

     k describe pvc

ROOT CAUSES

No StorageClass
Wrong access mode
No PV available

167. “FIX THE MULTI-CONTAINER POD”
DEBUG
     k logs pod -c container

     k describe pod

MOST COMMON ISSUES

Wrong logs container
Shared volume missing
Wrong mountPath

168. “FIX THE INITCONTAINER”
SYMPTOM

Init:0/1

DEBUG
     k describe pod

HUGE RULE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=44)

</details>

### Page 45

<details>
<summary>Main container NEVER starts until Init succeeds. 169. “FIX THE CRONJOB”</summary>

~~~~text
Main container NEVER starts until Init succeeds.

169. “FIX THE CRONJOB”
HUGE TIME SAVER

DO NOT WAIT FOR SCHEDULE.

TEST DIRECTLY
     kubectl create job --from=cronjob/name test

170. “FIX THE DEPLOYMENT”
DEBUG FLOW
     k get deployment

     k get rs

     k get pods

     k describe deployment

MOST COMMON ISSUES

Bad image
Probe failure
Selector mismatch

171. “FIX THE SERVICEACCOUNT”
CHECK
     k describe pod

LOOK FOR

Service Account:

HUGE TRAP

Wrong namespace.

172. “FIX THE YAML”
BIGGEST TIME SAVER

NEVER write from scratch.

GENERATE FIRST
     k run nginx --image=nginx \

--dry-run=client -o yaml

HUGE BENEFIT

Avoids:

indentation
apiVersion
schema mistakes

173. “DEBUG THIS APPLICATION”
CKAD in one sentence

UNIVERSAL DEBUG FLOW
     k get pods
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=45)

</details>

### Page 46

<details>
<summary>k describe pod k logs pod k logs pod --previous k get svc k get endpoint</summary>

~~~~text
       k describe pod

       k logs pod

       k logs pod --previous

       k get svc

       k get endpoints

       k get events

174. THE BIGGEST EXAM MINDSET SHIFT
Weak candidates think:

“I need to memorize Kubernetes”

Strong candidates think:

“I need to recognize failure patterns fast”

175. THE REAL CKAD SUPERPOWER
NOT YAML memorization.
NOT theory.
NOT advanced architecture.

The REAL superpower:

Fast troubleshooting reflexes

That is what saves:

time
stress
points
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=46)

</details>

### Page 47

<details>
<summary>CKAD Ultimate Survival Patterns — Part 9 The “tiny details that destroy</summary>

~~~~text
CKAD Ultimate Survival Patterns — Part 9
The “tiny details that destroy scores”
Most people KNOW Kubernetes.

They fail because of:

small mismatches
small typos
small assumptions

176. SERVICE SELECTOR ≠ POD LABELS
EXAMPLE

Service:

selector:
app: web

Pod:

labels:
app: nginx

RESULT

No endpoints

FAST CHECK
       k get pods --show-labels

       k describe svc

177. WRONG targetPort
EXAMPLE

Service:

targetPort: 8080

Container:

containerPort: 80

RESULT

Connection refused

FAST CHECK
       k describe svc

       k describe pod

178. WRONG CONTAINER NAME
EXAMPLE
       k logs pod -c nginx

But real name:

web

FIX
       k describe pod
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=47)

</details>

### Page 48

<details>
<summary>179. WRONG SECRET KEY EXAMPLE Secret: data: password: Pod: secretKeyRef:</summary>

~~~~text
179. WRONG SECRET KEY
EXAMPLE

Secret:

data:
password:

Pod:

secretKeyRef:
key: passwd

RESULT

env variable empty

FAST CHECK
       k get secret -o yaml

180. WRONG CONFIGMAP KEY
CHECK
       k get cm -o yaml

HUGE RULE

Keys MUST match EXACTLY.

181. WRONG NAMESPACE
EXAMPLE

Secret created:

default

Pod runs in:

production

RESULT

secret not found

FAST CHECK
       k get secret -A

182. READINESS PROBE WRONG PATH
EXAMPLE

Probe:

path: /health

App:

/healthz

RESULT

0/1 Ready forever

CHECK
       k describe pod

183. LIVENESS PROBE TOO AGGRESSIVE
EXAMPLE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=48)

</details>

### Page 49

<details>
<summary>initialDelaySeconds: 0 Slow app startup. RESULT Infinite restarts. FIX i</summary>

~~~~text
initialDelaySeconds: 0

Slow app startup.

RESULT

Infinite restarts.

FIX

initialDelaySeconds

or:

startupProbe

184. FORGETTING “--previous”
WRONG
      k logs pod

RIGHT
      k logs pod --previous

HUGE RULE

CrashLoopBackOff debugging starts with:
      previous logs

185. POD RUNNING BUT NOT READY
HUGE RULE

Running ≠ healthy

CHECK
      k get pods

IMPORTANT

Running = process alive
Ready = receives traffic

186. NETWORKPOLICY SELECTOR MATCHES NOTHING
EXAMPLE

Policy:

podSelector:
matchLabels:
role: db

Pods:

app=database

RESULT

Policy useless.

CHECK
      k get pods --show-labels

187. DNS BLOCKED BY NETWORKPOLICY
SYMPTOMS

Service unreachable
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=49)

</details>

### Page 50

<details>
<summary>BUT: Service itself healthy REAL ISSUE DNS blocked. TEST nslookup kubern</summary>

~~~~text
BUT:

Service itself healthy

REAL ISSUE

DNS blocked.

TEST
      nslookup kubernetes.default

FIX

port 53 TCP/UDP

188. PVC EXISTS BUT POD STILL PENDING
CHECK
      k get pvc

      k describe pvc

MOST COMMON CAUSES

PVC Pending
Wrong claimName
Access mode mismatch

189. EMPTYDIR EXPECTED TO PERSIST
HUGE RULE

EmptyDir deleted with Pod

IF YOU NEED PERSISTENCE

PVC

190. WRONG RoleBinding NAMESPACE
HUGE RULE

RoleBinding namespace matters.

CHECK
      k describe rolebinding

VERIFY
      kubectl auth can-i

191. MISSING imagePullSecrets
SYMPTOMS

ImagePullBackOff

CHECK
      k describe pod

LOOK FOR

unauthorized

FIX

imagePullSecrets:

192. HPA DOESN’T SCALE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=50)

</details>

### Page 51

<details>
<summary>BIGGEST REASON Missing CPU requests. HUGE RULE HPA needs metrics. CHECK</summary>

~~~~text
BIGGEST REASON

Missing CPU requests.

HUGE RULE

HPA needs metrics.

CHECK
    k top pods

193. WRONG SERVICE TYPE
HUGE RULE
    ClusterIP = internal

NodePort = external nodeIP
LoadBalancer = cloud external

CLASSIC TRAP

Trying external access on:
    ClusterIP

194. INGRESS 404
Usually:

wrong host/path

TEST
    curl -H "Host: example.com"

HUGE TRAP

Forgetting Host header.

195. YAML INDENTATION DESTROYS EVERYTHING
One missing space:

broken YAML

HUGE RULE

2 spaces
no tabs

BEST LIFE SAVER

Generate YAML first.

196. EVENTS SECTION = GOLD
ALWAYS CHECK
    k describe pod

LOOK AT

Events:

IT OFTEN GIVES EXACT ROOT CAUSE

197. THE BIGGEST CKAD TIME SAVER
DO NOT DEBUG RANDOMLY.

Follow:

same systematic flow every time
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=51)

</details>

### Page 52

<details>
<summary>198. THE UNIVERSAL CKAD DEBUGGING FLOW POD k get pods k describe pod k l</summary>

~~~~text
198. THE UNIVERSAL CKAD DEBUGGING FLOW
POD
     k get pods

     k describe pod

     k logs

     k logs --previous

SERVICE
     k get svc

     k get endpoints

NETWORK
     nslookup

     wget

RBAC
     kubectl auth can-i

199. THE REAL EXAM DIFFERENCE
The exam is NOT testing:

advanced architecture knowledge

It is mostly testing:

how quickly you recognize Kubernetes failure patterns

200. THE FINAL BIG LESSON
Strong CKAD candidates develop:

debugging instincts

EXAMPLES
     CrashLoopBackOff = logs --previous

No endpoints = selector mismatch
Pending = PVC/resources
Running not Ready = readiness probe
Forbidden = RBAC/quota
Ingress 404 = wrong host/path
Service unreachable = endpoints
NetworkPolicy fail = DNS blocked

That reflex speed creates:

confidence
speed
passing score
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=52)

</details>

### Page 53

<details>
<summary>CKAD Ultimate Survival Patterns — Part 11 The “fastest path to the fix”</summary>

~~~~text
CKAD Ultimate Survival Patterns — Part 11
The “fastest path to the fix” pack
This section is about:

Shortest path from symptom → root cause

The exam rewards:

speed of diagnosis

more than deep complexity.

221. IF POD STATUS = Pending
FIRST COMMAND
     k describe pod

LOOK AT EVENTS

FailedScheduling = resources/taints
PVC Pending = storage issue
nodeSelector mismatch = wrong node labels

MOST COMMON ROOT CAUSES

CPU/memory requests too high
PVC issue
Taints
NodeSelector

222. IF POD STATUS = Error
FIRST COMMAND
     k logs pod --previous

HUGE RULE

Logs FIRST.
Not YAML.

COMMON ROOT CAUSES

bad command
missing env var
app crash

223. IF POD STATUS = CrashLoopBackOff
REFLEX
     k logs pod --previous

THEN
     k describe pod

COMMON ROOT CAUSES

startup failure
bad probes
OOMKilled

224. IF POD STATUS = Running BUT APP FAILS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=53)

</details>

### Page 54

<details>
<summary>LOOK AT READY HUGE RULE Running ≠ receiving traffic CHECK k describe pod</summary>

~~~~text
LOOK AT

READY

HUGE RULE

Running ≠ receiving traffic

CHECK
       k describe pod

MOST COMMON ROOT CAUSE

Readiness probe

225. IF SERVICE EXISTS BUT APP FAILS
FIRST COMMAND
       k get endpoints

HUGE RULE

Endpoints are the truth.

IF EMPTY

selector mismatch
Pods not Ready
namespace issue

226. IF CONNECTION REFUSED
INSTANT REFLEX
       targetPort mismatch

CHECK
       k describe svc

       k describe pod

HUGE TRAP

Service:
       targetPort: 8080

Pod:
       containerPort: 80

227. IF DNS FAILS
TEST
       nslookup kubernetes.default

COMMON ROOT CAUSES

DNS blocked by NetworkPolicy
wrong namespace
typo

228. IF NETWORKPOLICY FAILS
FASTEST DEBUG FLOW
       k describe netpol
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=54)

</details>

### Page 55

<details>
<summary>k get pods --show-labels nslookup kubernetes.default BIGGEST HIDDEN ISSU</summary>

~~~~text
      k get pods --show-labels

      nslookup kubernetes.default

BIGGEST HIDDEN ISSUE

DNS blocked.

229. IF RBAC FAILS
NEVER GUESS

VERIFY.

USE
      kubectl auth can-i

EXAMPLE
      kubectl auth can-i get pods \

--as system:serviceaccount:dev:app

MOST COMMON ROOT CAUSES

wrong namespace
wrong binding
wrong SA

230. IF SECRET FAILS
CHECK SECRET
      k get secret -o yaml

VERIFY INSIDE POD
      k exec pod -- env

or:
      k exec pod -- cat /mount/file

BIGGEST TRAP

Wrong key.

231. IF CONFIGMAP FAILS
HUGE TRAPS

wrong key
env vs envFrom
wrong mountPath

VERIFY
      k exec pod -- env

232. IF PVC STUCK PENDING
CHECK
      k describe pvc

MOST COMMON ROOT CAUSES

no StorageClass
wrong accessMode
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=55)

</details>

### Page 56

<details>
<summary>no matching PV HUGE RULE Pod waits for PVC. 233. IF MULTI-CONTAINER POD</summary>

~~~~text
no matching PV

HUGE RULE

Pod waits for PVC.

233. IF MULTI-CONTAINER POD FAILS
HUGE TRAP

Wrong container logs.

CHECK CONTAINERS
     k describe pod

CORRECT DEBUG
     k logs pod -c container

234. IF INITCONTAINER STUCK
SYMPTOM

Init:0/1

HUGE RULE

Main app NEVER starts.

CHECK
     k describe pod

235. IF CRONJOB FAILS
HUGE TIME SAVER

DO NOT WAIT FOR SCHEDULE.

TEST DIRECTLY
     kubectl create job --from=cronjob/name test

236. IF HPA DOESN’T SCALE
BIGGEST ROOT CAUSE

Missing CPU requests.

CHECK
     k top pods

HUGE RULE

HPA depends on metrics.

237. IF INGRESS RETURNS 404
MOST COMMON ROOT CAUSE

Wrong host/path.

TEST
     curl -H "Host: example.com"

HUGE TRAP

Missing Host header.

238. IF INGRESS RETURNS 502/503
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=56)

</details>

### Page 57

<details>
<summary>INSTANT REFLEX Backend service issue. CHECK k get endpoints HUGE LESSON</summary>

~~~~text
INSTANT REFLEX

Backend service issue.

CHECK
     k get endpoints

HUGE LESSON

Ingress usually not the real problem.

239. IF YAML KEEPS FAILING
NEVER START EMPTY

GENERATE FIRST
     k run nginx --image=nginx \

--dry-run=client -o yaml

HUGE BENEFITS

Avoid:
apiVersion mistakes
indentation mistakes
schema mistakes

240. THE BIGGEST EXAM ADVANTAGE
Candidates who pass fast do ONE thing differently:

They recognize:

repeated Kubernetes failure patterns

almost instantly.

EXAMPLES

CrashLoopBackOff = logs --previous
No endpoints = selector mismatch
Pending = PVC/resources
Running not Ready = readiness
     Connection refused = targetPort

Forbidden = RBAC/quota
Ingress 404 = wrong host/path
Service unreachable = endpoints

That recognition speed creates:

speed
confidence
high score
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=57)

</details>

### Page 58

<details>
<summary>CKAD Ultimate Survival Patterns — Part 12 The “mental shortcuts” elite c</summary>

~~~~text
CKAD Ultimate Survival Patterns — Part 12
The “mental shortcuts” elite candidates use
This part is about:

Reducing cognitive load during the exam

Because CKAD is NOT only Kubernetes.

It’s also:

fatigue management
attention management
decision speed

Especially important for ADHD-style exam pressure.

241. NEVER READ EVERYTHING FIRST
BAD STRATEGY

Read full YAML
Read every line
Analyze everything

BETTER STRATEGY

Find:

symptom

Then inspect ONLY related area.

EXAMPLES

no endpoints → labels/selectors
CrashLoopBackOff → logs
Pending → resources/PVC
Forbidden → RBAC/quota
Ingress 404 → host/path

242. THE “80/20 DEBUG RULE”
80% of issues come from:

labels/selectors
ports
namespaces
probes
env vars

HUGE LESSON

Most exam bugs are NOT advanced.

They are:

mismatches

243. THE “LABELS FIRST” RULE
CHECK LABELS FIRST
     k get pods --show-labels

BECAUSE LABELS DRIVE:

Service
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=58)

</details>

### Page 59

<details>
<summary>Deployment NetworkPolicy ReplicaSet 244. THE “ENDPOINTS TELL THE TRUTH”</summary>

~~~~text
Deployment
NetworkPolicy
ReplicaSet

244. THE “ENDPOINTS TELL THE TRUTH” RULE
ALWAYS CHECK
    k get endpoints

WHY?

Because endpoints reveal:

actual working backend Pods

IF EMPTY

Service routing broken.

245. THE “READY IS MORE IMPORTANT THAN RUNNING” RULE
WRONG THINKING

STATUS=Running means healthy

CORRECT THINKING

READY determines traffic

CHECK
    k get pods

246. THE “EVENTS ARE GOLD” RULE
EVENTS OFTEN GIVE:

exact root cause

ALWAYS CHECK
    k describe pod

LOOK AT

Events:

247. THE “LOGS BEFORE YAML” RULE
WRONG ORDER

Read 300 lines YAML

RIGHT ORDER
    k logs pod --previous

FIRST.

WHY?

Logs often solve instantly.

248. THE “PREVIOUS LOGS” RULE
IF RESTARTS EXIST

ALWAYS:
    k logs pod --previous

HUGE LESSON
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=59)

</details>

### Page 60

<details>
<summary>Current container may already be fresh/restarted. 249. THE “GENERATE FIR</summary>

~~~~text
Current container may already be fresh/restarted.

249. THE “GENERATE FIRST” RULE
NEVER write YAML from scratch unless forced.

GENERATE
      k run nginx --image=nginx \

--dry-run=client -o yaml

HUGE BENEFITS

Avoid:

indentation errors
apiVersion mistakes
schema mistakes

250. THE “kubectl explain” RULE
Do NOT memorize every field.

USE
      kubectl explain

EXAMPLES
      kubectl explain pod.spec.containers

      kubectl explain pod.spec.volumes

      kubectl explain deployment.spec.strategy

FASTER THAN DOC SEARCH

251. THE “SHORT DEBUG LOOP” RULE
Weak candidates:

debug randomly

Strong candidates:

run same sequence every time

UNIVERSAL FLOW
      k get pods

      k describe pod

      k logs

      k logs --previous

      k get svc

      k get endpoints

252. THE “MOVE ON FAST” RULE
IF STUCK > 8 MINUTES

Move on.

WHY?

One hard question can destroy:

3 easy questions
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=60)

</details>

### Page 61

<details>
<summary>253. THE “PARTIAL POINTS” RULE YOU DO NOT NEED PERFECT SCORE You need: p</summary>

~~~~text
253. THE “PARTIAL POINTS” RULE
YOU DO NOT NEED PERFECT SCORE

You need:

passing score

HUGE MISTAKE

Over-investing time into one problem.

254. THE “NETWORKPOLICY = DNS” RULE
IF NETWORKPOLICY FAILS

Immediately think:

DNS blocked

TEST
     nslookup kubernetes.default

255. THE “SERVICE ISSUE = ENDPOINTS” RULE
If Service broken:

ALWAYS
     k get endpoints

BECAUSE

Most Service issues are:

selector mismatch

256. THE “INGRESS ISSUE = SERVICE ISSUE” RULE
HUGE LESSON

Most Ingress problems are actually:

backend Service problems

CHECK
     k get endpoints

257. THE “FORBIDDEN” RULE
If you see:

Forbidden

Think:

RBAC
Quota
PodSecurity

CHECK
     kubectl auth can-i

     k describe quota

258. THE “OOMKILLED” RULE
HUGE LESSON

OOMKilled = memory limit too low
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=61)

</details>

### Page 62

<details>
<summary>FIX limits.memory 259. THE “PENDING” RULE HUGE LESSON Pending usually me</summary>

~~~~text
FIX
      limits.memory

259. THE “PENDING” RULE
HUGE LESSON

Pending usually means:

scheduler problem

CHECK
      k describe pod

COMMON ROOT CAUSES

resources
PVC
taints

260. THE BIGGEST CKAD EXAM SECRET
The exam repeatedly tests:

same troubleshooting patterns

The strongest candidates develop:

instant reflexes

EXAMPLES

CrashLoopBackOff → logs --previous
No endpoints → selector mismatch
Pending → PVC/resources
Running not Ready → readiness
Connection refused → targetPort
Forbidden → RBAC/quota
Ingress 404 → host/path
NetworkPolicy fail → DNS

That reflex speed creates:

calmness
speed
passing score
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=62)

</details>

### Page 63

<details>
<summary>CKAD Ultimate Survival Patterns — Part 13 The “high-probability exam sce</summary>

~~~~text
CKAD Ultimate Survival Patterns — Part 13
The “high-probability exam scenarios” pack
This section focuses on:

What you are MOST likely to actually see

in CKAD-style tasks.

261. “CREATE A POD FAST”
FASTEST METHOD
    k run nginx --image=nginx

GENERATE YAML
    k run nginx --image=nginx --dry-run=client -o yaml

HUGE EXAM SECRET

generate → edit → apply

262. “FIX A SERVICE”
FASTEST DEBUG FLOW
    k get svc

    k get endpoints

    k get pods --show-labels

MOST COMMON ROOT CAUSES

selector mismatch
wrong targetPort
Pods not Ready

HUGE RULE

No endpoints = broken routing

263. “FIX A CRASHING POD”
FIRST COMMAND
    k logs pod --previous

HUGE MISTAKE

Reading YAML before logs.

COMMON ROOT CAUSES

bad command
missing env vars
bad probes
OOMKilled

264. “CREATE A CONFIGMAP”
FASTEST COMMAND
    kubectl create configmap app --from-literal=key=value

VERIFY
    k get cm app -o yaml
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=63)

</details>

### Page 64

<details>
<summary>HUGE TRAPS wrong key env vs envFrom 265. “CREATE A SECRET” FASTEST COMMA</summary>

~~~~text
HUGE TRAPS

wrong key
env vs envFrom

265. “CREATE A SECRET”
FASTEST COMMAND
     kubectl create secret generic db-secret --from-literal=password=pass123

VERIFY
     k get secret db-secret -o yaml

HUGE TRAP

Base64 confusion.

REMEMBER

base64 encoded

NOT encrypted.

266. “MOUNT SECRET/CONFIGMAP”
BIGGEST TRAP

Wrong volume name.

CHECK
     k describe pod

HUGE RULE

volumes.name

must match:

volumeMounts.name

EXACTLY.

267. “CREATE READINESS PROBE”
HUGE RULE

Readiness controls:

traffic

COMMON EXAM TRAPS

wrong path
wrong port
delay too small

DEBUG
     k describe pod

268. “CREATE LIVENESS PROBE”
HUGE RULE

Liveness controls:

restart

HUGE TRAP

Aggressive liveness kills healthy slow apps.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=64)

</details>

### Page 65

<details>
<summary>FIX initialDelaySeconds or: startupProbe 269. “CREATE NETWORKPOLICY” BIG</summary>

~~~~text
FIX
      initialDelaySeconds

or:
      startupProbe

269. “CREATE NETWORKPOLICY”
BIGGEST HIDDEN TRAP

DNS blocked.

TEST
      nslookup kubernetes.default

HUGE RULE

Policies can affect BOTH:

Ingress
Egress

270. “CREATE RBAC”
GOLDEN COMMAND
      kubectl auth can-i

HUGE RULE

Never “assume” permissions work.

VERIFY them.

EXAMPLE
      kubectl auth can-i get pods --as system:serviceaccount:dev:app

271. “CREATE PVC”
HUGE RULE

Pod waits for PVC.

CHECK
      k get pvc

BIGGEST ISSUE

Pending

MOST COMMON ROOT CAUSES

no StorageClass
no matching PV
wrong accessMode

272. “CREATE MULTI-CONTAINER POD”
HUGE TRAPS

wrong logs container
shared volume missing
wrong mountPath

DEBUG
      k logs pod -c container
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=65)

</details>
