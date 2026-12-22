[← Study index](README.md) · [Exercises](practice.md)

# Full study archive

[All sections](source-00.md) · Pages 456–520

### Page 456

<details>
<summary>HUGE BENEFIT Lower cognitive overload. 422. WRITING YAML FROM SCRATCH Hu</summary>

~~~~text
HUGE BENEFIT
Lower cognitive overload.

422. WRITING YAML FROM SCRATCH
Huge mistake.

BAD

   starting with empty file

BETTER

   k run nginx --image=nginx \
   --dry-run=client -o yaml
         Bash

HUGE BENEFITS
Avoid:

   schema mistakes
   indentation issues
   apiVersion mistakes

423. RANDOM DEBUGGING
Very common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=66)

</details>

### Page 457

<details>
<summary>BAD FLOW logs → ingress → PVC → RBAC → pod → service Random chaos. BETTE</summary>

~~~~text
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
         Bash

424. IGNORING EVENTS
Massive mistake.

HUGE RULE
Events often reveal:

   exact root cause

ALWAYS CHECK

         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=67)

</details>

### Page 458

<details>
<summary>as k describe pod LOOK FOR Events: 425. DEBUGGING WITHOUT --previous One</summary>

~~~~text
          as
   k describe pod

LOOK FOR

   Events:

425. DEBUGGING WITHOUT --previous
One of the MOST common mistakes.

WRONG

   k logs pod
         Bash

RIGHT

   k logs pod --previous
         Bash

when Pod restarted.

HUGE LESSON
Crash info may already be gone.

426. TRUSTING “RUNNING”
Very dangerous trap.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=68)

</details>

### Page 459

<details>
<summary>HUGE RULE Running ≠ healthy ALWAYS CHECK READY COMMAND k get pods Bash 4</summary>

~~~~text
HUGE RULE

   Running ≠ healthy

ALWAYS CHECK

   READY

COMMAND

   k get pods
         Bash

427. FORGETTING ENDPOINTS
One of the strongest exam habits.

HUGE RULE

   No endpoints = Service broken

ALWAYS CHECK

   k get endpoints
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=69)

</details>

### Page 460

<details>
<summary>428. OVER-DEBUGGING OBVIOUS ISSUES Massive time killer. EXAMPLE 30 minut</summary>

~~~~text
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

HUGE RULE
If stuck:

   move on

WHY?
One hard task can destroy:

   multiple easy tasks
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=70)

</details>

### Page 461

<details>
<summary>430. NOT VERIFYING AFTER FIXES Very common. HUGE RULE Never assume fix w</summary>

~~~~text
430. NOT VERIFYING AFTER FIXES
Very common.

HUGE RULE
Never assume fix worked.

ALWAYS VERIFY

   k get
   k describe
   k logs
          Bash

431. MANUAL TYPING EVERYWHERE
Hidden time loss.

USE
Technique                  Benefit

TAB                        speed

copy/paste                 accuracy

aliases                    faster commands

HUGE LESSON
Typos cost massive time.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=71)

</details>

### Page 462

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
         Bash

HUGE BENEFIT
Less YAML writing.

433. MEMORIZING EVERYTHING
Massive mental overload trap.

ELITE STRATEGY
Use:

   kubectl explain
         Bash

HUGE BENEFIT
Less memory pressure.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=72)

</details>

### Page 463

<details>
<summary>434. JUMPING BETWEEN CONTEXTS MENTALLY Huge ADHD overload source. BAD ne</summary>

~~~~text
434. JUMPING BETWEEN CONTEXTS MENTALLY
Huge ADHD overload source.

BAD

   networking → RBAC → storage → ingress

rapidly.

BETTER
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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=73)

</details>

### Page 464

<details>
<summary>436. CHANGING TOO MANY VARIABLES Huge mistake. BAD Modify: ports labels</summary>

~~~~text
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

437. NOT TESTING INSIDE THE POD
Very common.

HUGE BENEFIT
Real visibility.

USE

   k exec -it pod -- sh
          Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=74)

</details>

### Page 465

<details>
<summary>TEST Thing Command DNS nslookup HTTP wget env env files ls/cat 438. NOT</summary>

~~~~text
TEST
Thing                       Command

DNS                         nslookup

HTTP                        wget

env                         env

files                       ls/cat

438. NOT USING TEMP DEBUG PODS
Huge missed opportunity.

USE

   k run debug --rm -it \
   --image=busybox -- sh
         Bash

PERFECT FOR

   network testing
   DNS testing
   service testing

439. FORGETTING THE EXAM IS PATTERN-BASED
Critical insight.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=75)

</details>

### Page 466

<details>
<summary>HUGE REALITY CKAD repeats: same failure patterns constantly EXAMPLES Sym</summary>

~~~~text
HUGE REALITY
CKAD repeats:

   same failure patterns constantly

EXAMPLES
Symptom                                         Likely issue

No endpoints                                    selector

CrashLoopBackOff                                logs

Pending                                         PVC/resources

Forbidden                                       RBAC/quota

404 ingress                                     host/path

440. THE BIGGEST CKAD TIME SECRET
The strongest candidates are NOT necessarily:

   the best Kubernetes experts

They are the candidates who:

   waste the least time

That creates:

   speed
   calmness
   high score

                                 Sources
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=76)

</details>

### Page 467

<details>
<summary>Give me more CKAD Ultimate Survival Patterns — Part 22 The “kubectl refl</summary>

~~~~text
                                                         Give me more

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
         Bash

INSTANT INFORMATION
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=77)

</details>

### Page 468

<details>
<summary>Column Meaning STATUS lifecycle READY health RESTARTS crash history HUGE</summary>

~~~~text
Column                              Meaning

STATUS                              lifecycle

READY                               health

RESTARTS                            crash history

HUGE RULE

   READY matters more than STATUS

442. SEE MORE DETAILS FAST

COMMAND

   k get pods -o wide
         Bash

HUGE BENEFITS
See:

   node
   IP
   scheduling

VERY USEFUL FOR
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=78)

</details>

### Page 469

<details>
<summary>network debugging 443. SEE LABELS FAST Very important. COMMAND k get pod</summary>

~~~~text
   network debugging

443. SEE LABELS FAST
Very important.

COMMAND

   k get pods --show-labels
         Bash

HUGE USE CASES
Topic                         Why

Services                      selectors

NetworkPolicies               pod matching

Deployments                   labels

444. DESCRIBE EVERYTHING
The king debugging habit.

COMMANDS

   k describe pod
   k describe svc

         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=79)

</details>

### Page 470

<details>
<summary>Bash k describe ingress HUGE RULE Events often reveal: exact root cause</summary>

~~~~text
         Bash
   k describe ingress

HUGE RULE
Events often reveal:

   exact root cause

445. LOGS FIRST
Very important reflex.

COMMAND

   k logs pod
         Bash

IF RESTARTS EXIST
Immediately:

   k logs pod --previous
         Bash

HUGE LESSON
Crash info may only exist there.

446. CHECK ENDPOINTS AUTOMATICALLY
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=80)

</details>

### Page 471

<details>
<summary>Strongest networking reflex. COMMAND k get endpoints Bash HUGE RULE No e</summary>

~~~~text
Strongest networking reflex.

COMMAND

   k get endpoints
         Bash

HUGE RULE

   No endpoints = broken Service routing

447. EXEC INTO POD AUTOMATICALLY
Very important.

COMMAND

   k exec -it pod -- sh
         Bash

USE FOR
Test                                       Command

env vars                                   env

DNS                                        nslookup

HTTP                                       wget
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=81)

</details>

### Page 472

<details>
<summary>Test Command files ls/cat 448. TEST DNS AUTOMATICALLY Very powerful habi</summary>

~~~~text
Test                              Command

files                             ls/cat

448. TEST DNS AUTOMATICALLY
Very powerful habit.

COMMAND

   nslookup kubernetes.default
         Bash

HUGE RULE
DNS failure breaks MANY things.

449. TEST CONNECTIVITY AUTOMATICALLY
Very important.

COMMAND

   wget -qO- service-name
         Bash

HUGE DIFFERENCE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=82)

</details>

### Page 473

<details>
<summary>Result Meaning timeout connectivity refused app/port DNS fail resolution</summary>

~~~~text
Result                                  Meaning

timeout                                 connectivity

refused                                 app/port

DNS fail                                resolution

450. VERIFY RBAC AUTOMATICALLY
Very important.

COMMAND

   kubectl auth can-i
         Bash

EXAMPLE

   kubectl auth can-i get pods \
   --as system:serviceaccount:dev:app
         Bash

HUGE BENEFIT
Immediate permission verification.

451. GENERATE YAML AUTOMATICALLY
Massive exam speed advantage.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=83)

</details>

### Page 474

<details>
<summary>COMMAND k run nginx --image=nginx \ --dry-run=client -o yaml Bash HUGE B</summary>

~~~~text
COMMAND

   k run nginx --image=nginx \
   --dry-run=client -o yaml
         Bash

HUGE BENEFITS
Avoid:

   schema errors
   indentation issues
   apiVersion mistakes

452. USE kubectl explain AUTOMATICALLY
Very important.

COMMANDS

   kubectl explain pod.spec
   kubectl explain pod.spec.volumes
   kubectl explain pod.spec.containers
         Bash

HUGE BENEFIT
Less memorization pressure.

453. CHECK EVENTS AUTOMATICALLY
Very underrated reflex.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=84)

</details>

### Page 475

<details>
<summary>COMMAND k get events --sort-by=.metadata.creationTimestamp Bash GREAT FO</summary>

~~~~text
COMMAND

   k get events --sort-by=.metadata.creationTimestamp
         Bash

GREAT FOR
Issue                                            Example

scheduling                                       insufficient CPU

image pull                                       auth issue

probes                                           failures

454. CHECK PVC FAST
Very important.

COMMANDS

   k get pvc
   k describe pvc
         Bash

HUGE RULE
PVC Pending often blocks Pods.

455. CHECK DEPLOYMENT FAST
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=85)

</details>

### Page 476

<details>
<summary>Very useful. COMMANDS k rollout status deployment/app k get rs Bash HUGE</summary>

~~~~text
Very useful.

COMMANDS

   k rollout status deployment/app
   k get rs
         Bash

HUGE BENEFIT
Fast rollout visibility.

456. TEST CRONJOBS FAST
Huge time saver.

COMMAND

   kubectl create job \
   --from=cronjob/app test
         Bash

HUGE RULE
Never wait for schedule.

457. CREATE DEBUG POD FAST
Very important networking tool.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=86)

</details>

### Page 477

<details>
<summary>COMMAND k run debug --rm -it \ --image=busybox -- sh Bash PERFECT FOR DN</summary>

~~~~text
COMMAND

   k run debug --rm -it \
   --image=busybox -- sh
         Bash

PERFECT FOR

   DNS tests
   network tests
   Service tests

458. SWITCH CONTEXT FAST
Critical exam reflex.

COMMANDS

   kubectl config current-context
   kubectl config use-context
         Bash

HUGE RULE
Wrong context:

   zero points

459. VERIFY AFTER EVERY TASK
Strongest exam habit.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=87)

</details>

### Page 478

<details>
<summary>MINIMUM CHECKS k get k describe k logs Bash HUGE LESSON Verification cre</summary>

~~~~text
MINIMUM CHECKS

   k get
   k describe
   k logs
         Bash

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

                                  Sources

                                                   Give me more

CKAD Ultimate Survival Patterns — Part 23
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=88)

</details>

### Page 479

<details>
<summary>The “what the grader REALLY checks” pack This section is about: How CKAD</summary>

~~~~text
The “what the grader REALLY checks” pack
This section is about:

   How CKAD tasks are actually evaluated

This changes how you should think during the exam.

461. THE GRADER DOES NOT CARE ABOUT BEAUTIFUL
YAML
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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=89)

</details>

### Page 480

<details>
<summary>Resource Checked Pod exists/running Service exists/routes ConfigMap exis</summary>

~~~~text
Resource                Checked

Pod                     exists/running

Service                 exists/routes

ConfigMap               exists

Secret                  exists

PVC                     bound

HUGE RULE
If resource missing:

   zero points

463. THE GRADER CHECKS NAMES EXACTLY
Massive exam trap.

HUGE RULE
Names must match:

   EXACTLY

EXAMPLE
Required:

   web-pod
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=90)

</details>

### Page 481

<details>
<summary>You create: webpod RESULT wrong answer HUGE STRATEGY Copy names directly</summary>

~~~~text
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
         Bash

and:

         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=91)

</details>

### Page 482

<details>
<summary>k get pods -A 465. THE GRADER CHECKS FUNCTIONALITY Not only creation. EX</summary>

~~~~text
   k get pods -A

465. THE GRADER CHECKS FUNCTIONALITY
Not only creation.

EXAMPLES
Task                        What grader checks

Service                     traffic works

Probe                       health behaves correctly

RBAC                        permissions work

NetworkPolicy               traffic blocked/allowed

HUGE LESSON
Always TEST behavior.

466. THE GRADER CHECKS LABEL MATCHING
Very common hidden issue.

EXAMPLE
Service selector:

   app: nginx
         YAML

Pod labels:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=92)

</details>

### Page 483

<details>
<summary>app: web YAML RESULT No endpoints. HUGE RULE Selectors must match EXACTL</summary>

~~~~text
   app: web
         YAML

RESULT
No endpoints.

HUGE RULE
Selectors must match EXACTLY.

467. THE GRADER CHECKS PORT CONNECTIVITY
Very common.

HUGE TRAP
Wrong:

   targetPort
         YAML

RESULT
Service exists…

but traffic fails.

ALWAYS VERIFY
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=93)

</details>

### Page 484

<details>
<summary>k get endpoints Bash 468. THE GRADER CHECKS PROBES Very important. HUGE</summary>

~~~~text
   k get endpoints
         Bash

468. THE GRADER CHECKS PROBES
Very important.

HUGE LESSON
Pod can be:

   Running but failing probes

RESULT
Service traffic broken.

CHECK

   k describe pod
         Bash

469. THE GRADER CHECKS RBAC FUNCTIONALLY
Very important.

HUGE RULE
Creating Role is NOT enough.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=94)

</details>

### Page 485

<details>
<summary>Permissions must actually work. VERIFY kubectl auth can-i Bash 470. THE</summary>

~~~~text
Permissions must actually work.

VERIFY

   kubectl auth can-i
         Bash

470. THE GRADER CHECKS NETWORKPOLICY BEHAVIOR
Very important.

HUGE LESSON
Policy existence alone is insufficient.

Traffic behavior matters.

VERIFY

   wget
   nslookup
         Bash

471. THE GRADER CHECKS PVC BINDING
Very common.

HUGE RULE
PVC must be:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=95)

</details>

### Page 486

<details>
<summary>Bound NOT: Pending VERIFY k get pvc Bash 472. THE GRADER CHECKS CONTAINE</summary>

~~~~text
   Bound

NOT:

   Pending

VERIFY

   k get pvc
         Bash

472. THE GRADER CHECKS CONTAINER IMAGE
Very common trap.

HUGE RULE
Wrong image tag:

   fails grading

VERIFY

   k describe pod
         Bash

473. THE GRADER CHECKS ENV VARIABLES
Very common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=96)

</details>

### Page 487

<details>
<summary>HUGE TRAPS Issue Frequency wrong key HIGH wrong Secret HIGH typo HIGH VE</summary>

~~~~text
HUGE TRAPS
Issue                      Frequency

wrong key                  HIGH

wrong Secret               HIGH

typo                       HIGH

VERIFY INSIDE POD

   k exec pod -- env
         Bash

474. THE GRADER CHECKS MOUNTED FILES
Very important.

HUGE RULE
Mount existence matters.

VERIFY

   k exec pod -- ls
   k exec pod -- cat
         Bash

475. THE GRADER CHECKS ROLLING UPDATES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=97)

</details>

### Page 488

<details>
<summary>Deployment behavior matters. VERIFY k rollout status deployment/app Bash</summary>

~~~~text
Deployment behavior matters.

VERIFY

   k rollout status deployment/app
         Bash

HUGE LESSON
Deployment object existing alone is insufficient.

476. THE GRADER CHECKS MULTI-CONTAINER
FUNCTIONALITY
Very common.

HUGE TRAPS
Trap                                                 Frequency

sidecar not running                                  HIGH

wrong shared volume                                  HIGH

VERIFY

   k describe pod
   k logs -c
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=98)

</details>

### Page 489

<details>
<summary>477. THE GRADER CHECKS DNS/NETWORKING Especially with: Services Ingress</summary>

~~~~text
477. THE GRADER CHECKS DNS/NETWORKING
Especially with:

   Services
   Ingress
   NetworkPolicy

VERIFY

   nslookup
   wget
   curl
         Bash

478. THE GRADER CHECKS WHAT QUESTION ASKED
Huge psychological trap.

BAD STRATEGY
Over-engineering.

EXAMPLE
Question asks:

   Create Pod

Candidate creates:

   Deployment + Service + Ingress
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=99)

</details>

### Page 490

<details>
<summary>HUGE LESSON Do ONLY what asked. 479. THE GRADER REWARDS VERIFICATION The</summary>

~~~~text
HUGE LESSON
Do ONLY what asked.

479. THE GRADER REWARDS VERIFICATION
The best candidates constantly verify:

   resource
   behavior
   connectivity
   permissions

HUGE BENEFIT
Catches silent failures early.

480. THE BIGGEST CKAD GRADING SECRET
The exam rewards:

   working Kubernetes behavior

NOT:

   beautiful theory

The strongest candidates focus on:

   fast functional correctness

That creates:

   higher scores
   less wasted time
   better reliability
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=100)

</details>

### Page 491

<details>
<summary>Sources Give me more CKAD Ultimate Survival Patterns — Part 24 The “MOST</summary>

~~~~text
                                 Sources

                                                                             Give me more

CKAD Ultimate Survival Patterns — Part 24
The “MOST COMMON REAL CKAD TASKS” pack
This section is about:

   Tasks that appear constantly in practice exams and real CKAD-style environments

Not exact exam leaks.

But:

   high-frequency Kubernetes patterns

that repeatedly show up.

481. “FIX THE BROKEN SERVICE”
EXTREMELY common.

SYMPTOMS

   curl fails
   timeout
   no response

MOST COMMON CAUSES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=101)

</details>

### Page 492

<details>
<summary>Cause Frequency selector mismatch VERY HIGH wrong targetPort VERY HIGH P</summary>

~~~~text
Cause                                 Frequency

selector mismatch                     VERY HIGH

wrong targetPort                      VERY HIGH

Pods not Ready                        HIGH

FAST FLOW

   k get svc
   k get endpoints
   k get pods --show-labels
   k describe svc
         Bash

HUGE SECRET

   Endpoints reveal truth instantly

482. “FIX CRASHLOOPBACKOFF”
One of the MOST common.

FAST FLOW

   k logs pod --previous
   k describe pod
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=102)

</details>

### Page 493

<details>
<summary>MOST COMMON CAUSES Cause Frequency env var missing VERY HIGH app startup</summary>

~~~~text
MOST COMMON CAUSES
Cause                           Frequency

env var missing                 VERY HIGH

app startup failure             HIGH

bad command/args                HIGH

probe too aggressive            MEDIUM

HUGE RULE

   --previous is mandatory

483. “CREATE CONFIGMAP + CONSUME IT”
Very common.

MOST COMMON TASKS
Pattern                      Frequency

env                          VERY HIGH

envFrom                      HIGH

mounted volume               HIGH

HUGE TRAPS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=103)

</details>

### Page 494

<details>
<summary>Trap Frequency wrong key VERY HIGH typo in ConfigMap name HIGH indentati</summary>

~~~~text
Trap                          Frequency

wrong key                     VERY HIGH

typo in ConfigMap name        HIGH

indentation                   MEDIUM

VERIFY INSIDE POD

   env
   ls
   cat
         Bash

484. “CREATE SECRET + CONSUME IT”
Very common.

HUGE TRAPS
Trap                          Frequency

wrong key                     VERY HIGH

secretName typo               HIGH

env vs volume confusion       HIGH

VERIFY
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=104)

</details>

### Page 495

<details>
<summary>k exec pod -- env Bash k exec pod -- ls 485. “FIX READINESS PROBE” EXTRE</summary>

~~~~text
   k exec pod -- env
       Bash
   k exec pod -- ls

485. “FIX READINESS PROBE”
EXTREMELY common.

HUGE SYMPTOM

   Running but 0/1 Ready

MOST COMMON CAUSES
Cause                        Frequency

wrong path                   VERY HIGH

wrong port                   VERY HIGH

app slow startup             HIGH

FAST FLOW

   k describe pod
   wget localhost
         Bash

486. “FIX LIVENESS PROBE”
Very common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=105)

</details>

### Page 496

<details>
<summary>HUGE SYMPTOM restarts increasing MOST COMMON CAUSES Cause Frequency init</summary>

~~~~text
HUGE SYMPTOM

   restarts increasing

MOST COMMON CAUSES
Cause                         Frequency

initialDelay too low          VERY HIGH

wrong endpoint                HIGH

HUGE FIX
Increase:

   initialDelaySeconds
         YAML

487. “CREATE NETWORKPOLICY”
Very common.

MOST COMMON EXAM GOAL
Allow:

   specific Pods only

HUGE TRAPS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=106)

</details>

### Page 497

<details>
<summary>Trap Frequency wrong labels VERY HIGH DNS blocked HIGH wrong namespaceSe</summary>

~~~~text
Trap                              Frequency

wrong labels                      VERY HIGH

DNS blocked                       HIGH

wrong namespaceSelector           MEDIUM

VERIFY

   wget
   nslookup
         Bash

488. “FIX INGRESS”
Very common.

HUGE SYMPTOMS
Error                     Meaning

404                       rule mismatch

502                       backend issue

503                       no endpoints

FAST FLOW
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=107)

</details>

### Page 498

<details>
<summary>k describe ingress Bash k get svc k get endpoints HUGE TRAP Forgetting:</summary>

~~~~text
   k describe ingress
       Bash
   k get svc
   k get endpoints

HUGE TRAP
Forgetting:

   curl -H "Host: ..."
         Bash

489. “FIX RBAC”
Very common.

HUGE SYMPTOM

   Forbidden

FAST FLOW

   kubectl auth can-i
   k describe role
   k describe rolebinding
         Bash

MOST COMMON CAUSE
Wrong namespace.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=108)

</details>

### Page 499

<details>
<summary>490. “FIX PVC PENDING” Very common. FAST FLOW k get pvc k describe pvc k</summary>

~~~~text
490. “FIX PVC PENDING”
Very common.

FAST FLOW

   k get pvc
   k describe pvc
   k get sc
         Bash

MOST COMMON CAUSES
Cause                        Frequency

no StorageClass              VERY HIGH

access mode mismatch         HIGH

capacity mismatch            HIGH

491. “CREATE MULTI-CONTAINER POD”
Very common.

MOST COMMON PATTERN

   main app + sidecar

HUGE TRAPS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=109)

</details>

### Page 500

<details>
<summary>Trap Frequency shared volume missing VERY HIGH wrong container logs HIGH</summary>

~~~~text
Trap                                  Frequency

shared volume missing                 VERY HIGH

wrong container logs                  HIGH

VERIFY

   k logs -c
         Bash

492. “CREATE INITCONTAINER”
Very common.

MOST COMMON GOAL

   prepare files before app starts

HUGE TRAP
Wrong shared volume.

VERIFY

   k describe pod
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=110)

</details>

### Page 501

<details>
<summary>493. “FIX IMAGEPULLBACKOFF” Very common. FAST FLOW k describe pod Bash M</summary>

~~~~text
493. “FIX IMAGEPULLBACKOFF”
Very common.

FAST FLOW

   k describe pod
         Bash

MOST COMMON CAUSES
Cause                         Frequency

image typo                    VERY HIGH

wrong tag                     HIGH

private registry auth         MEDIUM

494. “CREATE SERVICEACCOUNT + RBAC”
Very common.

HUGE FLOW

   k create sa
   Role
   RoleBinding
   kubectl auth can-i
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=111)

</details>

### Page 502

<details>
<summary>HUGE TRAP Wrong namespace binding. 495. “FIX HPA” Appears sometimes. HUG</summary>

~~~~text
HUGE TRAP
Wrong namespace binding.

495. “FIX HPA”
Appears sometimes.

HUGE REQUIREMENTS
Requirement                Frequency

metrics-server             VERY HIGH

CPU requests               VERY HIGH

VERIFY

   k top pods
   k describe hpa
         Bash

496. “ROLLING UPDATE + ROLLBACK”
Very common.

FLOW

   k set image
   k rollout status
   k rollout undo
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=112)

</details>

### Page 503

<details>
<summary>HUGE TRAP Pods unhealthy after rollout. 497. “DEBUG DNS” More common tha</summary>

~~~~text
HUGE TRAP
Pods unhealthy after rollout.

497. “DEBUG DNS”
More common than people expect.

FAST FLOW

   nslookup service
         Bash

HUGE RULE
DNS issues can look like:

   network issues

498. “FIX PENDING POD”
Very common.

MOST COMMON CAUSES
Cause                              Frequency

insufficient CPU/memory            VERY HIGH

PVC issue                          HIGH

nodeSelector mismatch              HIGH
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=113)

</details>

### Page 504

<details>
<summary>Cause Frequency taints MEDIUM FAST FLOW k describe pod Bash 499. “GENERA</summary>

~~~~text
Cause                              Frequency

taints                             MEDIUM

FAST FLOW

   k describe pod
         Bash

499. “GENERATE YAML FAST”
Extremely important.

HUGE EXAM ADVANTAGE

   --dry-run=client -o yaml
         Bash

HUGE BENEFIT
Avoids:

   typing
   schema errors
   indentation problems

500. THE BIGGEST REAL CKAD SECRET
Most CKAD tasks are NOT random.

They repeatedly test:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=114)

</details>

### Page 505

<details>
<summary>same Kubernetes failure patterns The strongest candidates recognize: sym</summary>

~~~~text
   same Kubernetes failure patterns

The strongest candidates recognize:

   symptom → probable cause → fastest verification → fastest fix

almost automatically.

                                 Sources

                                                                   Give me more

CKAD Ultimate Survival Patterns — Part 25
The “ultra-high probability exam traps” pack
These are the traps that repeatedly destroy points during CKAD.

Not because they are hard…

but because:

   they are sneaky

501. SERVICE SELECTOR DOES NOT MATCH POD LABELS
The KING of CKAD traps.

SYMPTOM

   Service exists
   but app unreachable
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=115)

</details>

### Page 506

<details>
<summary>CHECK k get svc k get endpoints k get pods --show-labels Bash HUGE CLUE</summary>

~~~~text
CHECK

   k get svc
   k get endpoints
   k get pods --show-labels
         Bash

HUGE CLUE

   Endpoints: <none>

502. WRONG targetPort
EXTREMELY common.

EXAMPLE
Service:

   targetPort: 8080
         YAML

Pod:

   containerPort: 80
         YAML

RESULT
Traffic broken.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=116)

</details>

### Page 507

<details>
<summary>HUGE FIX Match: targetPort ↔ actual container port 503. POD RUNNING BUT</summary>

~~~~text
HUGE FIX
Match:

   targetPort ↔ actual container port

503. POD RUNNING BUT NOT READY
Massive exam trap.

HUGE LESSON

   Running ≠ receiving traffic

CHECK

   k get pods
         Bash

LOOK FOR

   0/1

MOST COMMON CAUSES
Cause                                   Frequency

readiness path typo                     VERY HIGH

wrong port                              VERY HIGH
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=117)

</details>

### Page 508

<details>
<summary>504. FORGETTING --previous Very common. WRONG k logs pod Bash RIGHT k lo</summary>

~~~~text
504. FORGETTING --previous
Very common.

WRONG

   k logs pod
         Bash

RIGHT

   k logs pod --previous
         Bash

for restarted containers.

HUGE LESSON
Crash logs may already be gone.

505. WRONG NAMESPACE
One of the MOST painful mistakes.

HUGE RULE
Correct solution in wrong namespace:

   fails grading
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=118)

</details>

### Page 509

<details>
<summary>ALWAYS CHECK kubectl config current-context Bash 506. FORGETTING TO VERI</summary>

~~~~text
ALWAYS CHECK

   kubectl config current-context
         Bash

506. FORGETTING TO VERIFY
Massive hidden killer.

HUGE RULE
Never assume.

VERIFY.

MINIMUM

   k get
   k describe
         Bash

BETTER

   k logs
   k exec
         Bash

507. USING WRONG CONTAINER LOGS
Very common in sidecars.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=119)

</details>

### Page 510

<details>
<summary>HUGE FIX k logs pod -c container-name Bash HUGE TRAP Default logs may sh</summary>

~~~~text
HUGE FIX

   k logs pod -c container-name
         Bash

HUGE TRAP
Default logs may show wrong container.

508. NETWORKPOLICY LABEL MISMATCH
EXTREMELY common.

HUGE RULE
Policies are:

   100% label-driven

CHECK

   k get pods --show-labels
         Bash

509. FORGETTING DNS IN NETWORKPOLICY
Very sneaky.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=120)

</details>

### Page 511

<details>
<summary>SYMPTOM network looks broken but actually: DNS blocked VERIFY nslookup k</summary>

~~~~text
SYMPTOM

   network looks broken

but actually:

   DNS blocked

VERIFY

   nslookup kubernetes.default
         Bash

510. PVC EXISTS BUT NEVER BINDS
Very common.

HUGE CHECK

   k get pvc
         Bash

LOOK FOR

   Pending

MOST COMMON CAUSES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=121)

</details>

### Page 512

<details>
<summary>Cause Frequency no StorageClass VERY HIGH access mode mismatch HIGH 511.</summary>

~~~~text
Cause                                    Frequency

no StorageClass                          VERY HIGH

access mode mismatch                     HIGH

511. WRONG IMAGE TAG
Painfully common.

HUGE RULE

   nginx ≠ nginx:1.25

if question specifies version.

VERIFY

   k describe pod
         Bash

512. BAD YAML INDENTATION
Very common under stress.

HUGE TRAPS
Area                             Frequency

probes                           VERY HIGH

env                              HIGH
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=122)

</details>

### Page 513

<details>
<summary>Area Frequency volumeMounts HIGH HUGE STRATEGY Generate base YAML first.</summary>

~~~~text
Area                              Frequency

volumeMounts                      HIGH

HUGE STRATEGY
Generate base YAML first.

513. READINESS/LIVENESS CONFUSION
Extremely common.

HUGE DIFFERENCE
Probe                             Purpose

readiness                         traffic

liveness                          restart

HUGE RESULT
Wrong probe type creates chaos.

514. MOUNT PATH TYPO
Very common.

HUGE SYMPTOM

   file not found
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=123)

</details>

### Page 514

<details>
<summary>VERIFY INSIDE POD ls cat Bash 515. WRONG SECRET/CONFIGMAP KEY Very commo</summary>

~~~~text
VERIFY INSIDE POD

   ls
   cat
         Bash

515. WRONG SECRET/CONFIGMAP KEY
Very common.

HUGE TRAP
Resource exists…

but key typo breaks app.

VERIFY

   k get cm -o yaml
   k get secret -o yaml
         Bash

516. NODESELECTOR WITH NO MATCHING NODE
Classic Pending trap.

VERIFY

         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=124)

</details>

### Page 515

<details>
<summary>k get nodes --show-labels HUGE RESULT Pod Pending forever 517. RBAC BOUN</summary>

~~~~text
   k get nodes --show-labels

HUGE RESULT

   Pod Pending forever

517. RBAC BOUND TO WRONG SUBJECT
Very common.

HUGE TRAPS
Mistake                         Frequency

wrong namespace                 VERY HIGH

wrong ServiceAccount            HIGH

VERIFY

   kubectl auth can-i
         Bash

518. FORGETTING HOST HEADER IN INGRESS TESTS
EXTREMELY common.

WRONG
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=125)

</details>

### Page 516

<details>
<summary>curl ingress-ip Bash RIGHT curl -H &quot;Host: app.example.com&quot; Bash 519. PAN</summary>

~~~~text
   curl ingress-ip
         Bash

RIGHT

   curl -H "Host: app.example.com"
         Bash

519. PANIC EDITING
Very dangerous.

HUGE RULE
Do NOT modify:

   10 things at once

BETTER

   change one thing
   verify

520. THE BIGGEST CKAD TRAP SECRET
The exam is usually NOT testing:

   advanced Kubernetes theory

It mostly tests:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=126)

</details>

### Page 517

<details>
<summary>whether you can avoid common operational mistakes under: time pressure s</summary>

~~~~text
   whether you can avoid common operational mistakes

under:

   time pressure
   stress
   fatigue

                                 Sources

                                                              Give me more

CKAD Ultimate Survival Patterns — Part 26
The “ADHD survival system” pack
This section is about:

   How to avoid cognitive overload during CKAD

because the exam is NOT only Kubernetes.

It is also:

   attention management

521. NEVER HOLD TOO MANY THINGS IN MEMORY
Massive ADHD trap.

BAD
Trying to remember:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=127)

</details>

### Page 518

<details>
<summary>ports labels resource names paths all mentally. ELITE STRATEGY Keep: ter</summary>

~~~~text
   ports
   labels
   resource names
   paths

all mentally.

ELITE STRATEGY
Keep:

   terminal
   question
   verification

visible at all times.

HUGE BENEFIT
Less working-memory overload.

522. COPY-PASTE EVERYTHING IMPORTANT
Very strong exam habit.

COPY
Thing                           Why

Pod names                       avoid typos

labels                          exact matching

namespaces                      grading safety

image tags                      avoid version mistakes
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=128)

</details>

### Page 519

<details>
<summary>HUGE LESSON Typing errors create: invisible failures 523. USE A FIXED DE</summary>

~~~~text
HUGE LESSON
Typing errors create:

   invisible failures

523. USE A FIXED DEBUGGING ORDER
Critical ADHD strategy.

BAD
Random jumping.

GOOD
Always:

   k get
   k describe
   k logs
         Bash

HUGE BENEFIT
Lower mental chaos.

524. KEEP COMMAND PATTERNS IDENTICAL
Very powerful.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=129)

</details>

### Page 520

<details>
<summary>EXAMPLE Always debug networking with: k get svc k get endpoints k get po</summary>

~~~~text
EXAMPLE
Always debug networking with:

   k get svc
   k get endpoints
   k get pods --show-labels
         Bash

HUGE BENEFIT
Commands become:

   automatic

525. REDUCE DECISION FATIGUE
Massive hidden exam killer.

BAD
Constantly asking:

   “What should I do now?”

BETTER
Predefined flows.

EXAMPLE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part4.pdf#page=130)

</details>
