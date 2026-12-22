[← Study index](README.md) · [Exercises](practice.md)

# Full study archive

[All sections](source-00.md) · Pages 391–455

### Page 391

<details>
<summary>320. THE BIGGEST CKAD TRUTH Most exam failures come from: small mismatch</summary>

~~~~text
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

                                                             Give me more

CKAD Ultimate Survival Patterns — Part 16
The “exam speed hacks” pack
This section is about:

   How top candidates save enormous amounts of time

Because CKAD is heavily:

   speed-dependent

321. NEVER TYPE LONG COMMANDS TWICE
Huge waste of time.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=1)

</details>

### Page 392

<details>
<summary>USE HISTORY history Bash or: CTRL + R Bash HUGE BENEFIT Instant command</summary>

~~~~text
USE HISTORY

   history
         Bash

or:

   CTRL + R
         Bash

HUGE BENEFIT
Instant command recall.

322. TAB COMPLETION IS A SUPERPOWER
Very underestimated.

USE TAB FOR
Thing                     Benefit

pod names                 avoid typos

namespaces                speed

deployments               accuracy

HUGE RULE
Typing manually causes:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=2)

</details>

### Page 393

<details>
<summary>time loss + mistakes 323. COPY RESOURCE NAMES FROM QUESTION Very importa</summary>

~~~~text
   time loss + mistakes

323. COPY RESOURCE NAMES FROM QUESTION
Very important.

HUGE TRAP
Typos.

BAD

   typing from memory

BETTER

   copy/paste exact names

324. USE IMPERATIVE COMMANDS FIRST
The biggest exam speed advantage.

FAST EXAMPLES

   k create deployment web --image=nginx
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=3)

</details>

### Page 394

<details>
<summary>Bash deployment web --port=80 k expose k scale deployment web --replicas</summary>

~~~~text
       Bash deployment web --port=80
   k expose

   k scale deployment web --replicas=3
         Bash

HUGE LESSON
Imperative commands save:

   massive YAML time

325. GENERATE YAML — DON’T START EMPTY
One of the BEST CKAD habits.

EXAMPLE

   k run nginx --image=nginx \
   --dry-run=client -o yaml > pod.yaml
         Bash

HUGE BENEFITS
Avoid:

   indentation errors
   schema mistakes
   apiVersion mistakes

326. EDIT ONLY WHAT MATTERS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=4)

</details>

### Page 395

<details>
<summary>Very important ADHD-friendly strategy. BAD STRATEGY Reading/editing enti</summary>

~~~~text
Very important ADHD-friendly strategy.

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
Massive time saver.

EXAMPLES

   kubectl explain pod.spec
   kubectl explain pod.spec.containers
   kubectl explain pod.spec.volumes
         Bash

HUGE LESSON
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=5)

</details>

### Page 396

<details>
<summary>Do not waste brain RAM memorizing everything. 328. USE SHORT DEBUG LOOPS</summary>

~~~~text
Do not waste brain RAM memorizing everything.

328. USE SHORT DEBUG LOOPS
Top candidates debug in loops.

UNIVERSAL LOOP

   k get pods
   k describe pod
   k logs
   k logs --previous
         Bash

NETWORK LOOP

   k get svc
   k get endpoints
   nslookup
   wget
         Bash

HUGE BENEFIT
Predictable debugging.

329. ALWAYS CHECK EVENTS EARLY
Many candidates check too late.

HUGE RULE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=6)

</details>

### Page 397

<details>
<summary>Events often reveal exact failure COMMAND k describe pod Bash LOOK FOR E</summary>

~~~~text
   Events often reveal exact failure

COMMAND

   k describe pod
         Bash

LOOK FOR

   Events:

330. USE k get endpoints CONSTANTLY
One of the strongest exam habits.

WHY?
Because endpoints reveal:

   actual backend connectivity

HUGE RULE

   No endpoints = broken Service routing

331. DEBUG INSIDE THE POD
Very important.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=7)

</details>

### Page 398

<details>
<summary>USE k exec -it pod -- sh Bash TEST INSIDE Action Command env vars env DN</summary>

~~~~text
USE

   k exec -it pod -- sh
         Bash

TEST INSIDE
Action                      Command

env vars                    env

DNS                         nslookup

HTTP                        wget

files                       ls/cat

HUGE BENEFIT
Real visibility.

332. USE TEMP DEBUG PODS
Very powerful.

EXAMPLE

   k run debug --rm -it \
   --image=busybox -- sh
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=8)

</details>

### Page 399

<details>
<summary>USE FOR network tests DNS tests Service tests 333. TEST CRONJOBS IMMEDIA</summary>

~~~~text
USE FOR

   network tests
   DNS tests
   Service tests

333. TEST CRONJOBS IMMEDIATELY
Huge time saver.

DO NOT WAIT
for schedule.

TEST DIRECTLY

   kubectl create job \
   --from=cronjob/name test
         Bash

334. VERIFY AFTER EVERY TASK
Very important.

HUGE MISTAKE
Creating resources without verification.

ALWAYS VERIFY
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=9)

</details>

### Page 400

<details>
<summary>k get k describe k logs Bash HUGE LESSON Verification = exam points. 335</summary>

~~~~text
   k get
   k describe
   k logs
         Bash

HUGE LESSON
Verification = exam points.

335. STOP OVER-DEBUGGING
Massive time killer.

HUGE RULE
If issue obvious:

   fix immediately

BAD
30 minutes investigating selector typo.

336. MOVE ON AGGRESSIVELY
Elite exam strategy.

HUGE RULE
If stuck:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=10)

</details>

### Page 401

<details>
<summary>move on fast WHY? One hard task can destroy: multiple easy tasks 337. US</summary>

~~~~text
   move on fast

WHY?
One hard task can destroy:

   multiple easy tasks

337. USE MENTAL PATTERN MATCHING
Top candidates recognize symptoms instantly.

EXAMPLES
Symptom                                        Reflex

CrashLoopBackOff                               logs --previous

No endpoints                                   labels/selectors

Pending                                        PVC/resources

Forbidden                                      RBAC/quota

404 ingress                                    host/path

HUGE BENEFIT
Less thinking.

More speed.

338. MINIMIZE CONTEXT SWITCHING
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=11)

</details>

### Page 402

<details>
<summary>Very important for focus. BAD Jumping randomly: pods → ingress → RBAC →</summary>

~~~~text
Very important for focus.

BAD
Jumping randomly:

   pods → ingress → RBAC → PVC → logs

BETTER
Stay in one debug flow.

HUGE BENEFIT
Lower ADHD cognitive overload.

339. THE “5-MINUTE RECOVERY” TRICK
Very important psychologically.

IF PANICKING
Do:

   1 easy question

first.

HUGE BENEFIT
Restores confidence.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=12)

</details>

### Page 403

<details>
<summary>340. THE REAL CKAD EXAM SECRET Top candidates are not necessarily: bette</summary>

~~~~text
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

                                 Sources

                                                            Give me more

CKAD Ultimate Survival Patterns — Part 17
The “killer debugging reflexes” pack
This section focuses on:

   Instant reactions to common Kubernetes symptoms

The goal:

   See symptom → immediately know where to look

This is EXACTLY how fast candidates operate during CKAD.

341. POD = Pending
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=13)

</details>

### Page 404

<details>
<summary>Instant thought: scheduler problem FIRST COMMAND k describe pod Bash LOO</summary>

~~~~text
Instant thought:

   scheduler problem

FIRST COMMAND

   k describe pod
         Bash

LOOK FOR
Event                              Meaning

FailedScheduling                   resources

unbound PVC                        storage

taints                             node issue

HUGE RULE
Pending usually NOT app problem.

342. POD = CrashLoopBackOff
Instant reflex:

   k logs pod --previous
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=14)

</details>

### Page 405

<details>
<summary>HUGE LESSON Do NOT inspect YAML first. MOST COMMON ROOT CAUSES Cause Fre</summary>

~~~~text
HUGE LESSON
Do NOT inspect YAML first.

MOST COMMON ROOT CAUSES
Cause                                   Frequency

bad startup command                     HIGH

missing env vars                        HIGH

probe failure                           HIGH

343. POD = Running BUT SERVICE FAILS
Instant thought:

   readiness or endpoints

CHECK

   k get pods
   k get endpoints
         Bash

HUGE RULE
Running does NOT mean traffic works.

344. SERVICE EXISTS BUT NO TRAFFIC
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=15)

</details>

### Page 406

<details>
<summary>Instant reflex: k get endpoints Bash HUGE LESSON Endpoints are the truth</summary>

~~~~text
Instant reflex:

   k get endpoints
         Bash

HUGE LESSON
Endpoints are the truth.

IF EMPTY
Usually:
Cause                      Frequency

selector mismatch          VERY HIGH

Pods not Ready             HIGH

345. CONNECTION REFUSED
Instant thought:

   targetPort mismatch

CHECK

   k describe svc
   k describe pod
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=16)

</details>

### Page 407

<details>
<summary>HUGE TRAP Service port ≠ container port. 346. TIMEOUT Instant thought: N</summary>

~~~~text
HUGE TRAP
Service port ≠ container port.

346. TIMEOUT
Instant thought:

   NetworkPolicy or connectivity

TEST

   wget
   nslookup
         Bash

HUGE DIFFERENCE
Error                              Meaning

timeout                            connectivity

refused                            app/port

DNS fail                           resolution

347. FORBIDDEN
Instant thought:
Possible cause                      Frequency

RBAC                                HIGH
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=17)

</details>

### Page 408

<details>
<summary>Possible cause Frequency ResourceQuota HIGH PodSecurity MEDIUM CHECK kub</summary>

~~~~text
Possible cause          Frequency

ResourceQuota           HIGH

PodSecurity             MEDIUM

CHECK

   kubectl auth can-i
   k describe quota
         Bash

348. IMAGEPULLBACKOFF
Instant thought:

   image typo or auth

CHECK

   k describe pod
         Bash

LOOK FOR

   ErrImagePull

MOST COMMON ROOT CAUSES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=18)

</details>

### Page 409

<details>
<summary>Cause Frequency typo VERY HIGH wrong tag HIGH private registry auth MEDI</summary>

~~~~text
Cause                       Frequency

typo                        VERY HIGH

wrong tag                   HIGH

private registry auth       MEDIUM

349. OOMKILLED
Instant thought:

   memory limit too low

FIX
Increase:

   limits.memory
         YAML

HUGE RULE
OOMKilled almost always:

   resource issue

350. PROBE FAILED
Instant thought:

   wrong path/port/timing
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=19)

</details>

### Page 410

<details>
<summary>CHECK k describe pod Bash MOST COMMON ROOT CAUSES Cause Frequency wrong</summary>

~~~~text
CHECK

   k describe pod
         Bash

MOST COMMON ROOT CAUSES
Cause                           Frequency

wrong path                      HIGH

wrong port                      HIGH

startup too slow                HIGH

351. NO ENDPOINTS
Instant thought:

   labels/selectors

CHECK

   k get pods --show-labels
   k describe svc
         Bash

HUGE RULE
Selectors must match EXACTLY.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=20)

</details>

### Page 411

<details>
<summary>352. DNS FAILS Instant thought: NetworkPolicy or CoreDNS TEST nslookup k</summary>

~~~~text
352. DNS FAILS
Instant thought:

   NetworkPolicy or CoreDNS

TEST

   nslookup kubernetes.default
         Bash

HUGE TRAP
Blocking DNS egress.

353. PVC = Pending
Instant thought:

   storage provisioning issue

CHECK

   k describe pvc
         Bash

MOST COMMON ROOT CAUSES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=21)

</details>

### Page 412

<details>
<summary>Cause Frequency no StorageClass HIGH no PV HIGH wrong accessMode MEDIUM</summary>

~~~~text
Cause                                        Frequency

no StorageClass                              HIGH

no PV                                        HIGH

wrong accessMode                             MEDIUM

354. INIT:0/1
Instant thought:

   InitContainer failing

HUGE RULE
Main app NEVER starts until init succeeds.

CHECK

   k describe pod
         Bash

355. INGRESS = 404
Instant thought:

   host/path mismatch

TEST
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=22)

</details>

### Page 413

<details>
<summary>curl -H &quot;Host: app.example.com&quot; Bash HUGE TRAP Testing without Host head</summary>

~~~~text
   curl -H "Host: app.example.com"
         Bash

HUGE TRAP
Testing without Host header.

356. INGRESS = 502/503
Instant thought:

   backend Service issue

CHECK

   k get endpoints
         Bash

HUGE LESSON
Ingress often NOT the real problem.

357. NETWORKPOLICY NOT WORKING
Instant thought:

   labels or DNS

CHECK
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=23)

</details>

### Page 414

<details>
<summary>k describe netpol k get pods --show-labels Bash HUGE TRAP Policy selecto</summary>

~~~~text
   k describe netpol
   k get pods --show-labels
         Bash

HUGE TRAP
Policy selector matches nothing.

358. HPA NOT SCALING
Instant thought:

   missing metrics or CPU requests

CHECK

   k top pods
         Bash

HUGE RULE
HPA depends on metrics-server + requests.

359. MULTI-CONTAINER POD CONFUSION
Instant thought:

   wrong container logs
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=24)

</details>

### Page 415

<details>
<summary>FIX k logs pod -c container Bash 360. THE BIGGEST CKAD REALIZATION The e</summary>

~~~~text
FIX

   k logs pod -c container
         Bash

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

                                 Sources

                                                  Give me more

CKAD Ultimate Survival Patterns — Part 18
The “hidden exam traps” pack
These are the traps that:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=25)

</details>

### Page 416

<details>
<summary>look innocent but destroy: time focus points Elite candidates learn to d</summary>

~~~~text
   look innocent

but destroy:

   time
   focus
   points

Elite candidates learn to detect them instantly.

361. THE “RUNNING POD” TRAP
One of the BIGGEST exam traps.

WRONG ASSUMPTION

   Pod Running = app healthy

Wrong.

ALWAYS CHECK

   k get pods
         Bash

IMPORTANT COLUMN

   READY

NOT just STATUS.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=26)

</details>

### Page 417

<details>
<summary>HUGE LESSON A Pod can be: Running but failing readiness 362. THE “SERVIC</summary>

~~~~text
HUGE LESSON
A Pod can be:

   Running but failing readiness

362. THE “SERVICE EXISTS” TRAP
Another classic.

WRONG ASSUMPTION

   Service exists = traffic works

Wrong.

ALWAYS CHECK

   k get endpoints
         Bash

HUGE RULE

   Endpoints determine real routing

363. THE “INGRESS IS BROKEN” TRAP
Very common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=27)

</details>

### Page 418

<details>
<summary>REALITY Most Ingress issues are actually: Service/backend issues ALWAYS</summary>

~~~~text
REALITY
Most Ingress issues are actually:

   Service/backend issues

ALWAYS DEBUG IN THIS ORDER

   Ingress
   → Service
   → Endpoints
   → Pods
         Bash

364. THE “YAML LOOKS GOOD” TRAP
Massive exam killer.

YAML can LOOK correct while:
Hidden issue                        Frequency

wrong namespace                     HIGH

wrong labels                        HIGH

wrong ports                         HIGH

HUGE RULE
Never trust YAML visually.

VERIFY behavior.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=28)

</details>

### Page 419

<details>
<summary>365. THE “NO LOGS” TRAP Very common. WRONG COMMAND k logs pod Bash CORRE</summary>

~~~~text
365. THE “NO LOGS” TRAP
Very common.

WRONG COMMAND

   k logs pod
         Bash

CORRECT FOR RESTARTS

   k logs pod --previous
         Bash

HUGE LESSON
Crash cause often exists ONLY there.

366. THE “PORT CONFUSION” TRAP
Very common.

THERE ARE MULTIPLE PORTS
Port type                              Meaning

containerPort                          inside container

targetPort                             Service backend

port                                   Service port
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=29)

</details>

### Page 420

<details>
<summary>Port type Meaning nodePort external node port HUGE TRAP Mixing them. 367</summary>

~~~~text
Port type                                 Meaning

nodePort                                  external node port

HUGE TRAP
Mixing them.

367. THE “LABEL MISMATCH” TRAP
One of the MOST repeated exam patterns.

HUGE RULE
Selectors must match EXACTLY.

DEBUG

   k get pods --show-labels
   k describe svc
         Bash

368. THE “DNS VS NETWORK” TRAP
Very important.

HUGE DIFFERENCE
Symptom                                      Meaning

DNS fail                                     name resolution
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=30)

</details>

### Page 421

<details>
<summary>Symptom Meaning timeout connectivity refused app/port TEST nslookup wget</summary>

~~~~text
Symptom                     Meaning

timeout                     connectivity

refused                     app/port

TEST

   nslookup
   wget
         Bash

369. THE “FORBIDDEN” TRAP
Very common.

CANDIDATES OFTEN THINK

   RBAC only

BUT ALSO POSSIBLE
Cause                        Frequency

ResourceQuota                HIGH

PodSecurity                  MEDIUM

LimitRange                   MEDIUM
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=31)

</details>

### Page 422

<details>
<summary>CHECK kubectl auth can-i k describe quota Bash 370. THE “PROBE KILLS HEA</summary>

~~~~text
CHECK

   kubectl auth can-i
   k describe quota
         Bash

370. THE “PROBE KILLS HEALTHY APP” TRAP
Very common.

ROOT ISSUE
App startup slower than probe timing.

FIX

   initialDelaySeconds
         YAML

or:

   startupProbe
         YAML

371. THE “MULTI-CONTAINER CONFUSION” TRAP
Very common.

HUGE ISSUE
Wrong container inspected.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=32)

</details>

### Page 423

<details>
<summary>ALWAYS CHECK k describe pod Bash USE k logs pod -c container Bash 372. T</summary>

~~~~text
ALWAYS CHECK

   k describe pod
         Bash

USE

   k logs pod -c container
         Bash

372. THE “PVC BLOCKS EVERYTHING” TRAP
Important.

HUGE RULE
Pod may look broken…

but real issue is:

   PVC Pending

CHECK

   k get pvc
         Bash

373. THE “NETWORKPOLICY BLOCKS DNS” TRAP
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=33)

</details>

### Page 424

<details>
<summary>One of the BIGGEST hidden issues. RESULT Everything appears broken: Serv</summary>

~~~~text
One of the BIGGEST hidden issues.

RESULT
Everything appears broken:

   Services
   Ingress
   external calls

REAL ISSUE
DNS blocked.

TEST

   nslookup kubernetes.default
         Bash

374. THE “HPA DOES NOTHING” TRAP
Very common.

BIGGEST ROOT CAUSE
Missing CPU requests.

HUGE RULE
HPA calculates scaling from:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=34)

</details>

### Page 425

<details>
<summary>requests.cpu 375. THE “WRONG CONTEXT” TRAP Disaster-level mistake. HUGE</summary>

~~~~text
   requests.cpu

375. THE “WRONG CONTEXT” TRAP
Disaster-level mistake.

HUGE RULE
Always verify:

   kubectl config current-context
         Bash

WRONG CONTEXT =

   zero points

even with perfect YAML.

376. THE “WAITING TOO LONG” TRAP
Massive score killer.

HUGE RULE
If stuck:

   move on aggressively

WHY?
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=35)

</details>

### Page 426

<details>
<summary>One hard task can cost: multiple easy tasks 377. THE “TOO MUCH YAML” TRA</summary>

~~~~text
One hard task can cost:

   multiple easy tasks

377. THE “TOO MUCH YAML” TRAP
Huge ADHD overload trap.

BAD
Writing huge manifests manually.

BETTER
Generate:

   --dry-run=client -o yaml
         Bash

then edit ONLY relevant parts.

378. THE “MEMORIZATION” TRAP
Weak candidates memorize endlessly.

STRONG CANDIDATES
Use:

   kubectl explain
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=36)

</details>

### Page 427

<details>
<summary>HUGE BENEFIT Less cognitive overload. 379. THE “RANDOM DEBUGGING” TRAP V</summary>

~~~~text
HUGE BENEFIT
Less cognitive overload.

379. THE “RANDOM DEBUGGING” TRAP
Very common.

BAD

   jumping randomly everywhere

ELITE STRATEGY
Use repeatable loops.

EXAMPLE

   k get pods
   k describe pod
   k logs
   k logs --previous
         Bash

380. THE BIGGEST HIDDEN CKAD SECRET
The exam is heavily designed around:

   pattern repetition

Candidates who pass comfortably develop:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=37)

</details>

### Page 428

<details>
<summary>instant recognition reflexes instead of: slow trial-and-error debugging</summary>

~~~~text
   instant recognition reflexes

instead of:

   slow trial-and-error debugging

That creates:

   speed
   clarity
   high scores

                                    Sources

                                                            Give me more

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=38)

</details>

### Page 429

<details>
<summary>You should instantly recognize: env: - name: value: YAML CONFIGMAP VERSI</summary>

~~~~text
You should instantly recognize:

   env:
   - name:
         value:
          YAML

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
Trap                              Frequency

wrong key                         VERY HIGH

wrong secret name                 HIGH
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=39)

</details>

### Page 430

<details>
<summary>Trap Frequency typo in env name MEDIUM 382. THE “envFrom” PATTERN Very c</summary>

~~~~text
Trap                               Frequency

typo in env name                   MEDIUM

382. THE “envFrom” PATTERN
Very common.

PATTERN

   envFrom:
   - configMapRef:
         name: app-config
         YAML

HUGE DIFFERENCE
Pattern                      Behavior

env                          one variable

envFrom                      all variables

HUGE TRAP
Mixing them.

383. THE “CONFIGMAP VOLUME” PATTERN
Very common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=40)

</details>

### Page 431

<details>
<summary>PATTERN volumes: - name: config configMap: name: app-config YAML and: vo</summary>

~~~~text
PATTERN

   volumes:
   - name: config
         configMap:
           name: app-config
          YAML
and:

   volumeMounts:
   - name: config
         mountPath: /etc/config
          YAML

HUGE RULE
Names MUST match EXACTLY.

384. THE “SECRET VOLUME” PATTERN
Very common.

PATTERN

   volumes:
   - name: secret-volume
         secret:
           secretName: my-secret
          YAML

HUGE TRAP
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=41)

</details>

### Page 432

<details>
<summary>name: YAML vs: secretName: YAML 385. THE “READINESS PROBE” PATTERN Extre</summary>

~~~~text
   name:
          YAML

vs:

   secretName:
          YAML

385. THE “READINESS PROBE” PATTERN
Extremely common.

PATTERN

   readinessProbe:
         httpGet:
          path: /health
          port: 8080
          YAML

HUGE RULE
Readiness controls:

   traffic

HUGE TRAPS
Trap                      Frequency

wrong path                HIGH
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=42)

</details>

### Page 433

<details>
<summary>Trap Frequency wrong port HIGH 386. THE “LIVENESS PROBE” PATTERN Very co</summary>

~~~~text
Trap                       Frequency

wrong port                 HIGH

386. THE “LIVENESS PROBE” PATTERN
Very common.

PATTERN

   livenessProbe:
         httpGet:
          path: /healthz
          port: 8080
          YAML

HUGE RULE
Liveness controls:

   restart

HUGE TRAP
Probe too aggressive.

387. THE “RESOURCE LIMITS” PATTERN
Very common.

PATTERN
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=43)

</details>

### Page 434

<details>
<summary>resources: requests: cpu: &quot;100m&quot; memory: &quot;128Mi&quot; limits: cpu: &quot;500m&quot; mem</summary>

~~~~text
   resources:
         requests:
          cpu: "100m"
          memory: "128Mi"
         limits:
          cpu: "500m"
          memory: "512Mi"

HUGE LESSON
Field                         Meaning

requests                      guaranteed

limits                        maximum

HUGE TRAPS
Symptom                     Meaning

Pending                     requests too high

OOMKilled                   limits too low

388. THE “SECURITYCONTEXT” PATTERN
Very common.

PATTERN
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=44)

</details>

### Page 435

<details>
<summary>securityContext: YAML runAsNonRoot: true runAsUser: 1000 HUGE RULE Secur</summary>

~~~~text
   securityContext:
           YAML
         runAsNonRoot: true
         runAsUser: 1000

HUGE RULE
SecurityContext often fixes:

   PodSecurity restrictions

389. THE “CAPABILITIES DROP” PATTERN
Common in security questions.

PATTERN

   securityContext:
         capabilities:
           drop:
           - ALL
          YAML

HUGE TRAP
Indentation mistakes.

390. THE “PVC MOUNT” PATTERN
Very common.

PATTERN
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=45)

</details>

### Page 436

<details>
<summary>volumes: - name: data persistentVolumeClaim: claimName: my-pvc YAML and:</summary>

~~~~text
   volumes:
   - name: data
         persistentVolumeClaim:
           claimName: my-pvc
          YAML
and:

   volumeMounts:
   - name: data
         mountPath: /data
          YAML

HUGE RULE
PVC name must exist FIRST.

391. THE “INITCONTAINER” PATTERN
Very common.

PATTERN

   initContainers:
   - name: init
         image: busybox
          YAML

HUGE RULE
InitContainer runs BEFORE app containers.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=46)

</details>

### Page 437

<details>
<summary>HUGE SYMPTOM Init:0/1 392. THE “MULTI-CONTAINER POD” PATTERN Very common</summary>

~~~~text
HUGE SYMPTOM

   Init:0/1

392. THE “MULTI-CONTAINER POD” PATTERN
Very common.

PATTERN

   containers:
   - name: app
   - name: sidecar
         YAML

HUGE TRAP
Wrong container logs.

USE

   k logs pod -c sidecar
         Bash

393. THE “NODESELECTOR” PATTERN
Appears sometimes.

PATTERN
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=47)

</details>

### Page 438

<details>
<summary>nodeSelector: disk: ssd YAML HUGE TRAP No matching node labels. RESULT P</summary>

~~~~text
   nodeSelector:
         disk: ssd
          YAML

HUGE TRAP
No matching node labels.

RESULT

   Pending

394. THE “TOLERATIONS” PATTERN
Common.

PATTERN

   tolerations:
   - key: "special"
         operator: "Exists"
          YAML

HUGE RULE
Tolerations allow scheduling onto tainted nodes.

395. THE “NETWORKPOLICY” PATTERN
Very important.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=48)

</details>

### Page 439

<details>
<summary>PATTERN podSelector: matchLabels: YAML HUGE RULE Policies are label-driv</summary>

~~~~text
PATTERN

   podSelector:
         matchLabels:
          YAML

HUGE RULE
Policies are label-driven.

HUGE TRAP
Selector matches nothing.

396. THE “SERVICE SELECTOR” PATTERN
Extremely common.

PATTERN

   selector:
         app: nginx
          YAML

HUGE RULE
Must EXACTLY match Pod labels.

397. THE “INGRESS RULE” PATTERN
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=49)

</details>

### Page 440

<details>
<summary>Very common. PATTERN rules: - host: app.example.com YAML HUGE TRAP Testi</summary>

~~~~text
Very common.

PATTERN

   rules:
   - host: app.example.com
         YAML

HUGE TRAP
Testing without Host header.

TEST

   curl -H "Host: app.example.com"
         Bash

398. THE “HPA” PATTERN
Appears sometimes.

PATTERN

   metrics:
   - type: Resource
         YAML

HUGE RULE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=50)

</details>

### Page 441

<details>
<summary>HPA depends on: CPU requests + metrics-server 399. THE “ROLE/RBAC” PATTE</summary>

~~~~text
HPA depends on:

   CPU requests + metrics-server

399. THE “ROLE/RBAC” PATTERN
Very common.

PATTERN

   subjects:
   - kind: ServiceAccount
         YAML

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

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=51)

</details>

### Page 442

<details>
<summary>Give me more CKAD Ultimate Survival Patterns — Part 20 The “fastest trou</summary>

~~~~text
                                                           Give me more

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=52)

</details>

### Page 443

<details>
<summary>k get pods k describe pod &lt;pod&gt; k logs &lt;pod&gt; k logs &lt;pod&gt; --previous Bas</summary>

~~~~text
   k get pods
   k describe pod <pod>
   k logs <pod>
   k logs <pod> --previous
         Bash

WHY THIS WORKS
Command                       Purpose

get                           quick status

describe                      events/probes

logs                          current app

previous                      crash root cause

402. SERVICE DEBUG FLOW
Use when:

   Service unreachable

FLOW

   k get svc
   k get endpoints
   k get pods --show-labels
   k describe svc
         Bash

HUGE RULE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=53)

</details>

### Page 444

<details>
<summary>Endpoints are the truth IF NO ENDPOINTS Usually: Cause Frequency selecto</summary>

~~~~text
   Endpoints are the truth

IF NO ENDPOINTS
Usually:
Cause                            Frequency

selector mismatch                VERY HIGH

Pods not Ready                   HIGH

403. NETWORK DEBUG FLOW
Use when:

   timeouts
   DNS failures
   connectivity issues

FLOW

   nslookup service
   wget service
   k get endpoints
   k describe netpol
         Bash

HUGE DIFFERENCE
Symptom                      Meaning

DNS fail                     resolution
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=54)

</details>

### Page 445

<details>
<summary>Symptom Meaning timeout connectivity refused app/port 404. RBAC DEBUG FL</summary>

~~~~text
Symptom                       Meaning

timeout                       connectivity

refused                       app/port

404. RBAC DEBUG FLOW
Use when:

   Forbidden

appears.

FLOW

   kubectl auth can-i
   k describe role
   k describe rolebinding
         Bash

HUGE RULE
Never guess permissions.

VERIFY them.

405. PVC DEBUG FLOW
Use when:

   Pod Pending with storage
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=55)

</details>

### Page 446

<details>
<summary>FLOW k get pvc k describe pvc k get pv Bash HUGE LESSON PVC issues often</summary>

~~~~text
FLOW

   k get pvc
   k describe pvc
   k get pv
         Bash

HUGE LESSON
PVC issues often block Pod scheduling.

406. PROBE DEBUG FLOW
Use when:

   Pod Running but unhealthy

FLOW

   k describe pod
   k logs pod
   wget localhost:port/path
         Bash

CHECK
Thing                                    Why

path                                     typo

port                                     mismatch
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=56)

</details>

### Page 447

<details>
<summary>Thing Why timing startup too slow 407. INGRESS DEBUG FLOW Use when: 404</summary>

~~~~text
Thing                                Why

timing                               startup too slow

407. INGRESS DEBUG FLOW
Use when:

   404
   502
   503

FLOW

   k describe ingress
   k get svc
   k get endpoints
   curl -H "Host: app.example.com"
         Bash

HUGE RULE
Most Ingress issues are actually:

   backend issues

408. NETWORKPOLICY DEBUG FLOW
Use when:

   traffic unexpectedly blocked
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=57)

</details>

### Page 448

<details>
<summary>FLOW k describe netpol k get pods --show-labels nslookup kubernetes.defa</summary>

~~~~text
FLOW

   k describe netpol
   k get pods --show-labels
   nslookup kubernetes.default
   wget service
         Bash

HUGE HIDDEN TRAP
DNS blocked.

409. MULTI-CONTAINER DEBUG FLOW
Use when:

   sidecars
   multiple containers

FLOW

   k describe pod
   k logs pod -c app
   k logs pod -c sidecar
         Bash

HUGE TRAP
Wrong container logs.

410. INITCONTAINER DEBUG FLOW
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=58)

</details>

### Page 449

<details>
<summary>Use when: Init:0/1 FLOW k describe pod k logs pod -c init-container Bash</summary>

~~~~text
Use when:

   Init:0/1

FLOW

   k describe pod
   k logs pod -c init-container
         Bash

HUGE RULE
Main app waits for init success.

411. IMAGEPULL DEBUG FLOW
Use when:

   ImagePullBackOff
   ErrImagePull

FLOW

   k describe pod
         Bash

LOOK FOR
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=59)

</details>

### Page 450

<details>
<summary>Cause Frequency image typo VERY HIGH wrong tag HIGH auth issue MEDIUM 41</summary>

~~~~text
Cause                        Frequency

image typo                   VERY HIGH

wrong tag                    HIGH

auth issue                   MEDIUM

412. OOM DEBUG FLOW
Use when:

   OOMKilled

FLOW

   k describe pod
   k top pod
         Bash

HUGE FIX
Increase:

   limits.memory
         YAML

413. HPA DEBUG FLOW
Use when:

   autoscaling not working
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=60)

</details>

### Page 451

<details>
<summary>FLOW k top pods k describe hpa Bash HUGE RULE HPA needs: metrics-server</summary>

~~~~text
FLOW

   k top pods
   k describe hpa
         Bash

HUGE RULE
HPA needs:

   metrics-server + CPU requests

414. DEPLOYMENT DEBUG FLOW
Use when rollout broken.

FLOW

   k rollout status deployment/app
   k describe deployment app
   k get rs
         Bash

HUGE RULE
ReplicaSets reveal rollout history.

415. CRONJOB DEBUG FLOW
Use when scheduled jobs fail.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=61)

</details>

### Page 452

<details>
<summary>HUGE TIME SAVER DO NOT WAIT FOR CRON. FLOW kubectl create job \ --from=c</summary>

~~~~text
HUGE TIME SAVER
DO NOT WAIT FOR CRON.

FLOW

   kubectl create job \
   --from=cronjob/app test
         Bash

THEN

   k logs job/test
         Bash

416. CONFIGMAP/SECRET DEBUG FLOW
Use when app config missing.

FLOW

   k get cm
   k get secret
   k exec pod -- env
   k exec pod -- ls
         Bash

HUGE RULE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=62)

</details>

### Page 453

<details>
<summary>Always verify INSIDE Pod. 417. NODE/SCHEDULING DEBUG FLOW Use when Pods</summary>

~~~~text
Always verify INSIDE Pod.

417. NODE/SCHEDULING DEBUG FLOW
Use when Pods stay Pending.

FLOW

   k describe pod
   k describe node
         Bash

LOOK FOR
Issue                                  Meaning

taints                                 blocked scheduling

resources                              insufficient CPU/memory

nodeSelector                           no matching node

418. THE “DESCRIBE FIRST” STRATEGY
One of the strongest habits.

WHY?
Because:

   describe combines many debugging signals
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=63)

</details>

### Page 454

<details>
<summary>HUGE BENEFIT Less random investigation. 419. THE “VERIFY IMMEDIATELY” ST</summary>

~~~~text
HUGE BENEFIT
Less random investigation.

419. THE “VERIFY IMMEDIATELY” STRATEGY
After every task:

   k get
   k describe
   k logs
         Bash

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

                                 Sources

                                                        Give me more
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=64)

</details>

### Page 455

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=65)

</details>
