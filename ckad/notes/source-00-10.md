[← Study index](README.md) · [Exercises](practice.md)

# Full study archive

[All sections](source-00.md) · Pages 586–650

### Page 586

<details>
<summary>14/05/2026, 09:42 CKAD Failing liveness: container restart 643. STARTUP</summary>

~~~~text
14/05/2026, 09:42                                    CKAD

           Failing liveness:

              container restart

           643. STARTUP PROBE = SLOW APP PROTECTION
           Very important.

           HUGE PURPOSE
           Protects slow apps during startup.

           HUGE BENEFIT
           Prevents:

              liveness probe killing app too early

           644. READINESS PROBE PATTERN
           Extremely common.

           PATTERN

                     YAML

              readinessProbe:
                    httpGet:
                     path: /health
                     port: 8080

           HUGE TRAPS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=66)

</details>

### Page 587

<details>
<summary>14/05/2026, 09:42 CKAD Trap Frequency wrong path VERY HIGH wrong port VE</summary>

~~~~text
14/05/2026, 09:42                           CKAD

           Trap                       Frequency

           wrong path                 VERY HIGH

           wrong port                 VERY HIGH

           645. LIVENESS PROBE PATTERN
           Very common.

           PATTERN

                     YAML

              livenessProbe:
                    httpGet:
                     path: /healthz
                     port: 8080

           HUGE TRAP
           Probe too aggressive.

           646. PROBE DEBUG FLOW
           Critical exam reflex.

           FLOW

                     Bash

              k describe pod
              k logs pod
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=67)

</details>

### Page 588

<details>
<summary>14/05/2026, 09:42 CKAD LOOK FOR probe failed inside Events. 647. THE BIG</summary>

~~~~text
14/05/2026, 09:42                       CKAD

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

           HUGE RESULT
           Service appears broken.

           648. READINESS + ENDPOINTS CONNECTION
           Critical insight.

           HUGE RULE
           Only Ready Pods appear in:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=68)

</details>

### Page 589

<details>
<summary>14/05/2026, 09:42 CKAD Bash k get endpoints HUGE DEBUGGING BENEFIT Endpo</summary>

~~~~text
14/05/2026, 09:42                                             CKAD

                     Bash

              k get endpoints

           HUGE DEBUGGING BENEFIT
           Endpoints instantly reveal readiness problems.

           649. COMMON PROBE TYPES
           Important.

           TYPES
           Type                                      Use

           httpGet                                   HTTP apps

           tcpSocket                                 open port check

           exec                                      custom commands
           ChatGPT

           650. EXEC PROBE PATTERN
           Common.

           PATTERN

                     YAML

              exec:
                    command:
                    - cat
                    - /tmp/healthy
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=69)

</details>

### Page 590

<details>
<summary>14/05/2026, 09:42 CKAD HUGE USE CASE Custom health logic. 651. TCP PROBE</summary>

~~~~text
14/05/2026, 09:42                                CKAD

           HUGE USE CASE
           Custom health logic.

           651. TCP PROBE PATTERN
           Less common but important.

           PATTERN

                     YAML

              tcpSocket:
                    port: 3306

           HUGE USE CASE
           Database/socket checks.

           652. INITIAL DELAY SECONDS
           One of the BIGGEST traps.

           HUGE RULE
           Without enough delay:

              healthy apps may restart forever

           COMMON FIX
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=70)

</details>

### Page 591

<details>
<summary>14/05/2026, 09:42 CKAD YAML initialDelaySeconds: 30 653. PERIOD SECONDS</summary>

~~~~text
14/05/2026, 09:42                                      CKAD

                    YAML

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

                    YAML

              timeoutSeconds: 5
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=71)

</details>

### Page 592

<details>
<summary>14/05/2026, 09:42 CKAD 655. FAILURE THRESHOLD Important concept. HUGE RO</summary>

~~~~text
14/05/2026, 09:42                                        CKAD

           655. FAILURE THRESHOLD
           Important concept.

           HUGE ROLE
           How many failures before Kubernetes reacts.

           HUGE BENEFIT
           Avoids false positives.

           656. MANUAL PROBE TESTING
           Very important exam habit.

           INSIDE POD

                    Bash

              wget -qO- localhost:8080/health

           HUGE BENEFIT
           Tests real behavior directly.

           657. PROBE DEBUGGING INSIDE CONTAINER
           Critical.

           ALWAYS CHECK
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=72)

</details>

### Page 593

<details>
<summary>14/05/2026, 09:42 CKAD Thing Why path typo port mismatch startup time to</summary>

~~~~text
14/05/2026, 09:42                                 CKAD

           Thing                           Why

           path                            typo

           port                            mismatch

           startup time                    too slow

           app logs                        real failure

           658. LIVENESS CAN CREATE CRASHLOOPBACKOFF
           Critical insight.

           HUGE RESULT
           Bad liveness probe may cause:

              infinite restart loop

           HUGE FLOW

                    Bash

              k logs --previous
              k describe pod

           659. READINESS CAN CREATE “INVISIBLE FAILURE”
           Very important.

           HUGE RESULT
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=73)

</details>

### Page 594

<details>
<summary>14/05/2026, 09:42 CKAD Pod appears healthy… but receives: zero traffic H</summary>

~~~~text
14/05/2026, 09:42                                          CKAD

           Pod appears healthy…

           but receives:

              zero traffic

           HUGE CLUE

                    Bash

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
              endpoint behavior
              →
              fast verification

                                        Sources

                                                                  Give me more
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=74)

</details>

### Page 595

<details>
<summary>14/05/2026, 09:42 CKAD CKAD Ultimate Survival Patterns — Part 33 The “RB</summary>

~~~~text
14/05/2026, 09:42                                              CKAD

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=75)

</details>

### Page 596

<details>
<summary>14/05/2026, 09:42 CKAD HUGE FLOW Layer Question Authentication who are y</summary>

~~~~text
14/05/2026, 09:42                             CKAD

           HUGE FLOW
           Layer                      Question

           Authentication             who are you?

           Authorization              what can you do?

           RBAC controls:

              verbs + resources

           663. ROLE VS CLUSTERROLE
           Critical concept.

           HUGE DIFFERENCE
           Resource                   Scope

           Role                       namespace

           ClusterRole                cluster-wide

           HUGE EXAM REALITY
           Most CKAD questions use:

              Role

           664. ROLEBINDING VS CLUSTERROLEBINDING
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=76)

</details>

### Page 597

<details>
<summary>14/05/2026, 09:42 CKAD Very important. HUGE DIFFERENCE Resource Scope Ro</summary>

~~~~text
14/05/2026, 09:42                           CKAD

           Very important.

           HUGE DIFFERENCE
           Resource                         Scope

           RoleBinding                      namespace

           ClusterRoleBinding               cluster

           HUGE TRAP
           Wrong binding type.

           665. THE MOST IMPORTANT RBAC COMMAND
           Critical exam weapon.

           COMMAND

                    Bash

              kubectl auth can-i

           EXAMPLES

                    Bash

              kubectl auth can-i get pods

                    Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=77)

</details>

### Page 598

<details>
<summary>14/05/2026, 09:42 CKAD kubectl auth can-i list secrets \ --as system:ser</summary>

~~~~text
14/05/2026, 09:42                                           CKAD

              kubectl auth can-i list secrets \
              --as system:serviceaccount:dev:app

           HUGE BENEFIT
           Immediate permission verification.

           666. ROLE PATTERN
           Very common.

           PATTERN

                     YAML

              rules:
              - apiGroups: [""]
                    resources: ["pods"]
                    verbs: ["get","list"]

           HUGE MEMORY TRICK
           Field                                   Meaning

           resources                               what

           verbs                                   action

           667. ROLEBINDING PATTERN
           Very common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=78)

</details>

### Page 599

<details>
<summary>14/05/2026, 09:42 CKAD PATTERN YAML subjects: - kind: ServiceAccount nam</summary>

~~~~text
14/05/2026, 09:42                       CKAD

           PATTERN

                     YAML

              subjects:
              - kind: ServiceAccount
                    name: app

           HUGE RULE
           Binding connects:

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=79)

</details>

### Page 600

<details>
<summary>14/05/2026, 09:42 CKAD Very common. PATTERN YAML serviceAccountName: app</summary>

~~~~text
14/05/2026, 09:42                            CKAD

           Very common.

           PATTERN

                    YAML

              serviceAccountName: app

           HUGE RULE
           Without this:

              Pod uses default SA

           670. RBAC DEBUG FLOW
           Critical exam reflex.

           FLOW

                    Bash

              kubectl auth can-i
              k describe role
              k describe rolebinding

           HUGE BENEFIT
           Finds most RBAC issues quickly.

           671. COMMON VERBS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=80)

</details>

### Page 601

<details>
<summary>14/05/2026, 09:42 CKAD Very important. HIGH-FREQUENCY VERBS Verb Meaning</summary>

~~~~text
14/05/2026, 09:42                              CKAD

           Very important.

           HIGH-FREQUENCY VERBS
           Verb                       Meaning

           get                        read one

           list                       read many

           watch                      stream updates

           create                     create

           update                     modify

           delete                     remove

           HUGE TRAP
           Missing:

              list/watch

           672. API GROUP CONFUSION
           Very common.

           HUGE RULE
           Core resources use:

                    YAML

              apiGroups: [""]
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=81)

</details>

### Page 602

<details>
<summary>14/05/2026, 09:42 CKAD EXAMPLES Resource API group pods &quot;&quot; services &quot;&quot; d</summary>

~~~~text
14/05/2026, 09:42                            CKAD

           EXAMPLES
           Resource                   API group

           pods                       ""

           services                   ""

           deployments                apps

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=82)

</details>

### Page 603

<details>
<summary>14/05/2026, 09:42 CKAD ClusterRole can be reused via: RoleBinding inside</summary>

~~~~text
14/05/2026, 09:42                                             CKAD

           ClusterRole can be reused via:

              RoleBinding

           inside namespaces.

           675. TOKEN INSIDE POD
           Important concept.

           HUGE PATH

              /var/run/secrets/kubernetes.io/serviceaccount

           HUGE USE CASE
           Pod API authentication.

           676. CHECK WHICH SA POD USES
           Very important.

           COMMAND

                    Bash

              k get pod pod \
              -o jsonpath='{.spec.serviceAccountName}'

           HUGE BENEFIT
           Instant verification.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=83)

</details>

### Page 604

<details>
<summary>14/05/2026, 09:42 CKAD 677. FORBIDDEN ERRORS One of the BIGGEST clues. H</summary>

~~~~text
14/05/2026, 09:42                           CKAD

           677. FORBIDDEN ERRORS
           One of the BIGGEST clues.

           HUGE MEANING
           Usually:

              RBAC issue

           HUGE RESPONSE
           Immediately run:

                    Bash

              kubectl auth can-i

           678. LEAST PRIVILEGE PRINCIPLE
           Very important concept.

           HUGE RULE
           Grant ONLY:

              required permissions

           HUGE EXAM BENEFIT
           Avoids overcomplicated RBAC.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=84)

</details>

### Page 605

<details>
<summary>14/05/2026, 09:42 CKAD 679. FASTEST RBAC MINDSET Very important. THINK W</summary>

~~~~text
14/05/2026, 09:42                                             CKAD

           679. FASTEST RBAC MINDSET
           Very important.

           THINK

              WHO
              can do
              WHAT
              WHERE

           EXAMPLE
           Question                                     Answer

           WHO                                          ServiceAccount

           WHAT                                         get/list pods

           WHERE                                        namespace

           680. THE BIGGEST RBAC SECRET
           Most CKAD RBAC problems are NOT advanced security theory.

           They are usually:

              wrong namespace
              wrong ServiceAccount
              missing verb
              wrong binding

           The strongest candidates immediately verify permissions using:

                    Bash

              kubectl auth can-i
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=85)

</details>

### Page 606

<details>
<summary>14/05/2026, 09:42 CKAD Give me more CKAD Ultimate Survival Patterns — Pa</summary>

~~~~text
14/05/2026, 09:42                                             CKAD

                                                                     Give me more

           CKAD Ultimate Survival Patterns — Part 34
           The “ConfigMaps & Secrets mastery” pack
           This is one of the HIGHEST frequency CKAD areas.

           Why?

           Because almost every real application needs:

              configuration
              credentials
              environment variables
              mounted files

           681. CONFIGMAP = NON-SENSITIVE CONFIG
           Core concept.

           HUGE RULE
           Use ConfigMaps for:

              normal application configuration

           EXAMPLES
           Good for ConfigMap

           URLs
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=86)

</details>

### Page 607

<details>
<summary>14/05/2026, 09:42 CKAD Good for ConfigMap app modes feature flags ports</summary>

~~~~text
14/05/2026, 09:42                         CKAD

           Good for ConfigMap

           app modes

           feature flags

           ports

           682. SECRET = SENSITIVE DATA
           Critical distinction.

           HUGE RULE
           Secrets are for:

              passwords
              tokens
              certificates
              keys

           HUGE REALITY
           Secrets are:

              base64 encoded

           NOT encrypted by default.

           683. FAST CONFIGMAP CREATION
           Very common.

           COMMAND
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=87)

</details>

### Page 608

<details>
<summary>14/05/2026, 09:42 CKAD Bash kubectl create configmap app-config \ --from</summary>

~~~~text
14/05/2026, 09:42                                         CKAD

                    Bash

              kubectl create configmap app-config \
              --from-literal=APP_ENV=prod

           HUGE BENEFIT
           Faster than YAML.

           684. FAST SECRET CREATION
           Very common.

           COMMAND

                    Bash

              kubectl create secret generic db-secret \
              --from-literal=password=admin123

           HUGE BENEFIT
           Fast exam workflow.

           685. CONFIGMAP AS ENV VARIABLE
           Extremely common.

           PATTERN

                    YAML
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=88)

</details>

### Page 609

<details>
<summary>14/05/2026, 09:42 CKAD env: - name: APP_ENV valueFrom: configMapKeyRef:</summary>

~~~~text
14/05/2026, 09:42                          CKAD

              env:
              - name: APP_ENV
                    valueFrom:
                      configMapKeyRef:
                        name: app-config
                        key: APP_ENV

           HUGE TRAP
           Wrong key name.

           686. SECRET AS ENV VARIABLE
           Very common.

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

           687. envFrom PATTERN
           Very high frequency.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=89)

</details>

### Page 610

<details>
<summary>14/05/2026, 09:42 CKAD PATTERN YAML envFrom: - configMapRef: name: app-c</summary>

~~~~text
14/05/2026, 09:42                               CKAD

           PATTERN

                     YAML

              envFrom:
              - configMapRef:
                      name: app-config

           HUGE DIFFERENCE
           Pattern                       Behavior

           env                           one variable

           envFrom                       all variables

           688. CONFIGMAP AS VOLUME
           Extremely common.

           PATTERN

                     YAML

              volumes:
              - name: config
                    configMap:
                      name: app-config

           HUGE RESULT
           Each key becomes:

              a file
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=90)

</details>

### Page 611

<details>
<summary>14/05/2026, 09:42 CKAD 689. SECRET AS VOLUME Very common. PATTERN YAML v</summary>

~~~~text
14/05/2026, 09:42                              CKAD

           689. SECRET AS VOLUME
           Very common.

           PATTERN

                     YAML

              volumes:
              - name: secret-volume
                    secret:
                     secretName: db-secret

           HUGE RESULT
           Secrets mounted as decoded files.

           690. VOLUMEMOUNT MATCHING RULE
           One of the BIGGEST YAML traps.

           HUGE RULE

                     YAML

              volumes.name

           must match:

                     YAML

              volumeMounts.name

           EXACTLY.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=91)

</details>

### Page 612

<details>
<summary>14/05/2026, 09:42 CKAD 691. VERIFY CONFIG INSIDE POD Critical exam habit</summary>

~~~~text
14/05/2026, 09:42                             CKAD

           691. VERIFY CONFIG INSIDE POD
           Critical exam habit.

           COMMANDS

                    Bash

              k exec -it pod -- sh
              env
              ls
              cat

           HUGE BENEFIT
           Never trust YAML blindly.

           692. CONFIGMAP DEBUG FLOW
           Very important.

           FLOW

                    Bash

              k get cm
              k describe cm
              k exec

           HUGE BENEFIT
           Fast configuration verification.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=92)

</details>

### Page 613

<details>
<summary>14/05/2026, 09:42 CKAD 693. SECRET DEBUG FLOW Critical. FLOW Bash k get</summary>

~~~~text
14/05/2026, 09:42                                          CKAD

           693. SECRET DEBUG FLOW
           Critical.

           FLOW

                    Bash

              k get secret
              k describe secret
              k exec

           HUGE TRAP
           Base64 confusion.

           694. SECRET DECODING
           Very important.

           COMMAND

                    Bash

              k get secret db-secret \
              -o jsonpath='{.data.password}' | base64 -d

           HUGE BENEFIT
           Quick value verification.

           695. CONFIGMAP UPDATE BEHAVIOR
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=93)

</details>

### Page 614

<details>
<summary>14/05/2026, 09:42 CKAD Important concept. HUGE RULE Mounted ConfigMap fi</summary>

~~~~text
14/05/2026, 09:42                                               CKAD

           Important concept.

           HUGE RULE
           Mounted ConfigMap files may update automatically.

           BUT:

              env vars usually require Pod restart

           696. SECRET UPDATE BEHAVIOR
           Same important rule.

           HUGE REALITY
           Applications often need restart to reload secrets.

           697. FILE PERMISSIONS ISSUES
           Sometimes appears.

           HUGE SYMPTOM

              permission denied

           COMMON FIX

                    YAML

              readOnly: true
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=94)

</details>

### Page 615

<details>
<summary>14/05/2026, 09:42 CKAD or: YAML fsGroup: 698. MISSING CONFIGMAP/SECRET V</summary>

~~~~text
14/05/2026, 09:42                                 CKAD

           or:

                    YAML

              fsGroup:

           698. MISSING CONFIGMAP/SECRET
           Very common exam issue.

           HUGE SYMPTOMS
           Resource                      Typical symptom

           ConfigMap missing             mount failure

           Secret missing                CreateContainerConfigError

           HUGE CHECK

                    Bash

              k describe pod

           699. FASTEST CONFIG TROUBLESHOOTING MINDSET
           Very important.

           THINK

              Does the resource exist?
              Is the key correct?
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=95)

</details>

### Page 616

<details>
<summary>14/05/2026, 09:42 CKAD Is it mounted? Is the app reading it correctly? 7</summary>

~~~~text
14/05/2026, 09:42                                             CKAD

              Is it mounted?
              Is the app reading it correctly?

           700. THE BIGGEST CONFIGMAP/SECRET SECRET
           Most CKAD configuration problems are NOT advanced Kubernetes issues.

           They are usually:

              wrong key
              wrong name
              wrong mount path
              wrong env reference

           The strongest candidates ALWAYS verify inside the Pod using:

                    Bash

              k exec

                                            Sources

                                                                                  Give me more

           CKAD Ultimate Survival Patterns — Part 35
           The “multi-container Pods mastery” pack
           Multi-container Pods are VERY common in CKAD.

           Most candidates understand:

              single-container Pods

           but fail when containers must:

              cooperate together
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=96)

</details>

### Page 617

<details>
<summary>14/05/2026, 09:42 CKAD 701. MULTI-CONTAINER POD = SHARED LIFECYCLE Core</summary>

~~~~text
14/05/2026, 09:42                                           CKAD

           701. MULTI-CONTAINER POD = SHARED LIFECYCLE
           Core concept.

           HUGE RULE
           All containers inside the Pod share:
           Shared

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
           Type                                   Behavior

           initContainer                          runs first, exits
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=97)

</details>

### Page 618

<details>
<summary>14/05/2026, 09:42 CKAD Type Behavior sidecar runs continuously HUGE EXAM</summary>

~~~~text
14/05/2026, 09:42                                        CKAD

           Type                                  Behavior

           sidecar                               runs continuously

           HUGE EXAM TRAP
           Candidates confuse them constantly.

           703. INITCONTAINER FLOW
           Very common.

           HUGE FLOW

              InitContainer
              → prepares environment
              → main container starts

           HUGE USE CASES
           Use case                                  Frequency

           wait for DB                               VERY HIGH

           generate config                           HIGH

           download files                            HIGH

           704. INITCONTAINER PATTERN
           Very common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=98)

</details>

### Page 619

<details>
<summary>14/05/2026, 09:42 CKAD PATTERN YAML initContainers: - name: init image:</summary>

~~~~text
14/05/2026, 09:42                           CKAD

           PATTERN

                     YAML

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=99)

</details>

### Page 620

<details>
<summary>14/05/2026, 09:42 CKAD FLOW Bash k describe pod k logs pod -c init-conta</summary>

~~~~text
14/05/2026, 09:42                                                CKAD

           FLOW

                    Bash

              k describe pod
              k logs pod -c init-container

           HUGE BENEFIT
           Instant root-cause visibility.

           707. SIDECAR CONCEPT
           Very important.

           HUGE ROLE
           Sidecar assists main container continuously.

           HUGE USE CASES
           Use case                                       Frequency

           logging                                        VERY HIGH

           proxy                                          HIGH

           monitoring                                     HIGH

           708. SIDECAR PATTERN
           Very common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=100)

</details>

### Page 621

<details>
<summary>14/05/2026, 09:42 CKAD PATTERN YAML containers: - name: app - name: side</summary>

~~~~text
14/05/2026, 09:42                       CKAD

           PATTERN

                     YAML

              containers:
              - name: app
              - name: sidecar

           HUGE RULE
           Both run simultaneously.

           709. SHARED EMPTYDIR PATTERN
           Extremely common.

           PATTERN

                     YAML

              volumes:
              - name: shared
                    emptyDir: {}

           HUGE PURPOSE
           Containers exchange files.

           710. SIDECAR LOGGING FLOW
           Classic CKAD scenario.

           HUGE FLOW
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=101)

</details>

### Page 622

<details>
<summary>14/05/2026, 09:42 CKAD app writes logs → sidecar reads logs → exports lo</summary>

~~~~text
14/05/2026, 09:42                                          CKAD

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

           EXAMPLE

              localhost:8080

           712. MULTI-CONTAINER DEBUG FLOW
           Very important.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=102)

</details>

### Page 623

<details>
<summary>14/05/2026, 09:42 CKAD FLOW Bash k get pods k describe pod k logs pod -c</summary>

~~~~text
14/05/2026, 09:42                                  CKAD

           FLOW

                    Bash

              k get pods
              k describe pod
              k logs pod -c container

           HUGE BENEFIT
           Per-container visibility.

           713. -c FLAG IS CRITICAL
           Very important.

           HUGE RULE
           Without:

                    Bash

              -c

           you may inspect wrong container logs.

           EXAMPLE

                    Bash

              k logs pod -c sidecar

           714. SHARED VOLUME DEBUGGING
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=103)

</details>

### Page 624

<details>
<summary>14/05/2026, 09:42 CKAD Very common. HUGE CHECK Bash k exec -it pod -c ap</summary>

~~~~text
14/05/2026, 09:42                                     CKAD

           Very common.

           HUGE CHECK

                    Bash

              k exec -it pod -c app -- sh

           then:

                    Bash

              ls
              cat

           HUGE BENEFIT
           Verify real file sharing.

           715. INITCONTAINER WAITING PATTERN
           Extremely common.

           PATTERN

                    YAML

              command:
              - sh
              - -c
              - until nslookup db; do sleep 2; done

           HUGE PURPOSE
           Wait for dependency.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=104)

</details>

### Page 625

<details>
<summary>14/05/2026, 09:42 CKAD 716. SIDECAR RESOURCE PROBLEMS Sneaky issue. HUGE</summary>

~~~~text
14/05/2026, 09:42                                               CKAD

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

           718. FASTEST MULTI-CONTAINER TROUBLESHOOTING
           MINDSET
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=105)

</details>

### Page 626

<details>
<summary>14/05/2026, 09:42 CKAD Very important. THINK Which container is failing?</summary>

~~~~text
14/05/2026, 09:42                                          CKAD

           Very important.

           THINK

              Which container is failing?
              Are volumes shared correctly?
              Is localhost communication working?

           719. MOST COMMON MULTI-CONTAINER EXAM TRAPS
           Very high frequency.

           TOP TRAPS
           Trap                                              Frequency

           forgetting -c                                     VERY HIGH

           broken shared volume                              VERY HIGH

           initContainer never exits                         HIGH

           wrong mountPath                                   HIGH

           720. THE BIGGEST MULTI-CONTAINER SECRET
           Most CKAD multi-container problems are NOT advanced architecture problems.

           They are usually:

              wrong shared volume
              wrong container logs
              broken init logic
              localhost misunderstanding
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=106)

</details>

### Page 627

<details>
<summary>14/05/2026, 09:42 CKAD The strongest candidates isolate containers indiv</summary>

~~~~text
14/05/2026, 09:42                                               CKAD

           The strongest candidates isolate containers individually:

              one container
              one volume
              one connection
              at a time

                                           Sources

                                                                          Give me more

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=107)

</details>

### Page 628

<details>
<summary>14/05/2026, 09:42 CKAD HUGE WIN Use imperative commands FIRST. 722. THE</summary>

~~~~text
14/05/2026, 09:42                                    CKAD

           HUGE WIN
           Use imperative commands FIRST.

           722. THE MOST IMPORTANT CKAD VARIABLE
           Critical speed hack.

           COMMAND

                    Bash

              export do="--dry-run=client -o yaml"

           HUGE BENEFIT
           Instant YAML generation.

           EXAMPLE

                    Bash

              kubectl run nginx --image=nginx $do

           723. THE k ALIAS
           Massive speed gain.

           COMMAND
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=108)

</details>

### Page 629

<details>
<summary>14/05/2026, 09:42 CKAD Bash alias k=kubectl HUGE REALITY Typing: kubectl</summary>

~~~~text
14/05/2026, 09:42                                    CKAD

                    Bash

              alias k=kubectl

           HUGE REALITY
           Typing:

              kubectl

           hundreds of times wastes mental energy.

           724. FAST YAML GENERATION FLOW
           Critical workflow.

           FLOW

                    Bash

              kubectl run nginx \
              --image=nginx \
              $do > pod.yaml

           then:

                    Bash

              vi pod.yaml

           HUGE BENEFIT
           Minimal typing + valid structure.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=109)

</details>

### Page 630

<details>
<summary>14/05/2026, 09:42 CKAD 725. kubectl explain IS A SUPERPOWER Extremely im</summary>

~~~~text
14/05/2026, 09:42                                   CKAD

           725. kubectl explain IS A SUPERPOWER
           Extremely important.

           HUGE COMMAND

                    Bash

              kubectl explain pod.spec.containers

           HUGE BENEFIT
           Faster than documentation searching.

           726. --recursive TRICK
           Very useful.

           COMMAND

                    Bash

              kubectl explain pod --recursive

           HUGE BENEFIT
           See entire structure quickly.

           727. TAB COMPLETION SAVES HUGE TIME
           Critical habit.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=110)

</details>

### Page 631

<details>
<summary>14/05/2026, 09:42 CKAD HUGE BENEFIT Avoids: typos HUGE RESULT More speed</summary>

~~~~text
14/05/2026, 09:42                             CKAD

           HUGE BENEFIT
           Avoids:

              typos

           HUGE RESULT
           More speed + fewer mistakes.

           728. COPY/PASTE RESOURCE NAMES
           Critical exam survival rule.

           HUGE RULE
           Never manually retype:

              long names

           HUGE RESULT
           Avoids invisible typos.

           729. ALWAYS VERIFY IMMEDIATELY
           One of the BIGGEST exam secrets.

           HUGE FLOW

                    Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=111)

</details>

### Page 632

<details>
<summary>14/05/2026, 09:42 CKAD create → verify → next question HUGE COMMANDS Bas</summary>

~~~~text
14/05/2026, 09:42                                        CKAD

              create
              →
              verify
              →
              next question

           HUGE COMMANDS

                    Bash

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

           731. describe IS YOUR BEST FRIEND
           Critical insight.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=112)

</details>

### Page 633

<details>
<summary>14/05/2026, 09:42 CKAD HUGE RULE Most failures appear directly in: Bash</summary>

~~~~text
14/05/2026, 09:42                                                  CKAD

           HUGE RULE
           Most failures appear directly in:

                    Bash

              k describe

           HUGE GOLDMINE
           Events section.

           732. EVENTS SOLVE MOST PROBLEMS
           Very important.

           HUGE COMMAND

                    Bash

              k get events --sort-by=.metadata.creationTimestamp

           HUGE BENEFIT
           Chronological debugging.

           733. --previous SAVES CRASHLOOPS
           Critical exam reflex.

           HUGE COMMAND
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=113)

</details>

### Page 634

<details>
<summary>14/05/2026, 09:42 CKAD Bash k logs pod --previous HUGE REALITY Current c</summary>

~~~~text
14/05/2026, 09:42                                  CKAD

                    Bash

              k logs pod --previous

           HUGE REALITY
           Current container may be empty.

           734. FAST DEBUG POD
           Massive troubleshooting tool.

           COMMAND

                    Bash

              k run debug --rm -it \
              --image=busybox -- sh

           HUGE USE CASES
           Use case

           DNS

           Services

           wget

           nslookup

           735. ENDPOINTS REVEAL SERVICE TRUTH
           One of the BIGGEST debugging secrets.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=114)

</details>

### Page 635

<details>
<summary>14/05/2026, 09:42 CKAD HUGE COMMAND Bash k get endpoints HUGE REALITY En</summary>

~~~~text
14/05/2026, 09:42                                         CKAD

           HUGE COMMAND

                    Bash

              k get endpoints

           HUGE REALITY
           Endpoints show whether Services REALLY work.

           736. ALWAYS CHECK LABELS
           Critical reflex.

           HUGE COMMAND

                    Bash

              k get pods --show-labels

           HUGE REALITY
           Selectors break constantly.

           737. watch MINDSET
           Very important.

           HUGE COMMAND
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=115)

</details>

### Page 636

<details>
<summary>14/05/2026, 09:42 CKAD Bash k get pods -w HUGE BENEFIT Live rollout visi</summary>

~~~~text
14/05/2026, 09:42                            CKAD

                    Bash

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
           Mistake                              Damage

           writing YAML manually                HUGE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=116)

</details>

### Page 637

<details>
<summary>14/05/2026, 09:42 CKAD Mistake Damage debugging too long HUGE not verify</summary>

~~~~text
14/05/2026, 09:42                                           CKAD

           Mistake                                              Damage

           debugging too long                                   HUGE

           not verifying                                        HUGE

           ignoring Events                                      HUGE

           740. THE BIGGEST CKAD SPEED SECRET
           Strong CKAD candidates are NOT necessarily Kubernetes geniuses.

           They are candidates who built:

              fast troubleshooting reflexes
              fast YAML generation
              fast verification habits

           until they became:

              automatic

                                              Sources

                                                                               Give me more

           CKAD Ultimate Survival Patterns — Part 37
           The “CrashLoopBackOff mastery” pack
           This is one of the MOST common real exam problems.

           If you master CrashLoopBackOff debugging fast, you gain MASSIVE CKAD advantage.

           741. CRASHLOOPBACKOFF MEANS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=117)

</details>

### Page 638

<details>
<summary>14/05/2026, 09:42 CKAD Core concept. HUGE MEANING Container: starts cras</summary>

~~~~text
14/05/2026, 09:42                                          CKAD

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

                    Bash

              k logs pod --previous

           HUGE REALITY
           The CURRENT container may be fresh and empty.

           You need:

              previous crashed container logs
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=118)

</details>

### Page 639

<details>
<summary>14/05/2026, 09:42 CKAD 743. describe REVEALS ROOT CAUSE Critical. COMMAN</summary>

~~~~text
14/05/2026, 09:42                             CKAD

           743. describe REVEALS ROOT CAUSE
           Critical.

           COMMAND

                    Bash

              k describe pod

           HUGE GOLDMINE
           Events section.

           744. MOST COMMON CRASHLOOP CAUSE #1
           VERY HIGH frequency.

           CAUSE

              missing environment variables

           HUGE SYMPTOMS
           Symptom

           app exits immediately

           config errors

           startup failure
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=119)

</details>

### Page 640

<details>
<summary>14/05/2026, 09:42 CKAD HUGE CHECK Bash k exec env 745. MOST COMMON CAUSE</summary>

~~~~text
14/05/2026, 09:42                                   CKAD

           HUGE CHECK

                    Bash

              k exec
              env

           745. MOST COMMON CAUSE #2
           Very common.

           CAUSE

              wrong ConfigMap or Secret reference

           HUGE SYMPTOMS
           Symptom

           CreateContainerConfigError

           startup config failure

           HUGE CHECK

                    Bash

              k get cm
              k get secret

           746. MOST COMMON CAUSE #3
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=120)

</details>

### Page 641

<details>
<summary>14/05/2026, 09:42 CKAD Very high frequency. CAUSE bad liveness probe HUG</summary>

~~~~text
14/05/2026, 09:42                                CKAD

           Very high frequency.

           CAUSE

              bad liveness probe

           HUGE RESULT
           Healthy app gets killed repeatedly.

           HUGE CHECK

                    Bash

              k describe pod

           Look for:

              Liveness probe failed

           747. MOST COMMON CAUSE #4
           Very common.

           CAUSE

              wrong startup command

           HUGE EXAMPLES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=121)

</details>

### Page 642

<details>
<summary>14/05/2026, 09:42 CKAD Bad typo missing binary wrong arguments HUGE CHEC</summary>

~~~~text
14/05/2026, 09:42                      CKAD

           Bad

           typo

           missing binary

           wrong arguments

           HUGE CHECK

                    Bash

              command:
              args:

           inside YAML.

           748. MOST COMMON CAUSE #5
           Very common.

           CAUSE

              OOMKilled

           HUGE CHECK

                    Bash

              k describe pod

           Look for:

              Reason: OOMKilled
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=122)

</details>

### Page 643

<details>
<summary>14/05/2026, 09:42 CKAD HUGE FIX Increase: YAML resources.limits.memory 7</summary>

~~~~text
14/05/2026, 09:42                       CKAD

           HUGE FIX
           Increase:

                    YAML

              resources.limits.memory

           749. MOST COMMON CAUSE #6
           Common.

           CAUSE

              dependency unavailable

           EXAMPLES
           Dependency

           DB

           API

           DNS

           HUGE FIX
           Use:

              retry logic

           or:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=123)

</details>

### Page 644

<details>
<summary>14/05/2026, 09:42 CKAD initContainer waiting 750. FASTEST CRASHLOOP FLOW</summary>

~~~~text
14/05/2026, 09:42                                           CKAD

               initContainer waiting

           750. FASTEST CRASHLOOP FLOW
           Critical exam workflow.

           FLOW

                    Bash

               k describe pod
               k logs --previous
               k get events

           HUGE BENEFIT
           Finds majority of issues quickly.

           751. EXIT CODES MATTER
           Important.

           COMMON CODES
           Code                                Meaning

           0                                   clean exit

           1                                   generic app failure

           137                                 OOMKilled

           143                                 SIGTERM
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=124)

</details>

### Page 645

<details>
<summary>14/05/2026, 09:42 CKAD HUGE CLUE Exit codes narrow root causes fast. 752</summary>

~~~~text
14/05/2026, 09:42                                CKAD

           HUGE CLUE
           Exit codes narrow root causes fast.

           752. Running DOES NOT MEAN HEALTHY
           Critical lesson.

           HUGE REALITY
           Pod may briefly appear:

              Running

           before crashing again.

           HUGE RESULT
           Always inspect:

                    Bash

              RESTARTS

           column.

           753. WATCHING RESTARTS LIVE
           Very useful.

           COMMAND

                    Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=125)

</details>

### Page 646

<details>
<summary>14/05/2026, 09:42 CKAD k get pods -w HUGE BENEFIT Observe crash cycles d</summary>

~~~~text
14/05/2026, 09:42                           CKAD

              k get pods -w

           HUGE BENEFIT
           Observe crash cycles directly.

           754. READINESS VS CRASHLOOPS
           Important distinction.

           HUGE RULE
           Problem                          Behavior

           readiness failure                no traffic

           CrashLoopBackOff                 restart loop

           755. INITCONTAINER CRASHES
           Very important.

           HUGE RESULT
           Pod stuck in:

              Init:

           instead of CrashLoopBackOff.

           HUGE DEBUG FLOW
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=126)

</details>

### Page 647

<details>
<summary>14/05/2026, 09:42 CKAD Bash k logs pod -c init-container 756. IMAGE ERRO</summary>

~~~~text
14/05/2026, 09:42                            CKAD

                    Bash

              k logs pod -c init-container

           756. IMAGE ERRORS ≠ CRASHLOOPBACKOFF
           Important distinction.

           HUGE DIFFERENCE
           Error                             Meaning

           ImagePullBackOff                  image issue

           CrashLoopBackOff                  runtime crash

           757. FILESYSTEM/PERMISSION FAILURES
           Sometimes appears.

           HUGE SYMPTOMS

              permission denied

           HUGE FIXES
           Fix

           runAsUser

           fsGroup
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=127)

</details>

### Page 648

<details>
<summary>14/05/2026, 09:42 CKAD Fix mountPath correction 758. APPLICATION LOGS AR</summary>

~~~~text
14/05/2026, 09:42                                           CKAD

           Fix

           mountPath correction

           758. APPLICATION LOGS ARE EVERYTHING
           Critical insight.

           HUGE REALITY
           Most CrashLoops become obvious instantly via logs.

           HUGE RULE
           Always prioritize:

                    Bash

              k logs --previous

           FIRST.

           759. BIGGEST CRASHLOOP EXAM TRAPS
           Very high frequency.

           TOP TRAPS
           Trap                                                 Frequency

           forgetting --previous                                VERY HIGH

           ignoring Events                                      VERY HIGH

           probe failures                                       HIGH
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=128)

</details>

### Page 649

<details>
<summary>14/05/2026, 09:42 CKAD Trap Frequency missing env vars HIGH 760. THE BIG</summary>

~~~~text
14/05/2026, 09:42                                            CKAD

           Trap                                               Frequency

           missing env vars                                   HIGH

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

                                             Sources

                                                                              Give me more

           CKAD Ultimate Survival Patterns — Part 38
           The “Pending Pods mastery” pack
            Pending is one of the MOST common exam states.

           A Pod in Pending means:

              Kubernetes could NOT place/start the Pod
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=129)

</details>

### Page 650

<details>
<summary>14/05/2026, 09:42 CKAD This is usually a: scheduling or dependency probl</summary>

~~~~text
14/05/2026, 09:42                                CKAD

           This is usually a:

              scheduling or dependency problem

           761. THE MOST IMPORTANT COMMAND
           Critical reflex.

           COMMAND

                    Bash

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part5.pdf#page=130)

</details>
