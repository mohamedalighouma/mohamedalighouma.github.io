[← Study index](README.md) · [Exercises](practice.md)

# Extended collection

[Browse the numbered revision cards](patterns.md)

[All sections](source-18.md) · Pages 196–260

### Page 196

<details>
<summary>monitoring = HIGH 708. SIDECAR PATTERN Very common. PATTERN containers:</summary>

~~~~text
monitoring = HIGH

708. SIDECAR PATTERN
Very common.

PATTERN
         containers:
         - name: app
         - name: sidecar

HUGE RULE
Both run simultaneously.

709. SHARED EMPTYDIR PATTERN
Extremely common.

PATTERN
         volumes:
         - name: shared

emptyDir: {}

HUGE PURPOSE
Containers exchange files.

710. SIDECAR LOGGING FLOW
Classic CKAD scenario.

HUGE FLOW
app writes logs
→
sidecar reads logs
→
exports logs

HUGE REQUIREMENT
Shared volume.

711. CONTAINER COMMUNICATION VIA LOCALHOST
Critical concept.

HUGE RULE
Containers inside same Pod share network namespace.

HUGE RESULT
One container can access another using:
         localhost
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=196)

</details>

### Page 197

<details>
<summary>EXAMPLE localhost:8080 712. MULTI-CONTAINER DEBUG FLOW Very important. F</summary>

~~~~text
EXAMPLE
           localhost:8080

712. MULTI-CONTAINER DEBUG FLOW
Very important.

FLOW
           k get pods
           k describe pod
           k logs pod -c container

HUGE BENEFIT
Per-container visibility.

713. `-c` FLAG IS CRITICAL
Very important.

HUGE RULE
Without:
-c
you may inspect wrong container logs.

EXAMPLE
           k logs pod -c sidecar

714. SHARED VOLUME DEBUGGING
Very common.

HUGE CHECK
           k exec -it pod -c app -- sh

then:
ls
cat

HUGE BENEFIT
Verify real file sharing.

715. INITCONTAINER WAITING PATTERN
Extremely common.

PATTERN
           command:
           - sh
           - -c
           - until nslookup db; do sleep 2; done

HUGE PURPOSE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=197)

</details>

### Page 198

<details>
<summary>Wait for dependency. 716. SIDECAR RESOURCE PROBLEMS Sneaky issue. HUGE R</summary>

~~~~text
Wait for dependency.

716. SIDECAR RESOURCE PROBLEMS
Sneaky issue.

HUGE REALITY
Each container consumes resources independently.

HUGE RESULT
Sidecar can trigger:
OOMKilled

717. MULTI-CONTAINER READINESS ISSUES
Important.

HUGE RULE
Pod Ready depends on:
ALL required containers

HUGE RESULT
One failing sidecar may break whole Pod readiness.

718. FASTEST MULTI-CONTAINER TROUBLESHOOTING MINDSET
Very important.

THINK
Which container is failing?
Are volumes shared correctly?
Is localhost communication working?

719. MOST COMMON MULTI-CONTAINER EXAM TRAPS
Very high frequency.

TOP TRAPS
forgetting `-c` = VERY HIGH
broken shared volume = VERY HIGH
initContainer never exits = HIGH
wrong mountPath = HIGH

720. THE BIGGEST MULTI-CONTAINER SECRET
Most CKAD multi-container problems are NOT advanced architecture problems.
They are usually:
wrong shared volume
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=198)

</details>

### Page 199

<details>
<summary>wrong container logs broken init logic localhost misunderstanding The st</summary>

~~~~text
wrong container logs
broken init logic
            localhost misunderstanding

The strongest candidates isolate containers individually:
one container
one volume
one connection
at a time
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=199)

</details>

### Page 200

<details>
<summary>CKAD Ultimate Survival Patterns — Part 36 The “exam speed hacks &amp; time-s</summary>

~~~~text
               CKAD Ultimate Survival Patterns — Part 36
The “exam speed hacks & time-saving reflexes” pack
This section is PURE CKAD survival.
Most people fail NOT because they lack Kubernetes knowledge…
but because they lose:
time
focus
momentum

721. IMPERATIVE COMMANDS SAVE THE EXAM
One of the BIGGEST truths.

HUGE REALITY
Writing YAML from scratch is:
too slow
for many CKAD questions.

HUGE WIN
Use imperative commands FIRST.

722. THE MOST IMPORTANT CKAD VARIABLE
Critical speed hack.

COMMAND
           export do="--dry-run=client -o yaml"

HUGE BENEFIT
Instant YAML generation.

EXAMPLE
           kubectl run nginx --image=nginx $do

723. THE `k` ALIAS
Massive speed gain.

COMMAND
           alias k=kubectl

HUGE REALITY
Typing:
           kubectl

hundreds of times wastes mental energy.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=200)

</details>

### Page 201

<details>
<summary>724. FAST YAML GENERATION FLOW Critical workflow. FLOW kubectl run nginx</summary>

~~~~text
724. FAST YAML GENERATION FLOW
Critical workflow.

FLOW
          kubectl run nginx \
          --image=nginx \

$do > pod.yaml
then:
vi pod.yaml

HUGE BENEFIT
Minimal typing + valid structure.

725. `kubectl explain` IS A SUPERPOWER
Extremely important.

HUGE COMMAND
          kubectl explain pod.spec.containers

HUGE BENEFIT
Faster than documentation searching.

726. `--recursive` TRICK
Very useful.

COMMAND
          kubectl explain pod --recursive

HUGE BENEFIT
See entire structure quickly.

727. TAB COMPLETION SAVES HUGE TIME
Critical habit.

HUGE BENEFIT
Avoids:
typos

HUGE RESULT
More speed + fewer mistakes.

728. COPY/PASTE RESOURCE NAMES
Critical exam survival rule.

HUGE RULE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=201)

</details>

### Page 202

<details>
<summary>Never manually retype: long names HUGE RESULT Avoids invisible typos. 72</summary>

~~~~text
Never manually retype:
long names

HUGE RESULT
Avoids invisible typos.

729. ALWAYS VERIFY IMMEDIATELY
One of the BIGGEST exam secrets.

HUGE FLOW
create
→
verify
→
next question

HUGE COMMANDS
          k get
          k describe
          k logs

730. THE 8-MINUTE RULE
Massive exam strategy.

HUGE RULE
If stuck >8 minutes:
move on

HUGE REALITY
Partial points elsewhere are more valuable.

731. `describe` IS YOUR BEST FRIEND
Critical insight.

HUGE RULE
Most failures appear directly in:
          k describe

HUGE GOLDMINE
Events section.

732. EVENTS SOLVE MOST PROBLEMS
Very important.

HUGE COMMAND
          k get events --sort-by=.metadata.creationTimestamp
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=202)

</details>

### Page 203

<details>
<summary>HUGE BENEFIT Chronological debugging. 733. `--previous` SAVES CRASHLOOPS</summary>

~~~~text
HUGE BENEFIT
Chronological debugging.

733. `--previous` SAVES CRASHLOOPS
Critical exam reflex.

HUGE COMMAND
           k logs pod --previous

HUGE REALITY
Current container may be empty.

734. FAST DEBUG POD
Massive troubleshooting tool.

COMMAND
           k run debug --rm -it \
           --image=busybox -- sh

HUGE USE CASES
DNS
Services
wget
nslookup

735. ENDPOINTS REVEAL SERVICE TRUTH
One of the BIGGEST debugging secrets.

HUGE COMMAND
           k get endpoints

HUGE REALITY
Endpoints show whether Services REALLY work.

736. ALWAYS CHECK LABELS
Critical reflex.

HUGE COMMAND
           k get pods --show-labels

HUGE REALITY
Selectors break constantly.

737. `watch` MINDSET
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=203)

</details>

### Page 204

<details>
<summary>Very important. HUGE COMMAND k get pods -w HUGE BENEFIT Live rollout vis</summary>

~~~~text
Very important.

HUGE COMMAND
           k get pods -w

HUGE BENEFIT
Live rollout visibility.

738. FASTEST EXAM DEBUG FLOW
Extremely important.

FLOW
get
describe
logs
exec

HUGE RESULT
Fast root-cause identification.

739. BIGGEST TIME-WASTING MISTAKES
Very high frequency.

TOP MISTAKES
writing YAML manually = HUGE
debugging too long = HUGE
not verifying = HUGE
ignoring Events = HUGE

740. THE BIGGEST CKAD SPEED SECRET
Strong CKAD candidates are NOT necessarily Kubernetes geniuses.
They are candidates who built:
fast troubleshooting reflexes
fast YAML generation
fast verification habits
until they became:
automatic
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=204)

</details>

### Page 205

<details>
<summary>CKAD Ultimate Survival Patterns — Part 37 The “CrashLoopBackOff mastery”</summary>

~~~~text
                   CKAD Ultimate Survival Patterns — Part 37
The “CrashLoopBackOff mastery” pack
This is one of the MOST common real exam problems.
If you master CrashLoopBackOff debugging fast, you gain MASSIVE CKAD advantage.

741. CRASHLOOPBACKOFF MEANS
Core concept.

HUGE MEANING
Container:
starts
crashes
restarts
repeats forever

HUGE RESULT
Kubernetes enters backoff mode.

742. THE MOST IMPORTANT COMMAND
Critical reflex.

COMMAND
            k logs pod --previous

HUGE REALITY
The CURRENT container may be fresh and empty.
You need:
previous crashed container logs

743. `describe` REVEALS ROOT CAUSE
Critical.

COMMAND
            k describe pod

HUGE GOLDMINE
Events section.

744. MOST COMMON CRASHLOOP CAUSE #1
VERY HIGH frequency.

CAUSE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=205)

</details>

### Page 206

<details>
<summary>missing environment variables HUGE SYMPTOMS app exits immediately config</summary>

~~~~text
missing environment variables

HUGE SYMPTOMS
app exits immediately
config errors
startup failure

HUGE CHECK
         k exec

env

745. MOST COMMON CAUSE #2
Very common.

CAUSE
wrong ConfigMap or Secret reference

HUGE SYMPTOMS
CreateContainerConfigError
startup config failure

HUGE CHECK
         k get cm
         k get secret

746. MOST COMMON CAUSE #3
Very high frequency.

CAUSE
bad liveness probe

HUGE RESULT
Healthy app gets killed repeatedly.

HUGE CHECK
         k describe pod

Look for:
Liveness probe failed

747. MOST COMMON CAUSE #4
Very common.

CAUSE
wrong startup command
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=206)

</details>

### Page 207

<details>
<summary>HUGE EXAMPLES typo missing binary wrong arguments HUGE CHECK command: ar</summary>

~~~~text
HUGE EXAMPLES
typo
missing binary
wrong arguments

HUGE CHECK
         command:
         args:

inside YAML.

748. MOST COMMON CAUSE #5
Very common.

CAUSE
OOMKilled

HUGE CHECK
         k describe pod

Look for:
Reason: OOMKilled

HUGE FIX
         resources.limits.memory

749. MOST COMMON CAUSE #6
Common.

CAUSE
dependency unavailable

EXAMPLES
DB
API
DNS

HUGE FIX
Use:
retry logic
or:
initContainer waiting

750. FASTEST CRASHLOOP FLOW
Critical exam workflow.

FLOW
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=207)

</details>

### Page 208

<details>
<summary>k describe pod k logs --previous k get events HUGE BENEFIT Finds majorit</summary>

~~~~text
          k describe pod
          k logs --previous
          k get events

HUGE BENEFIT
Finds majority of issues quickly.

751. EXIT CODES MATTER
Important.

COMMON CODES
0 = clean exit
1 = generic app failure
137 = OOMKilled
143 = SIGTERM

HUGE CLUE
Exit codes narrow root causes fast.

752. `Running` DOES NOT MEAN HEALTHY
Critical lesson.

HUGE REALITY
Pod may briefly appear:
Running
before crashing again.

HUGE RESULT
Always inspect:
RESTARTS
column.

753. WATCHING RESTARTS LIVE
Very useful.

COMMAND
          k get pods -w

HUGE BENEFIT
Observe crash cycles directly.

754. READINESS VS CRASHLOOPS
Important distinction.

HUGE RULE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=208)

</details>

### Page 209

<details>
<summary>readiness failure = no traffic CrashLoopBackOff = restart loop 755. INIT</summary>

~~~~text
readiness failure = no traffic
CrashLoopBackOff = restart loop

755. INITCONTAINER CRASHES
Very important.

HUGE RESULT
Pod stuck in:
Init:
instead of CrashLoopBackOff.

HUGE DEBUG FLOW
          k logs pod -c init-container

756. IMAGE ERRORS ≠ CRASHLOOPBACKOFF
Important distinction.

HUGE DIFFERENCE
ImagePullBackOff = image issue
CrashLoopBackOff = runtime crash

757. FILESYSTEM/PERMISSION FAILURES
Sometimes appears.

HUGE SYMPTOMS
permission denied

HUGE FIXES
runAsUser
fsGroup
mountPath correction

758. APPLICATION LOGS ARE EVERYTHING
Critical insight.

HUGE REALITY
Most CrashLoops become obvious instantly via logs.

HUGE RULE
Always prioritize:
          k logs --previous

FIRST.

759. BIGGEST CRASHLOOP EXAM TRAPS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=209)

</details>

### Page 210

<details>
<summary>Very high frequency. TOP TRAPS forgetting `--previous` = VERY HIGH ignor</summary>

~~~~text
Very high frequency.

TOP TRAPS
forgetting `--previous` = VERY HIGH
ignoring Events = VERY HIGH
probe failures = HIGH
missing env vars = HIGH

760. THE BIGGEST CRASHLOOP SECRET
Most CKAD CrashLoopBackOff problems are NOT Kubernetes problems.
They are usually:
application startup failures
bad probes
missing config
memory limits
The strongest candidates immediately ask:
What caused the container to EXIT?
not:
Why is Kubernetes broken?
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=210)

</details>

### Page 211

<details>
<summary>CKAD Ultimate Survival Patterns — Part 38 The “Pending Pods mastery” pac</summary>

~~~~text
                     CKAD Ultimate Survival Patterns — Part 38
The “Pending Pods mastery” pack
`Pending` is one of the MOST common exam states.
A Pod in Pending means:
Kubernetes could NOT place/start the Pod
This is usually a:
scheduling or dependency problem

761. THE MOST IMPORTANT COMMAND
Critical reflex.

COMMAND
          k describe pod

HUGE GOLDMINE
The:
Events
section almost always explains WHY.

762. MOST COMMON PENDING CAUSE #1
VERY HIGH frequency.

CAUSE
Insufficient CPU or memory

HUGE EVENT
          0/X nodes available:

Insufficient cpu

HUGE FIXES
lower requests
scale cluster
delete workloads

763. MOST COMMON CAUSE #2
Very common.

CAUSE
PVC Pending

HUGE RESULT
Pod waits forever for storage.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=211)

</details>

### Page 212

<details>
<summary>HUGE CHECK k get pvc HUGE STATUS Pending 764. MOST COMMON CAUSE #3 Very</summary>

~~~~text
HUGE CHECK
         k get pvc

HUGE STATUS
         Pending

764. MOST COMMON CAUSE #3
Very common.

CAUSE
nodeSelector mismatch

HUGE RESULT
No node matches labels.

HUGE CHECK
         k get nodes --show-labels

HUGE FIX
Correct selector labels.

765. MOST COMMON CAUSE #4
Very common.

CAUSE
taints without tolerations

HUGE EVENT
node(s) had taint

HUGE CHECK
         k describe node

HUGE FIX
Add tolerations.

766. MOST COMMON CAUSE #5
Common.

CAUSE
image pull secrets missing

HUGE RESULT
Pod may stay Pending or ContainerCreating.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=212)

</details>

### Page 213

<details>
<summary>HUGE CHECK k describe pod Look for: ErrImagePull 767. MOST COMMON CAUSE</summary>

~~~~text
HUGE CHECK
            k describe pod

Look for:
ErrImagePull

767. MOST COMMON CAUSE #6
Common.

CAUSE
volume mount problems

HUGE SYMPTOMS
mount failures
volume setup errors

HUGE CHECK
            k describe pod

768. RESOURCE REQUESTS DRIVE SCHEDULING
Critical insight.

HUGE RULE
Scheduler uses:
requests
NOT:
limits

HUGE RESULT
Too-large requests block scheduling.

769. FASTEST PENDING DEBUG FLOW
Critical exam workflow.

FLOW
            k describe pod
            k get nodes
            k get pvc
            k get events

HUGE BENEFIT
Finds majority of causes quickly.

770. `ContainerCreating` ≠ Pending
Important distinction.

HUGE DIFFERENCE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=213)

</details>

### Page 214

<details>
<summary>Pending = scheduling/dependency ContainerCreating = startup setup HUGE R</summary>

~~~~text
         Pending = scheduling/dependency
         ContainerCreating = startup setup

HUGE RESULT
Different debugging mindset.

771. IMAGEPULLBACKOFF RELATIONSHIP
Important.

HUGE FLOW
Often:
         Pending

→
         ContainerCreating
→
ImagePullBackOff

HUGE LESSON
Watch state transitions carefully.

772. WATCH PENDING PODS LIVE
Very useful.

COMMAND
         k get pods -w

HUGE BENEFIT
Observe scheduling behavior directly.

773. NODE CAPACITY CHECK
Important.

COMMAND
         k describe node

HUGE SECTION
Allocated resources

HUGE BENEFIT
Shows scheduler pressure.

774. MULTI-CONTAINER PENDING ISSUES
Sometimes appears.

HUGE CAUSES
shared volume issues
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=214)

</details>

### Page 215

<details>
<summary>initContainer blocking image pull failures HUGE CHECK k describe pod 775</summary>

~~~~text
initContainer blocking
image pull failures

HUGE CHECK
          k describe pod

775. AFFINITY/ANTI-AFFINITY PROBLEMS
Less common but important.

HUGE RESULT
Scheduler cannot satisfy placement rules.

HUGE EVENT
didn't match pod affinity rules

776. STORAGECLASS ISSUES
Very high frequency.

HUGE RESULT
PVC remains Pending forever.

HUGE CHECK
          k get sc

HUGE COMMON CAUSES
missing default StorageClass
typo
no provisioner

777. EVENTS ARE THE REAL ANSWER
Critical insight.

HUGE REALITY
Most Pending problems become obvious in:
Events

HUGE MISTAKE
Candidates ignore Events.

778. FASTEST PENDING TROUBLESHOOTING MINDSET
Very important.

THINK
Can Kubernetes:
schedule it?
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=215)

</details>

### Page 216

<details>
<summary>mount it? pull it? start it? 779. BIGGEST PENDING EXAM TRAPS Very high f</summary>

~~~~text
mount it?
pull it?
start it?

779. BIGGEST PENDING EXAM TRAPS
Very high frequency.

TOP TRAPS
forgetting `describe`
PVC Pending
nodeSelector mismatch
taints

780. THE BIGGEST PENDING SECRET
Most CKAD Pending Pods problems are NOT mysterious.
They are usually:
resource shortages
PVC issues
node label mismatches
taints
The strongest candidates immediately inspect:
Events
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=216)

</details>

### Page 217

<details>
<summary>CKAD Ultimate Survival Patterns — Part 39 The “ImagePullBackOff &amp; contai</summary>

~~~~text
                   CKAD Ultimate Survival Patterns — Part 39
The “ImagePullBackOff & container startup mastery” pack
This is one of the MOST common CKAD failure categories.
Most candidates panic when Pods cannot start…
but ImagePullBackOff problems are usually:
simple image mistakes

781. IMAGEPULLBACKOFF MEANS
Core concept.

HUGE MEANING
Kubernetes cannot:
download the container image

HUGE RESULT
Container never starts.

782. THE MOST IMPORTANT COMMAND
Critical reflex.

COMMAND
          k describe pod

HUGE GOLDMINE
Events section shows:
exact pull failure reason

783. MOST COMMON CAUSE #1
VERY HIGH frequency.

CAUSE
wrong image name

HUGE EXAMPLES
ngnix
ubunut
typo

HUGE FIX
Correct image spelling.

784. MOST COMMON CAUSE #2
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=217)

</details>

### Page 218

<details>
<summary>VERY HIGH frequency. CAUSE wrong image tag HUGE EXAMPLES nginx:999 app:v</summary>

~~~~text
VERY HIGH frequency.

CAUSE
wrong image tag

HUGE EXAMPLES
nginx:999
app:v99

HUGE EVENT
manifest unknown

HUGE FIX
Use valid tag.

785. MOST COMMON CAUSE #3
Very common.

CAUSE
private registry authentication failure

HUGE EVENT
unauthorized

HUGE FIX
Configure:
          imagePullSecrets

786. IMAGEPULLSECRET PATTERN
Very common.

PATTERN
          imagePullSecrets:

- name: regcred

HUGE RULE
Secret must exist in SAME namespace.

787. MOST COMMON CAUSE #4
Common.

CAUSE
registry/network unreachable

HUGE EVENTS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=218)

</details>

### Page 219

<details>
<summary>connection refused timeout DNS failure HUGE DEBUG Use debug Pod. 788. `E</summary>

~~~~text
connection refused
timeout
DNS failure

HUGE DEBUG
Use debug Pod.

788. `ErrImagePull` VS `ImagePullBackOff`
Important distinction.

HUGE FLOW
          ErrImagePull = immediate failure
          ImagePullBackOff = retry/backoff mode

HUGE RESULT
Kubernetes retries automatically.

789. IMAGEPULLPOLICY CONFUSION
Very common.

HUGE VALUES
          Always = always pull
          IfNotPresent = cache allowed
          Never = local only

HUGE TRAP
Using:
          Never

without local image.

790. FAST IMAGE DEBUG FLOW
Critical workflow.

FLOW
          k describe pod
          k get events

HUGE BENEFIT
Finds most image issues instantly.

791. VERIFY IMAGE USED BY POD
Very important.

COMMAND
          k get pod pod \

-o jsonpath='{.spec.containers[*].image}'

HUGE BENEFIT
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=219)

</details>

### Page 220

<details>
<summary>Catches typos quickly. 792. IMAGE ERRORS VS CRASHLOOPS Critical distinct</summary>

~~~~text
Catches typos quickly.

792. IMAGE ERRORS VS CRASHLOOPS
Critical distinction.

HUGE DIFFERENCE
            ImagePullBackOff = image never starts

CrashLoopBackOff = image starts then crashes

HUGE RESULT
Different debugging strategy.

793. MULTI-CONTAINER IMAGE FAILURES
Sometimes appears.

HUGE REALITY
One bad image can block whole Pod.

HUGE CHECK
            k describe pod

Look for:
specific failing container

794. INITCONTAINER IMAGE FAILURES
Very important.

HUGE RESULT
Pod stuck in:
Init:

HUGE DEBUG
            k describe pod

795. FASTEST IMAGE TROUBLESHOOTING MINDSET
Very important.

THINK
Does image:
exist?
have correct tag?
require auth?
pull successfully?

796. COMMON REGISTRY SECRET MISTAKES
Very high frequency.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=220)

</details>

### Page 221

<details>
<summary>TOP TRAPS wrong namespace wrong secret name missing dockerconfigjson 797</summary>

~~~~text
TOP TRAPS
wrong namespace
wrong secret name
missing dockerconfigjson

797. VERIFY SECRET EXISTS
Critical reflex.

COMMAND
           k get secret

HUGE CHECK
Correct namespace.

798. EVENTS ARE EVERYTHING
Critical insight.

HUGE REALITY
Image problems are usually obvious directly inside:
Events

HUGE MISTAKE
Candidates waste time editing YAML before reading Events.

799. BIGGEST IMAGEPULL EXAM TRAPS
Very high frequency.

TOP TRAPS
typo in image
invalid tag
forgetting imagePullSecrets
wrong namespace

800. THE BIGGEST IMAGEPULL SECRET
Most CKAD image failures are NOT Kubernetes complexity.
They are usually:
typos
bad tags
registry auth issues
The strongest candidates immediately inspect:
           k describe pod

before touching YAML.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=221)

</details>

### Page 222

<details>
<summary>CKAD Ultimate Survival Patterns — Part 40 The “Ingress mastery” pack Ing</summary>

~~~~text
                    CKAD Ultimate Survival Patterns — Part 40
The “Ingress mastery” pack
Ingress questions are VERY common in CKAD.
Most candidates think Ingress is difficult networking.
In reality, most Ingress failures are:
simple routing mismatches

801. INGRESS = HTTP ROUTER
Core concept.

HUGE ROLE
Ingress routes:
host/path
→
Service
→
Pods

HUGE FLOW
Client
→ Ingress
→ Service
→ Endpoints
→ Pods

802. INGRESS DOES NOT TALK TO PODS DIRECTLY
Critical insight.

HUGE RULE
Ingress routes to:
Services
NOT directly to Pods.

HUGE RESULT
Broken Service = broken Ingress.

803. THE MOST IMPORTANT INGRESS DEBUG FLOW
Critical exam reflex.

FLOW
           k describe ingress
           k get svc
           k get endpoints
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=222)

</details>

### Page 223

<details>
<summary>HUGE BENEFIT Finds majority of problems quickly. 804. 404 ERROR MEANS VE</summary>

~~~~text
HUGE BENEFIT
Finds majority of problems quickly.

804. 404 ERROR MEANS
VERY important.

HUGE MEANING
Ingress rule mismatch.

MOST COMMON CAUSES
wrong host
wrong path
typo

HUGE CHECK
          k describe ingress

805. 502 BAD GATEWAY MEANS
Critical insight.

HUGE MEANING
Ingress reached backend Service…
but backend failed.

MOST COMMON CAUSES
no endpoints
bad targetPort
Pods unhealthy

HUGE CHECK
          k get endpoints

806. 503 SERVICE UNAVAILABLE MEANS
Very important.

HUGE MEANING
No healthy backend Pods available.

HUGE CHECKS
          k get pods
          k get endpoints

807. HOST-BASED ROUTING
Very common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=223)

</details>

### Page 224

<details>
<summary>PATTERN host: app.example.com HUGE RULE Requests must match: Host header</summary>

~~~~text
PATTERN
           host: app.example.com

HUGE RULE
Requests must match:
Host header

HUGE TEST
           curl -H "Host: app.example.com"

808. PATH-BASED ROUTING
Very common.

PATTERN
           path: /api

HUGE RESULT
Only matching URLs route correctly.

809. `pathType` CONFUSION
Common trap.

VALUES
           Prefix = starts with
           Exact = exact match

HUGE TRAP
Unexpected routing behavior.

810. INGRESS CLASS ISSUES
Very common.

HUGE RESULT
Ingress ignored completely.

HUGE CHECK
           k get ingressclass

HUGE FIX
Specify:
           ingressClassName:

811. INGRESS CONTROLLER MUST EXIST
Critical concept.

HUGE RULE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=224)

</details>

### Page 225

<details>
<summary>Ingress resource alone does NOTHING. HUGE REQUIREMENT Need running contr</summary>

~~~~text
Ingress resource alone does NOTHING.

HUGE REQUIREMENT
Need running controller:
nginx ingress
traefik
etc.

HUGE CHECK
           k get pods -A

812. EMPTY ENDPOINTS BREAK INGRESS
One of the BIGGEST exam truths.

HUGE RULE
If Service has:

Ingress cannot route traffic.

HUGE CHECK
           k get endpoints

813. WRONG TARGETPORT BREAKS INGRESS
Very common.

HUGE FLOW
Ingress OK
→ Service OK
→ targetPort wrong
→ traffic fails

HUGE CHECK
           k describe svc

814. TLS INGRESS QUESTIONS
Sometimes appears.

HUGE PATTERN
           tls:
- hosts:

HUGE REQUIREMENT
TLS Secret must exist.

HUGE CHECK
           k get secret
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=225)

</details>

### Page 226

<details>
<summary>815. TESTING INGRESS INTERNALLY Very useful. DEBUG POD k run debug --rm</summary>

~~~~text
815. TESTING INGRESS INTERNALLY
Very useful.

DEBUG POD
            k run debug --rm -it \

--image=busybox -- sh

HUGE BENEFIT
Test cluster-side routing.

816. FASTEST INGRESS TROUBLESHOOTING MINDSET
Critical.

THINK
Ingress
→ Service
→ Endpoints
→ Pods

HUGE RULE
Debug layer-by-layer.

817. MOST COMMON INGRESS EXAM TRAPS
Very high frequency.

TOP TRAPS
wrong host
empty endpoints
wrong targetPort
missing ingress controller

818. EVENTS HELP MASSIVELY
Very important.

HUGE COMMAND
            k describe ingress

HUGE BENEFIT
Controller validation errors.

819. FASTEST INGRESS VERIFICATION FLOW
Elite exam habit.

FLOW
            k get ingress
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=226)

</details>

### Page 227

<details>
<summary>k describe ingress k get svc k get endpoints curl 820. THE BIGGEST INGRE</summary>

~~~~text
         k describe ingress
         k get svc
         k get endpoints
         curl

820. THE BIGGEST INGRESS SECRET
Most CKAD Ingress problems are NOT advanced networking.
They are usually:
wrong host
wrong path
broken Service
empty endpoints
wrong ports
The strongest candidates debug:
one routing layer at a time
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=227)

</details>

### Page 228

<details>
<summary>CKAD Ultimate Survival Patterns — Part 41 The “NetworkPolicy mastery” pa</summary>

~~~~text
                    CKAD Ultimate Survival Patterns — Part 41
The “NetworkPolicy mastery” pack
NetworkPolicy is one of the MOST misunderstood CKAD topics.
Most candidates think:
“it blocks traffic magically”
But NetworkPolicy is actually:
label-based traffic whitelisting

821. NETWORKPOLICY IS A FIREWALL
Core concept.

HUGE ROLE
Controls:
which Pods can communicate

HUGE RULE
Policies are:
allow lists
NOT deny lists.

822. DEFAULT KUBERNETES NETWORKING
Critical insight.

HUGE DEFAULT
Without policies:
all Pods can talk to all Pods

HUGE RESULT
NetworkPolicy changes default behavior.

823. THE MOST IMPORTANT NETWORKPOLICY RULE
Critical concept.

HUGE RULE
Once a Pod is selected by ANY NetworkPolicy:
only explicitly allowed traffic works

HUGE RESULT
Unexpected blocked traffic.

824. PODSELECTOR IS EVERYTHING
One of the BIGGEST exam truths.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=228)

</details>

### Page 229

<details>
<summary>HUGE RULE Policies apply ONLY to Pods matching: podSelector: HUGE TRAP S</summary>

~~~~text
HUGE RULE
Policies apply ONLY to Pods matching:
            podSelector:

HUGE TRAP
Selector matches nothing.

HUGE CHECK
            k get pods --show-labels

825. INGRESS VS EGRESS
Critical distinction.

HUGE DIFFERENCE
ingress = incoming traffic
egress = outgoing traffic

HUGE TRAP
Candidates reverse them constantly.

826. DEFAULT DENY PATTERN
Very common.

PATTERN
            podSelector: {}
            policyTypes:
- Ingress

HUGE RESULT
All ingress traffic denied.

827. ALLOW FROM SPECIFIC PODS
Very common.

PATTERN
            from:
            - podSelector:
matchLabels:
access: allowed

HUGE RESULT
Only labeled Pods may connect.

828. NAMESPACESELECTOR CONFUSION
Common trap.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=229)

</details>

### Page 230

<details>
<summary>HUGE DIFFERENCE podSelector = Pods namespaceSelector = namespaces HUGE R</summary>

~~~~text
HUGE DIFFERENCE
          podSelector = Pods
namespaceSelector = namespaces

HUGE RESULT
Wrong scope = broken policy.

829. NETWORKPOLICY DEBUG FLOW
Critical exam reflex.

FLOW
          k describe netpol
          k get pods --show-labels
          k exec

HUGE BENEFIT
Fast policy visibility.

830. TESTING NETWORKPOLICIES
Very important.

DEBUG POD
          k run test --rm -it \
--image=busybox -- sh

TEST
          wget
          curl

HUGE BENEFIT
Real connectivity validation.

831. DNS BREAKAGE IS EXTREMELY COMMON
One of the BIGGEST traps.

HUGE REALITY
Egress policies often accidentally block:
DNS

HUGE RESULT
Everything appears broken.

HUGE CHECK
          nslookup kubernetes.default

832. ALLOW DNS RULE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=230)

</details>

### Page 231

<details>
<summary>Very important. HUGE REQUIREMENT Need port: 53 HUGE PROTOCOLS UDP TCP 83</summary>

~~~~text
Very important.

HUGE REQUIREMENT
Need port:
53

HUGE PROTOCOLS
UDP
TCP

833. NETWORKPOLICY REQUIRES CNI SUPPORT
Critical concept.

HUGE REALITY
Not all CNIs support NetworkPolicies.

HUGE CHECK
         k get pods -n kube-system

COMMON SUPPORTED CNIs
Calico
Cilium

HUGE TRAP
Flannel alone does NOT enforce policies.

834. EMPTY ENDPOINTS ≠ NETWORKPOLICY
Important distinction.

HUGE RULE
Before blaming NetworkPolicy:
verify Service endpoints

HUGE CHECK
         k get endpoints

835. MULTIPLE POLICIES STACK
Important concept.

HUGE RULE
Policies combine additively.

HUGE RESULT
Traffic allowed only if ANY policy permits it.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=231)

</details>

### Page 232

<details>
<summary>836. FASTEST NETWORKPOLICY TROUBLESHOOTING MINDSET Critical. THINK Which</summary>

~~~~text
836. FASTEST NETWORKPOLICY TROUBLESHOOTING MINDSET
Critical.

THINK
Which Pod?
Which direction?
Which labels?
Which ports?

837. MOST COMMON NETWORKPOLICY EXAM TRAPS
Very high frequency.

TOP TRAPS
selector mismatch
DNS blocked
ingress/egress confusion
wrong labels

838. VERIFYING LABELS IS MANDATORY
Critical habit.

HUGE COMMAND
            k get pods --show-labels

HUGE REALITY
Most policy failures are:
label mismatches

839. FASTEST NETWORKPOLICY VERIFICATION FLOW
Elite exam habit.

FLOW
            k describe netpol
            k get pods --show-labels
            nslookup
            wget

840. THE BIGGEST NETWORKPOLICY SECRET
Most CKAD NetworkPolicy problems are NOT advanced networking.
They are usually:
wrong labels
DNS blocked
selector mismatch
wrong direction
The strongest candidates think in:
traffic flows
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=232)

</details>

### Page 233

<details>
<summary>CKAD Ultimate Survival Patterns — Part 42 The “Jobs &amp; CronJobs mastery”</summary>

~~~~text
                    CKAD Ultimate Survival Patterns — Part 42
The “Jobs & CronJobs mastery” pack
Jobs and CronJobs appear VERY frequently in CKAD.
Most candidates lose points because they forget:
Jobs are NOT long-running apps
They are:
run-to-completion workloads

841. JOB = FINITE TASK
Core concept.

HUGE RULE
Job runs until:
task completes successfully

HUGE RESULT
Pod should end in:
Completed
NOT Running forever.

842. CRONJOB = SCHEDULED JOB
Critical concept.

HUGE ROLE
CronJob creates Jobs automatically:
on schedule

HUGE EXAMPLES
backups
cleanup
reports

843. FAST JOB CREATION
Very important.

COMMAND
          kubectl create job test \

--image=busybox \
-- echo hello

HUGE BENEFIT
Faster than YAML.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=233)

</details>

### Page 234

<details>
<summary>844. FAST CRONJOB CREATION Very important. COMMAND kubectl create cronjo</summary>

~~~~text
844. FAST CRONJOB CREATION
Very important.

COMMAND
          kubectl create cronjob backup \

--image=busybox \
--schedule="*/5 * * * *" \
-- echo hello

HUGE BENEFIT
Fast exam workflow.

845. THE MOST IMPORTANT JOB CHECK
Critical reflex.

COMMAND
          k get jobs

HUGE CHECK
COMPLETIONS

GOOD
1/1

846. JOB POD STATUS MATTERS
Very important.

HUGE RULE
Successful Job Pod status:
Completed

HUGE TRAP
Candidates think Completed means failure.

847. JOB LOGS ARE CRITICAL
Very important.

COMMAND
          k logs job/test

HUGE BENEFIT
Shows actual task output.

848. CRONJOB TESTING SECRET
One of the BIGGEST exam hacks.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=234)

</details>

### Page 235

<details>
<summary>HUGE RULE Never wait for schedule. FAST TEST kubectl create job \ --from</summary>

~~~~text
HUGE RULE
Never wait for schedule.

FAST TEST
         kubectl create job \

--from=cronjob/backup test-run

HUGE BENEFIT
Instant verification.

849. CRON SCHEDULE TRAPS
Very common.

HUGE TRAPS
         * * * * *   = every minute
         */5 * * * * = every 5 min

HUGE RESULT
Wrong timing behavior.

850. JOB FAILURE DEBUG FLOW
Critical exam reflex.

FLOW
         k describe job
         k get pods
         k logs

HUGE BENEFIT
Fast root-cause discovery.

851. BACKOFFLIMIT CONCEPT
Important.

HUGE ROLE
Controls:
how many retries before failure

HUGE RESULT
Too many failures:
Job failed

852. PARALLELISM VS COMPLETIONS
Important concept.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=235)

</details>

### Page 236

<details>
<summary>HUGE DIFFERENCE completions = total successful runs parallelism = concur</summary>

~~~~text
HUGE DIFFERENCE
completions = total successful runs
parallelism = concurrent Pods

HUGE TRAP
Candidates confuse them.

853. CRONJOB CREATES JOBS
Critical insight.

HUGE FLOW
CronJob
          →
Jobs
          →
Pods

HUGE DEBUG FLOW
          k get cronjobs
          k get jobs
          k get pods

854. HISTORY LIMITS
Common topic.

HUGE FIELDS
successfulJobsHistoryLimit
failedJobsHistoryLimit

HUGE PURPOSE
Cleanup old Jobs.

855. JOBS SHOULD EXIT
Critical lesson.

HUGE RULE
If container never exits:
Job never completes

HUGE EXAMPLES
nginx
endless sleep
server app

856. IMAGE CHOICE MATTERS
Very important.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=236)

</details>

### Page 237

<details>
<summary>BEST EXAM IMAGES busybox alpine HUGE BENEFIT Simple commands. 857. CRASH</summary>

~~~~text
BEST EXAM IMAGES
            busybox
            alpine

HUGE BENEFIT
Simple commands.

857. CRASHLOOPS INSIDE JOBS
Important.

HUGE RESULT
Failed Job retries repeatedly.

HUGE CHECK
            k logs --previous

858. FASTEST JOB TROUBLESHOOTING MINDSET
Critical.

THINK
Did task:
start?
run?
exit?
complete?

859. MOST COMMON JOB/CRONJOB EXAM TRAPS
Very high frequency.

TOP TRAPS
waiting for CronJob schedule
Job never exits
wrong cron syntax
forgetting logs

860. THE BIGGEST JOB SECRET
Most CKAD Job/CronJob problems are NOT Kubernetes complexity.
They are usually:
wrong schedule
task never exiting
bad command
simple script failures
The strongest candidates immediately verify:
Did the Job COMPLETE successfully?
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=237)

</details>

### Page 238

<details>
<summary>CKAD Ultimate Survival Patterns — Part 43 The “Helm &amp; package management</summary>

~~~~text
                    CKAD Ultimate Survival Patterns — Part 43
The “Helm & package management mastery” pack
Helm appears regularly in CKAD.
Most Helm exam tasks are NOT advanced chart development.
They are usually:
install
upgrade
verify
rollback
operations.

861. HELM = KUBERNETES PACKAGE MANAGER
Core concept.

HUGE ROLE
Helm installs:
groups of Kubernetes resources
using:
charts

862. CHART = TEMPLATE PACKAGE
Critical concept.

HUGE CONTENT
Charts usually contain:
Deployments
Services
Ingress
ConfigMaps

HUGE RESULT
One command creates many resources.

863. RELEASE = INSTALLED CHART
Very important.

HUGE RULE
When installing chart:
you create a release

HUGE EXAMPLE
           helm install web bitnami/nginx
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=238)

</details>

### Page 239

<details>
<summary>web is release name. 864. THE MOST IMPORTANT HELM COMMAND Critical refle</summary>

~~~~text
web
is release name.

864. THE MOST IMPORTANT HELM COMMAND
Critical reflex.

COMMAND
          helm list

HUGE BENEFIT
Shows installed releases.

HUGE CHECK
STATUS

865. FAST HELM INSTALL
Very important.

COMMAND
          helm install web bitnami/nginx

HUGE BENEFIT
Fast deployment.

866. VERIFY HELM RESOURCES
Critical habit.

COMMAND
          k get all

HUGE REALITY
Helm success ≠ healthy application.

867. HELM STATUS
Very important.

COMMAND
          helm status web

HUGE BENEFIT
Shows release details and notes.

868. HELM UPGRADE
Very common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=239)

</details>

### Page 240

<details>
<summary>COMMAND helm upgrade web bitnami/nginx HUGE PURPOSE Update release confi</summary>

~~~~text
COMMAND
         helm upgrade web bitnami/nginx

HUGE PURPOSE
Update release configuration/version.

869. HELM ROLLBACK
Extremely important.

COMMAND
         helm rollback web 1

HUGE BENEFIT
Fast recovery.

870. HELM HISTORY
Very useful.

COMMAND
         helm history web

HUGE BENEFIT
Shows revisions.

871. VALUES FILES
Very important.

HUGE PURPOSE
Customize chart behavior.

COMMAND
         helm install web chart \

-f values.yaml

HUGE RESULT
Reusable configuration.

872. --set SPEED HACK
Critical exam trick.

COMMAND
         helm install web chart \

--set replicaCount=3

HUGE BENEFIT
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=240)

</details>

### Page 241

<details>
<summary>Fast one-line overrides. 873. VERIFYING VALUES APPLIED Important. COMMAN</summary>

~~~~text
Fast one-line overrides.

873. VERIFYING VALUES APPLIED
Important.

COMMAND
          helm get values web

HUGE BENEFIT
Confirms configuration.

874. HELM DEBUG FLOW
Critical exam reflex.

FLOW
          helm status
          k get pods
          k describe pod
          k logs

HUGE BENEFIT
Finds real failures quickly.

875. HELM FAILURES ARE USUALLY NORMAL K8S FAILURES
Critical insight.

HUGE REALITY
Most Helm problems are actually:
Pod
Service
Ingress
probe
problems.

HUGE RESULT
Use normal Kubernetes debugging.

876. HELM REPOS
Important concept.

COMMANDS
          helm repo add
          helm repo update

HUGE PURPOSE
Download chart indexes.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=241)

</details>

### Page 242

<details>
<summary>877. CHART NOT FOUND ERRORS Very common. HUGE CAUSES repo missing typo n</summary>

~~~~text
877. CHART NOT FOUND ERRORS
Very common.

HUGE CAUSES
repo missing
typo
no repo update

HUGE FIX
            helm repo update

878. NAMESPACE ISSUES
Very common.

HUGE TRAP
Release installed in wrong namespace.

HUGE FIX
            -n namespace

HUGE CHECK
            helm list -A

879. FASTEST HELM TROUBLESHOOTING MINDSET
Critical.

THINK
Did Helm:
install?
create resources?
start Pods?
expose Services?

880. THE BIGGEST HELM SECRET
Most CKAD Helm problems are NOT Helm complexity.
They are usually:
broken Pods
wrong values
namespace mistakes
normal Kubernetes failures
The strongest candidates debug Helm releases using:
standard Kubernetes troubleshooting
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=242)

</details>

### Page 243

<details>
<summary>CKAD Ultimate Survival Patterns — Part 44 The “Kustomize mastery” pack K</summary>

~~~~text
                    CKAD Ultimate Survival Patterns — Part 44
The “Kustomize mastery” pack
Kustomize appears often in CKAD because it tests whether you understand:
configuration layering
without templates.
Most questions are about:
patches
overlays
replicas
images
labels

881. KUSTOMIZE = YAML CUSTOMIZATION
Core concept.

HUGE ROLE
Kustomize modifies:
existing YAML
without editing base files directly.

882. BASE VS OVERLAY
Critical concept.

HUGE DIFFERENCE
base = common config
overlay = environment customization

HUGE EXAMPLE
dev
staging
prod

883. THE MOST IMPORTANT FILE
Critical.

FILE
kustomization.yaml

HUGE ROLE
Defines:
resources
patches
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=243)

</details>

### Page 244

<details>
<summary>images labels 884. PREVIEW BEFORE APPLYING One of the BIGGEST exam secre</summary>

~~~~text
images
labels

884. PREVIEW BEFORE APPLYING
One of the BIGGEST exam secrets.

COMMAND
         kubectl kustomize .

HUGE BENEFIT
See final YAML BEFORE deployment.

885. APPLY KUSTOMIZE
Very important.

COMMAND
         kubectl apply -k .

HUGE BENEFIT
Applies generated manifests directly.

886. COMMON KUSTOMIZE STRUCTURE
Very common.

EXAMPLE
         base/
         overlays/dev/
         overlays/prod/

HUGE BENEFIT
Environment separation.

887. IMAGE OVERRIDES
Very common.

PATTERN
         images:
         - name: nginx

newTag: "1.25"

HUGE USE CASE
Version promotion.

888. REPLICA OVERRIDES
Very common.

PATTERN
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=244)

</details>

### Page 245

<details>
<summary>replicas: - name: web count: 3 HUGE USE CASE Different scaling per envir</summary>

~~~~text
           replicas:
           - name: web

count: 3

HUGE USE CASE
Different scaling per environment.

889. COMMONLABELS
Important.

PATTERN
           commonLabels:

env: prod

HUGE BENEFIT
Adds labels automatically.

890. PATCHES ARE THE CORE POWER
Critical insight.

HUGE ROLE
Modify existing resources cleanly.

HUGE USE CASES
probes
resources
env vars
replicas

891. STRATEGIC MERGE PATCH
Very common.

HUGE IDEA
Patch merges intelligently by fields.

HUGE BENEFIT
Simple partial modifications.

892. JSON PATCH
Less common but important.

HUGE USE CASE
Precise operations:
add
replace
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=245)

</details>

### Page 246

<details>
<summary>remove 893. KUSTOMIZE DEBUG FLOW Critical exam reflex. FLOW kubectl kust</summary>

~~~~text
remove

893. KUSTOMIZE DEBUG FLOW
Critical exam reflex.

FLOW
           kubectl kustomize .
           kubectl apply -k .
           k get all

HUGE BENEFIT
Validate generated manifests first.

894. BIGGEST KUSTOMIZE TRAP
Very high frequency.

TRAP
Wrong relative paths.

HUGE RESULT
resource not found
errors.

HUGE CHECK
Directory structure carefully.

895. OVERLAY DEBUGGING
Very important.

HUGE COMMAND
           kubectl kustomize overlays/dev

HUGE BENEFIT
Verify environment-specific output.

896. LABEL SELECTOR SIDE EFFECTS
Sneaky issue.

HUGE REALITY
Changing labels may break:
Services
Deployments
NetworkPolicies

HUGE RESULT
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=246)

</details>

### Page 247

<details>
<summary>Unexpected routing failures. 897. KUSTOMIZE VS HELM Important distinctio</summary>

~~~~text
Unexpected routing failures.

897. KUSTOMIZE VS HELM
Important distinction.

HUGE DIFFERENCE
Helm = templates
Kustomize = patch overlays

HUGE EXAM REALITY
CKAD usually tests:
simple Kustomize overlays
NOT advanced templating.

898. FASTEST KUSTOMIZE TROUBLESHOOTING MINDSET
Critical.

THINK
What does final YAML actually become?

HUGE RULE
Always inspect rendered output first.

899. MOST COMMON KUSTOMIZE EXAM TRAPS
Very high frequency.

TOP TRAPS
wrong paths
bad patch target
label mismatch
forgetting preview

900. THE BIGGEST KUSTOMIZE SECRET
Most CKAD Kustomize problems are NOT complicated.
They are usually:
wrong paths
bad overlays
selector side effects
incorrect patches
The strongest candidates ALWAYS inspect:
            kubectl kustomize

before applying anything.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=247)

</details>

### Page 248

<details>
<summary>CKAD Ultimate Survival Patterns — Part 45 The “Storage, PVC &amp; volume mas</summary>

~~~~text
                   CKAD Ultimate Survival Patterns — Part 45
The “Storage, PVC & volume mastery” pack
Storage problems are EXTREMELY common in CKAD.
Most candidates lose points because they confuse:
PV
PVC
StorageClass
mountPath

901. PVC = STORAGE REQUEST
Core concept.

HUGE ROLE
          Pod requests storage using:

PersistentVolumeClaim

HUGE FLOW
Pod
          → PVC
          → PV
          → StorageClass

902. THE MOST IMPORTANT STORAGE COMMAND
Critical reflex.

COMMAND
          k get pvc

HUGE CHECK
STATUS

GOOD
Bound

BAD
Pending

903. PVC PENDING = HUGE EXAM SIGNAL
Very important.

HUGE MEANING
Storage cannot be provisioned.

HUGE ROOT CAUSES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=248)

</details>

### Page 249

<details>
<summary>no StorageClass wrong StorageClass no provisioner insufficient storage 9</summary>

~~~~text
no StorageClass
wrong StorageClass
no provisioner
insufficient storage

904. CHECK STORAGECLASSES
Critical reflex.

COMMAND
            k get sc

HUGE CHECK
            Default StorageClass:

(default)

905. STORAGECLASS TYPO TRAP
Very common.

HUGE REALITY
            One typo causes:

PVC Pending forever

HUGE CHECK
            storageClassName:

carefully.

906. ACCESS MODES CONFUSION
Very common.

COMMON MODES
RWO = one node read/write
ROX = many nodes read-only
RWX = many nodes read/write

HUGE TRAP
Unsupported access mode.

907. MOUNTPATH VS VOLUME NAME
Critical distinction.

HUGE RULE
volumeMounts.name = volume reference
mountPath = container filesystem path

HUGE TRAP
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=249)

</details>

### Page 250

<details>
<summary>Candidates mix them constantly. 908. FAST PVC DEBUG FLOW Critical exam r</summary>

~~~~text
Candidates mix them constantly.

908. FAST PVC DEBUG FLOW
Critical exam reflex.

FLOW
          k get pvc
          k describe pvc
          k get sc
          k describe pod

HUGE BENEFIT
Finds most storage failures quickly.

909. EMPTYDIR VS PVC
Critical distinction.

HUGE DIFFERENCE
emptyDir = temporary
PVC = persistent

HUGE RESULT
          Pod deletion removes:

emptyDir

910. HOSTPATH WARNING
Important.

HUGE REALITY
hostPath
ties storage to one node.

HUGE RESULT
Bad portability.

HUGE EXAM USE
Mostly simple learning/testing.

911. CONFIGMAP/SECRET VOLUMES
Very common.

HUGE BENEFIT
Inject configuration files.

HUGE PATTERN
          volumes:
          - configMap:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=250)

</details>

### Page 251

<details>
<summary>or: secret: 912. SUBPATH TRAP Sneaky issue. HUGE USE CASE Mount single f</summary>

~~~~text
           or:
           secret:

912. SUBPATH TRAP
Sneaky issue.

HUGE USE CASE
Mount single file only.

HUGE TRAP
Wrong subPath breaks mounts.

913. READONLY SECRET VOLUMES
Important.

HUGE REALITY
           Secrets often mounted:
           readOnly: true

HUGE RESULT
Write attempts fail.

914. MULTI-CONTAINER SHARED VOLUMES
Very common.

HUGE PATTERN
           Multiple containers mount:

same volume

HUGE USE CASES
shared logs
sidecars
file sharing

915. INITCONTAINERS + VOLUMES
Very important.

HUGE PATTERN
InitContainer prepares data inside volume.

HUGE FLOW
initContainer
           → write files
           → app container reads files

916. VOLUME MOUNT FAILURES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=251)

</details>

### Page 252

<details>
<summary>Very common. HUGE SYMPTOMS MountVolume.SetUp failed permission denied HU</summary>

~~~~text
Very common.

HUGE SYMPTOMS
MountVolume.SetUp failed
permission denied

HUGE CHECK
            k describe pod

917. FILESYSTEM PERMISSIONS
Common issue.

HUGE CAUSES
runAsUser
fsGroup
readOnly mounts

HUGE RESULT
Application startup failures.

918. FASTEST STORAGE TROUBLESHOOTING MINDSET
Critical.

THINK
            Did storage:
bind?
mount?
persist?
allow writes?

919. MOST COMMON STORAGE EXAM TRAPS
Very high frequency.

TOP TRAPS
PVC Pending
wrong mountPath
StorageClass typo
emptyDir persistence confusion

920. THE BIGGEST STORAGE SECRET
Most CKAD storage problems are NOT advanced storage engineering.
            They are usually:

PVC Pending
wrong mountPath
StorageClass typo
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=252)

</details>

### Page 253

<details>
<summary>volume reference mismatch The strongest candidates immediately verify: k</summary>

~~~~text
volume reference mismatch
The strongest candidates immediately verify:
        k get pvc
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=253)

</details>

### Page 254

<details>
<summary>CKAD Ultimate Survival Patterns — Part 46 The “Service &amp; DNS mastery” pa</summary>

~~~~text
                   CKAD Ultimate Survival Patterns — Part 46
The “Service & DNS mastery” pack
Services and DNS are among the MOST common CKAD troubleshooting areas.
Most candidates think networking failures are:
complex Kubernetes networking
           But usually they are:

selector
port
or DNS mistakes

921. SERVICE = STABLE NETWORK ACCESS
Core concept.

HUGE ROLE
Service gives stable access to Pods.

HUGE FLOW
Service
           → Endpoints
           → Pods

922. THE MOST IMPORTANT SERVICE COMMAND
Critical reflex.

COMMAND
           k get endpoints

HUGE REALITY
Endpoints reveal whether Service REALLY works.

923. EMPTY ENDPOINTS = HUGE PROBLEM
One of the BIGGEST exam truths.

HUGE MEANING
           Service selector matched:

ZERO Pods

HUGE CHECKS
           k get svc
           k get pods --show-labels

924. SELECTOR MISMATCH = MOST COMMON SERVICE FAILURE
VERY HIGH frequency.

HUGE REALITY
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=254)

</details>

### Page 255

<details>
<summary>One label typo breaks routing. HUGE CHECK selector: vs Pod labels. 925.</summary>

~~~~text
One label typo breaks routing.

HUGE CHECK
          selector:

vs Pod labels.

925. TARGETPORT VS PORT CONFUSION
Extremely common.

HUGE DIFFERENCE
port = Service port
targetPort = Pod container port

HUGE TRAP
Wrong targetPort.

HUGE RESULT
Traffic reaches Service but NOT container.

926. SERVICE TYPES
Critical concept.

COMMON TYPES
ClusterIP = internal
NodePort = external node port
LoadBalancer = cloud LB

HUGE EXAM REALITY
          Most CKAD tasks use:

ClusterIP

927. FAST SERVICE CREATION
Very useful.

COMMAND
          kubectl expose deployment nginx \
--port=80 --target-port=8080

HUGE BENEFIT
Fast YAML-free Service creation.

928. VERIFY SERVICE PORTS
Critical habit.

COMMAND
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=255)

</details>

### Page 256

<details>
<summary>k describe svc HUGE CHECK Port TargetPort Endpoints 929. DNS INSIDE KUBE</summary>

~~~~text
         k describe svc

HUGE CHECK
Port
TargetPort
Endpoints

929. DNS INSIDE KUBERNETES
Critical concept.

HUGE PATTERN
service.namespace.svc.cluster.local

HUGE SHORTCUT
         Usually just:

service-name
inside same namespace.

930. DNS TESTING
Critical exam reflex.

DEBUG POD
         k run debug --rm -it \
--image=busybox -- sh

HUGE TESTS
nslookup
wget

931. DNS FAILURES ARE VERY COMMON
Very important.

HUGE CAUSES
CoreDNS issues
NetworkPolicy blocking
typo
wrong namespace

HUGE CHECK
         k get pods -n kube-system

932. SERVICE NAME TYPO TRAP
Very high frequency.

HUGE REALITY
         Tiny typo causes:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=256)

</details>

### Page 257

<details>
<summary>DNS resolution failure HUGE CHECK k get svc 933. CROSS-NAMESPACE DNS Imp</summary>

~~~~text
DNS resolution failure

HUGE CHECK
          k get svc

933. CROSS-NAMESPACE DNS
Important.

HUGE RULE
          Different namespace requires:

service.namespace

HUGE EXAMPLE
db.prod

934. HEADLESS SERVICES
Important concept.

HUGE PATTERN
          clusterIP: None

HUGE RESULT
DNS returns Pod IPs directly.

HUGE USE CASES
StatefulSets
databases

935. NODEPORT TRAPS
Common.

HUGE REALITY
          NodePort exposes:
          nodeIP:nodePort

HUGE TRAP
Firewall/security restrictions.

936. SERVICE DEBUG FLOW
Critical exam reflex.

FLOW
          k get svc
          k get endpoints
          k get pods --show-labels
          k describe svc

HUGE BENEFIT
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=257)

</details>

### Page 258

<details>
<summary>Finds most failures quickly. 937. SERVICES DO NOT CHECK APP HEALTH Impor</summary>

~~~~text
Finds most failures quickly.

937. SERVICES DO NOT CHECK APP HEALTH
Important lesson.

HUGE REALITY
Endpoints may exist even if app is broken.

HUGE RESULT
Need probes for true health.

938. FASTEST SERVICE TROUBLESHOOTING MINDSET
Critical.

THINK
            Does Service:
select Pods?
have endpoints?
route to correct port?
resolve via DNS?

939. MOST COMMON SERVICE/DNS EXAM TRAPS
Very high frequency.

TOP TRAPS
selector mismatch
wrong targetPort
empty endpoints
DNS typo

940. THE BIGGEST SERVICE SECRET
Most CKAD Service problems are NOT advanced networking.
            They are usually:

selector mismatch
wrong targetPort
empty endpoints
DNS typo
            The strongest candidates ALWAYS verify:
            k get endpoints
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=258)

</details>

### Page 259

<details>
<summary>CKAD Ultimate Survival Patterns — Part 47 The “Readiness, Liveness &amp; Sta</summary>

~~~~text
                    CKAD Ultimate Survival Patterns — Part 47
The “Readiness, Liveness & Startup Probes mastery” pack
Probes are among the MOST COMMON CKAD troubleshooting topics.
           Most candidates confuse:

readiness
liveness
startup
This causes MASSIVE exam mistakes.

941. PROBES = HEALTH CHECKS
Core concept.

HUGE ROLE
           Kubernetes uses probes to decide:

Can traffic go to Pod?
Should container restart?
Has app started yet?

942. READINESS PROBE
Critical concept.

HUGE PURPOSE
           Determines:

Can Pod receive traffic?

HUGE RESULT
           Failure removes Pod from:

Service endpoints

HUGE IMPORTANT FACT
           Readiness failure:

does NOT restart container

943. LIVENESS PROBE
Critical concept.

HUGE PURPOSE
           Determines:

Is container still alive?

HUGE RESULT
           Failure causes:

container restart

HUGE DANGER
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=259)

</details>

### Page 260

<details>
<summary>Bad liveness probe: creates CrashLoopBackOff 944. STARTUP PROBE Very imp</summary>

~~~~text
          Bad liveness probe:

creates CrashLoopBackOff

944. STARTUP PROBE
Very important.

HUGE PURPOSE
Protects slow-starting applications.

HUGE RESULT
Liveness/readiness ignored until startup succeeds.

HUGE USE CASES
Java
databases
large apps

945. MOST IMPORTANT PROBE DEBUG COMMAND
Critical reflex.

COMMAND
          k describe pod

HUGE GOLDMINE
          Events show:

probe failures

946. HTTP PROBE PATTERN
Very common.

PATTERN
          httpGet:
          path: /health
          port: 8080

HUGE TRAP
Wrong path or port.

947. TCP PROBES
Important.

HUGE PURPOSE
Checks open TCP socket.

PATTERN
          tcpSocket:
          port: 3306
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=260)

</details>
