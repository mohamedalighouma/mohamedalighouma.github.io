[← Study index](README.md) · [Exercises](practice.md)

# Full study archive

[All sections](source-00.md) · Pages 326–390

### Page 326

<details>
<summary>223. IF POD STATUS = CrashLoopBackOff Your reflex should be: k logs pod</summary>

~~~~text
223. IF POD STATUS = CrashLoopBackOff
Your reflex should be:

   k logs pod --previous
         Bash

THEN

   k describe pod
         Bash

COMMON ROOT CAUSES
Cause                      Frequency

startup failure            HIGH

bad probes                 HIGH

OOMKilled                  MEDIUM

224. IF POD STATUS = Running BUT APP FAILS

LOOK AT

   READY

HUGE RULE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=66)

</details>

### Page 327

<details>
<summary>Running ≠ receiving traffic CHECK k describe pod Bash MOST COMMON ROOT C</summary>

~~~~text
   Running ≠ receiving traffic

CHECK

   k describe pod
         Bash

MOST COMMON ROOT CAUSE

   Readiness probe

225. IF SERVICE EXISTS BUT APP FAILS

FIRST COMMAND

   k get endpoints
         Bash

HUGE RULE
Endpoints are the truth.

IF EMPTY
Usually:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=67)

</details>

### Page 328

<details>
<summary>Cause Frequency selector mismatch ~70% Pods not Ready ~20% namespace iss</summary>

~~~~text
Cause                        Frequency

selector mismatch            ~70%

Pods not Ready               ~20%

namespace issue              ~10%

226. IF CONNECTION REFUSED
Instant reflex:

   targetPort mismatch

CHECK

   k describe svc
   k describe pod
         Bash

HUGE TRAP
Service:

   targetPort: 8080
         YAML

Pod:

   containerPort: 80
         YAML
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=68)

</details>

### Page 329

<details>
<summary>227. IF DNS FAILS TEST nslookup kubernetes.default Bash COMMON ROOT CAUS</summary>

~~~~text
227. IF DNS FAILS

TEST

   nslookup kubernetes.default
         Bash

COMMON ROOT CAUSES
Cause                             Frequency

DNS blocked by NetworkPolicy      HIGH

wrong namespace                   MEDIUM

typo                              MEDIUM

228. IF NETWORKPOLICY FAILS

FASTEST DEBUG FLOW

   k describe netpol
   k get pods --show-labels
   nslookup kubernetes.default
         Bash

BIGGEST HIDDEN ISSUE
DNS blocked.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=69)

</details>

### Page 330

<details>
<summary>229. IF RBAC FAILS NEVER GUESS VERIFY. USE kubectl auth can-i Bash EXAMP</summary>

~~~~text
229. IF RBAC FAILS

NEVER GUESS
VERIFY.

USE

   kubectl auth can-i
         Bash

EXAMPLE

   kubectl auth can-i get pods \
   --as system:serviceaccount:dev:app
         Bash

MOST COMMON ROOT CAUSES
Cause                                   Frequency

wrong namespace                         HIGH

wrong binding                           HIGH

wrong SA                                MEDIUM

230. IF SECRET FAILS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=70)

</details>

### Page 331

<details>
<summary>CHECK SECRET k get secret -o yaml Bash VERIFY INSIDE POD k exec pod -- e</summary>

~~~~text
CHECK SECRET

   k get secret -o yaml
         Bash

VERIFY INSIDE POD

   k exec pod -- env
         Bash

or:

   k exec pod -- cat /mount/file
         Bash

BIGGEST TRAP
Wrong key.

231. IF CONFIGMAP FAILS

HUGE TRAPS
Trap                               Frequency

wrong key                          HIGH

env vs envFrom                     HIGH

wrong mountPath                    MEDIUM
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=71)

</details>

### Page 332

<details>
<summary>VERIFY k exec pod -- env Bash 232. IF PVC STUCK PENDING CHECK k describe</summary>

~~~~text
VERIFY

   k exec pod -- env
         Bash

232. IF PVC STUCK PENDING

CHECK

   k describe pvc
         Bash

MOST COMMON ROOT CAUSES
Cause                        Frequency

no StorageClass              HIGH

wrong accessMode             MEDIUM

no matching PV               MEDIUM

HUGE RULE
Pod waits for PVC.

233. IF MULTI-CONTAINER POD FAILS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=72)

</details>

### Page 333

<details>
<summary>HUGE TRAP Wrong container logs. CHECK CONTAINERS k describe pod Bash COR</summary>

~~~~text
HUGE TRAP
Wrong container logs.

CHECK CONTAINERS

   k describe pod
         Bash

CORRECT DEBUG

   k logs pod -c container
         Bash

234. IF INITCONTAINER STUCK

SYMPTOM

   Init:0/1

HUGE RULE
Main app NEVER starts.

CHECK

         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=73)

</details>

### Page 334

<details>
<summary>k describe pod 235. IF CRONJOB FAILS HUGE TIME SAVER DO NOT WAIT FOR SCH</summary>

~~~~text
   k describe pod

235. IF CRONJOB FAILS

HUGE TIME SAVER
DO NOT WAIT FOR SCHEDULE.

TEST DIRECTLY

   kubectl create job --from=cronjob/name test
         Bash

236. IF HPA DOESN’T SCALE

BIGGEST ROOT CAUSE
Missing CPU requests.

CHECK

   k top pods
         Bash

HUGE RULE
HPA depends on metrics.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=74)

</details>

### Page 335

<details>
<summary>237. IF INGRESS RETURNS 404 MOST COMMON ROOT CAUSE Wrong host/path. TEST</summary>

~~~~text
237. IF INGRESS RETURNS 404

MOST COMMON ROOT CAUSE
Wrong host/path.

TEST

   curl -H "Host: example.com"
         Bash

HUGE TRAP
Missing Host header.

238. IF INGRESS RETURNS 502/503

INSTANT REFLEX
Backend service issue.

CHECK

   k get endpoints
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=75)

</details>

### Page 336

<details>
<summary>HUGE LESSON Ingress usually not the real problem. 239. IF YAML KEEPS FAI</summary>

~~~~text
HUGE LESSON
Ingress usually not the real problem.

239. IF YAML KEEPS FAILING

NEVER START EMPTY

GENERATE FIRST

   k run nginx --image=nginx \
   --dry-run=client -o yaml
         Bash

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

Examples:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=76)

</details>

### Page 337

<details>
<summary>Symptom Instant thought CrashLoopBackOff logs --previous No endpoints se</summary>

~~~~text
Symptom                                      Instant thought

CrashLoopBackOff                             logs --previous

No endpoints                                 selector mismatch

Pending                                      PVC/resources

Running not Ready                            readiness

Connection refused                           targetPort

Forbidden                                    RBAC/quota

Ingress 404                                  wrong host/path

Service unreachable                          endpoints

That recognition speed is what creates:

   speed
   confidence
   high score

                                 Sources

                                                                 Give me more

CKAD Ultimate Survival Patterns — Part 12
The “mental shortcuts” elite candidates use
This part is about:

   Reducing cognitive load during the exam

Because CKAD is NOT only Kubernetes.

It’s also:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=77)

</details>

### Page 338

<details>
<summary>fatigue management attention management decision speed Especially import</summary>

~~~~text
   fatigue management
   attention management
   decision speed

Especially important for ADHD-style exam pressure.

241. NEVER READ EVERYTHING FIRST
Huge mistake.

BAD STRATEGY

   Read full YAML
   Read every line
   Analyze everything

Consumes massive time.

BETTER STRATEGY
Find:

   symptom

Then inspect ONLY related area.

EXAMPLES
Symptom                                              Inspect

no endpoints                                         labels/selectors

CrashLoopBackOff                                     logs

Pending                                              resources/PVC
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=78)

</details>

### Page 339

<details>
<summary>Symptom Inspect Forbidden RBAC/quota Ingress 404 host/path 242. THE “80/</summary>

~~~~text
Symptom                                Inspect

Forbidden                              RBAC/quota

Ingress 404                            host/path

242. THE “80/20 DEBUG RULE”
80% of issues come from:
Area                               Frequency

labels/selectors                   VERY HIGH

ports                              VERY HIGH

namespaces                         HIGH

probes                             HIGH

env vars                           HIGH

HUGE LESSON
Most exam bugs are NOT advanced.

They are:

   mismatches

243. THE “LABELS FIRST” RULE
Whenever networking breaks:

CHECK LABELS FIRST
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=79)

</details>

### Page 340

<details>
<summary>k get pods --show-labels Bash BECAUSE LABELS DRIVE: Resource Uses labels</summary>

~~~~text
   k get pods --show-labels
         Bash

BECAUSE LABELS DRIVE:
Resource                         Uses labels

Service                          YES

Deployment                       YES

NetworkPolicy                    YES

ReplicaSet                       YES

244. THE “ENDPOINTS TELL THE TRUTH” RULE
Very important.

ALWAYS CHECK

   k get endpoints
         Bash

WHY?
Because endpoints reveal:

   actual working backend Pods
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=80)

</details>

### Page 341

<details>
<summary>IF EMPTY Service routing broken. 245. THE “READY IS MORE IMPORTANT THAN</summary>

~~~~text
IF EMPTY
Service routing broken.

245. THE “READY IS MORE IMPORTANT THAN RUNNING”
RULE
Massive exam insight.

WRONG THINKING

   STATUS=Running means healthy

Wrong.

CORRECT THINKING

   READY determines traffic

CHECK

   k get pods
         Bash

246. THE “EVENTS ARE GOLD” RULE
Many candidates ignore Events.

Huge mistake.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=81)

</details>

### Page 342

<details>
<summary>EVENTS OFTEN GIVE: exact root cause ALWAYS CHECK k describe pod Bash LOO</summary>

~~~~text
EVENTS OFTEN GIVE:

   exact root cause

ALWAYS CHECK

   k describe pod
         Bash

LOOK AT

   Events:

247. THE “LOGS BEFORE YAML” RULE
VERY important.

WRONG ORDER

   Read 300 lines YAML

RIGHT ORDER

   k logs pod --previous
         Bash

FIRST.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=82)

</details>

### Page 343

<details>
<summary>WHY? Logs often solve instantly. 248. THE “PREVIOUS LOGS” RULE One of th</summary>

~~~~text
WHY?
Logs often solve instantly.

248. THE “PREVIOUS LOGS” RULE
One of the biggest CKAD habits.

IF RESTARTS EXIST
ALWAYS:

   k logs pod --previous
         Bash

HUGE LESSON
Current container may already be fresh/restarted.

249. THE “GENERATE FIRST” RULE
NEVER write YAML from scratch unless forced.

GENERATE

   k run nginx --image=nginx \
   --dry-run=client -o yaml
         Bash

HUGE BENEFITS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=83)

</details>

### Page 344

<details>
<summary>Avoid: indentation errors apiVersion mistakes schema mistakes 250. THE “</summary>

~~~~text
Avoid:

   indentation errors
   apiVersion mistakes
   schema mistakes

250. THE “kubectl explain” RULE
Do NOT memorize every field.

USE

   kubectl explain
         Bash

EXAMPLES

   kubectl explain pod.spec.containers
   kubectl explain pod.spec.volumes
   kubectl explain deployment.spec.strategy
         Bash

FASTER THAN DOC SEARCH

251. THE “SHORT DEBUG LOOP” RULE
Weak candidates:

   debug randomly

Strong candidates:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=84)

</details>

### Page 345

<details>
<summary>run same sequence every time UNIVERSAL FLOW k get pods k describe pod k</summary>

~~~~text
   run same sequence every time

UNIVERSAL FLOW

   k get pods
   k describe pod
   k logs
   k logs --previous
   k get svc
   k get endpoints

252. THE “MOVE ON FAST” RULE
Huge exam secret.

IF STUCK > 8 MINUTES
Move on.

WHY?
One hard question can destroy:

   3 easy questions

253. THE “PARTIAL POINTS” RULE
Very important psychologically.

YOU DO NOT NEED PERFECT SCORE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=85)

</details>

### Page 346

<details>
<summary>You need: passing score HUGE MISTAKE Over-investing time into one proble</summary>

~~~~text
You need:

   passing score

HUGE MISTAKE
Over-investing time into one problem.

254. THE “NETWORKPOLICY = DNS” RULE
One of the strongest exam reflexes.

IF NETWORKPOLICY FAILS
Immediately think:

   DNS blocked

TEST

   nslookup kubernetes.default
         Bash

255. THE “SERVICE ISSUE = ENDPOINTS” RULE
If Service broken:

ALWAYS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=86)

</details>

### Page 347

<details>
<summary>k get endpoints Bash BECAUSE Most Service issues are: selector mismatch</summary>

~~~~text
   k get endpoints
         Bash

BECAUSE
Most Service issues are:

   selector mismatch

256. THE “INGRESS ISSUE = SERVICE ISSUE” RULE
Very common.

HUGE LESSON
Most Ingress problems are actually:

   backend Service problems

CHECK

   k get endpoints
         Bash

257. THE “FORBIDDEN” RULE
If you see:

   Forbidden

Think:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=87)

</details>

### Page 348

<details>
<summary>Possible cause Frequency RBAC HIGH Quota HIGH PodSecurity MEDIUM CHECK k</summary>

~~~~text
Possible cause                        Frequency

RBAC                                  HIGH

Quota                                 HIGH

PodSecurity                           MEDIUM

CHECK

   kubectl auth can-i
   k describe quota
         Bash

258. THE “OOMKILLED” RULE
Very important.

HUGE LESSON

   OOMKilled = memory limit too low

FIX
Increase:

   limits.memory
         YAML

259. THE “PENDING” RULE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=88)

</details>

### Page 349

<details>
<summary>HUGE LESSON Pending usually means: scheduler problem CHECK k describe po</summary>

~~~~text
HUGE LESSON
Pending usually means:

   scheduler problem

CHECK

   k describe pod
         Bash

COMMON ROOT CAUSES
Cause                               Frequency

resources                           HIGH

PVC                                 HIGH

taints                              MEDIUM

260. THE BIGGEST CKAD EXAM SECRET
The exam repeatedly tests:

   same troubleshooting patterns

The strongest candidates develop:

   instant reflexes

Examples:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=89)

</details>

### Page 350

<details>
<summary>Symptom Reflex CrashLoopBackOff logs --previous No endpoints selector mi</summary>

~~~~text
Symptom                                       Reflex

CrashLoopBackOff                              logs --previous

No endpoints                                  selector mismatch

Pending                                       PVC/resources

Running not Ready                             readiness

Connection refused                            targetPort

Forbidden                                     RBAC/quota

Ingress 404                                   host/path

NetworkPolicy fail                            DNS

That reflex speed is what creates:

   calmness
   speed
   passing score

                                 Sources

                                                                  Give me more

CKAD Ultimate Survival Patterns — Part 13
The “high-probability exam scenarios” pack
This section focuses on:

   What you are MOST likely to actually see

in CKAD-style tasks.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=90)

</details>

### Page 351

<details>
<summary>261. “CREATE A POD FAST” One of the MOST repeated actions. FASTEST METHO</summary>

~~~~text
261. “CREATE A POD FAST”
One of the MOST repeated actions.

FASTEST METHOD

   k run nginx --image=nginx
         Bash

GENERATE YAML

   k run nginx --image=nginx \
   --dry-run=client -o yaml
         Bash

HUGE EXAM SECRET
Most tasks begin with:

   generate → edit → apply

NOT writing YAML manually.

262. “FIX A SERVICE”
VERY common.

FASTEST DEBUG FLOW
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=91)

</details>

### Page 352

<details>
<summary>k get svc k get endpoints Bash k get pods --show-labels MOST COMMON ROOT</summary>

~~~~text
   k get svc
   k get endpoints
         Bash
   k get pods --show-labels

MOST COMMON ROOT CAUSES
Cause                              Frequency

selector mismatch                  ~60%

wrong targetPort                   ~25%

Pods not Ready                     ~15%

HUGE RULE

   No endpoints = broken routing

263. “FIX A CRASHING POD”
VERY high probability.

FIRST COMMAND

   k logs pod --previous
         Bash

HUGE MISTAKE
Reading YAML before logs.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=92)

</details>

### Page 353

<details>
<summary>COMMON ROOT CAUSES Cause Frequency bad command HIGH missing env vars HIG</summary>

~~~~text
COMMON ROOT CAUSES
Cause                               Frequency

bad command                         HIGH

missing env vars                    HIGH

bad probes                          MEDIUM

OOMKilled                           MEDIUM

264. “CREATE A CONFIGMAP”
EXTREMELY common.

FASTEST COMMAND

   kubectl create configmap app \
   --from-literal=key=value
         Bash

VERIFY

   k get cm app -o yaml
         Bash

HUGE TRAPS
Trap                                Frequency

wrong key                           HIGH
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=93)

</details>

### Page 354

<details>
<summary>Trap Frequency env vs envFrom HIGH 265. “CREATE A SECRET” Very common. F</summary>

~~~~text
Trap                                           Frequency

env vs envFrom                                 HIGH

265. “CREATE A SECRET”
Very common.

FASTEST COMMAND

   kubectl create secret generic db-secret \
   --from-literal=password=pass123
         Bash

VERIFY

   k get secret db-secret -o yaml
         Bash

HUGE TRAP
Base64 confusion.

REMEMBER
Kubernetes stores:

   base64 encoded

NOT encrypted.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=94)

</details>

### Page 355

<details>
<summary>266. “MOUNT SECRET/CONFIGMAP” Very common. BIGGEST TRAP Wrong volume nam</summary>

~~~~text
266. “MOUNT SECRET/CONFIGMAP”
Very common.

BIGGEST TRAP
Wrong volume name.

CHECK

   k describe pod
         Bash

HUGE RULE

   volumes.name
         YAML

must match:

   volumeMounts.name
         YAML

EXACTLY.

267. “CREATE READINESS PROBE”
EXTREMELY common.

HUGE RULE
Readiness controls:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=95)

</details>

### Page 356

<details>
<summary>traffic COMMON EXAM TRAPS Trap Frequency wrong path HIGH wrong port HIGH</summary>

~~~~text
   traffic

COMMON EXAM TRAPS
Trap                                           Frequency

wrong path                                     HIGH

wrong port                                     HIGH

delay too small                                MEDIUM

DEBUG

   k describe pod
         Bash

268. “CREATE LIVENESS PROBE”
Also common.

HUGE RULE
Liveness controls:

   restart

HUGE TRAP
Aggressive liveness kills healthy slow apps.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=96)

</details>

### Page 357

<details>
<summary>FIX initialDelaySeconds YAML or: startupProbe YAML 269. “CREATE NETWORKP</summary>

~~~~text
FIX

   initialDelaySeconds
         YAML

or:

   startupProbe
         YAML

269. “CREATE NETWORKPOLICY”
High-value topic.

BIGGEST HIDDEN TRAP
DNS blocked.

TEST

   nslookup kubernetes.default
         Bash

HUGE RULE
Policies can affect BOTH:

   Ingress
   Egress
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=97)

</details>

### Page 358

<details>
<summary>270. “CREATE RBAC” Very common. GOLDEN COMMAND kubectl auth can-i Bash H</summary>

~~~~text
270. “CREATE RBAC”
Very common.

GOLDEN COMMAND

   kubectl auth can-i
         Bash

HUGE RULE
Never “assume” permissions work.

VERIFY them.

EXAMPLE

   kubectl auth can-i get pods \
   --as system:serviceaccount:dev:app
         Bash

271. “CREATE PVC”
Very common.

HUGE RULE
Pod waits for PVC.

CHECK
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=98)

</details>

### Page 359

<details>
<summary>k get pvc Bash BIGGEST ISSUE Pending MOST COMMON ROOT CAUSES Cause Frequ</summary>

~~~~text
   k get pvc
         Bash

BIGGEST ISSUE

   Pending

MOST COMMON ROOT CAUSES
Cause                       Frequency

no StorageClass             HIGH

no matching PV              MEDIUM

wrong accessMode            MEDIUM

272. “CREATE MULTI-CONTAINER POD”
Very common.

HUGE TRAPS
Trap                          Frequency

wrong logs container          HIGH

shared volume missing         HIGH

wrong mountPath               MEDIUM
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=99)

</details>

### Page 360

<details>
<summary>DEBUG k logs pod -c container Bash 273. “CREATE INITCONTAINER” Very comm</summary>

~~~~text
DEBUG

   k logs pod -c container
         Bash

273. “CREATE INITCONTAINER”
Very common.

HUGE RULE
InitContainer must succeed BEFORE app starts.

SYMPTOM

   Init:0/1

DEBUG

   k describe pod
         Bash

274. “CREATE CRONJOB”
Common.

HUGE TIME SAVER
DO NOT WAIT FOR SCHEDULE.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=100)

</details>

### Page 361

<details>
<summary>TEST IMMEDIATELY kubectl create job --from=cronjob/name test Bash 275. “</summary>

~~~~text
TEST IMMEDIATELY

   kubectl create job --from=cronjob/name test
         Bash

275. “FIX INGRESS”
Very common.

MOST COMMON ROOT CAUSES
Cause                                             Frequency

wrong host/path                                   ~50%

backend service issue                             ~40%

typo                                              ~10%

DEBUG FLOW

   k describe ingress
   k get svc
   k get endpoints
         Bash

276. “FIX HPA”
Appears sometimes.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=101)

</details>

### Page 362

<details>
<summary>BIGGEST ROOT CAUSE Missing CPU requests. CHECK k top pods Bash HUGE RULE</summary>

~~~~text
BIGGEST ROOT CAUSE
Missing CPU requests.

CHECK

   k top pods
         Bash

HUGE RULE
HPA depends on metrics.

277. “FIX RESOURCE ISSUES”
Very common.

HUGE PATTERNS
Symptom                      Meaning

Pending                      requests too high

OOMKilled                    limits too low

CHECK

   k describe pod
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=102)

</details>

### Page 363

<details>
<summary>278. “FIX FORBIDDEN” Very common hidden issue. THINK Possible cause Freq</summary>

~~~~text
278. “FIX FORBIDDEN”
Very common hidden issue.

THINK
Possible cause              Frequency

RBAC                        HIGH

ResourceQuota               HIGH

PodSecurity                 MEDIUM

CHECK

   kubectl auth can-i
   k describe quota
         Bash

279. THE BIGGEST TIME SAVER IN CKAD
STOP debugging randomly.

USE SAME FLOW EVERY TIME

   k get pods
   k describe pod
   k logs
   k logs --previous
   k get svc
   k get endpoints
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=103)

</details>

### Page 364

<details>
<summary>280. THE REAL CKAD ADVANTAGE Passing candidates do NOT necessarily know</summary>

~~~~text
280. THE REAL CKAD ADVANTAGE
Passing candidates do NOT necessarily know more Kubernetes.

They simply:

   recognize common failure patterns faster

That speed creates:

   less panic
   less fatigue
   more points

                                 Sources

                                                              Give me more

CKAD Ultimate Survival Patterns — Part 14
The “highest ROI commands” pack
This section is about:

   Commands that solve the MOST problems

If you master these reflexively, you massively increase:

   speed
   confidence
   passing probability

281. k describe = THE KING COMMAND
The single most valuable command.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=104)

</details>

### Page 365

<details>
<summary>WHY? Because it combines: status events probes mounts images scheduling</summary>

~~~~text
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
         Bash

HUGE LESSON
Most exam issues become obvious inside:

   Events:

282. k logs --previous = THE CRASH SOLVER
THE command for:

   CrashLoopBackOff

HUGE RULE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=105)

</details>

### Page 366

<details>
<summary>If container restarted: k logs pod --previous Bash FIRST. MOST COMMON RO</summary>

~~~~text
If container restarted:

   k logs pod --previous
         Bash

FIRST.

MOST COMMON ROOT CAUSES FOUND THERE
Cause                                       Frequency

bad command                                 HIGH

missing env                                 HIGH

startup failure                             HIGH

app exception                               HIGH

283. k get endpoints = THE SERVICE TRUTH
Very important.

HUGE RULE

   Endpoints reveal real working backends

IF EMPTY
Usually:
Cause                                          Frequency

selector mismatch                              HIGH
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=106)

</details>

### Page 367

<details>
<summary>Cause Frequency Pods not Ready HIGH namespace issue MEDIUM USE CONSTANTL</summary>

~~~~text
Cause                                   Frequency

Pods not Ready                          HIGH

namespace issue                         MEDIUM

USE CONSTANTLY

   k get endpoints
         Bash

284. kubectl auth can-i = THE RBAC WEAPON
Most valuable RBAC command.

HUGE RULE
Never guess RBAC.

VERIFY.

EXAMPLE

   kubectl auth can-i list pods \
   --as system:serviceaccount:dev:app
         Bash

HUGE BENEFIT
Instant permission verification.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=107)

</details>

### Page 368

<details>
<summary>285. kubectl explain = THE YAML LIFE SAVER Very important for CKAD. HUGE</summary>

~~~~text
285. kubectl explain = THE YAML LIFE SAVER
Very important for CKAD.

HUGE RULE
Do NOT memorize every field.

Use:

   kubectl explain
         Bash

EXAMPLES

   kubectl explain pod.spec.containers
   kubectl explain pod.spec.volumes
   kubectl explain deployment.spec.strategy
         Bash

FASTER THAN DOC SEARCH

286. k get pods --show-labels
One of the most underrated commands.

WHY?
Because Kubernetes routing depends on:

   labels
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=108)

</details>

### Page 369

<details>
<summary>USE FOR Resource Why Services selector matching NetworkPolicies pod matc</summary>

~~~~text
USE FOR
Resource                               Why

Services                               selector matching

NetworkPolicies                        pod matching

Deployments                            selector validation

COMMAND

   k get pods --show-labels
         Bash

287. nslookup = THE DNS TEST
One of the BEST networking commands.

TEST

   nslookup kubernetes.default
         Bash

HUGE RULE
If DNS fails:

   many services appear broken
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=109)

</details>

### Page 370

<details>
<summary>BIGGEST HIDDEN ISSUE NetworkPolicy blocking port 53. 288. wget = THE CON</summary>

~~~~text
BIGGEST HIDDEN ISSUE
NetworkPolicy blocking port 53.

288. wget = THE CONNECTIVITY TEST
Very useful.

TEST SERVICE

   wget -qO- service-name
         Bash

HUGE LESSON
Result                            Meaning

DNS fail                          name resolution issue

timeout                           connectivity/policy

refused                           targetPort/app

289. k exec = THE INSIDE VIEW
Extremely valuable.

USE FOR
Action                                      Example

check env vars                              env
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=110)

</details>

### Page 371

<details>
<summary>Action Example check files ls test networking wget test DNS nslookup EXA</summary>

~~~~text
Action                                              Example

check files                                         ls

test networking                                     wget

test DNS                                            nslookup

EXAMPLES

   k exec pod -- env
   k exec pod -- ls /config
   k exec pod -- nslookup service
         Bash

290. k get events
Very underrated.

WHY?
Because Kubernetes tells you:

   exactly what failed

COMMAND

   k get events --sort-by=.metadata.creationTimestamp
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=111)

</details>

### Page 372

<details>
<summary>GREAT FOR Issue Example scheduling insufficient cpu image pull unauthori</summary>

~~~~text
GREAT FOR
Issue                            Example

scheduling                       insufficient cpu

image pull                       unauthorized

probes                           failed checks

mounts                           volume issues

291. k top
Useful for resource questions.

COMMANDS

   k top pods
   k top nodes
         Bash

HUGE USE CASES
Symptom                          Meaning

high memory                      OOM risk

high CPU                         scaling issue

292. k rollout status
Very useful for Deployments.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=112)

</details>

### Page 373

<details>
<summary>COMMAND k rollout status deployment/web Bash HUGE BENEFIT Quick rollout</summary>

~~~~text
COMMAND

   k rollout status deployment/web
         Bash

HUGE BENEFIT
Quick rollout verification.

293. k rollout undo
Rollback command.

COMMAND

   k rollout undo deployment/web
         Bash

HUGE USE CASE
Bad deployment update during exam.

294. k get pvc
THE storage debugging command.

HUGE RULE
If PVC Pending:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=113)

</details>

### Page 374

<details>
<summary>Pod probably also Pending COMMAND k get pvc Bash 295. k describe pvc THE</summary>

~~~~text
   Pod probably also Pending

COMMAND

   k get pvc
         Bash

295. k describe pvc
THE root cause finder for storage.

CHECK

   k describe pvc
         Bash

LOOK FOR
Message                              Meaning

no storageclass                      provisioning issue

no PV available                      matching issue

296. k get svc
Still essential.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=114)

</details>

### Page 375

<details>
<summary>ALWAYS CHECK k get svc Bash VERIFY Field Why TYPE access mode PORT servi</summary>

~~~~text
ALWAYS CHECK

   k get svc
         Bash

VERIFY
Field                                Why

TYPE                                 access mode

PORT                                 service port

CLUSTER-IP                           internal IP

297. k get ingress
Important for networking tasks.

COMMAND

   k get ingress
         Bash

HUGE TRAP
Ingress exists but backend broken.

ALWAYS ALSO CHECK
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=115)

</details>

### Page 376

<details>
<summary>k get endpoints Bash 298. k describe quota Very important for “Forbidden</summary>

~~~~text
   k get endpoints
         Bash

298. k describe quota
Very important for “Forbidden” errors.

COMMAND

   k describe quota
         Bash

HUGE RULE
ResourceQuota silently blocks workloads.

299. THE UNIVERSAL CKAD TOOLKIT
If you memorize ONLY these:

   k describe
   k logs --previous
   k get endpoints
   kubectl auth can-i
   kubectl explain
   k exec
   nslookup
   wget
   k get events

you can solve MOST exam problems.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=116)

</details>

### Page 377

<details>
<summary>300. THE BIGGEST CKAD REALIZATION The exam is not mainly about: writing</summary>

~~~~text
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

                                  Sources

                                                   Give me more

CKAD Ultimate Survival Patterns — Part 15
The “tiny mistakes that destroy points” pack
This section is about:

   Small errors with massive consequences

The CKAD LOVES these.

Most failed tasks are caused by:

   one-line mistakes
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=117)

</details>

### Page 378

<details>
<summary>NOT complex Kubernetes theory. 301. WRONG NAMESPACE One of the BIGGEST p</summary>

~~~~text
NOT complex Kubernetes theory.

301. WRONG NAMESPACE
One of the BIGGEST point killers.

SYMPTOM

   Everything looks correct

but grading fails.

ALWAYS CHECK

   kubectl config current-context
         Bash

and:

   k get pods -A
         Bash

HUGE RULE
Correct YAML in wrong namespace:

   still = zero points

302. LABEL TYPO
Very common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=118)

</details>

### Page 379

<details>
<summary>EXAMPLE Pod label: app: nginx YAML Service selector: app: ngnix YAML RES</summary>

~~~~text
EXAMPLE
Pod label:

   app: nginx
         YAML

Service selector:

   app: ngnix
         YAML

RESULT

   No endpoints

ALWAYS VERIFY

   k get pods --show-labels
   k get endpoints
         Bash

303. WRONG targetPort
One of the MOST repeated traps.

EXAMPLE
Service:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=119)

</details>

### Page 380

<details>
<summary>targetPort: 8080 YAML Pod: containerPort: 80 YAML RESULT Connection refu</summary>

~~~~text
   targetPort: 8080
         YAML

Pod:

   containerPort: 80
         YAML

RESULT

   Connection refused

VERIFY

   k describe svc
   k describe pod
         Bash

304. WRONG CONTAINER NAME
Huge multi-container trap.

SYMPTOM

   Logs empty

or:

   wrong container debug
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=120)

</details>

### Page 381

<details>
<summary>FIX k logs pod -c container Bash ALWAYS CHECK k describe pod Bash 305. W</summary>

~~~~text
FIX

   k logs pod -c container
         Bash

ALWAYS CHECK

   k describe pod
         Bash

305. WRONG CONFIGMAP/SECRET KEY
Very common.

EXAMPLE
Secret contains:

   password
         YAML

Pod expects:

   passwd
         YAML

RESULT
Missing env var.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=121)

</details>

### Page 382

<details>
<summary>VERIFY k get secret -o yaml k exec pod -- env Bash 306. WRONG PATH IN PR</summary>

~~~~text
VERIFY

   k get secret -o yaml
   k exec pod -- env
         Bash

306. WRONG PATH IN PROBE
EXTREMELY common.

EXAMPLE
Probe:

   path: /health
         YAML

App exposes:

   /healthz
         YAML

RESULT
Readiness/Liveness failure.

CHECK

   k describe pod
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=122)

</details>

### Page 383

<details>
<summary>LOOK FOR Probe failed 307. WRONG PORT IN PROBE Very common. EXAMPLE App:</summary>

~~~~text
LOOK FOR

   Probe failed

307. WRONG PORT IN PROBE
Very common.

EXAMPLE
App:

   containerPort: 8080
         YAML

Probe:

   port: 80
         YAML

RESULT
Probe fails forever.

308. FORGETTING --previous
Huge exam mistake.

WRONG
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=123)

</details>

### Page 384

<details>
<summary>Bash k logs pod RIGHT k logs pod --previous Bash when restarts exist. HU</summary>

~~~~text
       Bash
   k logs pod

RIGHT

   k logs pod --previous
         Bash

when restarts exist.

HUGE LESSON
Current container may already be fresh.

309. WRONG VOLUME NAME
Very common.

HUGE RULE

   volumes.name
         YAML

must EXACTLY match:

   volumeMounts.name
         YAML

RESULT
Mount failure.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=124)

</details>

### Page 385

<details>
<summary>CHECK k describe pod Bash 310. WRONG MOUNT PATH Very common. EXAMPLE App</summary>

~~~~text
CHECK

   k describe pod
         Bash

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=125)

</details>

### Page 386

<details>
<summary>RESULT Forbidden VERIFY kubectl auth can-i Bash 312. FORGETTING RESOURCE</summary>

~~~~text
RESULT

   Forbidden

VERIFY

   kubectl auth can-i
         Bash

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=126)

</details>

### Page 387

<details>
<summary>REAL ISSUE DNS blocked. TEST nslookup kubernetes.default Bash 314. WRONG</summary>

~~~~text
REAL ISSUE
DNS blocked.

TEST

   nslookup kubernetes.default
         Bash

314. WRONG INGRESS HOST
Very common.

HUGE TRAP
Testing without Host header.

CORRECT TEST

   curl -H "Host: app.example.com"
         Bash

315. WRONG IMAGE TAG
Very common.

EXAMPLE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=127)

</details>

### Page 388

<details>
<summary>nginx:lates YAML instead of: nginx:latest YAML RESULT ImagePullBackOff C</summary>

~~~~text
   nginx:lates
         YAML

instead of:

   nginx:latest
         YAML

RESULT

   ImagePullBackOff

CHECK

   k describe pod
         Bash

316. FORGETTING READINESS
Huge exam pattern.

RESULT
Pod:

   Running

but Service fails.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=128)

</details>

### Page 389

<details>
<summary>WHY? Pod not Ready. CHECK k get pods Bash 317. WRONG SELECTOR IN DEPLOYM</summary>

~~~~text
WHY?
Pod not Ready.

CHECK

   k get pods
         Bash

317. WRONG SELECTOR IN DEPLOYMENT
Common.

RESULT
Deployment cannot manage Pods correctly.

HUGE RULE
Deployment selector MUST match template labels.

VERIFY

   k get deploy -o yaml
         Bash

318. FORGETTING initialDelaySeconds
Very common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=129)

</details>

### Page 390

<details>
<summary>RESULT Liveness kills app during startup. FIX initialDelaySeconds YAML o</summary>

~~~~text
RESULT
Liveness kills app during startup.

FIX

   initialDelaySeconds
         YAML

or:

   startupProbe
         YAML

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
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=130)

</details>
