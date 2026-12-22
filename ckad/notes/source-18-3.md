[← Study index](README.md) · [Exercises](practice.md)

# Extended collection

[Browse the numbered revision cards](patterns.md)

[All sections](source-18.md) · Pages 131–195

### Page 131

<details>
<summary>HUGE BENEFIT Catches silent failures early. 480. THE BIGGEST CKAD GRADIN</summary>

~~~~text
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

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=131)

</details>

### Page 132

<details>
<summary>CKAD Ultimate Survival Patterns — Part 24 The “MOST COMMON REAL CKAD TAS</summary>

~~~~text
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
          Cause                                               Frequency
          selector mismatch                                   VERY HIGH
          wrong targetPort                                    VERY HIGH
          Pods not Ready                                      HIGH

FAST FLOW
          k get svc
          k get endpoints
          k get pods --show-labels
          k describe svc

HUGE SECRET

Endpoints reveal truth instantly

482. “FIX CRASHLOOPBACKOFF”

One of the MOST common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=132)

</details>

### Page 133

<details>
<summary>FAST FLOW k logs pod --previous k describe pod MOST COMMON CAUSES Cause</summary>

~~~~text
FAST FLOW
       k logs pod --previous
       k describe pod

MOST COMMON CAUSES
        Cause                          Frequency
        env var missing                VERY HIGH
        app startup failure            HIGH
        bad command/args               HIGH
        probe too aggressive           MEDIUM

HUGE RULE

--previous is mandatory

483. “CREATE CONFIGMAP + CONSUME IT”

Very common.

MOST COMMON TASKS
        Pattern                        Frequency
        env                            VERY HIGH
        envFrom                        HIGH
        mounted volume                 HIGH

HUGE TRAPS
        Trap                           Frequency
        wrong key                      VERY HIGH
        typo in ConfigMap name         HIGH
        indentation                    MEDIUM

VERIFY INSIDE POD

env
ls
cat

484. “CREATE SECRET + CONSUME IT”

Very common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=133)

</details>

### Page 134

<details>
<summary>HUGE TRAPS Trap Frequency wrong key VERY HIGH secretName typo HIGH env v</summary>

~~~~text
HUGE TRAPS
         Trap                      Frequency
         wrong key                 VERY HIGH
         secretName typo           HIGH
         env vs volume confusion   HIGH

VERIFY
        k exec pod -- env
        k exec pod -- ls

485. “FIX READINESS PROBE”

EXTREMELY common.

HUGE SYMPTOM

Running but 0/1 Ready

MOST COMMON CAUSES
         Cause                     Frequency
         wrong path                VERY HIGH
         wrong port                VERY HIGH
         app slow startup          HIGH

FAST FLOW
        k describe pod
        wget localhost

486. “FIX LIVENESS PROBE”

Very common.

HUGE SYMPTOM

restarts increasing

MOST COMMON CAUSES
         Cause                     Frequency
         initialDelay too low      VERY HIGH
         wrong endpoint            HIGH
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=134)

</details>

### Page 135

<details>
<summary>HUGE FIX initialDelaySeconds 487. “CREATE NETWORKPOLICY” Very common. MO</summary>

~~~~text
HUGE FIX

initialDelaySeconds

487. “CREATE NETWORKPOLICY”

Very common.

MOST COMMON EXAM GOAL

Allow:

specific Pods only

HUGE TRAPS
         Trap                      Frequency
         wrong labels              VERY HIGH
         DNS blocked               HIGH
         wrong namespaceSelector   MEDIUM

VERIFY
         wget
         nslookup

488. “FIX INGRESS”

Very common.

HUGE SYMPTOMS
         Error                     Meaning
         404                       rule mismatch
         502                       backend issue
         503                       no endpoints

FAST FLOW
         k describe ingress
         k get svc
         k get endpoints

HUGE TRAP
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=135)

</details>

### Page 136

<details>
<summary>Forgetting: curl -H &quot;Host: ...&quot; 489. “FIX RBAC” Very common. HUGE SYMPTO</summary>

~~~~text
Forgetting:
        curl -H "Host: ..."

489. “FIX RBAC”

Very common.

HUGE SYMPTOM

Forbidden

FAST FLOW
        kubectl auth can-i
        k describe role
        k describe rolebinding

MOST COMMON CAUSE

Wrong namespace.

490. “FIX PVC PENDING”

Very common.

FAST FLOW
        k get pvc
        k describe pvc
        k get sc

MOST COMMON CAUSES
         Cause                      Frequency
         no StorageClass            VERY HIGH
         access mode mismatch       HIGH
         capacity mismatch          HIGH

491. “CREATE MULTI-CONTAINER POD”

Very common.

MOST COMMON PATTERN

main app + sidecar
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=136)

</details>

### Page 137

<details>
<summary>HUGE TRAPS Trap Frequency shared volume missing VERY HIGH wrong containe</summary>

~~~~text
HUGE TRAPS
         Trap                         Frequency
         shared volume missing        VERY HIGH
         wrong container logs         HIGH

VERIFY
        k logs -c

492. “CREATE INITCONTAINER”

Very common.

MOST COMMON GOAL

prepare files before app starts

HUGE TRAP

Wrong shared volume.

VERIFY
        k describe pod

493. “FIX IMAGEPULLBACKOFF”

Very common.

FAST FLOW
        k describe pod

MOST COMMON CAUSES
         Cause                        Frequency
         image typo                   VERY HIGH
         wrong tag                    HIGH
         private registry auth        MEDIUM

494. “CREATE SERVICEACCOUNT + RBAC”

Very common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=137)

</details>

### Page 138

<details>
<summary>HUGE FLOW k create sa Role RoleBinding kubectl auth can-i HUGE TRAP Wron</summary>

~~~~text
HUGE FLOW
        k create sa

Role
RoleBinding
        kubectl auth can-i

HUGE TRAP

Wrong namespace binding.

495. “FIX HPA”

Appears sometimes.

HUGE REQUIREMENTS
         Requirement               Frequency
         metrics-server            VERY HIGH
         CPU requests              VERY HIGH

VERIFY
        k top pods
        k describe hpa

496. “ROLLING UPDATE + ROLLBACK”

Very common.

FLOW
        k set image
        k rollout status
        k rollout undo

HUGE TRAP

Pods unhealthy after rollout.

497. “DEBUG DNS”

More common than people expect.

FAST FLOW
        nslookup service
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=138)

</details>

### Page 139

<details>
<summary>HUGE RULE DNS issues can look like: network issues 498. “FIX PENDING POD</summary>

~~~~text
HUGE RULE

DNS issues can look like:

network issues

498. “FIX PENDING POD”

Very common.

MOST COMMON CAUSES
          Cause                                                 Frequency
          insufficient CPU/memory                               VERY HIGH
          PVC issue                                             HIGH
          nodeSelector mismatch                                 HIGH
          taints                                                MEDIUM

FAST FLOW
          k describe pod

499. “GENERATE YAML FAST”

Extremely important.

HUGE EXAM ADVANTAGE
          --dry-run=client -o yaml

HUGE BENEFIT

Avoids:

typing
schema errors
indentation problems

500. THE BIGGEST REAL CKAD SECRET

Most CKAD tasks are NOT random.

They repeatedly test:

same Kubernetes failure patterns

The strongest candidates recognize:

symptom → probable cause → fastest verification → fastest fix
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=139)

</details>

### Page 140

<details>
<summary>almost automatically.</summary>

~~~~text
almost automatically.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=140)

</details>

### Page 141

<details>
<summary>CKAD Ultimate Survival Patterns — Part 25 The “ultra-high probability ex</summary>

~~~~text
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

CHECK
        k get svc
        k get endpoints
        k get pods --show-labels

HUGE CLUE

Endpoints:

502. WRONG `targetPort`

EXTREMELY common.

EXAMPLE

Service:

targetPort: 8080

Pod:

containerPort: 80

RESULT

Traffic broken.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=141)

</details>

### Page 142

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

LOOK FOR

0/1

MOST COMMON CAUSES
         Cause                       Frequency
         readiness path typo         VERY HIGH
         wrong port                  VERY HIGH

504. FORGETTING `--previous`

Very common.

WRONG
         k logs pod

RIGHT
         k logs pod --previous

for restarted containers.

HUGE LESSON

Crash logs may already be gone.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=142)

</details>

### Page 143

<details>
<summary>505. WRONG NAMESPACE One of the MOST painful mistakes. HUGE RULE Correct</summary>

~~~~text
505. WRONG NAMESPACE

One of the MOST painful mistakes.

HUGE RULE

Correct solution in wrong namespace:

fails grading

ALWAYS CHECK
        kubectl config current-context

506. FORGETTING TO VERIFY

Massive hidden killer.

HUGE RULE

Never assume.

VERIFY.

MINIMUM
        k get
        k describe

BETTER
        k logs
        k exec

507. USING WRONG CONTAINER LOGS

Very common in sidecars.

HUGE FIX
        k logs pod -c container-name

HUGE TRAP

Default logs may show wrong container.

508. NETWORKPOLICY LABEL MISMATCH

EXTREMELY common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=143)

</details>

### Page 144

<details>
<summary>HUGE RULE Policies are: 100% label-driven CHECK k get pods --show-labels</summary>

~~~~text
HUGE RULE

Policies are:

100% label-driven

CHECK
        k get pods --show-labels

509. FORGETTING DNS IN NETWORKPOLICY

Very sneaky.

SYMPTOM

network looks broken

but actually:

DNS blocked

VERIFY
        nslookup kubernetes.default

510. PVC EXISTS BUT NEVER BINDS

Very common.

HUGE CHECK
        k get pvc

LOOK FOR

Pending

MOST COMMON CAUSES
          Cause                        Frequency
          no StorageClass              VERY HIGH
          access mode mismatch         HIGH

511. WRONG IMAGE TAG
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=144)

</details>

### Page 145

<details>
<summary>Painfully common. HUGE RULE nginx ≠ nginx:1.25 if question specifies ver</summary>

~~~~text
Painfully common.

HUGE RULE

nginx ≠ nginx:1.25

if question specifies version.

VERIFY
        k describe pod

512. BAD YAML INDENTATION

Very common under stress.

HUGE TRAPS
         Area                       Frequency
         probes                     VERY HIGH
         env                        HIGH
         volumeMounts               HIGH

HUGE STRATEGY

Generate base YAML first.

513. READINESS/LIVENESS CONFUSION

Extremely common.

HUGE DIFFERENCE
         Probe                      Purpose
         readiness                  traffic
         liveness                   restart

HUGE RESULT

Wrong probe type creates chaos.

514. MOUNT PATH TYPO

Very common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=145)

</details>

### Page 146

<details>
<summary>HUGE SYMPTOM file not found VERIFY INSIDE POD ls cat 515. WRONG SECRET/C</summary>

~~~~text
HUGE SYMPTOM

file not found

VERIFY INSIDE POD

ls
cat

515. WRONG SECRET/CONFIGMAP KEY

Very common.

HUGE TRAP

Resource exists…

but key typo breaks app.

VERIFY
        k get cm -o yaml
        k get secret -o yaml

516. NODESELECTOR WITH NO MATCHING NODE

Classic Pending trap.

VERIFY
        k get nodes --show-labels

HUGE RESULT

Pod Pending forever

517. RBAC BOUND TO WRONG SUBJECT

Very common.

HUGE TRAPS
         Mistake                    Frequency
         wrong namespace            VERY HIGH
         wrong ServiceAccount       HIGH
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=146)

</details>

### Page 147

<details>
<summary>VERIFY kubectl auth can-i 518. FORGETTING HOST HEADER IN INGRESS TESTS E</summary>

~~~~text
VERIFY
          kubectl auth can-i

518. FORGETTING HOST HEADER IN INGRESS TESTS

EXTREMELY common.

WRONG
          curl ingress-ip

RIGHT
          curl -H "Host: app.example.com"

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

whether you can avoid common operational mistakes

under:

time pressure
stress
fatigue
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=147)

</details>

### Page 148

<details>
<summary>CKAD Ultimate Survival Patterns — Part 26 The “ADHD survival system” pac</summary>

~~~~text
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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=148)

</details>

### Page 149

<details>
<summary>labels exact matching namespaces grading safety image tags avoid version</summary>

~~~~text
          labels                     exact matching
          namespaces                 grading safety
          image tags                 avoid version mistakes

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

HUGE BENEFIT
Lower mental chaos.

524. KEEP COMMAND PATTERNS IDENTICAL
Very powerful.

EXAMPLE
Always debug networking with:
          k get svc
          k get endpoints
          k get pods --show-labels

HUGE BENEFIT
Commands become:

automatic

525. REDUCE DECISION FATIGUE
Massive hidden exam killer.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=149)

</details>

### Page 150

<details>
<summary>BAD Constantly asking: “What should I do now?” BETTER Predefined flows.</summary>

~~~~text
BAD
Constantly asking:

“What should I do now?”

BETTER
Predefined flows.

EXAMPLE
            Problem                 Automatic flow
            CrashLoopBackOff        logs --previous
            Service broken          endpoints
            Pending                 describe pod
            Forbidden               auth can-i

526. USE VISUAL PATTERNS
Very important for ADHD.

STRONG CANDIDATES RECOGNIZE:
env:
volumeMounts:
resources:
readinessProbe:

visually.

HUGE BENEFIT
Less reading.

527. NEVER OVER-READ THE QUESTION
Very important.

HUGE RULE
Find ONLY:

resource type
name
namespace
required behavior
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=150)

</details>

### Page 151

<details>
<summary>HUGE DANGER Over-analysis wastes focus. 528. VERIFY CONSTANTLY ADHD brai</summary>

~~~~text
HUGE DANGER
Over-analysis wastes focus.

528. VERIFY CONSTANTLY
ADHD brains benefit massively from feedback loops.

AFTER EVERY TASK
        k get
        k describe

HUGE BENEFIT
Immediate correction.

529. AVOID “PERFECTION MODE”
Huge hidden danger.

BAD
Trying to make:

beautiful YAML

GOOD
Focus on:

functional Kubernetes behavior

530. USE IMPERATIVE COMMANDS AGGRESSIVELY
Massive ADHD advantage.

EXAMPLES
        k create deployment
        k expose
        k scale
        k set image

HUGE BENEFIT
Less YAML editing.

531. LIMIT CONTEXT SWITCHING
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=151)

</details>

### Page 152

<details>
<summary>Very important. BAD RBAC → ingress → storage → probes rapidly. BETTER Fi</summary>

~~~~text
Very important.

BAD
RBAC → ingress → storage → probes

rapidly.

BETTER
Finish ONE flow completely.

HUGE BENEFIT
Lower mental fragmentation.

532. USE MINI-WINS
Very effective psychologically.

EXAMPLE
After each solved task:

mentally reset

HUGE BENEFIT
Prevents spiral stress.

533. DO NOT PANIC ON HARD QUESTIONS
Critical.

HUGE RULE
Some questions are intentionally:

time traps

ELITE STRATEGY
Skip quickly.

Return later.

HUGE BENEFIT
Protects easy points.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=152)

</details>

### Page 153

<details>
<summary>534. KEEP TERMINAL OUTPUT CLEAN Underrated ADHD optimization. USE clear</summary>

~~~~text
534. KEEP TERMINAL OUTPUT CLEAN
Underrated ADHD optimization.

USE
         clear

often.

HUGE BENEFIT
Less visual overload.

535. USE SHORT COMMANDS
Very important.

EXAMPLES
k
         kgp
         kgs

HUGE BENEFIT
Less typing fatigue.

536. TRUST REPETITION
Huge mental advantage.

REALITY
CKAD repeats:

same patterns constantly

HUGE BENEFIT
Recognition becomes automatic.

537. USE “CHECKPOINT THINKING”
Very powerful.

ASK
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=153)

</details>

### Page 154

<details>
<summary>What EXACTLY is broken? before changing anything. HUGE BENEFIT Prevents</summary>

~~~~text
What EXACTLY is broken?

before changing anything.

HUGE BENEFIT
Prevents random edits.

538. NEVER DEBUG BLINDLY
Critical.

ALWAYS VERIFY FIRST
            k describe
            k logs
            k get endpoints

HUGE BENEFIT
Evidence-based debugging.

539. THINK IN “SYMPTOM → ROOT CAUSE”
Elite mindset.

EXAMPLES
            Symptom                                 Most likely cause
            no endpoints                            selector
            CrashLoopBackOff                        app/env
            Pending                                 resources/PVC
            Forbidden                               RBAC
            404 ingress                             host/path

540. THE BIGGEST ADHD CKAD SECRET
The strongest ADHD-friendly CKAD strategy is NOT:

trying harder

It is:

reducing cognitive friction

through:

repeatable flows
visual patterns
automatic habits
fast verification
lower mental load
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=154)

</details>

### Page 155

<details>
<summary>CKAD Ultimate Survival Patterns — Part 27 The “hidden kubectl superpower</summary>

~~~~text
            CKAD Ultimate Survival Patterns — Part 27
The “hidden kubectl superpowers” pack
These are commands and tricks that save HUGE amounts of time during CKAD.

Most candidates underuse them.

Elite candidates use them constantly.

541. `kubectl explain`
One of the BIGGEST exam weapons.

WHY?
Because it replaces:

guessing YAML structure

EXAMPLES
          kubectl explain pod.spec
          kubectl explain deployment.spec.strategy
          kubectl explain pod.spec.containers.resources

HUGE BENEFIT
Less memorization.

542. RECURSIVE EXPLAIN
Massive hidden feature.

COMMAND
          kubectl explain pod --recursive

HUGE BENEFIT
Shows entire schema tree quickly.

PERFECT FOR
probes
securityContext
volumes

543. JSONPATH = MASSIVE SPEED BOOST
Very powerful.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=155)

</details>

### Page 156

<details>
<summary>EXAMPLES k get pod nginx -o jsonpath=&#x27;{.status.phase}&#x27; GET IMAGE FAST k</summary>

~~~~text
EXAMPLES
           k get pod nginx -o jsonpath='{.status.phase}'

GET IMAGE FAST
           k get pod nginx -o jsonpath='{.spec.containers[*].image}'

GET NODE FAST
           k get pod nginx -o jsonpath='{.spec.nodeName}'

HUGE BENEFIT
No huge YAML reading.

544. WATCH MODE
Very underrated.

COMMAND
           k get pods -w

PERFECT FOR
rollouts
probe debugging
restarts

HUGE BENEFIT
Live visibility.

545. CUSTOM COLUMNS
Very powerful for debugging.

EXAMPLE
           k get pods -o custom-columns=\

NAME:.metadata.name,\
STATUS:.status.phase,\
READY:.status.containerStatuses[*].ready

HUGE BENEFIT
Focused information only.

546. SORTING OUTPUT
Very useful.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=156)

</details>

### Page 157

<details>
<summary>EXAMPLE k get pods --sort-by=.metadata.creationTimestamp PERFECT FOR fin</summary>

~~~~text
EXAMPLE
         k get pods --sort-by=.metadata.creationTimestamp

PERFECT FOR
finding newest failing Pods

547. LABEL FILTERING
Extremely important.

COMMAND
         k get pods -l app=nginx

HUGE BENEFIT
Fast resource isolation.

548. FIELD SELECTORS
Very underrated.

EXAMPLES
         k get pods --field-selector=status.phase=Running

EVENTS ONLY WARNINGS
         k get events --field-selector type=Warning

HUGE BENEFIT
Less noise.

549. DRY RUN YAML GENERATION
One of the MOST important exam tools.

COMMAND
         k run nginx --image=nginx \

--dry-run=client -o yaml

HUGE BENEFITS
Avoid:

apiVersion errors
indentation mistakes
schema issues
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=157)

</details>

### Page 158

<details>
<summary>550. INLINE EDITING WITH `kubectl edit` Very powerful. COMMAND k edit de</summary>

~~~~text
550. INLINE EDITING WITH `kubectl edit`
Very powerful.

COMMAND
        k edit deployment nginx

PERFECT FOR
small fixes

HUGE TRAP
Be careful with indentation.

551. FAST SCALING
Very useful.

COMMAND
        k scale deployment web \

--replicas=5

HUGE BENEFIT
Instant rollout changes.

552. FAST IMAGE UPDATE
Very important.

COMMAND
        k set image deployment/web \

nginx=nginx:1.25

HUGE BENEFIT
Faster than YAML editing.

553. PORT FORWARDING
Very underrated debugging trick.

COMMAND
        k port-forward svc/web 8080:80
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=158)

</details>

### Page 159

<details>
<summary>HUGE BENEFIT Direct local testing. PERFECT FOR Services apps HTTP checks</summary>

~~~~text
HUGE BENEFIT
Direct local testing.

PERFECT FOR
Services
apps
HTTP checks

554. TEMP DEBUG PODS
One of the strongest networking tools.

COMMAND
          k run debug --rm -it \

--image=busybox -- sh

PERFECT FOR
DNS
network
wget
curl

555. COPYING FILES
Useful sometimes.

COMMAND
          k cp local.txt pod:/tmp/

HUGE USE CASES
config testing
debugging

556. EXECUTION SHORTCUTS
Very useful.

EXAMPLES
          k exec pod -- env
          k exec pod -- ls /etc/config
          k exec pod -- cat /etc/hosts

HUGE BENEFIT
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=159)

</details>

### Page 160

<details>
<summary>Fast inside visibility. 557. ALL RESOURCES VIEW Very useful. COMMAND k g</summary>

~~~~text
Fast inside visibility.

557. ALL RESOURCES VIEW
Very useful.

COMMAND
          k get all

HUGE BENEFIT
Quick environment overview.

HUGE LIMITATION
Does NOT show:

ConfigMaps
Secrets
Ingress
PVCs

558. EVENTS TIMELINE
Very powerful for troubleshooting.

COMMAND
          k get events \

--sort-by=.metadata.creationTimestamp

HUGE BENEFIT
See failure sequence clearly.

559. ROLLOUT COMMANDS
Critical deployment tools.

EXAMPLES
          k rollout status deployment/web
          k rollout undo deployment/web
          k rollout history deployment/web

HUGE BENEFIT
Safe deployment management.

560. THE BIGGEST KUBECTL SECRET
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=160)

</details>

### Page 161

<details>
<summary>Strong CKAD candidates do NOT memorize: thousands of commands They maste</summary>

~~~~text
Strong CKAD candidates do NOT memorize:

thousands of commands

They master a SMALL SET of:

high-leverage kubectl superpowers

used repeatedly for:

creation
verification
debugging
repair
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=161)

</details>

### Page 162

<details>
<summary>CKAD Ultimate Survival Patterns — Part 28 The “high-frequency YAML snipp</summary>

~~~~text
            CKAD Ultimate Survival Patterns — Part 28
The “high-frequency YAML snippets” pack
These are the YAML fragments you should recognize instantly during the exam.

The goal:

see Kubernetes YAML like visual blocks

instead of reading line-by-line.

561. BASIC CONTAINER PATTERN
The foundation of almost everything.

PATTERN
         containers:
         - name: nginx

image: nginx

HUGE RULE
Almost every Pod question starts here.

562. PORT EXPOSURE PATTERN
Very common.

PATTERN
         ports:
         - containerPort: 8080

HUGE TRAP
This does NOT expose a Service.

It only documents/open ports in container spec.

563. ENV VARIABLE PATTERN
Extremely common.

PATTERN
         env:
         - name: APP_MODE

value: production

HUGE TRAP
Indentation mistakes.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=162)

</details>

### Page 163

<details>
<summary>564. CONFIGMAP ENV PATTERN Very common. PATTERN env: - name: DB_HOST val</summary>

~~~~text
564. CONFIGMAP ENV PATTERN
Very common.

PATTERN
        env:
        - name: DB_HOST

valueFrom:
configMapKeyRef:
name: db-config
key: host

HUGE TRAP
Wrong key.

565. SECRET ENV PATTERN
Very common.

PATTERN
        env:
        - name: PASSWORD

valueFrom:
secretKeyRef:
name: db-secret
key: password

HUGE TRAP
Wrong secretName.

566. `envFrom` PATTERN
Very common.

PATTERN
        envFrom:
        - configMapRef:

name: app-config

HUGE DIFFERENCE
env = one variable
envFrom = all variables

567. CONFIGMAP VOLUME PATTERN
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=163)

</details>

### Page 164

<details>
<summary>Very common. PATTERN volumes: - name: config configMap: name: app-config</summary>

~~~~text
Very common.

PATTERN
           volumes:
           - name: config

configMap:
name: app-config

and:

volumeMounts:
           - name: config

mountPath: /etc/config

HUGE RULE
Volume names must match EXACTLY.

568. SECRET VOLUME PATTERN
Very common.

PATTERN
           volumes:
           - name: secret-volume

secret:
secretName: app-secret

HUGE TRAP
name:

vs:

secretName:

569. EMPTYDIR PATTERN
Very common in multi-container questions.

PATTERN
           volumes:
           - name: shared

emptyDir: {}

HUGE USE CASES
sidecars
shared files
cache
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=164)

</details>

### Page 165

<details>
<summary>570. PVC MOUNT PATTERN Very common. PATTERN volumes: - name: data persis</summary>

~~~~text
570. PVC MOUNT PATTERN
Very common.

PATTERN
           volumes:
           - name: data

persistentVolumeClaim:
claimName: my-pvc

HUGE RULE
PVC must already exist.

571. READINESS PROBE PATTERN
Extremely common.

PATTERN
           readinessProbe:

httpGet:
path: /health
port: 8080

HUGE RULE
Controls:

traffic

572. LIVENESS PROBE PATTERN
Very common.

PATTERN
           livenessProbe:

httpGet:
path: /healthz
port: 8080

HUGE RULE
Controls:

restart

573. RESOURCE REQUESTS/LIMITS PATTERN
Extremely common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=165)

</details>

### Page 166

<details>
<summary>PATTERN resources: requests: cpu: &quot;100m&quot; memory: &quot;128Mi&quot; limits: cpu: &quot;5</summary>

~~~~text
PATTERN
          resources:

requests:
cpu: "100m"
memory: "128Mi"
limits:
cpu: "500m"
memory: "512Mi"

HUGE LESSON
requests = guaranteed
limits = maximum

574. SECURITYCONTEXT PATTERN
Very common.

PATTERN
          securityContext:

runAsNonRoot: true
runAsUser: 1000

HUGE USE CASE
PodSecurity restrictions.

575. CAPABILITIES DROP PATTERN
Very common.

PATTERN
          securityContext:

capabilities:
drop:
- ALL

HUGE TRAP
Indentation.

576. INITCONTAINER PATTERN
Very common.

PATTERN
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=166)

</details>

### Page 167

<details>
<summary>initContainers: - name: init image: busybox HUGE RULE Runs BEFORE app co</summary>

~~~~text
initContainers:
          - name: init

image: busybox

HUGE RULE
Runs BEFORE app containers.

577. SIDECAR PATTERN
Very common.

PATTERN
          containers:
          - name: app
          - name: sidecar

HUGE USE CASES
logging
proxies
shared files

578. NODESELECTOR PATTERN
Common.

PATTERN
          nodeSelector:

disk: ssd

HUGE TRAP
No matching node labels.

579. TOLERATION PATTERN
Common.

PATTERN
          tolerations:
          - key: "special"

operator: "Exists"

HUGE RULE
Allows scheduling onto tainted nodes.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=167)

</details>

### Page 168

<details>
<summary>580. THE BIGGEST YAML RECOGNITION SECRET Strong CKAD candidates stop thi</summary>

~~~~text
580. THE BIGGEST YAML RECOGNITION SECRET
Strong CKAD candidates stop thinking:

“How do I write this YAML?”

Instead they recognize:

repeatable Kubernetes visual patterns

almost instantly.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=168)

</details>

### Page 169

<details>
<summary>CKAD Ultimate Survival Patterns — Part 29 The “Deployment &amp; rollout mast</summary>

~~~~text
               CKAD Ultimate Survival Patterns — Part 29
The “Deployment & rollout mastery” pack
This section is about one of the MOST tested CKAD areas:

Deployments
rollouts
updates
availability

Many candidates lose points here because they don’t understand:

what Kubernetes is actually doing during updates

581. DEPLOYMENT = DESIRED STATE ENGINE
Core concept.

HUGE IDEA
You declare:

desired state

Kubernetes continuously tries to enforce it.

EXAMPLE
           replicas: 3

means:

Kubernetes constantly tries to keep 3 Pods alive

582. REPLICASET RELATIONSHIP
Very important.

HUGE RULE
Deployment manages:

ReplicaSets

ReplicaSets manage:

Pods

VERY IMPORTANT COMMAND
           k get rs

HUGE BENEFIT
Shows rollout history.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=169)

</details>

### Page 170

<details>
<summary>583. FAST DEPLOYMENT CREATION Extremely important. COMMAND k create depl</summary>

~~~~text
583. FAST DEPLOYMENT CREATION
Extremely important.

COMMAND
        k create deployment web \

--image=nginx

HUGE BENEFIT
Faster than YAML.

584. FAST SCALING
Very common.

COMMAND
        k scale deployment web \

--replicas=5

HUGE LESSON
Scaling Deployment changes ReplicaSet size automatically.

585. FAST IMAGE UPDATE
One of the MOST important rollout commands.

COMMAND
        k set image deployment/web \

nginx=nginx:1.25

HUGE BENEFIT
No YAML editing required.

586. ROLLOUT STATUS
Critical command.

COMMAND
        k rollout status deployment/web

HUGE BENEFIT
Tracks update progress live.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=170)

</details>

### Page 171

<details>
<summary>HUGE SYMPTOMS hangs forever = Pods unhealthy waiting = probes failing 58</summary>

~~~~text
HUGE SYMPTOMS
hangs forever = Pods unhealthy
waiting = probes failing

587. ROLLBACK COMMAND
Extremely important.

COMMAND
        k rollout undo deployment/web

HUGE LESSON
Rollback is often:

faster than debugging

588. ROLLOUT HISTORY
Very useful.

COMMAND
        k rollout history deployment/web

HUGE BENEFIT
See revisions quickly.

589. SPECIFIC REVISION ROLLBACK
Less common but important.

COMMAND
        k rollout undo deployment/web \

--to-revision=2

HUGE BENEFIT
Precise recovery.

590. ROLLING UPDATE STRATEGY
Very important concept.

DEFAULT STRATEGY
RollingUpdate
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=171)

</details>

### Page 172

<details>
<summary>HUGE BENEFIT No downtime updates. TWO IMPORTANT VALUES maxUnavailable =</summary>

~~~~text
HUGE BENEFIT
No downtime updates.

TWO IMPORTANT VALUES
          maxUnavailable = Pods allowed down
          maxSurge = extra Pods allowed

591. READINESS PROBES CONTROL ROLLOUTS
Critical insight.

HUGE RULE
Deployment waits for:

Ready Pods

before continuing rollout.

HUGE RESULT
Broken readiness probe can:

freeze rollout

592. DEPLOYMENT DEBUG FLOW
Very important.

FLOW
          k rollout status deployment/web
          k describe deployment web
          k get rs
          k get pods

HUGE BENEFIT
Full rollout visibility.

593. IMAGEPULLBACKOFF DURING ROLLOUT
Very common.

HUGE SYMPTOM
Rollout hangs.

CHECK
          k describe pod

MOST COMMON CAUSES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=172)

</details>

### Page 173

<details>
<summary>wrong image tag = VERY HIGH image typo = HIGH 594. CRASHLOOPBACKOFF DURI</summary>

~~~~text
wrong image tag = VERY HIGH
image typo = HIGH

594. CRASHLOOPBACKOFF DURING ROLLOUT
Very common.

HUGE SYMPTOM
New Pods fail repeatedly.

FAST FLOW
        k logs pod --previous

MOST COMMON CAUSES
env vars missing = VERY HIGH
config mismatch = HIGH

595. ZERO-DOWNTIME SECRET
Very important.

HUGE RULE
Kubernetes avoids traffic to Pods failing:

readiness probes

HUGE RESULT
Correct readiness probes enable:

safe rolling updates

596. `kubectl rollout pause`
Less common but powerful.

COMMAND
        k rollout pause deployment/web

HUGE BENEFIT
Freeze rollout safely.

RESUME
        k rollout resume deployment/web
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=173)

</details>

### Page 174

<details>
<summary>597. WATCHING PODS LIVE Very useful during updates. COMMAND k get pods -</summary>

~~~~text
597. WATCHING PODS LIVE
Very useful during updates.

COMMAND
         k get pods -w

HUGE BENEFIT
Observe rollout behavior live.

598. DEPLOYMENT LABELS ARE CRITICAL
Very important.

HUGE RULE
Deployment selectors must match Pod labels.

HUGE RESULT
Mismatch can break:

ReplicaSet ownership

599. FASTEST SAFE ROLLOUT FLOW
Elite habit.

FLOW
         k set image
         k rollout status
         k get pods
         k logs

HUGE BENEFIT
Fast verification + fast rollback if needed.

600. THE BIGGEST DEPLOYMENT SECRET
Strong CKAD candidates understand that Deployments are NOT:

just “containers running”

They are:

continuous reconciliation systems

where:

probes
ReplicaSets
selectors
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=174)

</details>

### Page 175

<details>
<summary>images rollouts all interact together.</summary>

~~~~text
images
rollouts

all interact together.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=175)

</details>

### Page 176

<details>
<summary>CKAD Ultimate Survival Patterns — Part 31 The “storage &amp; volume mastery”</summary>

~~~~text
                CKAD Ultimate Survival Patterns — Part 31
The “storage & volume mastery” pack
Storage questions are VERY common in CKAD.
Most failures happen because candidates confuse:
ephemeral storage
vs
persistent storage

621. EMPTYDIR = TEMPORARY STORAGE
Core concept.

HUGE RULE
`emptyDir` lives:
as long as Pod lives

HUGE RESULT
Pod deleted:
data disappears

622. EMPTYDIR USE CASES
Very common.

BEST USES
sidecars = VERY HIGH
shared files = HIGH
cache = HIGH

PATTERN
         volumes:

- name: shared
emptyDir: {}

623. PVC = PERSISTENT STORAGE
Critical concept.

HUGE RULE
PVC survives:
Pod restarts/recreation

HUGE USE CASES
databases = persistence
uploads = persistence
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=176)

</details>

### Page 177

<details>
<summary>stateful apps = persistence 624. PVC MOUNT PATTERN Very common. PATTERN</summary>

~~~~text
stateful apps = persistence

624. PVC MOUNT PATTERN
Very common.

PATTERN
         volumes:

- name: data
persistentVolumeClaim:
claimName: my-pvc

HUGE RULE
PVC must exist FIRST.

625. PVC DEBUG FLOW
Critical exam habit.

FLOW
         k get pvc
         k describe pvc
         k get pv

HUGE LESSON
PVC Pending often blocks Pods.

626. PVC STATUS MEANINGS
Very important.

STATUSES
Bound = working
Pending = no storage available

HUGE RULE
Pending PVC = storage problem

627. STORAGECLASS ISSUES
Extremely common.

HUGE SYMPTOMS
PVC never binds.

CHECK
         k get sc

MOST COMMON CAUSES
no default SC = VERY HIGH
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=177)

</details>

### Page 178

<details>
<summary>wrong StorageClass name = HIGH 628. ACCESS MODES Important concept. COMM</summary>

~~~~text
wrong StorageClass name = HIGH

628. ACCESS MODES
Important concept.

COMMON MODES
ReadWriteOnce = single node
ReadOnlyMany = shared read
ReadWriteMany = shared write

HUGE TRAP
Access mode mismatch.

629. VOLUMEMOUNTS + VOLUMES MUST MATCH
One of the BIGGEST YAML traps.

EXAMPLE
         volumes:

- name: data
must match:
volumeMounts:
- name: data

HUGE RESULT
Mismatch breaks mounting.

630. CONFIGMAP VOLUME PATTERN
Very common.

PATTERN
         configMap:

name: app-config

HUGE RESULT
Each key becomes:
a file

VERIFY
ls
cat
inside Pod.

631. SECRET VOLUME PATTERN
Very common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=178)

</details>

### Page 179

<details>
<summary>HUGE RULE Secrets mounted as files automatically decode: base64 values H</summary>

~~~~text
HUGE RULE
Secrets mounted as files automatically decode:
base64 values

HUGE BENEFIT
Apps read plain text.

632. READONLY SECRET MOUNTS
Very common.

PATTERN
         readOnly: true

HUGE USE CASE
Safer secret handling.

633. INITCONTAINER + SHARED VOLUME
Extremely common pattern.

HUGE FLOW
InitContainer writes files
→
main container reads files

HUGE REQUIREMENT
Shared volume.

634. SIDECAR + SHARED VOLUME
Very common.

HUGE FLOW
app writes logs
→
sidecar reads logs

HUGE REQUIREMENT
Shared `emptyDir`.

635. HOSTPATH VOLUMES
Sometimes appears.

HUGE RULE
Mounts node filesystem directly.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=179)

</details>

### Page 180

<details>
<summary>HUGE WARNING Usually: not production-safe 636. SUBPATH TRAP Sneaky issue</summary>

~~~~text
HUGE WARNING
Usually:
not production-safe

636. SUBPATH TRAP
Sneaky issue.

HUGE RESULT
Wrong `subPath` can hide files unexpectedly.

VERIFY INSIDE POD
ls
pwd

637. FILE PERMISSIONS ISSUES
Sometimes appears.

HUGE SYMPTOM
permission denied

COMMON FIX
             securityContext:

fsGroup:

638. STORAGE DEBUGGING INSIDE POD
Very important.

ALWAYS VERIFY
             k exec -it pod -- sh

CHECK
files = ls
content = cat
permissions = id / ls -l
persistence = write/read

639. THE FASTEST STORAGE TROUBLESHOOTING MINDSET
Very important.

THINK
Is storage:
missing
not mounted
not persistent
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=180)

</details>

### Page 181

<details>
<summary>permission blocked or Pending? 640. THE BIGGEST STORAGE SECRET Most CKAD</summary>

~~~~text
permission blocked
or Pending?

640. THE BIGGEST STORAGE SECRET
Most CKAD storage questions are NOT about:
advanced storage systems
They are usually about:
mount correctness
PVC binding
shared volumes
ephemeral vs persistent behavior
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=181)

</details>

### Page 182

<details>
<summary>CKAD Ultimate Survival Patterns — Part 32 The “probes mastery” pack Heal</summary>

~~~~text
                CKAD Ultimate Survival Patterns — Part 32
The “probes mastery” pack
Health probes are one of the MOST important CKAD topics.
They appear constantly because they test whether you understand:
how Kubernetes decides:
traffic
health
restarts
availability

641. READINESS PROBE = TRAFFIC CONTROL
Core concept.

HUGE RULE
Readiness determines:
Can this Pod receive traffic?

HUGE RESULT
Failing readiness:
Pod removed from Service endpoints

642. LIVENESS PROBE = RESTART CONTROL
Critical distinction.

HUGE RULE
Liveness determines:
Should Kubernetes restart this container?

HUGE RESULT
Failing liveness:
container restart

643. STARTUP PROBE = SLOW APP PROTECTION
Very important.

HUGE PURPOSE
Protects slow apps during startup.

HUGE BENEFIT
Prevents:
liveness probe killing app too early
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=182)

</details>

### Page 183

<details>
<summary>644. READINESS PROBE PATTERN Extremely common. PATTERN readinessProbe: h</summary>

~~~~text
644. READINESS PROBE PATTERN
Extremely common.

PATTERN
           readinessProbe:

httpGet:
path: /health
port: 8080

HUGE TRAPS
wrong path = VERY HIGH
wrong port = VERY HIGH

645. LIVENESS PROBE PATTERN
Very common.

PATTERN
           livenessProbe:

httpGet:
path: /healthz
port: 8080

HUGE TRAP
Probe too aggressive.

646. PROBE DEBUG FLOW
Critical exam reflex.

FLOW
           k describe pod
           k logs pod

LOOK FOR
probe failed
inside Events.

647. THE BIGGEST READINESS LESSON
Very important.

HUGE RULE
Pod can be:
Running
but:
not Ready
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=183)

</details>

### Page 184

<details>
<summary>HUGE RESULT Service appears broken. 648. READINESS + ENDPOINTS CONNECTIO</summary>

~~~~text
HUGE RESULT
Service appears broken.

648. READINESS + ENDPOINTS CONNECTION
Critical insight.

HUGE RULE
Only Ready Pods appear in:
          k get endpoints

HUGE DEBUGGING BENEFIT
Endpoints instantly reveal readiness problems.

649. COMMON PROBE TYPES
Important.

TYPES
httpGet = HTTP apps
tcpSocket = open port check
exec = custom commands

650. EXEC PROBE PATTERN
Common.

PATTERN
          exec:

command:
- cat
- /tmp/healthy

HUGE USE CASE
Custom health logic.

651. TCP PROBE PATTERN
Less common but important.

PATTERN
          tcpSocket:

port: 3306

HUGE USE CASE
Database/socket checks.

652. INITIAL DELAY SECONDS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=184)

</details>

### Page 185

<details>
<summary>One of the BIGGEST traps. HUGE RULE Without enough delay: healthy apps m</summary>

~~~~text
One of the BIGGEST traps.

HUGE RULE
Without enough delay:
healthy apps may restart forever

COMMON FIX
         initialDelaySeconds: 30

653. PERIOD SECONDS
Important tuning field.

HUGE ROLE
Controls:
how often probe runs

HUGE TRAP
Too frequent probes increase instability.

654. TIMEOUT SECONDS
Very important.

HUGE RULE
Slow apps may fail if timeout too small.

COMMON FIX
         timeoutSeconds: 5

655. FAILURE THRESHOLD
Important concept.

HUGE ROLE
How many failures before Kubernetes reacts.

HUGE BENEFIT
Avoids false positives.

656. MANUAL PROBE TESTING
Very important exam habit.

INSIDE POD
         wget -qO- localhost:8080/health

HUGE BENEFIT
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=185)

</details>

### Page 186

<details>
<summary>Tests real behavior directly. 657. PROBE DEBUGGING INSIDE CONTAINER Crit</summary>

~~~~text
Tests real behavior directly.

657. PROBE DEBUGGING INSIDE CONTAINER
Critical.

ALWAYS CHECK
path = typo
port = mismatch
startup time = too slow
app logs = real failure

658. LIVENESS CAN CREATE CRASHLOOPBACKOFF
Critical insight.

HUGE RESULT
Bad liveness probe may cause:
infinite restart loop

HUGE FLOW
            k logs --previous
            k describe pod

659. READINESS CAN CREATE “INVISIBLE FAILURE”
Very important.

HUGE RESULT
Pod appears healthy…
but receives:
zero traffic

HUGE CLUE
            k get endpoints

shows missing Pod.

660. THE BIGGEST PROBE SECRET
Most CKAD probe problems are NOT complicated.
They are usually:
wrong path
wrong port
bad timing
The strongest candidates immediately connect:
symptom
→
probe type
→
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=186)

</details>

### Page 187

<details>
<summary>endpoint behavior → fast verification</summary>

~~~~text
endpoint behavior
→
fast verification
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=187)

</details>

### Page 188

<details>
<summary>CKAD Ultimate Survival Patterns — Part 33 The “RBAC &amp; ServiceAccount mas</summary>

~~~~text
                CKAD Ultimate Survival Patterns — Part 33
The “RBAC & ServiceAccount mastery” pack
RBAC questions are VERY common in CKAD.
Most candidates fail because RBAC feels abstract.
But in reality RBAC is mostly:
simple permission matching

661. SERVICEACCOUNT = IDENTITY
Core concept.

HUGE RULE
Pods authenticate to Kubernetes API using:
ServiceAccounts

HUGE DEFAULT
If you don’t specify one:
default ServiceAccount
is used.

662. RBAC = AUTHORIZATION
Critical distinction.

HUGE FLOW
Authentication = who are you?
Authorization = what can you do?

RBAC controls:
verbs + resources

663. ROLE VS CLUSTERROLE
Critical concept.

HUGE DIFFERENCE
Role = namespace
ClusterRole = cluster-wide

HUGE EXAM REALITY
Most CKAD questions use:
Role

664. ROLEBINDING VS CLUSTERROLEBINDING
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=188)

</details>

### Page 189

<details>
<summary>Very important. HUGE DIFFERENCE RoleBinding = namespace ClusterRoleBindi</summary>

~~~~text
Very important.

HUGE DIFFERENCE
RoleBinding = namespace
ClusterRoleBinding = cluster

HUGE TRAP
Wrong binding type.

665. THE MOST IMPORTANT RBAC COMMAND
Critical exam weapon.

COMMAND
          kubectl auth can-i

EXAMPLES
          kubectl auth can-i get pods
          kubectl auth can-i list secrets \

--as system:serviceaccount:dev:app

HUGE BENEFIT
Immediate permission verification.

666. ROLE PATTERN
Very common.

PATTERN
          rules:

- apiGroups: [""]
resources: ["pods"]
verbs: ["get","list"]

HUGE MEMORY TRICK
resources = what
verbs = action

667. ROLEBINDING PATTERN
Very common.

PATTERN
          subjects:

- kind: ServiceAccount
name: app

HUGE RULE
Binding connects:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=189)

</details>

### Page 190

<details>
<summary>identity → permissions 668. THE BIGGEST RBAC TRAP Wrong namespace. HUGE</summary>

~~~~text
identity → permissions

668. THE BIGGEST RBAC TRAP
Wrong namespace.

HUGE RULE
ServiceAccounts are:
namespace-scoped

HUGE RESULT
Correct RoleBinding…
wrong namespace…
still fails.

669. SERVICEACCOUNT IN POD SPEC
Very common.

PATTERN
               serviceAccountName: app

HUGE RULE
Without this:
Pod uses default SA

670. RBAC DEBUG FLOW
Critical exam reflex.

FLOW
               kubectl auth can-i
               k describe role
               k describe rolebinding

HUGE BENEFIT
Finds most RBAC issues quickly.

671. COMMON VERBS
Very important.

HIGH-FREQUENCY VERBS
get = read one
list = read many
watch = stream updates
create = create
update = modify
delete = remove
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=190)

</details>

### Page 191

<details>
<summary>HUGE TRAP Missing: list/watch 672. API GROUP CONFUSION Very common. HUGE</summary>

~~~~text
HUGE TRAP
Missing:
list/watch

672. API GROUP CONFUSION
Very common.

HUGE RULE
Core resources use:
           apiGroups: [""]

EXAMPLES
pods = ""
services = ""
deployments = apps

673. SECRET ACCESS QUESTIONS
Very common.

HUGE REALITY
Secrets are considered:
sensitive

HUGE EXAM PATTERN
Grant read access to:
specific secrets only

674. CLUSTERROLE REUSE
Important concept.

HUGE BENEFIT
ClusterRole can be reused via:
RoleBinding
inside namespaces.

675. TOKEN INSIDE POD
Important concept.

HUGE PATH
           /var/run/secrets/kubernetes.io/serviceaccount

HUGE USE CASE
Pod API authentication.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=191)

</details>

### Page 192

<details>
<summary>676. CHECK WHICH SA POD USES Very important. COMMAND k get pod pod \ -o</summary>

~~~~text
676. CHECK WHICH SA POD USES
Very important.

COMMAND
           k get pod pod \

-o jsonpath='{.spec.serviceAccountName}'

HUGE BENEFIT
Instant verification.

677. FORBIDDEN ERRORS
One of the BIGGEST clues.

HUGE MEANING
Usually:
RBAC issue

HUGE RESPONSE
Immediately run:
           kubectl auth can-i

678. LEAST PRIVILEGE PRINCIPLE
Very important concept.

HUGE RULE
Grant ONLY:
required permissions

HUGE EXAM BENEFIT
Avoids overcomplicated RBAC.

679. FASTEST RBAC MINDSET
Very important.

THINK
WHO
can do
WHAT
WHERE

EXAMPLE
WHO = ServiceAccount
WHAT = get/list pods
WHERE = namespace
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=192)

</details>

### Page 193

<details>
<summary>680. THE BIGGEST RBAC SECRET Most CKAD RBAC problems are NOT advanced se</summary>

~~~~text
680. THE BIGGEST RBAC SECRET
Most CKAD RBAC problems are NOT advanced security theory.
They are usually:
wrong namespace
wrong ServiceAccount
missing verb
wrong binding
The strongest candidates immediately verify permissions using:
        kubectl auth can-i
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=193)

</details>

### Page 194

<details>
<summary>CKAD Ultimate Survival Patterns — Part 35 The “multi-container Pods mast</summary>

~~~~text
                CKAD Ultimate Survival Patterns — Part 35
The “multi-container Pods mastery” pack
Multi-container Pods are VERY common in CKAD.
Most candidates understand:
single-container Pods
but fail when containers must:
cooperate together

701. MULTI-CONTAINER POD = SHARED LIFECYCLE
Core concept.

HUGE RULE
All containers inside the Pod share:
network
          localhost

volumes
Pod lifecycle

HUGE RESULT
Containers can communicate using:
          localhost

702. INITCONTAINER VS SIDECAR
Critical distinction.

HUGE DIFFERENCE
initContainer = runs first, exits
sidecar = runs continuously

HUGE EXAM TRAP
Candidates confuse them constantly.

703. INITCONTAINER FLOW
Very common.

HUGE FLOW
InitContainer
→ prepares environment
→ main container starts

HUGE USE CASES
wait for DB = VERY HIGH
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=194)

</details>

### Page 195

<details>
<summary>generate config = HIGH download files = HIGH 704. INITCONTAINER PATTERN</summary>

~~~~text
generate config = HIGH
download files = HIGH

704. INITCONTAINER PATTERN
Very common.

PATTERN
            initContainers:
            - name: init

image: busybox

HUGE RULE
Runs BEFORE app containers.

705. INITCONTAINER FAILURE BEHAVIOR
Critical.

HUGE RULE
If initContainer fails:
main container NEVER starts

HUGE CLUE
Pod stuck in:
Init:
state.

706. INITCONTAINER DEBUG FLOW
Critical reflex.

FLOW
            k describe pod
            k logs pod -c init-container

HUGE BENEFIT
Instant root-cause visibility.

707. SIDECAR CONCEPT
Very important.

HUGE ROLE
Sidecar assists main container continuously.

HUGE USE CASES
logging = VERY HIGH
proxy = HIGH
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ilovepdf_merged_merged-all.pdf#page=195)

</details>
