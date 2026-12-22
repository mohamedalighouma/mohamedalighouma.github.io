[← Study index](README.md) · [Exercises](practice.md)

# Extended collection

[Browse the numbered revision cards](patterns.md)

[All sections](source-18.md) · Pages 66–130

### Page 66

<details>
<summary>273. “CREATE INITCONTAINER” HUGE RULE InitContainer must succeed BEFORE</summary>

~~~~text
273. “CREATE INITCONTAINER”
HUGE RULE

InitContainer must succeed BEFORE app starts.

SYMPTOM

Init:0/1

DEBUG
       k describe pod

274. “CREATE CRONJOB”
HUGE TIME SAVER

DO NOT WAIT FOR SCHEDULE.

TEST IMMEDIATELY
       kubectl create job --from=cronjob/name test

275. “FIX INGRESS”
MOST COMMON ROOT CAUSES

wrong host/path
backend service issue
typo

DEBUG FLOW
       k describe ingress

       k get svc

       k get endpoints

276. “FIX HPA”
BIGGEST ROOT CAUSE

Missing CPU requests.

CHECK
       k top pods

HUGE RULE

HPA depends on metrics.

277. “FIX RESOURCE ISSUES”
HUGE PATTERNS

Pending → requests too high
OOMKilled → limits too low

CHECK
       k describe pod

278. “FIX FORBIDDEN”
THINK

RBAC
ResourceQuota
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=66)

</details>

### Page 67

<details>
<summary>PodSecurity CHECK kubectl auth can-i k describe quota 279. THE BIGGEST T</summary>

~~~~text
PodSecurity

CHECK
    kubectl auth can-i

    k describe quota

279. THE BIGGEST TIME SAVER IN CKAD
STOP debugging randomly.

USE SAME FLOW EVERY TIME
    k get pods

    k describe pod

    k logs

    k logs --previous

    k get svc

    k get endpoints

280. THE REAL CKAD ADVANTAGE
Passing candidates do NOT necessarily know more Kubernetes.

They simply:

recognize common failure patterns faster

That speed creates:

less panic
less fatigue
more points
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=67)

</details>

### Page 68

<details>
<summary>CKAD Ultimate Survival Patterns — Part 14 The “highest ROI commands” pac</summary>

~~~~text
CKAD Ultimate Survival Patterns — Part 14
The “highest ROI commands” pack
This section is about:

Commands that solve the MOST problems

If you master these reflexively, you massively increase:

speed
confidence
passing probability

281. `k describe` = THE KING COMMAND
The single most valuable command.

WHY?

Because it combines:

status
events
probes
mounts
images
scheduling
restarts

USE CONSTANTLY
   k describe pod

   k describe svc

   k describe deployment

   k describe ingress

HUGE LESSON

Most exam issues become obvious inside:

Events:

282. `k logs --previous` = THE CRASH SOLVER
THE command for:

CrashLoopBackOff
HUGE RULE

If container restarted:
   k logs pod --previous

FIRST.

283. `k get endpoints` = THE SERVICE TRUTH
HUGE RULE

Endpoints reveal real working backends
IF EMPTY

selector mismatch
Pods not Ready
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=68)

</details>

### Page 69

<details>
<summary>namespace issue USE CONSTANTLY k get endpoints 284. `kubectl auth can-i`</summary>

~~~~text
namespace issue

USE CONSTANTLY
   k get endpoints

284. `kubectl auth can-i` = THE RBAC WEAPON
Never guess RBAC.

VERIFY.

EXAMPLE
   kubectl auth can-i list pods --as system:serviceaccount:dev:app

285. `kubectl explain` = THE YAML LIFE SAVER
Do NOT memorize every field.

USE:
   kubectl explain

EXAMPLES
   kubectl explain pod.spec.containers

   kubectl explain pod.spec.volumes

   kubectl explain deployment.spec.strategy

286. `k get pods --show-labels`
Kubernetes routing depends on:

labels

COMMAND
   k get pods --show-labels

287. `nslookup` = THE DNS TEST
TEST
   nslookup kubernetes.default

If DNS fails:

many services appear broken

288. `wget` = THE CONNECTIVITY TEST
TEST SERVICE
   wget -qO- service-name

DNS fail = name resolution issue
timeout = connectivity/policy
refused = targetPort/app

289. `k exec` = THE INSIDE VIEW
EXAMPLES
   k exec pod -- env

   k exec pod -- ls /config

   k exec pod -- nslookup service
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=69)

</details>

### Page 70

<details>
<summary>290. `k get events` Kubernetes tells you: exactly what failed COMMAND k</summary>

~~~~text
290. `k get events`
Kubernetes tells you:

exactly what failed
COMMAND
   k get events --sort-by=.metadata.creationTimestamp

291. `k top`
COMMANDS
   k top pods

   k top nodes

high memory = OOM risk
high CPU = scaling issue

292. `k rollout status`
COMMAND
   k rollout status deployment/web

Quick rollout verification.

293. `k rollout undo`
COMMAND
   k rollout undo deployment/web

Bad deployment update during exam.

294. `k get pvc`
If PVC Pending:

Pod probably also Pending

COMMAND
   k get pvc

295. `k describe pvc`
CHECK
   k describe pvc

no storageclass = provisioning issue
no PV available = matching issue

296. `k get svc`
ALWAYS CHECK
   k get svc

TYPE = access mode
PORT = service port
CLUSTER-IP = internal IP

297. `k get ingress`
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=70)

</details>

### Page 71

<details>
<summary>COMMAND k get ingress Ingress exists but backend broken. ALWAYS ALSO CHE</summary>

~~~~text
COMMAND
   k get ingress

Ingress exists but backend broken.

ALWAYS ALSO CHECK
   k get endpoints

298. `k describe quota`
COMMAND
   k describe quota

ResourceQuota silently blocks workloads.

299. THE UNIVERSAL CKAD TOOLKIT
   k describe

   k logs --previous

   k get endpoints

   kubectl auth can-i

   kubectl explain

   k exec

   nslookup

   wget

   k get events

These solve MOST exam problems.

300. THE BIGGEST CKAD REALIZATION
The exam is not mainly about:

writing Kubernetes YAML

It is mostly about:

fast troubleshooting under pressure
The strongest candidates develop:

automatic debugging reflexes
That is the real superpower behind:

speed
calmness
high score
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=71)

</details>

### Page 72

<details>
<summary>CKAD Ultimate Survival Patterns — Part 15 The “tiny mistakes that destro</summary>

~~~~text
CKAD Ultimate Survival Patterns — Part 15
The “tiny mistakes that destroy points” pack
This section is about:

Small errors with massive consequences
The CKAD LOVES these.

Most failed tasks are caused by:

one-line mistakes
NOT complex Kubernetes theory.

301. WRONG NAMESPACE
One of the BIGGEST point killers.

SYMPTOM
Everything looks correct

but grading fails.
ALWAYS CHECK
   kubectl config current-context

and:
   k get pods -A

HUGE RULE
Correct YAML in wrong namespace:

still = zero points

302. LABEL TYPO
Very common.
EXAMPLE
Pod label:
app: nginx

Service selector:

app: ngnix

RESULT

No endpoints
ALWAYS VERIFY
   k get pods --show-labels

   k get endpoints

303. WRONG targetPort
One of the MOST repeated traps.

EXAMPLE
Service:

targetPort: 8080

Pod:
containerPort: 80

RESULT
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=72)

</details>

### Page 73

<details>
<summary>Connection refused VERIFY k describe svc k describe pod 304. WRONG CONTA</summary>

~~~~text
Connection refused
VERIFY
      k describe svc

      k describe pod

304. WRONG CONTAINER NAME
Huge multi-container trap.

SYMPTOM

Logs empty
or:

wrong container debug
FIX
      k logs pod -c container

ALWAYS CHECK
      k describe pod

305. WRONG CONFIGMAP/SECRET KEY
Very common.
EXAMPLE
Secret contains:

password
Pod expects:
passwd
RESULT
Missing env var.

VERIFY
      k get secret -o yaml

      k exec pod -- env

306. WRONG PATH IN PROBE
EXTREMELY common.

EXAMPLE

Probe:
path: /health

App exposes:
/healthz

RESULT

Readiness/Liveness failure.
CHECK
      k describe pod

LOOK FOR

Probe failed

307. WRONG PORT IN PROBE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=73)

</details>

### Page 74

<details>
<summary>Very common. EXAMPLE App: containerPort: 8080 Probe: port: 80 RESULT Pro</summary>

~~~~text
Very common.

EXAMPLE

App:
containerPort: 8080

Probe:
port: 80

RESULT

Probe fails forever.

308. FORGETTING --previous
Huge exam mistake.

WRONG
   k logs pod

RIGHT
   k logs pod --previous

when restarts exist.

HUGE LESSON
Current container may already be fresh.

309. WRONG VOLUME NAME
Very common.
HUGE RULE
volumes.name
must EXACTLY match:

volumeMounts.name
RESULT
Mount failure.
CHECK
   k describe pod

310. WRONG MOUNT PATH
Very common.

EXAMPLE
App expects:

/etc/config

You mounted:
/config

RESULT
App cannot find files.

311. WRONG RBAC SUBJECT
Very common.

EXAMPLE
Binding references wrong ServiceAccount.

RESULT
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=74)

</details>

### Page 75

<details>
<summary>Forbidden VERIFY kubectl auth can-i 312. FORGETTING RESOURCE REQUESTS Hu</summary>

~~~~text
Forbidden
VERIFY
   kubectl auth can-i

312. FORGETTING RESOURCE REQUESTS
Huge HPA trap.

HUGE RULE

HPA depends on:
CPU requests

WITHOUT REQUESTS
Scaling behaves incorrectly.

313. MISSING DNS IN NETWORKPOLICY
One of the BIGGEST hidden issues.

SYMPTOM
Everything “looks broken.”

REAL ISSUE
DNS blocked.
TEST
   nslookup kubernetes.default

314. WRONG INGRESS HOST
Very common.
HUGE TRAP

Testing without Host header.
CORRECT TEST
   curl -H "Host: app.example.com"

315. WRONG IMAGE TAG
Very common.

EXAMPLE
nginx:lates

instead of:
nginx:latest

RESULT

ImagePullBackOff
CHECK
   k describe pod

316. FORGETTING READINESS
Huge exam pattern.
RESULT

Pod:
Running

but Service fails.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=75)

</details>

### Page 76

<details>
<summary>WHY? Pod not Ready. CHECK k get pods 317. WRONG SELECTOR IN DEPLOYMENT C</summary>

~~~~text
WHY?

Pod not Ready.

CHECK
      k get pods

317. WRONG SELECTOR IN DEPLOYMENT
Common.

RESULT
Deployment cannot manage Pods correctly.

HUGE RULE
Deployment selector MUST match template labels.

VERIFY
      k get deploy -o yaml

318. FORGETTING initialDelaySeconds
Very common.

RESULT
Liveness kills app during startup.
FIX

initialDelaySeconds
or:
startupProbe

319. WAITING TOO LONG TO DEBUG
Massive time killer.
BAD STRATEGY
staring at YAML
BETTER STRATEGY
Immediate:

describe
logs
events
endpoints

320. THE BIGGEST CKAD TRUTH
Most exam failures come from:

small mismatches
NOT advanced Kubernetes complexity.

The strongest candidates build:

automatic mismatch detection
That creates:

speed
accuracy
confidence
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=76)

</details>

### Page 77

<details>
<summary>CKAD Ultimate Survival Patterns — Part 16 The “exam speed hacks” pack Th</summary>

~~~~text
CKAD Ultimate Survival Patterns — Part 16
The “exam speed hacks” pack
This section is about:
How top candidates save enormous amounts of time
Because CKAD is heavily:

speed-dependent

321. NEVER TYPE LONG COMMANDS TWICE
Huge waste of time.
USE HISTORY
      history

or:
      CTRL + R

HUGE BENEFIT

Instant command recall.

322. TAB COMPLETION IS A SUPERPOWER
USE TAB FOR
pod names
namespaces
deployments
HUGE RULE
Typing manually causes:

time loss + mistakes

323. COPY RESOURCE NAMES FROM QUESTION
HUGE TRAP

Typos.
BAD

typing from memory
BETTER
copy/paste exact names

324. USE IMPERATIVE COMMANDS FIRST
FAST EXAMPLES
      k create deployment web --image=nginx

      k expose deployment web --port=80

      k scale deployment web --replicas=3

HUGE LESSON

Imperative commands save:

massive YAML time

325. GENERATE YAML — DON’T START EMPTY
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=77)

</details>

### Page 78

<details>
<summary>EXAMPLE k run nginx --image=nginx --dry-run=client -o yaml &gt; pod.yaml HU</summary>

~~~~text
EXAMPLE
   k run nginx --image=nginx --dry-run=client -o yaml > pod.yaml

HUGE BENEFITS
Avoid:
indentation errors
schema mistakes
apiVersion mistakes

326. EDIT ONLY WHAT MATTERS
BAD STRATEGY
Reading/editing entire YAML.
BETTER STRATEGY

Find ONLY:
resources
volumes
probes
env
labels
HUGE BENEFIT

Less mental overload.

327. USE kubectl explain INSTEAD OF MEMORY
EXAMPLES
   kubectl explain pod.spec

   kubectl explain pod.spec.containers

   kubectl explain pod.spec.volumes

HUGE LESSON
Do not waste brain RAM memorizing everything.

328. USE SHORT DEBUG LOOPS
UNIVERSAL LOOP
   k get pods

   k describe pod

   k logs

   k logs --previous

NETWORK LOOP
   k get svc

   k get endpoints

   nslookup

   wget

HUGE BENEFIT

Predictable debugging.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=78)

</details>

### Page 79

<details>
<summary>329. ALWAYS CHECK EVENTS EARLY HUGE RULE Events often reveal exact failu</summary>

~~~~text
329. ALWAYS CHECK EVENTS EARLY
HUGE RULE

Events often reveal exact failure
COMMAND
   k describe pod

LOOK FOR

Events:

330. USE k get endpoints CONSTANTLY
WHY?
Because endpoints reveal:

actual backend connectivity
HUGE RULE

No endpoints = broken Service routing

331. DEBUG INSIDE THE POD
USE
   k exec -it pod -- sh

TEST INSIDE
env vars
DNS
HTTP
files
HUGE BENEFIT

Real visibility.

332. USE TEMP DEBUG PODS
EXAMPLE
   k run debug --rm -it --image=busybox -- sh

USE FOR
network tests
DNS tests
Service tests

333. TEST CRONJOBS IMMEDIATELY
DO NOT WAIT
for schedule.
TEST DIRECTLY
   kubectl create job --from=cronjob/name test

334. VERIFY AFTER EVERY TASK
HUGE MISTAKE

Creating resources without verification.
ALWAYS VERIFY
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=79)

</details>

### Page 80

<details>
<summary>k get k describe k logs HUGE LESSON Verification = exam points. 335. STO</summary>

~~~~text
   k get

   k describe

   k logs

HUGE LESSON

Verification = exam points.

335. STOP OVER-DEBUGGING
HUGE RULE
If issue obvious:

fix immediately
BAD
30 minutes investigating selector typo.

336. MOVE ON AGGRESSIVELY
HUGE RULE

If stuck:

move on fast
WHY?
One hard task can destroy:

multiple easy tasks

337. USE MENTAL PATTERN MATCHING
EXAMPLES

CrashLoopBackOff → logs --previous
No endpoints → labels/selectors
Pending → PVC/resources
Forbidden → RBAC/quota
404 ingress → host/path
HUGE BENEFIT
Less thinking.

More speed.

338. MINIMIZE CONTEXT SWITCHING
BAD

Jumping randomly:
pods → ingress → RBAC → PVC → logs
BETTER
Stay in one debug flow.
HUGE BENEFIT

Lower ADHD cognitive overload.

339. THE “5-MINUTE RECOVERY” TRICK
IF PANICKING

Do:
1 easy question
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=80)

</details>

### Page 81

<details>
<summary>first. HUGE BENEFIT Restores confidence. 340. THE REAL CKAD EXAM SECRET</summary>

~~~~text
first.
HUGE BENEFIT

Restores confidence.

340. THE REAL CKAD EXAM SECRET
Top candidates are not necessarily:
better Kubernetes engineers

They are better at:
time management
pattern recognition
systematic troubleshooting
That creates:

speed
clarity
high scores
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=81)

</details>

### Page 82

<details>
<summary>CKAD Ultimate Survival Patterns — Part 17 The “killer debugging reflexes</summary>

~~~~text
CKAD Ultimate Survival Patterns — Part 17
The “killer debugging reflexes” pack
This section focuses on:

Instant reactions to common Kubernetes symptoms

The goal:

See symptom → immediately know where to look

This is EXACTLY how fast candidates operate during CKAD.

341. POD = Pending
Instant thought:

scheduler problem
FIRST COMMAND
   k describe pod

LOOK FOR

FailedScheduling
unbound PVC
taints

HUGE RULE

Pending usually NOT app problem.

342. POD = CrashLoopBackOff
Instant reflex:
   k logs pod --previous

HUGE LESSON

Do NOT inspect YAML first.

MOST COMMON ROOT CAUSES

bad startup command
missing env vars
probe failure

343. POD = Running BUT SERVICE FAILS
Instant thought:

readiness or endpoints
CHECK
   k get pods

   k get endpoints

HUGE RULE

Running does NOT mean traffic works.

344. SERVICE EXISTS BUT NO TRAFFIC
Instant reflex:
   k get endpoints

HUGE LESSON
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=82)

</details>

### Page 83

<details>
<summary>Endpoints are the truth. IF EMPTY selector mismatch Pods not Ready 345.</summary>

~~~~text
Endpoints are the truth.

IF EMPTY

selector mismatch
Pods not Ready

345. CONNECTION REFUSED
Instant thought:

targetPort mismatch
CHECK
   k describe svc

   k describe pod

HUGE TRAP

Service port ≠ container port.

346. TIMEOUT
Instant thought:

NetworkPolicy or connectivity
TEST
   wget

   nslookup

HUGE DIFFERENCE

timeout → connectivity
refused → app/port
DNS fail → resolution

347. FORBIDDEN
Instant thought:

RBAC
ResourceQuota
PodSecurity

CHECK
   kubectl auth can-i

   k describe quota

348. IMAGEPULLBACKOFF
Instant thought:

image typo or auth
CHECK
   k describe pod

LOOK FOR

ErrImagePull

MOST COMMON ROOT CAUSES

typo
wrong tag
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=83)

</details>

### Page 84

<details>
<summary>private registry auth 349. OOMKILLED Instant thought: memory limit too l</summary>

~~~~text
private registry auth

349. OOMKILLED
Instant thought:

memory limit too low
FIX
   limits.memory

HUGE RULE

OOMKilled almost always:

resource issue

350. PROBE FAILED
Instant thought:

wrong path/port/timing
CHECK
   k describe pod

MOST COMMON ROOT CAUSES

wrong path
wrong port
startup too slow

351. NO ENDPOINTS
Instant thought:

labels/selectors
CHECK
   k get pods --show-labels

   k describe svc

HUGE RULE

Selectors must match EXACTLY.

352. DNS FAILS
Instant thought:

NetworkPolicy or CoreDNS

TEST
   nslookup kubernetes.default

HUGE TRAP

Blocking DNS egress.

353. PVC = Pending
Instant thought:

storage provisioning issue
CHECK
   k describe pvc

MOST COMMON ROOT CAUSES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=84)

</details>

### Page 85

<details>
<summary>no StorageClass no PV wrong accessMode 354. INIT:0/1 Instant thought: In</summary>

~~~~text
no StorageClass
no PV
wrong accessMode

354. INIT:0/1
Instant thought:

InitContainer failing

HUGE RULE

Main app NEVER starts until init succeeds.

CHECK
   k describe pod

355. INGRESS = 404
Instant thought:

host/path mismatch
TEST
   curl -H "Host: app.example.com"

HUGE TRAP

Testing without Host header.

356. INGRESS = 502/503
Instant thought:

backend Service issue
CHECK
   k get endpoints

HUGE LESSON

Ingress often NOT the real problem.

357. NETWORKPOLICY NOT WORKING
Instant thought:

labels or DNS

CHECK
   k describe netpol

   k get pods --show-labels

HUGE TRAP

Policy selector matches nothing.

358. HPA NOT SCALING
Instant thought:

missing metrics or CPU requests
CHECK
   k top pods

HUGE RULE

HPA depends on metrics-server + requests.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=85)

</details>

### Page 86

<details>
<summary>359. MULTI-CONTAINER POD CONFUSION Instant thought: wrong container logs</summary>

~~~~text
359. MULTI-CONTAINER POD CONFUSION
Instant thought:

wrong container logs

FIX
   k logs pod -c container

360. THE BIGGEST CKAD REALIZATION
The exam repeats:

same debugging patterns endlessly

Elite candidates develop:

automatic reflex diagnosis
instead of:

slow analytical debugging

That reflex speed creates:

less panic
less fatigue
higher score
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=86)

</details>

### Page 87

<details>
<summary>CKAD Ultimate Survival Patterns — Part 18 The “hidden exam traps” pack T</summary>

~~~~text
CKAD Ultimate Survival Patterns — Part 18
The “hidden exam traps” pack
These are the traps that:

look innocent

but destroy:

time
focus
points

Elite candidates learn to detect them instantly.

361. THE “RUNNING POD” TRAP
WRONG ASSUMPTION

Pod Running = app healthy

ALWAYS CHECK
   k get pods

IMPORTANT COLUMN

READY

NOT just STATUS.

HUGE LESSON

A Pod can be:

Running but failing readiness

362. THE “SERVICE EXISTS” TRAP
WRONG ASSUMPTION

Service exists = traffic works

ALWAYS CHECK
   k get endpoints

HUGE RULE

Endpoints determine real routing

363. THE “INGRESS IS BROKEN” TRAP
REALITY

Most Ingress issues are actually:

Service/backend issues
ALWAYS DEBUG IN THIS ORDER

Ingress
→ Service
→ Endpoints
→ Pods

364. THE “YAML LOOKS GOOD” TRAP
YAML can LOOK correct while:

wrong namespace
wrong labels
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=87)

</details>

### Page 88

<details>
<summary>wrong ports HUGE RULE Never trust YAML visually. VERIFY behavior. 365. T</summary>

~~~~text
wrong ports

HUGE RULE

Never trust YAML visually.
VERIFY behavior.

365. THE “NO LOGS” TRAP
WRONG COMMAND
   k logs pod

CORRECT FOR RESTARTS
   k logs pod --previous

HUGE LESSON

Crash cause often exists ONLY there.

366. THE “PORT CONFUSION” TRAP
THERE ARE MULTIPLE PORTS

containerPort
targetPort
port
nodePort

HUGE TRAP

Mixing them.

367. THE “LABEL MISMATCH” TRAP
HUGE RULE

Selectors must match EXACTLY.
DEBUG
   k get pods --show-labels

   k describe svc

368. THE “DNS VS NETWORK” TRAP
HUGE DIFFERENCE

DNS fail → name resolution
timeout → connectivity
refused → app/port

TEST
   nslookup

   wget

369. THE “FORBIDDEN” TRAP
CANDIDATES OFTEN THINK

RBAC only
BUT ALSO POSSIBLE

ResourceQuota
PodSecurity
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=88)

</details>

### Page 89

<details>
<summary>LimitRange CHECK kubectl auth can-i k describe quota 370. THE “PROBE KIL</summary>

~~~~text
LimitRange

CHECK
      kubectl auth can-i

      k describe quota

370. THE “PROBE KILLS HEALTHY APP” TRAP
ROOT ISSUE

App startup slower than probe timing.

FIX

initialDelaySeconds

or:

startupProbe

371. THE “MULTI-CONTAINER CONFUSION” TRAP
HUGE ISSUE

Wrong container inspected.

ALWAYS CHECK
      k describe pod

USE
      k logs pod -c container

372. THE “PVC BLOCKS EVERYTHING” TRAP
HUGE RULE

Pod may look broken…

but real issue is:

PVC Pending

CHECK
      k get pvc

373. THE “NETWORKPOLICY BLOCKS DNS” TRAP
RESULT

Everything appears broken:

Services
Ingress
external calls

REAL ISSUE

DNS blocked.
TEST
      nslookup kubernetes.default

374. THE “HPA DOES NOTHING” TRAP
BIGGEST ROOT CAUSE

Missing CPU requests.
HUGE RULE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=89)

</details>

### Page 90

<details>
<summary>HPA calculates scaling from: requests.cpu 375. THE “WRONG CONTEXT” TRAP</summary>

~~~~text
HPA calculates scaling from:

requests.cpu

375. THE “WRONG CONTEXT” TRAP
Disaster-level mistake.

HUGE RULE

Always verify:
   kubectl config current-context

WRONG CONTEXT =

zero points
even with perfect YAML.

376. THE “WAITING TOO LONG” TRAP
HUGE RULE

If stuck:

move on aggressively
WHY?

One hard task can cost:

multiple easy tasks

377. THE “TOO MUCH YAML” TRAP
BAD

Writing huge manifests manually.

BETTER

Generate:
   --dry-run=client -o yaml

then edit ONLY relevant parts.

378. THE “MEMORIZATION” TRAP
WEAK CANDIDATES

memorize endlessly

STRONG CANDIDATES

Use:
   kubectl explain

HUGE BENEFIT

Less cognitive overload.

379. THE “RANDOM DEBUGGING” TRAP
BAD

jumping randomly everywhere

ELITE STRATEGY

Use repeatable loops.

EXAMPLE
   k get pods
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=90)

</details>

### Page 91

<details>
<summary>k describe pod k logs k logs --previous 380. THE BIGGEST HIDDEN CKAD SEC</summary>

~~~~text
   k describe pod

   k logs

   k logs --previous

380. THE BIGGEST HIDDEN CKAD SECRET
The exam is heavily designed around:

pattern repetition
Candidates who pass comfortably develop:

instant recognition reflexes
instead of:

slow trial-and-error debugging

That creates:

speed
clarity
high scores
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=91)

</details>

### Page 92

<details>
<summary>CKAD Ultimate Survival Patterns — Part 19 The “YAML patterns you should</summary>

~~~~text
CKAD Ultimate Survival Patterns — Part 19
The “YAML patterns you should recognize instantly” pack
This section is about:

Recognizing Kubernetes YAML visually in seconds

Top CKAD candidates stop “reading YAML.”

Instead they:

recognize patterns instantly
This massively reduces:

mental fatigue

381. THE “ENV VARIABLE” PATTERN
   env:

- name:
value:

CONFIGMAP VERSION
   env:

- name: DB_HOST
     valueFrom:

          configMapKeyRef:

name: app-config
key: host

SECRET VERSION
   env:

- name: PASSWORD
     valueFrom:

          secretKeyRef:

name: db-secret
key: password

HUGE EXAM TRAPS

wrong key
wrong secret name
typo in env name

382. THE “envFrom” PATTERN
   envFrom:

- configMapRef:
name: app-config

HUGE DIFFERENCE

env → one variable
envFrom → all variables

HUGE TRAP

Mixing them.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=92)

</details>

### Page 93

<details>
<summary>383. THE “CONFIGMAP VOLUME” PATTERN volumes: - name: config configMap: n</summary>

~~~~text
383. THE “CONFIGMAP VOLUME” PATTERN
      volumes:

- name: config
        configMap:

name: app-config
      volumeMounts:

- name: config
mountPath: /etc/config

HUGE RULE

Names MUST match EXACTLY.

384. THE “SECRET VOLUME” PATTERN
      volumes:

- name: secret-volume
        secret:

secretName: my-secret

HUGE TRAP

name:
vs:
secretName:

385. THE “READINESS PROBE” PATTERN
      readinessProbe:

httpGet:
path: /health
port: 8080

HUGE RULE

Readiness controls:

traffic
HUGE TRAPS

wrong path
wrong port

386. THE “LIVENESS PROBE” PATTERN
      livenessProbe:

httpGet:
path: /healthz
port: 8080

HUGE RULE

Liveness controls:

restart
HUGE TRAP

Probe too aggressive.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=93)

</details>

### Page 94

<details>
<summary>387. THE “RESOURCE LIMITS” PATTERN resources: requests: cpu: &quot;100m&quot; memo</summary>

~~~~text
387. THE “RESOURCE LIMITS” PATTERN
   resources:

        requests:

cpu: "100m"
memory: "128Mi"
        limits:

cpu: "500m"
memory: "512Mi"

HUGE LESSON

requests → guaranteed
limits → maximum

HUGE TRAPS

Pending → requests too high
OOMKilled → limits too low

388. THE “SECURITYCONTEXT” PATTERN
   securityContext:

runAsNonRoot: true
runAsUser: 1000

HUGE RULE

SecurityContext often fixes:

PodSecurity restrictions

389. THE “CAPABILITIES DROP” PATTERN
   securityContext:

capabilities:
drop:
- ALL

HUGE TRAP

Indentation mistakes.

390. THE “PVC MOUNT” PATTERN
   volumes:

- name: data
        persistentVolumeClaim:

claimName: my-pvc
   volumeMounts:

- name: data
mountPath: /data

HUGE RULE

PVC name must exist FIRST.

391. THE “INITCONTAINER” PATTERN
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=94)

</details>

### Page 95

<details>
<summary>initContainers: - name: init image: busybox HUGE RULE InitContainer runs</summary>

~~~~text
   initContainers:

- name: init
image: busybox

HUGE RULE

InitContainer runs BEFORE app containers.

HUGE SYMPTOM

Init:0/1

392. THE “MULTI-CONTAINER POD” PATTERN
   containers:

- name: app
- name: sidecar

HUGE TRAP

Wrong container logs.

USE
   k logs pod -c sidecar

393. THE “NODESELECTOR” PATTERN
   nodeSelector:

disk: ssd

HUGE TRAP

No matching node labels.

RESULT

Pending

394. THE “TOLERATIONS” PATTERN
   tolerations:

- key: "special"
operator: "Exists"

HUGE RULE

Tolerations allow scheduling onto tainted nodes.

395. THE “NETWORKPOLICY” PATTERN
   podSelector:

matchLabels:

HUGE RULE

Policies are label-driven.

HUGE TRAP

Selector matches nothing.

396. THE “SERVICE SELECTOR” PATTERN
   selector:

app: nginx

HUGE RULE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=95)

</details>

### Page 96

<details>
<summary>Must EXACTLY match Pod labels. 397. THE “INGRESS RULE” PATTERN rules: -</summary>

~~~~text
Must EXACTLY match Pod labels.

397. THE “INGRESS RULE” PATTERN
   rules:

- host: app.example.com

HUGE TRAP

Testing without Host header.

TEST
   curl -H "Host: app.example.com"

398. THE “HPA” PATTERN
   metrics:

- type: Resource

HUGE RULE

HPA depends on:

CPU requests + metrics-server

399. THE “ROLE/RBAC” PATTERN
   subjects:

- kind: ServiceAccount

HUGE TRAP

Wrong namespace in binding.

400. THE BIGGEST YAML CKAD SECRET
Strong candidates stop:

reading YAML line-by-line

Instead they recognize:

visual Kubernetes patterns
That dramatically improves:

speed
focus
accuracy
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=96)

</details>

### Page 97

<details>
<summary>CKAD Ultimate Survival Patterns — Part 20 The “fastest troubleshooting f</summary>

~~~~text
        CKAD Ultimate Survival Patterns — Part 20
The “fastest troubleshooting flows” pack

CKAD Ultimate Survival Patterns — Part 20

The “fastest troubleshooting flows” pack

This section is about:

Exact sequences of commands

that elite candidates use repeatedly during the exam.

The goal:

Never debug randomly

You want:

automatic flows

401. UNIVERSAL POD DEBUG FLOW

Use this for:

CrashLoopBackOff
Error

Pending

Running but broken

FLOW

k get pods

k describe pod <pod>

k logs <pod>

k logs <pod> --previous

WHY THIS WORKS

            Command                                     Purpose
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=97)

</details>

### Page 98

<details>
<summary>get quick status describe events/probes logs current app previous crash</summary>

~~~~text
            get                 quick status

            describe            events/probes

            logs                current app

            previous            crash root cause

402. SERVICE DEBUG FLOW

Use when:

Service unreachable

FLOW

k get svc

k get endpoints

k get pods --show-labels

k describe svc

HUGE RULE

Endpoints are the truth

IF NO ENDPOINTS

Usually:

            Cause               Frequency

            selector mismatch   VERY HIGH

            Pods not Ready      HIGH

403. NETWORK DEBUG FLOW

Use when:

timeouts

DNS failures

connectivity issues
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=98)

</details>

### Page 99

<details>
<summary>FLOW nslookup service wget service k get endpoints k describe netpol HUG</summary>

~~~~text
FLOW

nslookup service

wget service

k get endpoints

k describe netpol

HUGE DIFFERENCE

            Symptom        Meaning

            DNS fail       resolution

            timeout        connectivity

            refused        app/port

404. RBAC DEBUG FLOW

Use when:

Forbidden

appears.

FLOW

kubectl auth can-i

k describe role

k describe rolebinding

HUGE RULE

Never guess permissions.

VERIFY them.

405. PVC DEBUG FLOW

Use when:

Pod Pending with storage
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=99)

</details>

### Page 100

<details>
<summary>FLOW k get pvc k describe pvc k get pv HUGE LESSON PVC issues often bloc</summary>

~~~~text
FLOW

k get pvc

k describe pvc

k get pv

HUGE LESSON

PVC issues often block Pod scheduling.

406. PROBE DEBUG FLOW

Use when:

Pod Running but unhealthy

FLOW

k describe pod

k logs pod

wget localhost:port/path

CHECK

            Thing                        Why

            path                         typo

            port                         mismatch

            timing                       startup too slow

407. INGRESS DEBUG FLOW

Use when:

404

502

503
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=100)

</details>

### Page 101

<details>
<summary>FLOW k describe ingress k get svc k get endpoints curl -H &quot;Host: app.exa</summary>

~~~~text
FLOW

k describe ingress

k get svc

k get endpoints

curl -H "Host: app.example.com"

HUGE RULE

Most Ingress issues are actually:

backend issues

408. NETWORKPOLICY DEBUG FLOW

Use when:

traffic unexpectedly blocked

FLOW

k describe netpol

k get pods --show-labels

nslookup kubernetes.default

wget service

HUGE HIDDEN TRAP

DNS blocked.

409. MULTI-CONTAINER DEBUG FLOW

Use when:

sidecars

multiple containers

FLOW
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=101)

</details>

### Page 102

<details>
<summary>k describe pod k logs pod -c app k logs pod -c sidecar HUGE TRAP Wrong c</summary>

~~~~text
k describe pod

k logs pod -c app

k logs pod -c sidecar

HUGE TRAP

Wrong container logs.

410. INITCONTAINER DEBUG FLOW

Use when:

Init:0/1

FLOW

k describe pod

k logs pod -c init-container

HUGE RULE

Main app waits for init success.

411. IMAGEPULL DEBUG FLOW

Use when:

ImagePullBackOff

ErrImagePull

FLOW

k describe pod

LOOK FOR

            Cause                  Frequency
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=102)

</details>

### Page 103

<details>
<summary>image typo VERY HIGH wrong tag HIGH auth issue MEDIUM 412. OOM DEBUG FLO</summary>

~~~~text
            image typo          VERY HIGH

            wrong tag           HIGH

            auth issue          MEDIUM

412. OOM DEBUG FLOW

Use when:

OOMKilled

FLOW

k describe pod

k top pod

HUGE FIX

limits.memory

413. HPA DEBUG FLOW

Use when:

autoscaling not working

FLOW

k top pods

k describe hpa

HUGE RULE

HPA needs:

metrics-server + CPU requests

414. DEPLOYMENT DEBUG FLOW
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=103)

</details>

### Page 104

<details>
<summary>Use when rollout broken. FLOW k rollout status deployment/app k describe</summary>

~~~~text
Use when rollout broken.

FLOW

k rollout status deployment/app

k describe deployment app

k get rs

HUGE RULE

ReplicaSets reveal rollout history.

415. CRONJOB DEBUG FLOW

Use when scheduled jobs fail.

HUGE TIME SAVER

DO NOT WAIT FOR CRON.

FLOW

kubectl create job \

--from=cronjob/app test

THEN

k logs job/test

416. CONFIGMAP/SECRET DEBUG FLOW

Use when app config missing.

FLOW
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=104)

</details>

### Page 105

<details>
<summary>k get cm k get secret k exec pod -- env k exec pod -- ls HUGE RULE Alway</summary>

~~~~text
k get cm

k get secret

k exec pod -- env

k exec pod -- ls

HUGE RULE

Always verify INSIDE Pod.

417. NODE/SCHEDULING DEBUG FLOW

Use when Pods stay Pending.

FLOW

k describe pod

k describe node

LOOK FOR

           Issue                           Meaning

           taints                          blocked scheduling

           resources                       insufficient CPU/memory

           nodeSelector                    no matching node

418. THE “DESCRIBE FIRST” STRATEGY

One of the strongest habits.

WHY?

Because:

describe combines many debugging signals

HUGE BENEFIT
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=105)

</details>

### Page 106

<details>
<summary>Less random investigation. 419. THE “VERIFY IMMEDIATELY” STRATEGY After</summary>

~~~~text
Less random investigation.

419. THE “VERIFY IMMEDIATELY” STRATEGY

After every task:

k get

k describe

k logs

HUGE RULE

Verification = points.

420. THE BIGGEST CKAD TROUBLESHOOTING SECRET

Elite candidates stop “thinking from scratch.”

Instead they use:

repeatable troubleshooting flows

That dramatically improves:

speed

confidence

mental clarity

passing probability
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=106)

</details>

### Page 107

<details>
<summary>CKAD Ultimate Survival Patterns — Part 21 The “most dangerous time-wasti</summary>

~~~~text
          CKAD Ultimate Survival Patterns — Part 21

The “most dangerous time-wasting behaviors” pack

This section is about:

What destroys candidates during the exam

Not because Kubernetes is impossible…

but because:

time disappears silently

421. READING TOO MUCH YAML

One of the BIGGEST time killers.

BAD STRATEGY

Read every line

Analyze everything

ELITE STRATEGY

Find ONLY:

labels

ports

env

probes

resources

volumes

HUGE BENEFIT

Lower cognitive overload.

422. WRITING YAML FROM SCRATCH

Huge mistake.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=107)

</details>

### Page 108

<details>
<summary>BAD starting with empty file BETTER k run nginx --image=nginx --dry-run=</summary>

~~~~text
BAD

starting with empty file

BETTER

k run nginx --image=nginx --dry-run=client -o yaml

HUGE BENEFITS

Avoid:

schema mistakes

indentation issues

apiVersion mistakes

423. RANDOM DEBUGGING

Very common.

BAD FLOW

logs → ingress → PVC → RBAC → pod → service

Random chaos.

BETTER

Use repeatable flows.

EXAMPLE

k get pods

k describe pod

k logs

k logs --previous

424. IGNORING EVENTS

Massive mistake.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=108)

</details>

### Page 109

<details>
<summary>HUGE RULE Events often reveal: exact root cause ALWAYS CHECK k describe</summary>

~~~~text
HUGE RULE

Events often reveal:

exact root cause

ALWAYS CHECK

k describe pod

LOOK FOR

Events:

425. DEBUGGING WITHOUT `--previous`

One of the MOST common mistakes.

WRONG

k logs pod

RIGHT

k logs pod --previous

when Pod restarted.

HUGE LESSON

Crash info may already be gone.

426. TRUSTING “RUNNING”

Very dangerous trap.

HUGE RULE

Running ≠ healthy
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=109)

</details>

### Page 110

<details>
<summary>ALWAYS CHECK READY COMMAND k get pods 427. FORGETTING ENDPOINTS One of t</summary>

~~~~text
ALWAYS CHECK

READY

COMMAND

k get pods

427. FORGETTING ENDPOINTS

One of the strongest exam habits.

HUGE RULE

No endpoints = Service broken

ALWAYS CHECK

k get endpoints

428. OVER-DEBUGGING OBVIOUS ISSUES

Massive time killer.

EXAMPLE

30 minutes debugging:

selector typo

HUGE LESSON

Most exam issues are:

small mismatches

429. WAITING TOO LONG ON ONE QUESTION

Huge score killer.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=110)

</details>

### Page 111

<details>
<summary>HUGE RULE If stuck: move on WHY? One hard task can destroy: multiple eas</summary>

~~~~text
HUGE RULE

If stuck:

move on

WHY?

One hard task can destroy:

multiple easy tasks

430. NOT VERIFYING AFTER FIXES

Very common.

HUGE RULE

Never assume fix worked.

ALWAYS VERIFY

k get

k describe

k logs

431. MANUAL TYPING EVERYWHERE

Hidden time loss.

USE
            Technique            Benefit

            TAB                  speed

            copy/paste           accuracy

            aliases              faster commands

HUGE LESSON

Typos cost massive time.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=111)

</details>

### Page 112

<details>
<summary>432. NOT USING IMPERATIVE COMMANDS Very common beginner mistake. HUGE SP</summary>

~~~~text
432. NOT USING IMPERATIVE COMMANDS

Very common beginner mistake.

HUGE SPEED ADVANTAGE

k create deployment

k expose

k scale

k set image

HUGE BENEFIT

Less YAML writing.

433. MEMORIZING EVERYTHING

Massive mental overload trap.

ELITE STRATEGY

Use:

kubectl explain

HUGE BENEFIT

Less memory pressure.

434. JUMPING BETWEEN CONTEXTS MENTALLY

Huge ADHD overload source.

BAD

networking → RBAC → storage → ingress

rapidly.

BETTER
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=112)

</details>

### Page 113

<details>
<summary>Stay inside ONE debug flow. 435. PANIC DEBUGGING Very dangerous. SYMPTOM</summary>

~~~~text
Stay inside ONE debug flow.

435. PANIC DEBUGGING

Very dangerous.

SYMPTOMS

typing randomly

forgetting commands

changing many things at once

ELITE STRATEGY

Slow down for:

30 seconds

then restart systematic flow.

436. CHANGING TOO MANY VARIABLES

Huge mistake.

BAD

Modify:

ports

labels

resources

probes

env

all together.

BETTER

Change ONE thing.

Verify.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=113)

</details>

### Page 114

<details>
<summary>437. NOT TESTING INSIDE THE POD Very common. HUGE BENEFIT Real visibilit</summary>

~~~~text
437. NOT TESTING INSIDE THE POD

Very common.

HUGE BENEFIT

Real visibility.

USE

k exec -it pod -- sh

TEST
          Thing                              Command

          DNS                                nslookup

          HTTP                               wget

          env                                env

          files                              ls/cat

438. NOT USING TEMP DEBUG PODS

Huge missed opportunity.

USE

k run debug --rm -it --image=busybox -- sh

PERFECT FOR

network testing

DNS testing

service testing

439. FORGETTING THE EXAM IS PATTERN-BASED

Critical insight.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=114)

</details>

### Page 115

<details>
<summary>HUGE REALITY CKAD repeats: same failure patterns constantly EXAMPLES Sym</summary>

~~~~text
HUGE REALITY

CKAD repeats:

same failure patterns constantly

EXAMPLES
        Symptom                                 Likely issue

        No endpoints                            selector

        CrashLoopBackOff                        logs

        Pending                                 PVC/resources

        Forbidden                               RBAC/quota

        404 ingress                             host/path

440. THE BIGGEST CKAD TIME SECRET

The strongest candidates are NOT necessarily:

the best Kubernetes experts

They are the candidates who:

waste the least time

That creates:

speed

calmness

high score
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=115)

</details>

### Page 116

<details>
<summary>CKAD Ultimate Survival Patterns — Part 22 The “kubectl reflexes” pack Th</summary>

~~~~text
         CKAD Ultimate Survival Patterns — Part 22

The “kubectl reflexes” pack

This section is about:

Commands you should almost run automatically

during the exam.

The goal is:

muscle memory

because CKAD speed comes from:

automatic command reflexes

441. SEE POD STATUS FAST

One of the MOST repeated commands.

COMMAND

k get pods

INSTANT INFORMATION
         Column                                Meaning

         STATUS                                lifecycle

         READY                                 health

         RESTARTS                              crash history

HUGE RULE

READY matters more than STATUS

442. SEE MORE DETAILS FAST

COMMAND

k get pods -o wide
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=116)

</details>

### Page 117

<details>
<summary>HUGE BENEFITS See: node IP scheduling VERY USEFUL FOR network debugging</summary>

~~~~text
HUGE BENEFITS

See:

node

IP

scheduling

VERY USEFUL FOR

network debugging

443. SEE LABELS FAST

Very important.

COMMAND

k get pods --show-labels

HUGE USE CASES
        Topic               Why

        Services            selectors

        NetworkPolicies     pod matching

        Deployments         labels

444. DESCRIBE EVERYTHING

The king debugging habit.

COMMANDS

k describe pod

k describe svc

k describe ingress

HUGE RULE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=117)

</details>

### Page 118

<details>
<summary>Events often reveal: exact root cause 445. LOGS FIRST Very important ref</summary>

~~~~text
Events often reveal:

exact root cause

445. LOGS FIRST

Very important reflex.

COMMAND

k logs pod

IF RESTARTS EXIST

Immediately:

k logs pod --previous

HUGE LESSON

Crash info may only exist there.

446. CHECK ENDPOINTS AUTOMATICALLY

Strongest networking reflex.

COMMAND

k get endpoints

HUGE RULE

No endpoints = broken Service routing

447. EXEC INTO POD AUTOMATICALLY

Very important.

COMMAND

k exec -it pod -- sh
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=118)

</details>

### Page 119

<details>
<summary>USE FOR Test Command env vars env DNS nslookup HTTP wget files ls/cat 44</summary>

~~~~text
USE FOR
        Test                      Command

        env vars                  env

        DNS                       nslookup

        HTTP                      wget

        files                     ls/cat

448. TEST DNS AUTOMATICALLY

Very powerful habit.

COMMAND

nslookup kubernetes.default

HUGE RULE

DNS failure breaks MANY things.

449. TEST CONNECTIVITY AUTOMATICALLY

Very important.

COMMAND

wget -qO- service-name

HUGE DIFFERENCE
        Result                    Meaning

        timeout                   connectivity

        refused                   app/port

        DNS fail                  resolution

450. VERIFY RBAC AUTOMATICALLY
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=119)

</details>

### Page 120

<details>
<summary>Very important. COMMAND kubectl auth can-i EXAMPLE kubectl auth can-i ge</summary>

~~~~text
Very important.

COMMAND

kubectl auth can-i

EXAMPLE

kubectl auth can-i get pods --as system:serviceaccount:dev:app

HUGE BENEFIT

Immediate permission verification.

451. GENERATE YAML AUTOMATICALLY

Massive exam speed advantage.

COMMAND

k run nginx --image=nginx --dry-run=client -o yaml

HUGE BENEFITS

Avoid:

schema errors

indentation issues

apiVersion mistakes

452. USE `kubectl explain` AUTOMATICALLY

Very important.

COMMANDS

kubectl explain pod.spec

kubectl explain pod.spec.volumes

kubectl explain pod.spec.containers
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=120)

</details>

### Page 121

<details>
<summary>HUGE BENEFIT Less memorization pressure. 453. CHECK EVENTS AUTOMATICALLY</summary>

~~~~text
HUGE BENEFIT

Less memorization pressure.

453. CHECK EVENTS AUTOMATICALLY

Very underrated reflex.

COMMAND

k get events --sort-by=.metadata.creationTimestamp

GREAT FOR
         Issue                                       Example

         scheduling                                  insufficient CPU

         image pull                                  auth issue

         probes                                      failures

454. CHECK PVC FAST

Very important.

COMMANDS

k get pvc

k describe pvc

HUGE RULE

PVC Pending often blocks Pods.

455. CHECK DEPLOYMENT FAST

Very useful.

COMMANDS

k rollout status deployment/app
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=121)

</details>

### Page 122

<details>
<summary>k get rs HUGE BENEFIT Fast rollout visibility. 456. TEST CRONJOBS FAST H</summary>

~~~~text
k get rs

HUGE BENEFIT

Fast rollout visibility.

456. TEST CRONJOBS FAST

Huge time saver.

COMMAND

kubectl create job --from=cronjob/app test

HUGE RULE

Never wait for schedule.

457. CREATE DEBUG POD FAST

Very important networking tool.

COMMAND

k run debug --rm -it --image=busybox -- sh

PERFECT FOR

DNS tests

network tests

Service tests

458. SWITCH CONTEXT FAST

Critical exam reflex.

COMMANDS

kubectl config current-context
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=122)

</details>

### Page 123

<details>
<summary>kubectl config use-context HUGE RULE Wrong context: zero points 459. VER</summary>

~~~~text
kubectl config use-context

HUGE RULE

Wrong context:

zero points

459. VERIFY AFTER EVERY TASK

Strongest exam habit.

MINIMUM CHECKS

k get

k describe

k logs

HUGE LESSON

Verification creates points.

460. THE BIGGEST CKAD COMMAND SECRET

Top candidates do NOT constantly think:

“What command should I use?”

Instead they build:

automatic kubectl reflexes

That creates:

speed

focus

lower stress

high performance
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=123)

</details>

### Page 124

<details>
<summary>CKAD Ultimate Survival Patterns — Part 23 The “what the grader REALLY ch</summary>

~~~~text
         CKAD Ultimate Survival Patterns — Part 23

The “what the grader REALLY checks” pack

This section is about:

How CKAD tasks are actually evaluated

This changes how you should think during the exam.

461. THE GRADER DOES NOT CARE ABOUT BEAUTIFUL YAML

Huge mindset shift.

The grader mainly checks:

Does it work?

NOT:

Did you write elegant manifests?

HUGE LESSON

Fast + functional beats:

perfect but unfinished

462. THE GRADER CHECKS RESOURCE EXISTENCE
Very important.

EXAMPLES
       Resource                                      Checked

       Pod                                           exists/running

       Service                                       exists/routes

       ConfigMap                                     exists

       Secret                                        exists

       PVC                                           bound

HUGE RULE

If resource missing:

zero points
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=124)

</details>

### Page 125

<details>
<summary>463. THE GRADER CHECKS NAMES EXACTLY Massive exam trap. HUGE RULE Names</summary>

~~~~text
463. THE GRADER CHECKS NAMES EXACTLY

Massive exam trap.

HUGE RULE

Names must match:

EXACTLY

EXAMPLE

Required:

web-pod

You create:

webpod

RESULT

wrong answer

HUGE STRATEGY

Copy names directly from question.

464. THE GRADER CHECKS NAMESPACE

Very important.

HUGE RULE

Correct resource in wrong namespace:

still fails grading

ALWAYS VERIFY
kubectl config current-context

and:
k get pods -A

465. THE GRADER CHECKS FUNCTIONALITY

Not only creation.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=125)

</details>

### Page 126

<details>
<summary>EXAMPLES Task What grader checks Task What grader checks Service traffic</summary>

~~~~text
EXAMPLES
         Task                     What grader checks

         Task                     What grader checks

         Service                  traffic works

         Probe                    health behaves correctly

         RBAC                     permissions work

         NetworkPolicy            traffic blocked/allowed

HUGE LESSON

Always TEST behavior.

466. THE GRADER CHECKS LABEL MATCHING

Very common hidden issue.

EXAMPLE

Service selector:

app: nginx

Pod labels:

app: web

RESULT
No endpoints.

HUGE RULE

Selectors must match EXACTLY.

467. THE GRADER CHECKS PORT CONNECTIVITY

Very common.

HUGE TRAP

Wrong:

targetPort

RESULT
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=126)

</details>

### Page 127

<details>
<summary>Service exists… but traffic fails. ALWAYS VERIFY k get endpoints 468. TH</summary>

~~~~text
Service exists…

but traffic fails.

ALWAYS VERIFY
k get endpoints

468. THE GRADER CHECKS PROBES

Very important.

HUGE LESSON

Pod can be:

Running but failing probes

RESULT

Service traffic broken.

CHECK
k describe pod

469. THE GRADER CHECKS RBAC FUNCTIONALLY

Very important.

HUGE RULE

Creating Role is NOT enough.

Permissions must actually work.

VERIFY
kubectl auth can-i

470. THE GRADER CHECKS NETWORKPOLICY BEHAVIOR

Very important.

HUGE LESSON

Policy existence alone is insufficient.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=127)

</details>

### Page 128

<details>
<summary>Traffic behavior matters. VERIFY wget nslookup 471. THE GRADER CHECKS PV</summary>

~~~~text
Traffic behavior matters.

VERIFY
wget
nslookup

471. THE GRADER CHECKS PVC BINDING

Very common.

HUGE RULE

PVC must be:

Bound

NOT:

Pending

VERIFY
k get pvc

472. THE GRADER CHECKS CONTAINER IMAGE

Very common trap.

HUGE RULE

Wrong image tag:

fails grading

VERIFY
k describe pod

473. THE GRADER CHECKS ENV VARIABLES

Very common.

HUGE TRAPS
        Issue                        Frequency

        wrong key                    HIGH
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=128)

</details>

### Page 129

<details>
<summary>wrong Secret HIGH typo HIGH VERIFY INSIDE POD k exec pod -- env 474. THE</summary>

~~~~text
       wrong Secret                                 HIGH

       typo                                         HIGH

VERIFY INSIDE POD
k exec pod -- env

474. THE GRADER CHECKS MOUNTED FILES

Very important.

HUGE RULE

Mount existence matters.

VERIFY
k exec pod -- ls
k exec pod -- cat

475. THE GRADER CHECKS ROLLING UPDATES

Deployment behavior matters.

VERIFY
k rollout status deployment/app

HUGE LESSON

Deployment object existing alone is insufficient.

476. THE GRADER CHECKS MULTI-CONTAINER FUNCTIONALITY

Very common.

HUGE TRAPS
       Trap                                         Frequency

       sidecar not running                          HIGH

       wrong shared volume                          HIGH

VERIFY
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=129)

</details>

### Page 130

<details>
<summary>k describe pod k logs -c 477. THE GRADER CHECKS DNS/NETWORKING Especiall</summary>

~~~~text
k describe pod
k logs -c

477. THE GRADER CHECKS DNS/NETWORKING

Especially with:

Services
Ingress
NetworkPolicy

VERIFY
nslookup
wget
curl

478. THE GRADER CHECKS WHAT QUESTION ASKED

Huge psychological trap.

BAD STRATEGY

Over-engineering.

EXAMPLE

Question asks:

Create Pod

Candidate creates:

Deployment + Service + Ingress

HUGE LESSON

Do ONLY what asked.

479. THE GRADER REWARDS VERIFICATION

The best candidates constantly verify:

resource
behavior
connectivity
permissions
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=130)

</details>
