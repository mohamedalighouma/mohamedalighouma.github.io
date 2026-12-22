[← Study index](README.md) · [Exercises](practice.md)

# Full study archive

[All sections](source-00.md) · Pages 521–585

### Page 521

<details>
<summary>Problem Automatic flow CrashLoopBackOff logs --previous Service broken e</summary>

~~~~text
Problem                    Automatic flow

CrashLoopBackOff           logs --previous

Service broken             endpoints

Pending                    describe pod

Forbidden                  auth can-i

526. USE VISUAL PATTERNS
Very important for ADHD.

STRONG CANDIDATES RECOGNIZE:

   env:
   volumeMounts:
   resources:
   readinessProbe:
         YAML
visually.

HUGE BENEFIT
Less reading.

527. NEVER OVER-READ THE QUESTION
Very important.

HUGE RULE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=1)

</details>

### Page 522

<details>
<summary>Find ONLY: resource type name namespace required behavior HUGE DANGER Ov</summary>

~~~~text
Find ONLY:

   resource type
   name
   namespace
   required behavior

HUGE DANGER
Over-analysis wastes focus.

528. VERIFY CONSTANTLY
ADHD brains benefit massively from feedback loops.

AFTER EVERY TASK

   k get
   k describe
         Bash

HUGE BENEFIT
Immediate correction.

529. AVOID “PERFECTION MODE”
Huge hidden danger.

BAD
Trying to make:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=2)

</details>

### Page 523

<details>
<summary>beautiful YAML GOOD Focus on: functional Kubernetes behavior 530. USE IM</summary>

~~~~text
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
         Bash

HUGE BENEFIT
Less YAML editing.

531. LIMIT CONTEXT SWITCHING
Very important.

BAD
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=3)

</details>

### Page 524

<details>
<summary>RBAC → ingress → storage → probes rapidly. BETTER Finish ONE flow comple</summary>

~~~~text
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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=4)

</details>

### Page 525

<details>
<summary>Some questions are intentionally: time traps ELITE STRATEGY Skip quickly</summary>

~~~~text
Some questions are intentionally:

   time traps

ELITE STRATEGY
Skip quickly.

Return later.

HUGE BENEFIT
Protects easy points.

534. KEEP TERMINAL OUTPUT CLEAN
Underrated ADHD optimization.

USE

   clear
         Bash

often.

HUGE BENEFIT
Less visual overload.

535. USE SHORT COMMANDS
Very important.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=5)

</details>

### Page 526

<details>
<summary>EXAMPLES k kgp kgs Bash HUGE BENEFIT Less typing fatigue. 536. TRUST REP</summary>

~~~~text
EXAMPLES

   k
   kgp
   kgs
         Bash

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

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=6)

</details>

### Page 527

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
         Bash

HUGE BENEFIT
Evidence-based debugging.

539. THINK IN “SYMPTOM → ROOT CAUSE”
Elite mindset.

EXAMPLES
Symptom                      Most likely cause

no endpoints                 selector
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=7)

</details>

### Page 528

<details>
<summary>Symptom Most likely cause CrashLoopBackOff app/env Pending resources/PVC</summary>

~~~~text
Symptom                                    Most likely cause

CrashLoopBackOff                           app/env

Pending                                    resources/PVC

Forbidden                                  RBAC

404 ingress                                host/path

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

                                 Sources

                                                                    Give me more

CKAD Ultimate Survival Patterns — Part 27
The “hidden kubectl superpowers” pack
These are commands and tricks that save HUGE amounts of time during CKAD.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=8)

</details>

### Page 529

<details>
<summary>Most candidates underuse them. Elite candidates use them constantly. 541</summary>

~~~~text
Most candidates underuse them.

Elite candidates use them constantly.

541. kubectl explain
One of the BIGGEST exam weapons.

WHY?
Because it replaces:

   guessing YAML structure

EXAMPLES

   kubectl explain pod.spec
   kubectl explain deployment.spec.strategy
   kubectl explain pod.spec.containers.resources
         Bash

HUGE BENEFIT
Less memorization.

542. RECURSIVE EXPLAIN
Massive hidden feature.

COMMAND
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=9)

</details>

### Page 530

<details>
<summary>kubectl explain pod --recursive Bash HUGE BENEFIT Shows entire schema tr</summary>

~~~~text
   kubectl explain pod --recursive
         Bash

HUGE BENEFIT
Shows entire schema tree quickly.

PERFECT FOR

   probes
   securityContext
   volumes

543. JSONPATH = MASSIVE SPEED BOOST
Very powerful.

EXAMPLES

   k get pod nginx \
   -o jsonpath='{.status.phase}'
         Bash

GET IMAGE FAST

   k get pod nginx \
   -o jsonpath='{.spec.containers[*].image}'
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=10)

</details>

### Page 531

<details>
<summary>GET NODE FAST Bash k get pod nginx \ -o jsonpath=&#x27;{.spec.nodeName}&#x27; HUGE</summary>

~~~~text
GET NODE FAST

         Bash

   k get pod nginx \
   -o jsonpath='{.spec.nodeName}'

HUGE BENEFIT
No huge YAML reading.

544. WATCH MODE
Very underrated.

COMMAND

         Bash

   k get pods -w

PERFECT FOR

   rollouts
   probe debugging
   restarts

HUGE BENEFIT
Live visibility.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=11)

</details>

### Page 532

<details>
<summary>545. CUSTOM COLUMNS Very powerful for debugging. EXAMPLE Bash k get pods</summary>

~~~~text
545. CUSTOM COLUMNS
Very powerful for debugging.

EXAMPLE

         Bash

   k get pods \
   -o custom-columns=\
   NAME:.metadata.name,\
   STATUS:.status.phase,\
   READY:.status.containerStatuses[*].ready

HUGE BENEFIT
Focused information only.

546. SORTING OUTPUT
Very useful.

EXAMPLE

         Bash

   k get pods \
   --sort-by=.metadata.creationTimestamp

PERFECT FOR

   finding newest failing Pods
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=12)

</details>

### Page 533

<details>
<summary>547. LABEL FILTERING Extremely important. COMMAND Bash k get pods -l app</summary>

~~~~text
547. LABEL FILTERING
Extremely important.

COMMAND

         Bash

   k get pods -l app=nginx

HUGE BENEFIT
Fast resource isolation.

548. FIELD SELECTORS
Very underrated.

EXAMPLES

         Bash

   k get pods \
   --field-selector=status.phase=Running

EVENTS ONLY WARNINGS

         Bash

   k get events \
   --field-selector type=Warning
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=13)

</details>

### Page 534

<details>
<summary>HUGE BENEFIT Less noise. 549. DRY RUN YAML GENERATION One of the MOST im</summary>

~~~~text
HUGE BENEFIT
Less noise.

549. DRY RUN YAML GENERATION
One of the MOST important exam tools.

COMMAND

         Bash

   k run nginx --image=nginx \
   --dry-run=client -o yaml

HUGE BENEFITS
Avoid:

   apiVersion errors
   indentation mistakes
   schema issues

550. INLINE EDITING WITH kubectl edit
Very powerful.

COMMAND

         Bash

   k edit deployment nginx
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=14)

</details>

### Page 535

<details>
<summary>PERFECT FOR small fixes HUGE TRAP Be careful with indentation. 551. FAST</summary>

~~~~text
PERFECT FOR

   small fixes

HUGE TRAP
Be careful with indentation.

551. FAST SCALING
Very useful.

COMMAND

         Bash

   k scale deployment web \
   --replicas=5

HUGE BENEFIT
Instant rollout changes.

552. FAST IMAGE UPDATE
Very important.

COMMAND

         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=15)

</details>

### Page 536

<details>
<summary>k set image deployment/web \ nginx=nginx:1.25 HUGE BENEFIT Faster than Y</summary>

~~~~text
   k set image deployment/web \
   nginx=nginx:1.25

HUGE BENEFIT
Faster than YAML editing.

553. PORT FORWARDING
Very underrated debugging trick.

COMMAND

         Bash

   k port-forward svc/web 8080:80

HUGE BENEFIT
Direct local testing.

PERFECT FOR

   Services
   apps
   HTTP checks

554. TEMP DEBUG PODS
One of the strongest networking tools.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=16)

</details>

### Page 537

<details>
<summary>COMMAND Bash k run debug --rm -it \ --image=busybox -- sh PERFECT FOR DN</summary>

~~~~text
COMMAND

         Bash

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

         Bash

   k cp local.txt pod:/tmp/

HUGE USE CASES

   config testing
   debugging

556. EXECUTION SHORTCUTS
Very useful.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=17)

</details>

### Page 538

<details>
<summary>EXAMPLES Bash k exec pod -- env k exec pod -- ls /etc/config k exec pod</summary>

~~~~text
EXAMPLES

         Bash

   k exec pod -- env
   k exec pod -- ls /etc/config
   k exec pod -- cat /etc/hosts

HUGE BENEFIT
Fast inside visibility.

557. ALL RESOURCES VIEW
Very useful.

COMMAND

         Bash

   k get all

HUGE BENEFIT
Quick environment overview.

HUGE LIMITATION
Does NOT show:

   ConfigMaps
   Secrets
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=18)

</details>

### Page 539

<details>
<summary>Ingress PVCs 558. EVENTS TIMELINE Very powerful for troubleshooting. COM</summary>

~~~~text
   Ingress
   PVCs

558. EVENTS TIMELINE
Very powerful for troubleshooting.

COMMAND

         Bash

   k get events \
   --sort-by=.metadata.creationTimestamp

HUGE BENEFIT
See failure sequence clearly.

559. ROLLOUT COMMANDS
Critical deployment tools.

EXAMPLES

         Bash

   k rollout status deployment/web
   k rollout undo deployment/web
   k rollout history deployment/web

HUGE BENEFIT
Safe deployment management.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=19)

</details>

### Page 540

<details>
<summary>560. THE BIGGEST KUBECTL SECRET Strong CKAD candidates do NOT memorize:</summary>

~~~~text
560. THE BIGGEST KUBECTL SECRET
Strong CKAD candidates do NOT memorize:

   thousands of commands

They master a SMALL SET of:

   high-leverage kubectl superpowers

used repeatedly for:

   creation
   verification
   debugging
   repair

                                   Sources

                                                                      Give me more

CKAD Ultimate Survival Patterns — Part 28
The “high-frequency YAML snippets” pack
These are the YAML fragments you should recognize instantly during the exam.

The goal:

   see Kubernetes YAML like visual blocks

instead of reading line-by-line.

561. BASIC CONTAINER PATTERN
The foundation of almost everything.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=20)

</details>

### Page 541

<details>
<summary>PATTERN YAML containers: - name: nginx image: nginx HUGE RULE Almost eve</summary>

~~~~text
PATTERN

          YAML

   containers:
   - name: nginx
         image: nginx

HUGE RULE
Almost every Pod question starts here.

562. PORT EXPOSURE PATTERN
Very common.

PATTERN

          YAML

   ports:
   - containerPort: 8080

HUGE TRAP
This does NOT expose a Service.

It only documents/open ports in container spec.

563. ENV VARIABLE PATTERN
Extremely common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=21)

</details>

### Page 542

<details>
<summary>PATTERN YAML env: - name: APP_MODE value: production HUGE TRAP Indentati</summary>

~~~~text
PATTERN

          YAML

   env:
   - name: APP_MODE
         value: production

HUGE TRAP
Indentation mistakes.

564. CONFIGMAP ENV PATTERN
Very common.

PATTERN

          YAML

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=22)

</details>

### Page 543

<details>
<summary>PATTERN YAML env: - name: PASSWORD valueFrom: secretKeyRef: name: db-sec</summary>

~~~~text
PATTERN

          YAML

   env:
   - name: PASSWORD
         valueFrom:
           secretKeyRef:
             name: db-secret
             key: password

HUGE TRAP
Wrong secretName.

566. envFrom PATTERN
Very common.

PATTERN

          YAML

   envFrom:
   - configMapRef:
           name: app-config

HUGE DIFFERENCE
Pattern                        Effect

env                            one variable

envFrom                        all variables
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=23)

</details>

### Page 544

<details>
<summary>567. CONFIGMAP VOLUME PATTERN Very common. PATTERN YAML volumes: - name:</summary>

~~~~text
567. CONFIGMAP VOLUME PATTERN
Very common.

PATTERN

          YAML

   volumes:
   - name: config
         configMap:
           name: app-config

and:

          YAML

   volumeMounts:
   - name: config
         mountPath: /etc/config

HUGE RULE
Volume names must match EXACTLY.

568. SECRET VOLUME PATTERN
Very common.

PATTERN

          YAML

   volumes:
   - name: secret-volume
         secret:
           secretName: app-secret
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=24)

</details>

### Page 545

<details>
<summary>HUGE TRAP YAML name: vs: YAML secretName: 569. EMPTYDIR PATTERN Very com</summary>

~~~~text
HUGE TRAP

          YAML

   name:

vs:

          YAML

   secretName:

569. EMPTYDIR PATTERN
Very common in multi-container questions.

PATTERN

          YAML

   volumes:
   - name: shared
         emptyDir: {}

HUGE USE CASES

   sidecars
   shared files
   cache

570. PVC MOUNT PATTERN
Very common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=25)

</details>

### Page 546

<details>
<summary>PATTERN YAML volumes: - name: data persistentVolumeClaim: claimName: my-</summary>

~~~~text
PATTERN

          YAML

   volumes:
   - name: data
         persistentVolumeClaim:
           claimName: my-pvc

HUGE RULE
PVC must already exist.

571. READINESS PROBE PATTERN
Extremely common.

PATTERN

          YAML

   readinessProbe:
         httpGet:
           path: /health
           port: 8080

HUGE RULE
Controls:

   traffic
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=26)

</details>

### Page 547

<details>
<summary>572. LIVENESS PROBE PATTERN Very common. PATTERN YAML livenessProbe: htt</summary>

~~~~text
572. LIVENESS PROBE PATTERN
Very common.

PATTERN

          YAML

   livenessProbe:
         httpGet:
          path: /healthz
          port: 8080

HUGE RULE
Controls:

   restart

573. RESOURCE REQUESTS/LIMITS PATTERN
Extremely common.

PATTERN

          YAML

   resources:
         requests:
          cpu: "100m"
          memory: "128Mi"
         limits:
          cpu: "500m"
          memory: "512Mi"
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=27)

</details>

### Page 548

<details>
<summary>HUGE LESSON Field Meaning requests guaranteed limits maximum 574. SECURI</summary>

~~~~text
HUGE LESSON
Field                         Meaning

requests                      guaranteed

limits                        maximum

574. SECURITYCONTEXT PATTERN
Very common.

PATTERN

          YAML

   securityContext:
         runAsNonRoot: true
         runAsUser: 1000

HUGE USE CASE
PodSecurity restrictions.

575. CAPABILITIES DROP PATTERN
Very common.

PATTERN

          YAML

   securityContext:
         capabilities:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=28)

</details>

### Page 549

<details>
<summary>drop: - ALL HUGE TRAP Indentation. 576. INITCONTAINER PATTERN Very commo</summary>

~~~~text
           drop:
           - ALL

HUGE TRAP
Indentation.

576. INITCONTAINER PATTERN
Very common.

PATTERN

          YAML

   initContainers:
   - name: init
         image: busybox

HUGE RULE
Runs BEFORE app containers.

577. SIDECAR PATTERN
Very common.

PATTERN

          YAML

   containers:
   - name: app
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=29)

</details>

### Page 550

<details>
<summary>- name: sidecar HUGE USE CASES logging proxies shared files 578. NODESEL</summary>

~~~~text
   - name: sidecar

HUGE USE CASES

   logging
   proxies
   shared files

578. NODESELECTOR PATTERN
Common.

PATTERN

          YAML

   nodeSelector:
         disk: ssd

HUGE TRAP
No matching node labels.

579. TOLERATION PATTERN
Common.

PATTERN

          YAML
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=30)

</details>

### Page 551

<details>
<summary>tolerations: - key: &quot;special&quot; operator: &quot;Exists&quot; HUGE RULE Allows schedu</summary>

~~~~text
   tolerations:
   - key: "special"
         operator: "Exists"

HUGE RULE
Allows scheduling onto tainted nodes.

580. THE BIGGEST YAML RECOGNITION SECRET
Strong CKAD candidates stop thinking:

   “How do I write this YAML?”

Instead they recognize:

   repeatable Kubernetes visual patterns

almost instantly.

                                 Sources

                                                                  Give me more

CKAD Ultimate Survival Patterns — Part 29
The “Deployment & rollout mastery” pack
This section is about one of the MOST tested CKAD areas:

   Deployments
   rollouts
   updates
   availability

Many candidates lose points here because they don’t understand:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=31)

</details>

### Page 552

<details>
<summary>what Kubernetes is actually doing during updates 581. DEPLOYMENT = DESIR</summary>

~~~~text
   what Kubernetes is actually doing during updates

581. DEPLOYMENT = DESIRED STATE ENGINE
Core concept.

HUGE IDEA
You declare:

   desired state

Kubernetes continuously tries to enforce it.

EXAMPLE

         YAML

   replicas: 3

means:

   Kubernetes constantly tries to keep 3 Pods alive

582. REPLICASET RELATIONSHIP
Very important.

HUGE RULE
Deployment manages:

   ReplicaSets
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=32)

</details>

### Page 553

<details>
<summary>ReplicaSets manage: Pods VERY IMPORTANT COMMAND Bash k get rs HUGE BENEF</summary>

~~~~text
ReplicaSets manage:

   Pods

VERY IMPORTANT COMMAND

         Bash

   k get rs

HUGE BENEFIT
Shows rollout history.

583. FAST DEPLOYMENT CREATION
Extremely important.

COMMAND

         Bash

   k create deployment web \
   --image=nginx

HUGE BENEFIT
Faster than YAML.

584. FAST SCALING
Very common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=33)

</details>

### Page 554

<details>
<summary>COMMAND Bash k scale deployment web \ --replicas=5 HUGE LESSON Scaling D</summary>

~~~~text
COMMAND

         Bash

   k scale deployment web \
   --replicas=5

HUGE LESSON
Scaling Deployment changes ReplicaSet size automatically.

585. FAST IMAGE UPDATE
One of the MOST important rollout commands.

COMMAND

         Bash

   k set image deployment/web \
   nginx=nginx:1.25

HUGE BENEFIT
No YAML editing required.

586. ROLLOUT STATUS
Critical command.

COMMAND
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=34)

</details>

### Page 555

<details>
<summary>Bash k rollout status deployment/web HUGE BENEFIT Tracks update progress</summary>

~~~~text
         Bash

   k rollout status deployment/web

HUGE BENEFIT
Tracks update progress live.

HUGE SYMPTOMS
Symptom                              Meaning

hangs forever                        Pods unhealthy

waiting                              probes failing

587. ROLLBACK COMMAND
Extremely important.

COMMAND

         Bash

   k rollout undo deployment/web

HUGE LESSON
Rollback is often:

   faster than debugging
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=35)

</details>

### Page 556

<details>
<summary>588. ROLLOUT HISTORY Very useful. COMMAND Bash k rollout history deploym</summary>

~~~~text
588. ROLLOUT HISTORY
Very useful.

COMMAND

         Bash

   k rollout history deployment/web

HUGE BENEFIT
See revisions quickly.

589. SPECIFIC REVISION ROLLBACK
Less common but important.

COMMAND

         Bash

   k rollout undo deployment/web \
   --to-revision=2

HUGE BENEFIT
Precise recovery.

590. ROLLING UPDATE STRATEGY
Very important concept.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=36)

</details>

### Page 557

<details>
<summary>DEFAULT STRATEGY YAML RollingUpdate HUGE BENEFIT No downtime updates. TW</summary>

~~~~text
DEFAULT STRATEGY

         YAML

   RollingUpdate

HUGE BENEFIT
No downtime updates.

TWO IMPORTANT VALUES
Field                         Meaning

maxUnavailable                Pods allowed down

maxSurge                      extra Pods allowed

591. READINESS PROBES CONTROL ROLLOUTS
Critical insight.

HUGE RULE
Deployment waits for:

   Ready Pods

before continuing rollout.

HUGE RESULT
Broken readiness probe can:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=37)

</details>

### Page 558

<details>
<summary>freeze rollout 592. DEPLOYMENT DEBUG FLOW Very important. FLOW Bash k ro</summary>

~~~~text
   freeze rollout

592. DEPLOYMENT DEBUG FLOW
Very important.

FLOW

         Bash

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

         Bash

   k describe pod
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=38)

</details>

### Page 559

<details>
<summary>MOST COMMON CAUSES Cause Frequency wrong image tag VERY HIGH image typo</summary>

~~~~text
MOST COMMON CAUSES
Cause                       Frequency

wrong image tag             VERY HIGH

image typo                  HIGH

594. CRASHLOOPBACKOFF DURING ROLLOUT
Very common.

HUGE SYMPTOM
New Pods fail repeatedly.

FAST FLOW

         Bash

   k logs pod --previous

MOST COMMON CAUSES
Cause                       Frequency

env vars missing            VERY HIGH

config mismatch             HIGH

595. ZERO-DOWNTIME SECRET
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=39)

</details>

### Page 560

<details>
<summary>Very important. HUGE RULE Kubernetes avoids traffic to Pods failing: rea</summary>

~~~~text
Very important.

HUGE RULE
Kubernetes avoids traffic to Pods failing:

   readiness probes

HUGE RESULT
Correct readiness probes enable:

   safe rolling updates

596. kubectl rollout pause
Less common but powerful.

COMMAND

         Bash

   k rollout pause deployment/web

HUGE BENEFIT
Freeze rollout safely.

RESUME
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=40)

</details>

### Page 561

<details>
<summary>Bash k rollout resume deployment/web 597. WATCHING PODS LIVE Very useful</summary>

~~~~text
         Bash

   k rollout resume deployment/web

597. WATCHING PODS LIVE
Very useful during updates.

COMMAND

         Bash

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=41)

</details>

### Page 562

<details>
<summary>599. FASTEST SAFE ROLLOUT FLOW Elite habit. FLOW Bash k set image k roll</summary>

~~~~text
599. FASTEST SAFE ROLLOUT FLOW
Elite habit.

FLOW

         Bash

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
   images
   rollouts

all interact together.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=42)

</details>

### Page 563

<details>
<summary>Sources Give me more CKAD Ultimate Survival Patterns — Part 30 The “Serv</summary>

~~~~text
                                 Sources

                                                         Give me more

CKAD Ultimate Survival Patterns — Part 30
The “Services & networking mastery” pack
This is one of the BIGGEST CKAD areas.

Most networking questions are NOT advanced networking.

They are usually:

   small Kubernetes routing mistakes

601. SERVICE = STABLE ACCESS POINT
Core concept.

HUGE RULE
Pods are temporary.

Services provide:

   stable networking

602. THE MOST IMPORTANT SERVICE SECRET
Critical insight.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=43)

</details>

### Page 564

<details>
<summary>HUGE RULE A Service works ONLY if: selectors match healthy Pods HUGE RES</summary>

~~~~text
HUGE RULE
A Service works ONLY if:

   selectors match healthy Pods

HUGE RESULT
Most Service failures are:

   selector problems

603. ENDPOINTS = THE TRUTH
One of the BIGGEST CKAD lessons.

COMMAND

         Bash

   k get endpoints

HUGE RULE
Result                             Meaning

endpoints exist                    Service routing works

 <none>                            broken selector/readiness

604. CLUSTERIP SERVICE
Default Service type.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=44)

</details>

### Page 565

<details>
<summary>HUGE USE CASE Internal cluster communication. COMMAND Bash k expose depl</summary>

~~~~text
HUGE USE CASE
Internal cluster communication.

COMMAND

         Bash

   k expose deployment web \
   --port=80

HUGE LESSON
Accessible INSIDE cluster only.

605. NODEPORT SERVICE
Very common in exams.

HUGE USE CASE
External access via node IP.

COMMAND

         Bash

   k expose deployment web \
   --type=NodePort \
   --port=80
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=45)

</details>

### Page 566

<details>
<summary>HUGE RULE Kubernetes allocates: 30000-32767 by default. 606. LOADBALANCE</summary>

~~~~text
HUGE RULE
Kubernetes allocates:

   30000-32767

by default.

606. LOADBALANCER SERVICE
Less common in local clusters.

HUGE USE CASE
Cloud external access.

HUGE REALITY
May show:

   pending

in local/lab environments.

607. port vs targetPort
EXTREMELY important.

HUGE DIFFERENCE
Field                            Meaning

port                             Service port
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=46)

</details>

### Page 567

<details>
<summary>Field Meaning targetPort Pod/container port HUGE TRAP Wrong targetPort .</summary>

~~~~text
Field                                   Meaning

targetPort                              Pod/container port

HUGE TRAP
Wrong targetPort .

608. CONTAINERPORT CONFUSION
Very common misunderstanding.

HUGE RULE

         YAML

   containerPort

does NOT create networking automatically.

It is mainly:

   documentation/metadata

609. SERVICE DEBUG FLOW
Critical exam reflex.

FLOW

         Bash

   k get svc
   k get endpoints
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=47)

</details>

### Page 568

<details>
<summary>k get pods --show-labels k describe svc HUGE BENEFIT Finds most Service</summary>

~~~~text
   k get pods --show-labels
   k describe svc

HUGE BENEFIT
Finds most Service issues immediately.

610. TESTING SERVICES INSIDE CLUSTER
Very important.

DEBUG POD

         Bash

   k run debug --rm -it \
   --image=busybox -- sh

TEST

         Bash

   wget -qO- service-name

HUGE BENEFIT
Real connectivity validation.

611. DNS SERVICE NAMES
Very important.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=48)

</details>

### Page 569

<details>
<summary>HUGE RULE Pods can access Services via: service-name or fully-qualified</summary>

~~~~text
HUGE RULE
Pods can access Services via:

   service-name

or fully-qualified DNS.

EXAMPLE

   web.default.svc.cluster.local

612. DNS DEBUGGING
Very common.

HUGE COMMAND

         Bash

   nslookup kubernetes.default

HUGE LESSON
DNS failures can appear like:

   network failures

613. READINESS PROBES AFFECT SERVICES
Critical insight.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=49)

</details>

### Page 570

<details>
<summary>HUGE RULE Pods failing readiness probes: disappear from endpoints HUGE R</summary>

~~~~text
HUGE RULE
Pods failing readiness probes:

   disappear from endpoints

HUGE RESULT
Service appears broken.

614. MULTI-PORT SERVICES
Appears sometimes.

PATTERN

         YAML

   ports:
   - port: 80
   - port: 443

HUGE TRAP
Naming ports incorrectly.

615. LABELS DRIVE NETWORKING
Massive Kubernetes principle.

HUGE RULE
Selectors are EVERYTHING.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=50)

</details>

### Page 571

<details>
<summary>VERIFY Bash k get pods --show-labels 616. NETWORKPOLICY IS WHITELIST-BAS</summary>

~~~~text
VERIFY

         Bash

   k get pods --show-labels

616. NETWORKPOLICY IS WHITELIST-BASED
Extremely important.

HUGE RULE
Once selected by policy:

   traffic denied unless explicitly allowed

HUGE RESULT
Unexpected blocked traffic.

617. NETWORKPOLICY DEBUG FLOW
Critical.

FLOW

         Bash

   k describe netpol
   k get pods --show-labels
   nslookup
   wget
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=51)

</details>

### Page 572

<details>
<summary>14/05/2026, 09:42 CKAD HUGE TRAP DNS blocked accidentally. 618. INGRESS</summary>

~~~~text
14/05/2026, 09:42                        CKAD

           HUGE TRAP
           DNS blocked accidentally.

           618. INGRESS = HTTP ROUTING LAYER
           Very important.

           HUGE ROLE
           Ingress routes:

              host/path → Service

           HUGE FLOW

              Ingress → Service → Pods

           619. INGRESS DEBUGGING
           Very common.

           FLOW

                    Bash

              k describe ingress
              k get svc
              k get endpoints
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=52)

</details>

### Page 573

<details>
<summary>14/05/2026, 09:42 CKAD HUGE ERROR MEANINGS Error Meaning 404 rule mismat</summary>

~~~~text
14/05/2026, 09:42                                          CKAD

           HUGE ERROR MEANINGS
           Error                                     Meaning

           404                                       rule mismatch

           502                                       backend broken

           503                                       no endpoints

           620. THE BIGGEST NETWORKING SECRET
           Most CKAD networking questions are NOT about:

              complex networking theory

           They are about quickly identifying:

              broken selectors
              wrong ports
              missing endpoints
              DNS failures
              probe issues

           using:

              fast verification flows

                                          Sources

                                                                      Give me more

           CKAD Ultimate Survival Patterns — Part 31
           The “storage & volume mastery” pack
           Storage questions are VERY common in CKAD.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=53)

</details>

### Page 574

<details>
<summary>14/05/2026, 09:42 CKAD Most failures happen because candidates confuse:</summary>

~~~~text
14/05/2026, 09:42                                             CKAD

           Most failures happen because candidates confuse:

              ephemeral storage
              vs
              persistent storage

           621. EMPTYDIR = TEMPORARY STORAGE
           Core concept.

           HUGE RULE
            emptyDir lives:

              as long as Pod lives

           HUGE RESULT
           Pod deleted:

              data disappears

           622. EMPTYDIR USE CASES
           Very common.

           BEST USES
           Use case                                   Frequency

           sidecars                                   VERY HIGH

           shared files                               HIGH
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=54)

</details>

### Page 575

<details>
<summary>14/05/2026, 09:42 CKAD Use case Frequency cache HIGH PATTERN YAML volume</summary>

~~~~text
14/05/2026, 09:42                              CKAD

           Use case                     Frequency

           cache                        HIGH

           PATTERN

                     YAML

              volumes:
              - name: shared
                    emptyDir: {}

           623. PVC = PERSISTENT STORAGE
           Critical concept.

           HUGE RULE
           PVC survives:

              Pod restarts/recreation

           HUGE USE CASES
           App type                      Why

           databases                     persistence

           uploads                       persistence

           stateful apps                 persistence
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=55)

</details>

### Page 576

<details>
<summary>14/05/2026, 09:42 CKAD 624. PVC MOUNT PATTERN Very common. PATTERN YAML</summary>

~~~~text
14/05/2026, 09:42                            CKAD

           624. PVC MOUNT PATTERN
           Very common.

           PATTERN

                     YAML

              volumes:
              - name: data
                    persistentVolumeClaim:
                      claimName: my-pvc

           HUGE RULE
           PVC must exist FIRST.

           625. PVC DEBUG FLOW
           Critical exam habit.

           FLOW

                     Bash

              k get pvc
              k describe pvc
              k get pv

           HUGE LESSON
           PVC Pending often blocks Pods.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=56)

</details>

### Page 577

<details>
<summary>14/05/2026, 09:42 CKAD 626. PVC STATUS MEANINGS Very important. STATUSES</summary>

~~~~text
14/05/2026, 09:42                                        CKAD

           626. PVC STATUS MEANINGS
           Very important.

           STATUSES
           Status                             Meaning

           Bound                              working

           Pending                            no storage available

           HUGE RULE

              Pending PVC = storage problem

           627. STORAGECLASS ISSUES
           Extremely common.

           HUGE SYMPTOMS
           PVC never binds.

           CHECK

                    Bash

              k get sc

           MOST COMMON CAUSES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=57)

</details>

### Page 578

<details>
<summary>14/05/2026, 09:42 CKAD Cause Frequency no default SC VERY HIGH wrong Sto</summary>

~~~~text
14/05/2026, 09:42                             CKAD

           Cause                                 Frequency

           no default SC                         VERY HIGH

           wrong StorageClass name               HIGH

           628. ACCESS MODES
           Important concept.

           COMMON MODES
           Mode                             Meaning

           ReadWriteOnce                    single node

           ReadOnlyMany                     shared read

           ReadWriteMany                    shared write

           HUGE TRAP
           Access mode mismatch.

           629. VOLUMEMOUNTS + VOLUMES MUST MATCH
           One of the BIGGEST YAML traps.

           EXAMPLE

                    YAML

              volumes:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=58)

</details>

### Page 579

<details>
<summary>14/05/2026, 09:42 CKAD - name: data must match: YAML volumeMounts: - nam</summary>

~~~~text
14/05/2026, 09:42                      CKAD

              - name: data

           must match:

                     YAML

              volumeMounts:
              - name: data

           HUGE RESULT
           Mismatch breaks mounting.

           630. CONFIGMAP VOLUME PATTERN
           Very common.

           PATTERN

                     YAML

              configMap:
                    name: app-config

           HUGE RESULT
           Each key becomes:

              a file

           VERIFY

                     Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=59)

</details>

### Page 580

<details>
<summary>14/05/2026, 09:42 CKAD ls cat inside Pod. 631. SECRET VOLUME PATTERN Ver</summary>

~~~~text
14/05/2026, 09:42                                           CKAD

              ls
              cat

           inside Pod.

           631. SECRET VOLUME PATTERN
           Very common.

           HUGE RULE
           Secrets mounted as files automatically decode:

              base64 values

           HUGE BENEFIT
           Apps read plain text.

           632. READONLY SECRET MOUNTS
           Very common.

           PATTERN

                    YAML

              readOnly: true

           HUGE USE CASE
           Safer secret handling.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=60)

</details>

### Page 581

<details>
<summary>14/05/2026, 09:42 CKAD 633. INITCONTAINER + SHARED VOLUME Extremely comm</summary>

~~~~text
14/05/2026, 09:42                          CKAD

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
           Shared emptyDir .

           635. HOSTPATH VOLUMES
           Sometimes appears.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=61)

</details>

### Page 582

<details>
<summary>14/05/2026, 09:42 CKAD HUGE RULE Mounts node filesystem directly. HUGE W</summary>

~~~~text
14/05/2026, 09:42                                       CKAD

           HUGE RULE
           Mounts node filesystem directly.

           HUGE WARNING
           Usually:

              not production-safe

           636. SUBPATH TRAP
           Sneaky issue.

           HUGE RESULT
           Wrong subPath can hide files unexpectedly.

           VERIFY INSIDE POD

                    Bash

              ls
              pwd

           637. FILE PERMISSIONS ISSUES
           Sometimes appears.

           HUGE SYMPTOM

              permission denied
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=62)

</details>

### Page 583

<details>
<summary>14/05/2026, 09:42 CKAD COMMON FIX YAML securityContext: fsGroup: 638. ST</summary>

~~~~text
14/05/2026, 09:42                                 CKAD

           COMMON FIX

                     YAML

              securityContext:
                    fsGroup:

           638. STORAGE DEBUGGING INSIDE POD
           Very important.

           ALWAYS VERIFY

                     Bash

              k exec -it pod -- sh

           CHECK
           Test                      Command

           files                     ls

           content                   cat

           permissions               id / ls -l

           persistence               write/read

           639. THE FASTEST STORAGE TROUBLESHOOTING
           MINDSET
           Very important.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=63)

</details>

### Page 584

<details>
<summary>14/05/2026, 09:42 CKAD THINK Is storage: missing not mounted not persist</summary>

~~~~text
14/05/2026, 09:42                                           CKAD

           THINK

              Is storage:
              missing
              not mounted
              not persistent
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

                                            Sources

                                                                              Give me more

           CKAD Ultimate Survival Patterns — Part 32
           The “probes mastery” pack
           Health probes are one of the MOST important CKAD topics.

           They appear constantly because they test whether you understand:

              how Kubernetes decides:
              traffic
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=64)

</details>

### Page 585

<details>
<summary>14/05/2026, 09:42 CKAD health restarts availability 641. READINESS PROBE</summary>

~~~~text
14/05/2026, 09:42                                         CKAD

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=65)

</details>
