[← Study index](README.md) · [Exercises](practice.md)

# Full study archive

[All sections](source-00.md) · Pages 716–779

### Page 716

<details>
<summary>14/05/2026, 09:42 CKAD patches overlays replicas images labels 881. KUST</summary>

~~~~text
14/05/2026, 09:42                                                 CKAD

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
           Layer                                  Purpose

           base                                   common config

           overlay                                environment customization

           HUGE EXAMPLE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=66)

</details>

### Page 717

<details>
<summary>14/05/2026, 09:42 CKAD Overlay dev staging prod 883. THE MOST IMPORTANT</summary>

~~~~text
14/05/2026, 09:42                             CKAD

           Overlay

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
              images
              labels

           884. PREVIEW BEFORE APPLYING
           One of the BIGGEST exam secrets.

           COMMAND

                    Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=67)

</details>

### Page 718

<details>
<summary>14/05/2026, 09:42 CKAD kubectl kustomize . HUGE BENEFIT See final YAML B</summary>

~~~~text
14/05/2026, 09:42                                  CKAD

              kubectl kustomize .

           HUGE BENEFIT
           See final YAML BEFORE deployment.

           885. APPLY KUSTOMIZE
           Very important.

           COMMAND

                    Bash

              kubectl apply -k .

           HUGE BENEFIT
           Applies generated manifests directly.

           886. COMMON KUSTOMIZE STRUCTURE
           Very common.

           EXAMPLE

              base/
              overlays/dev/
              overlays/prod/
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=68)

</details>

### Page 719

<details>
<summary>14/05/2026, 09:42 CKAD HUGE BENEFIT Environment separation. 887. IMAGE O</summary>

~~~~text
14/05/2026, 09:42                    CKAD

           HUGE BENEFIT
           Environment separation.

           887. IMAGE OVERRIDES
           Very common.

           PATTERN

                     YAML

              images:
              - name: nginx
                    newTag: "1.25"

           HUGE USE CASE
           Version promotion.

           888. REPLICA OVERRIDES
           Very common.

           PATTERN

                     YAML

              replicas:
              - name: web
                    count: 3

           HUGE USE CASE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=69)

</details>

### Page 720

<details>
<summary>14/05/2026, 09:42 CKAD Different scaling per environment. 889. COMMONLAB</summary>

~~~~text
14/05/2026, 09:42                               CKAD

           Different scaling per environment.

           889. COMMONLABELS
           Important.

           PATTERN

                     YAML

              commonLabels:
                    env: prod

           HUGE BENEFIT
           Adds labels automatically.

           890. PATCHES ARE THE CORE POWER
           Critical insight.

           HUGE ROLE
           Modify existing resources cleanly.

           HUGE USE CASES
           Use

           probes

           resources
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=70)

</details>

### Page 721

<details>
<summary>14/05/2026, 09:42 CKAD Use env vars replicas 891. STRATEGIC MERGE PATCH</summary>

~~~~text
14/05/2026, 09:42                                  CKAD

           Use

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
              remove

           893. KUSTOMIZE DEBUG FLOW
           Critical exam reflex.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=71)

</details>

### Page 722

<details>
<summary>14/05/2026, 09:42 CKAD FLOW Bash kubectl kustomize . kubectl apply -k .</summary>

~~~~text
14/05/2026, 09:42                                CKAD

           FLOW

                    Bash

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=72)

</details>

### Page 723

<details>
<summary>14/05/2026, 09:42 CKAD Very important. HUGE COMMAND Bash kubectl kustomi</summary>

~~~~text
14/05/2026, 09:42                                CKAD

           Very important.

           HUGE COMMAND

                    Bash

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
           Unexpected routing failures.

           897. KUSTOMIZE VS HELM
           Important distinction.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=73)

</details>

### Page 724

<details>
<summary>14/05/2026, 09:42 CKAD HUGE DIFFERENCE Tool Style Helm templates Kustomi</summary>

~~~~text
14/05/2026, 09:42                                             CKAD

           HUGE DIFFERENCE
           Tool                                       Style

           Helm                                       templates

           Kustomize                                  patch overlays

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=74)

</details>

### Page 725

<details>
<summary>14/05/2026, 09:42 CKAD TOP TRAPS Trap Frequency wrong paths VERY HIGH ba</summary>

~~~~text
14/05/2026, 09:42                                        CKAD

           TOP TRAPS
           Trap                                         Frequency

           wrong paths                                  VERY HIGH

           bad patch target                             HIGH

           label mismatch                               HIGH

           forgetting preview                           HIGH

           900. THE BIGGEST KUSTOMIZE SECRET
           Most CKAD Kustomize problems are NOT complicated.

           They are usually:

              wrong paths
              bad overlays
              selector side effects
              incorrect patches

           The strongest candidates ALWAYS inspect:

                     Bash

              kubectl kustomize

           before applying anything.

               2/2

                                                                    Give me more

           CKAD Ultimate Survival Patterns — Part 45
           The “Storage, PVC & volume mastery” pack
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=75)

</details>

### Page 726

<details>
<summary>14/05/2026, 09:42 CKAD Storage problems are EXTREMELY common in CKAD. Mo</summary>

~~~~text
14/05/2026, 09:42                                              CKAD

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=76)

</details>

### Page 727

<details>
<summary>14/05/2026, 09:42 CKAD Bash k get pvc HUGE CHECK STATUS GOOD Bound BAD P</summary>

~~~~text
14/05/2026, 09:42                           CKAD

                    Bash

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
           Cause

           no StorageClass
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=77)

</details>

### Page 728

<details>
<summary>14/05/2026, 09:42 CKAD Cause wrong StorageClass no provisioner insuffici</summary>

~~~~text
14/05/2026, 09:42                        CKAD

           Cause

           wrong StorageClass

           no provisioner

           insufficient storage

           904. CHECK STORAGECLASSES
           Critical reflex.

           COMMAND

                    Bash

              k get sc

           HUGE CHECK
           Default StorageClass:

              (default)

           905. STORAGECLASS TYPO TRAP
           Very common.

           HUGE REALITY
           One typo causes:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=78)

</details>

### Page 729

<details>
<summary>14/05/2026, 09:42 CKAD PVC Pending forever HUGE CHECK YAML storageClassN</summary>

~~~~text
14/05/2026, 09:42                                   CKAD

              PVC Pending forever

           HUGE CHECK

                    YAML

              storageClassName:

           carefully.

           906. ACCESS MODES CONFUSION
           Very common.

           COMMON MODES
           Mode                       Meaning

           RWO                        one node read/write

           ROX                        many nodes read-only

           RWX                        many nodes read/write

           HUGE TRAP
           Unsupported access mode.

           907. MOUNTPATH VS VOLUME NAME
           Critical distinction.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=79)

</details>

### Page 730

<details>
<summary>14/05/2026, 09:42 CKAD HUGE RULE Field Purpose volumeMounts.name volume</summary>

~~~~text
14/05/2026, 09:42                                        CKAD

           HUGE RULE
           Field                                  Purpose

           volumeMounts.name                      volume reference

           mountPath                              container filesystem path

           HUGE TRAP
           Candidates mix them constantly.

           908. FAST PVC DEBUG FLOW
           Critical exam reflex.

           FLOW

                    Bash

              k get pvc
              k describe pvc
              k get sc
              k describe pod

           HUGE BENEFIT
           Finds most storage failures quickly.

           909. EMPTYDIR VS PVC
           Critical distinction.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=80)

</details>

### Page 731

<details>
<summary>14/05/2026, 09:42 CKAD HUGE DIFFERENCE Volume Persistence emptyDir tempo</summary>

~~~~text
14/05/2026, 09:42                                     CKAD

           HUGE DIFFERENCE
           Volume                            Persistence

           emptyDir                          temporary

           PVC                               persistent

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=81)

</details>

### Page 732

<details>
<summary>14/05/2026, 09:42 CKAD 911. CONFIGMAP/SECRET VOLUMES Very common. HUGE B</summary>

~~~~text
14/05/2026, 09:42                         CKAD

           911. CONFIGMAP/SECRET VOLUMES
           Very common.

           HUGE BENEFIT
           Inject configuration files.

           HUGE PATTERN

                    YAML

              volumes:
              - configMap:

           or:

                    YAML

              secret:

           912. SUBPATH TRAP
           Sneaky issue.

           HUGE USE CASE
           Mount single file only.

           HUGE TRAP
           Wrong subPath breaks mounts.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=82)

</details>

### Page 733

<details>
<summary>14/05/2026, 09:42 CKAD 913. READONLY SECRET VOLUMES Important. HUGE REAL</summary>

~~~~text
14/05/2026, 09:42                       CKAD

           913. READONLY SECRET VOLUMES
           Important.

           HUGE REALITY
           Secrets often mounted:

                    YAML

              readOnly: true

           HUGE RESULT
           Write attempts fail.

           914. MULTI-CONTAINER SHARED VOLUMES
           Very common.

           HUGE PATTERN
           Multiple containers mount:

              same volume

           HUGE USE CASES
           Use

           shared logs

           sidecars
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=83)

</details>

### Page 734

<details>
<summary>14/05/2026, 09:42 CKAD Use file sharing 915. INITCONTAINERS + VOLUMES Ve</summary>

~~~~text
14/05/2026, 09:42                                       CKAD

           Use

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
           Very common.

           HUGE SYMPTOMS
           Error

           MountVolume.SetUp failed

           permission denied

           HUGE CHECK
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=84)

</details>

### Page 735

<details>
<summary>14/05/2026, 09:42 CKAD Bash k describe pod 917. FILESYSTEM PERMISSIONS C</summary>

~~~~text
14/05/2026, 09:42                          CKAD

                    Bash

              k describe pod

           917. FILESYSTEM PERMISSIONS
           Common issue.

           HUGE CAUSES
           Cause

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=85)

</details>

### Page 736

<details>
<summary>14/05/2026, 09:42 CKAD 919. MOST COMMON STORAGE EXAM TRAPS Very high fre</summary>

~~~~text
14/05/2026, 09:42                                         CKAD

           919. MOST COMMON STORAGE EXAM TRAPS
           Very high frequency.

           TOP TRAPS
           Trap                                             Frequency

           PVC Pending                                      VERY HIGH

           wrong mountPath                                  VERY HIGH

           StorageClass typo                                HIGH

           emptyDir persistence confusion                   HIGH

           920. THE BIGGEST STORAGE SECRET
           Most CKAD storage problems are NOT advanced storage engineering.

           They are usually:

              PVC Pending
              wrong mountPath
              StorageClass typo
              volume reference mismatch

           The strongest candidates immediately verify:

                    Bash

              k get pvc

                                            Sources

                                                                              Give me more
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=86)

</details>

### Page 737

<details>
<summary>14/05/2026, 09:42 CKAD CKAD Ultimate Survival Patterns — Part 46 The “Se</summary>

~~~~text
14/05/2026, 09:42                                           CKAD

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=87)

</details>

### Page 738

<details>
<summary>14/05/2026, 09:42 CKAD COMMAND Bash k get endpoints HUGE REALITY Endpoin</summary>

~~~~text
14/05/2026, 09:42                                           CKAD

           COMMAND

                    Bash

              k get endpoints

           HUGE REALITY
           Endpoints reveal whether Service REALLY works.

           923. EMPTY ENDPOINTS = HUGE PROBLEM
           One of the BIGGEST exam truths.

           HUGE MEANING
           Service selector matched:

              ZERO Pods

           HUGE CHECKS

                    Bash

              k get svc
              k get pods --show-labels

           924. SELECTOR MISMATCH = MOST COMMON SERVICE
           FAILURE
           VERY HIGH frequency.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=88)

</details>

### Page 739

<details>
<summary>14/05/2026, 09:42 CKAD HUGE REALITY One label typo breaks routing. HUGE</summary>

~~~~text
14/05/2026, 09:42                                                 CKAD

           HUGE REALITY
           One label typo breaks routing.

           HUGE CHECK

                    YAML

              selector:

           vs Pod labels.

           925. TARGETPORT VS PORT CONFUSION
           Extremely common.

           HUGE DIFFERENCE
           Field                                        Meaning

           port                                         Service port

           targetPort                                   Pod container port

           HUGE TRAP
           Wrong targetPort.

           HUGE RESULT
           Traffic reaches Service but NOT container.

           926. SERVICE TYPES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=89)

</details>

### Page 740

<details>
<summary>14/05/2026, 09:42 CKAD Critical concept. COMMON TYPES Type Purpose Clust</summary>

~~~~text
14/05/2026, 09:42                                            CKAD

           Critical concept.

           COMMON TYPES
           Type                                   Purpose

           ClusterIP                              internal

           NodePort                               external node port

           LoadBalancer                           cloud LB

           HUGE EXAM REALITY
           Most CKAD tasks use:

              ClusterIP

           927. FAST SERVICE CREATION
           Very useful.

           COMMAND

                    Bash

              kubectl expose deployment nginx \
              --port=80 --target-port=8080

           HUGE BENEFIT
           Fast YAML-free Service creation.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=90)

</details>

### Page 741

<details>
<summary>14/05/2026, 09:42 CKAD 928. VERIFY SERVICE PORTS Critical habit. COMMAND</summary>

~~~~text
14/05/2026, 09:42                                   CKAD

           928. VERIFY SERVICE PORTS
           Critical habit.

           COMMAND

                    Bash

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=91)

</details>

### Page 742

<details>
<summary>14/05/2026, 09:42 CKAD 930. DNS TESTING Critical exam reflex. DEBUG POD</summary>

~~~~text
14/05/2026, 09:42                      CKAD

           930. DNS TESTING
           Critical exam reflex.

           DEBUG POD

                    Bash

              k run debug --rm -it \
              --image=busybox -- sh

           HUGE TESTS

                    Bash

              nslookup
              wget

           931. DNS FAILURES ARE VERY COMMON
           Very important.

           HUGE CAUSES
           Cause

           CoreDNS issues

           NetworkPolicy blocking

           typo

           wrong namespace
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=92)

</details>

### Page 743

<details>
<summary>14/05/2026, 09:42 CKAD HUGE CHECK Bash k get pods -n kube-system 932. SE</summary>

~~~~text
14/05/2026, 09:42                          CKAD

           HUGE CHECK

                    Bash

              k get pods -n kube-system

           932. SERVICE NAME TYPO TRAP
           Very high frequency.

           HUGE REALITY
           Tiny typo causes:

              DNS resolution failure

           HUGE CHECK

                    Bash

              k get svc

           933. CROSS-NAMESPACE DNS
           Important.

           HUGE RULE
           Different namespace requires:

              service.namespace
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=93)

</details>

### Page 744

<details>
<summary>14/05/2026, 09:42 CKAD HUGE EXAMPLE db.prod 934. HEADLESS SERVICES Impor</summary>

~~~~text
14/05/2026, 09:42                          CKAD

           HUGE EXAMPLE

              db.prod

           934. HEADLESS SERVICES
           Important concept.

           HUGE PATTERN

                    YAML

              clusterIP: None

           HUGE RESULT
           DNS returns Pod IPs directly.

           HUGE USE CASES
           Use

           StatefulSets

           databases

           935. NODEPORT TRAPS
           Common.

           HUGE REALITY
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=94)

</details>

### Page 745

<details>
<summary>14/05/2026, 09:42 CKAD NodePort exposes: nodeIP:nodePort HUGE TRAP Firew</summary>

~~~~text
14/05/2026, 09:42                                       CKAD

           NodePort exposes:

              nodeIP:nodePort

           HUGE TRAP
           Firewall/security restrictions.

           936. SERVICE DEBUG FLOW
           Critical exam reflex.

           FLOW

                    Bash

              k get svc
              k get endpoints
              k get pods --show-labels
              k describe svc

           HUGE BENEFIT
           Finds most failures quickly.

           937. SERVICES DO NOT CHECK APP HEALTH
           Important lesson.

           HUGE REALITY
           Endpoints may exist even if app is broken.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=95)

</details>

### Page 746

<details>
<summary>14/05/2026, 09:42 CKAD HUGE RESULT Need probes for true health. 938. FAS</summary>

~~~~text
14/05/2026, 09:42                          CKAD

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
           Trap                           Frequency

           selector mismatch              VERY HIGH

           wrong targetPort               VERY HIGH

           empty endpoints                VERY HIGH

           DNS typo                       HIGH

           940. THE BIGGEST SERVICE SECRET
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=96)

</details>

### Page 747

<details>
<summary>14/05/2026, 09:42 CKAD Most CKAD Service problems are NOT advanced netwo</summary>

~~~~text
14/05/2026, 09:42                                         CKAD

           Most CKAD Service problems are NOT advanced networking.

           They are usually:

              selector mismatch
              wrong targetPort
              empty endpoints
              DNS typo

           The strongest candidates ALWAYS verify:

                    Bash

              k get endpoints

                                                                           Give me more

           CKAD Ultimate Survival Patterns — Part 47
           The “Readiness, Liveness & Startup Probes mastery” pack
           Probes are among the MOST COMMON CKAD troubleshooting topics.

           Most candidates confuse:

              readiness
              liveness
              startup

           This causes MASSIVE exam mistakes.

           941. PROBES = HEALTH CHECKS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=97)

</details>

### Page 748

<details>
<summary>14/05/2026, 09:42 CKAD Core concept. HUGE ROLE Kubernetes uses probes to</summary>

~~~~text
14/05/2026, 09:42                              CKAD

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=98)

</details>

### Page 749

<details>
<summary>14/05/2026, 09:42 CKAD 943. LIVENESS PROBE Critical concept. HUGE PURPOS</summary>

~~~~text
14/05/2026, 09:42                                 CKAD

           943. LIVENESS PROBE
           Critical concept.

           HUGE PURPOSE
           Determines:

              Is container still alive?

           HUGE RESULT
           Failure causes:

              container restart

           HUGE DANGER
           Bad liveness probe:

              creates CrashLoopBackOff

           944. STARTUP PROBE
           Very important.

           HUGE PURPOSE
           Protects slow-starting applications.

           HUGE RESULT
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=99)

</details>

### Page 750

<details>
<summary>14/05/2026, 09:42 CKAD Liveness/readiness ignored until startup succeeds</summary>

~~~~text
14/05/2026, 09:42                                               CKAD

           Liveness/readiness ignored until startup succeeds.

           HUGE USE CASES
           App

           Java

           databases

           large apps

           945. MOST IMPORTANT PROBE DEBUG COMMAND
           Critical reflex.

           COMMAND

                    Bash

              k describe pod

           HUGE GOLDMINE
           Events show:

              probe failures

           946. HTTP PROBE PATTERN
           Very common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=100)

</details>

### Page 751

<details>
<summary>14/05/2026, 09:42 CKAD PATTERN YAML httpGet: path: /health port: 8080 HU</summary>

~~~~text
14/05/2026, 09:42                    CKAD

           PATTERN

                     YAML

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

                     YAML

              tcpSocket:
                    port: 3306

           HUGE USE CASES
           App

           databases

           TCP services
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=101)

</details>

### Page 752

<details>
<summary>14/05/2026, 09:42 CKAD 948. EXEC PROBES Very important. HUGE PATTERN YAM</summary>

~~~~text
14/05/2026, 09:42                      CKAD

           948. EXEC PROBES
           Very important.

           HUGE PATTERN

                     YAML

              exec:
                    command:

           HUGE USE CASE
           Internal app checks.

           HUGE TRAP
           Bad shell command syntax.

           949. INITIALDELAYSECONDS
           Very common.

           HUGE PURPOSE
           Wait before probe starts.

           HUGE TRAP
           Delay too short.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=102)

</details>

### Page 753

<details>
<summary>14/05/2026, 09:42 CKAD HUGE RESULT Container killed before app fully sta</summary>

~~~~text
14/05/2026, 09:42                                      CKAD

           HUGE RESULT
           Container killed before app fully starts.

           950. PERIODSECONDS
           Important.

           HUGE ROLE
           How often probe runs.

           HUGE TRAP
           Too frequent checks.

           951. FAILURETHRESHOLD
           Important.

           HUGE ROLE
           Failures before action triggered.

           HUGE RESULT
           Higher threshold = more tolerant.

           952. SUCCESSFUL READINESS FLOW
           Critical insight.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=103)

</details>

### Page 754

<details>
<summary>14/05/2026, 09:42 CKAD HUGE FLOW Readiness succeeds → Pod added to endpo</summary>

~~~~text
14/05/2026, 09:42                        CKAD

           HUGE FLOW

              Readiness succeeds
              → Pod added to endpoints
              → traffic allowed

           HUGE CHECK

                    Bash

              k get endpoints

           953. READINESS FAILURE SYMPTOMS
           Very common.

           HUGE SYMPTOMS
           Symptom

           Service unreachable

           Pod Running

           endpoints empty

           HUGE ROOT CAUSE
           Readiness failing.

           954. LIVENESS FAILURE SYMPTOMS
           Very common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=104)

</details>

### Page 755

<details>
<summary>14/05/2026, 09:42 CKAD HUGE SYMPTOMS Symptom restarts increasing CrashLo</summary>

~~~~text
14/05/2026, 09:42                             CKAD

           HUGE SYMPTOMS
           Symptom

           restarts increasing

           CrashLoopBackOff

           HUGE ROOT CAUSE
           Bad liveness probe.

           955. STARTUP PROBE SAVES APPS
           Critical lesson.

           HUGE REALITY
           Without startupProbe:

              slow apps may restart forever

           HUGE FIX
           Add startupProbe.

           956. FAST PROBE DEBUG FLOW
           Critical exam reflex.

           FLOW
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=105)

</details>

### Page 756

<details>
<summary>14/05/2026, 09:42 CKAD Bash k describe pod k logs k get endpoints HUGE B</summary>

~~~~text
14/05/2026, 09:42                               CKAD

                    Bash

              k describe pod
              k logs
              k get endpoints

           HUGE BENEFIT
           Finds most probe failures quickly.

           957. CURL INSIDE CONTAINER
           Elite debugging trick.

           HUGE COMMAND

                    Bash

              k exec -it pod -- sh

           then:

                    Bash

              curl localhost:8080/health

           HUGE BENEFIT
           Validate probe manually.

           958. PROBES + SERVICES RELATIONSHIP
           Critical insight.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=106)

</details>

### Page 757

<details>
<summary>14/05/2026, 09:42 CKAD HUGE RULE Readiness controls: Service endpoints H</summary>

~~~~text
14/05/2026, 09:42                                          CKAD

           HUGE RULE
           Readiness controls:

              Service endpoints

           HUGE RESULT
           Failing readiness:

              removes Pod from traffic

           959. MOST COMMON PROBE EXAM TRAPS
           Very high frequency.

           TOP TRAPS
           Trap                                              Frequency

           wrong path                                        VERY HIGH

           wrong port                                        VERY HIGH

           initialDelay too short                            HIGH

           liveness/readiness confusion                      HIGH

           960. THE BIGGEST PROBE SECRET
           Most CKAD probe failures are NOT Kubernetes complexity.

           They are usually:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=107)

</details>

### Page 758

<details>
<summary>14/05/2026, 09:42 CKAD wrong URL wrong port bad timing probe type confus</summary>

~~~~text
14/05/2026, 09:42                                           CKAD

              wrong URL
              wrong port
              bad timing
              probe type confusion

           The strongest candidates ALWAYS inspect:

                    Bash

              k describe pod

           FIRST.

                                                                      Give me more

           CKAD Ultimate Survival Patterns — Part 48
           The “StatefulSets mastery” pack
           StatefulSets are LESS frequent than Deployments in CKAD…

           but when they appear, many candidates panic.

           In reality, StatefulSets mainly add:

              identity
              stable storage
              ordered behavior

           961. STATEFULSET = STATEFUL APPLICATIONS
           Core concept.

           HUGE USE CASES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=108)

</details>

### Page 759

<details>
<summary>14/05/2026, 09:42 CKAD App databases Kafka Elasticsearch HUGE DIFFERENCE</summary>

~~~~text
14/05/2026, 09:42                        CKAD

           App

           databases

           Kafka

           Elasticsearch

           HUGE DIFFERENCE
           Deployments are for:

              stateless apps

           962. STABLE POD NAMES
           Critical concept.

           HUGE RESULT
           Pods get predictable names:

              web-0
              web-1
              web-2

           HUGE BENEFIT
           Stable identity.

           963. STABLE STORAGE
           Critical insight.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=109)

</details>

### Page 760

<details>
<summary>14/05/2026, 09:42 CKAD HUGE RULE Each Pod gets: its own persistent volum</summary>

~~~~text
14/05/2026, 09:42                          CKAD

           HUGE RULE
           Each Pod gets:

              its own persistent volume

           HUGE RESULT
           Storage survives Pod restart.

           964. ORDERED STARTUP
           Very important.

           HUGE FLOW

              web-0
              → web-1
              → web-2

           HUGE RESULT
           Sequential startup.

           965. ORDERED TERMINATION
           Important.

           HUGE FLOW
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=110)

</details>

### Page 761

<details>
<summary>14/05/2026, 09:42 CKAD web-2 → web-1 → web-0 HUGE BENEFIT Safer shutdown</summary>

~~~~text
14/05/2026, 09:42                                       CKAD

              web-2
              → web-1
              → web-0

           HUGE BENEFIT
           Safer shutdown.

           966. HEADLESS SERVICE REQUIREMENT
           One of the BIGGEST StatefulSet truths.

           HUGE REQUIREMENT
           StatefulSet usually requires:

                    YAML

              clusterIP: None

           HUGE RESULT
           Stable DNS per Pod.

           967. STABLE DNS NAMES
           Critical concept.

           HUGE PATTERN

              pod.service.namespace.svc.cluster.local
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=111)

</details>

### Page 762

<details>
<summary>14/05/2026, 09:42 CKAD HUGE EXAMPLE web-0.nginx.default.svc.cluster.loca</summary>

~~~~text
14/05/2026, 09:42                                     CKAD

           HUGE EXAMPLE

              web-0.nginx.default.svc.cluster.local

           968. VOLUMECLAIMTEMPLATES
           Very important.

           HUGE ROLE
           Automatically creates PVCs.

           HUGE PATTERN

                    YAML

              volumeClaimTemplates:

           HUGE RESULT
           Each Pod gets unique storage.

           969. FAST STATEFULSET DEBUG FLOW
           Critical exam reflex.

           FLOW

                    Bash

              k get sts
              k get pods
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=112)

</details>

### Page 763

<details>
<summary>14/05/2026, 09:42 CKAD k get pvc k describe pod HUGE BENEFIT Finds most</summary>

~~~~text
14/05/2026, 09:42                         CKAD

              k get pvc
              k describe pod

           HUGE BENEFIT
           Finds most failures quickly.

           970. PVC PROBLEMS ARE VERY COMMON
           Very important.

           HUGE SYMPTOMS
           Symptom

           Pod Pending

           PVC Pending

           HUGE CHECK

                    Bash

              k get pvc

           971. SCALING DIFFERENCE
           Critical insight.

           HUGE DIFFERENCE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=113)

</details>

### Page 764

<details>
<summary>14/05/2026, 09:42 CKAD Deployment StatefulSet random Pod identity stable</summary>

~~~~text
14/05/2026, 09:42                                  CKAD

           Deployment                              StatefulSet

           random Pod identity                     stable identity

           HUGE RESULT
           Scaling preserves Pod numbering.

           972. DELETING PODS
           Important lesson.

           HUGE RESULT
           Deleted StatefulSet Pod returns with:

              same name
              same storage

           HUGE BENEFIT
           Persistent identity.

           973. STATEFULSET UPDATE STRATEGY
           Important.

           HUGE DEFAULT
           Rolling update in order.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=114)

</details>

### Page 765

<details>
<summary>14/05/2026, 09:42 CKAD HUGE FLOW highest ordinal first HUGE RESULT Contr</summary>

~~~~text
14/05/2026, 09:42                             CKAD

           HUGE FLOW

              highest ordinal first

           HUGE RESULT
           Controlled upgrades.

           974. PARALLEL POD MANAGEMENT
           Advanced but useful.

           HUGE OPTION

                    YAML

              podManagementPolicy: Parallel

           HUGE RESULT
           Pods start simultaneously.

           975. EMPTYDIR INSIDE STATEFULSETS
           Important distinction.

           HUGE REALITY

              emptyDir

           still disappears on restart.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=115)

</details>

### Page 766

<details>
<summary>14/05/2026, 09:42 CKAD HUGE RULE Need PVC for persistence. 976. SERVICE</summary>

~~~~text
14/05/2026, 09:42                             CKAD

           HUGE RULE
           Need PVC for persistence.

           976. SERVICE + STATEFULSET RELATIONSHIP
           Critical insight.

           HUGE FLOW

              Headless Service
              → stable DNS
              → StatefulSet identity

           HUGE RESULT
           Broken Service breaks discovery.

           977. FASTEST STATEFULSET TROUBLESHOOTING MINDSET
           Critical.

           THINK

              Do Pods:
              have stable identity?
              have PVCs?
              have DNS?
              start in order?

           978. MOST COMMON STATEFULSET EXAM TRAPS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=116)

</details>

### Page 767

<details>
<summary>14/05/2026, 09:42 CKAD Very high frequency. TOP TRAPS Trap Frequency mis</summary>

~~~~text
14/05/2026, 09:42                                         CKAD

           Very high frequency.

           TOP TRAPS
           Trap                                             Frequency

           missing headless Service                         VERY HIGH

           PVC Pending                                      VERY HIGH

           storage confusion                                HIGH

           expecting Deployment behavior                    HIGH

           979. VERIFYING STATEFULSET STORAGE
           Critical habit.

           HUGE COMMAND

                    Bash

              k get pvc

           HUGE REALITY
           Most StatefulSet failures are:

              storage failures

           980. THE BIGGEST STATEFULSET SECRET
           Most CKAD StatefulSet problems are NOT advanced Kubernetes magic.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=117)

</details>

### Page 768

<details>
<summary>14/05/2026, 09:42 CKAD They are usually: missing headless Service PVC Pe</summary>

~~~~text
14/05/2026, 09:42                                               CKAD

           They are usually:

              missing headless Service
              PVC Pending
              storage misconfiguration
              DNS issues

           The strongest candidates ALWAYS verify:

              identity + storage + DNS

                                          Sources

                                                                       Give me more

           CKAD Ultimate Survival Patterns — Part 49
           The “SecurityContext & permissions mastery” pack
           SecurityContext questions are VERY common in CKAD.

           Most failures are NOT security expertise problems.

           They are usually:

              permission
              filesystem
              or user ID issues

           981. SECURITYCONTEXT CONTROLS PRIVILEGES
           Core concept.

           HUGE ROLE
           Defines:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=118)

</details>

### Page 769

<details>
<summary>14/05/2026, 09:42 CKAD how container runs HUGE EXAMPLES Setting runAsUse</summary>

~~~~text
14/05/2026, 09:42                             CKAD

              how container runs

           HUGE EXAMPLES
           Setting

           runAsUser

           fsGroup

           capabilities

           readOnlyRootFilesystem

           982. POD VS CONTAINER SECURITYCONTEXT
           Critical distinction.

           HUGE DIFFERENCE
           Level                      Scope

           Pod                        all containers

           Container                  one container

           HUGE TRAP
           Wrong placement in YAML.

           983. RUNASUSER
           Very common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=119)

</details>

### Page 770

<details>
<summary>14/05/2026, 09:42 CKAD HUGE PURPOSE Run container as specific UID. PATTE</summary>

~~~~text
14/05/2026, 09:42                           CKAD

           HUGE PURPOSE
           Run container as specific UID.

           PATTERN

                     YAML

              securityContext:
                    runAsUser: 1000

           HUGE RESULT
           Container avoids root.

           984. PERMISSION DENIED ERRORS
           VERY HIGH frequency.

           HUGE SYMPTOMS
           Error

           permission denied

           cannot write

           access refused

           HUGE ROOT CAUSES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=120)

</details>

### Page 771

<details>
<summary>14/05/2026, 09:42 CKAD Cause wrong UID wrong fsGroup read-only mount 985</summary>

~~~~text
14/05/2026, 09:42                                     CKAD

           Cause

           wrong UID

           wrong fsGroup

           read-only mount

           985. FSGROUP
           Critical concept.

           HUGE ROLE
           Controls shared volume group ownership.

           PATTERN

                     YAML

              securityContext:
                    fsGroup: 2000

           HUGE BENEFIT
           Containers can write to mounted volumes.

           986. READONLYROOTFILESYSTEM
           Important.

           HUGE PURPOSE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=121)

</details>

### Page 772

<details>
<summary>14/05/2026, 09:42 CKAD Prevent root filesystem writes. PATTERN YAML read</summary>

~~~~text
14/05/2026, 09:42                            CKAD

           Prevent root filesystem writes.

           PATTERN

                     YAML

              readOnlyRootFilesystem: true

           HUGE TRAP
           Apps trying to write:

              /tmp
              /logs
              /cache

           987. CAPABILITIES
           Very important.

           HUGE ROLE
           Grant Linux kernel privileges.

           PATTERN

                     YAML

              capabilities:
                    add:
                    - NET_ADMIN
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=122)

</details>

### Page 773

<details>
<summary>14/05/2026, 09:42 CKAD HUGE USE CASES Capability NET_ADMIN SYS_TIME 988.</summary>

~~~~text
14/05/2026, 09:42                             CKAD

           HUGE USE CASES
           Capability

           NET_ADMIN

           SYS_TIME

           988. PRIVILEGED CONTAINERS
           Important.

           HUGE PATTERN

                    YAML

              privileged: true

           HUGE REALITY
           Container gets near-host access.

           HUGE SECURITY RISK
           Avoid unless required.

           989. FAST SECURITY DEBUG FLOW
           Critical exam reflex.

           FLOW
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=123)

</details>

### Page 774

<details>
<summary>14/05/2026, 09:42 CKAD Bash k describe pod k logs k exec id ls -l HUGE B</summary>

~~~~text
14/05/2026, 09:42                             CKAD

                    Bash

              k describe pod
              k logs
              k exec
              id
              ls -l

           HUGE BENEFIT
           Finds permission issues quickly.

           990. CHECK CONTAINER USER
           Very important.

           COMMAND

                    Bash

              id

           inside container.

           HUGE BENEFIT
           Shows active UID/GID.

           991. VOLUME PERMISSION FAILURES
           Very common.

           HUGE SYMPTOMS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=124)

</details>

### Page 775

<details>
<summary>14/05/2026, 09:42 CKAD Symptom app cannot write startup failure HUGE FIX</summary>

~~~~text
14/05/2026, 09:42                       CKAD

           Symptom

           app cannot write

           startup failure

           HUGE FIX
           Usually:

              fsGroup

           992. ROOT VS NON-ROOT
           Critical concept.

           HUGE REALITY
           Many modern images expect:

              non-root execution

           HUGE RESULT
           Root assumptions may fail.

           993. ALLOWPRIVILEGEESCALATION
           Important.

           HUGE PURPOSE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=125)

</details>

### Page 776

<details>
<summary>14/05/2026, 09:42 CKAD Controls privilege escalation. PATTERN YAML allow</summary>

~~~~text
14/05/2026, 09:42                                CKAD

           Controls privilege escalation.

           PATTERN

                    YAML

              allowPrivilegeEscalation: false

           HUGE SECURITY BENEFIT
           Hardens containers.

           994. SECURE EXAM MINDSET
           Critical.

           THINK

              Can app:
              read?
              write?
              execute?
              access volume?

           995. YAML INDENTATION TRAPS
           Very common.

           HUGE REALITY
           SecurityContext indentation errors:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=126)

</details>

### Page 777

<details>
<summary>14/05/2026, 09:42 CKAD silently break config HUGE CHECK Use: Bash kubect</summary>

~~~~text
14/05/2026, 09:42                                                   CKAD

              silently break config

           HUGE CHECK
           Use:

                    Bash

              kubectl explain pod.spec.containers.securityContext

           996. EXEC INTO CONTAINER IS CRITICAL
           Elite debugging habit.

           HUGE COMMAND

                    Bash

              k exec -it pod -- sh

           HUGE BENEFIT
           Verify permissions directly.

           997. FASTEST SECURITY TROUBLESHOOTING MINDSET
           Critical.

           THINK

              Who is running?
              What can they access?
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=127)

</details>

### Page 778

<details>
<summary>14/05/2026, 09:42 CKAD What filesystem is writable? 998. MOST COMMON SEC</summary>

~~~~text
14/05/2026, 09:42                                            CKAD

              What filesystem is writable?

           998. MOST COMMON SECURITYCONTEXT EXAM TRAPS
           Very high frequency.

           TOP TRAPS
           Trap                                            Frequency

           wrong indentation                               VERY HIGH

           missing fsGroup                                 VERY HIGH

           permission denied                               VERY HIGH

           wrong UID                                       HIGH

           999. BIGGEST SECURITYCONTEXT EXAM PATTERN
           Most CKAD SecurityContext problems are:

              volume permission failures

           NOT advanced Linux security.

           1000. THE BIGGEST SECURITYCONTEXT SECRET
           Most CKAD SecurityContext failures are NOT complex security engineering.

           They are usually:

              wrong UID
              missing fsGroup
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=128)

</details>

### Page 779

<details>
<summary>14/05/2026, 09:42 CKAD read-only filesystem permission mismatch The stro</summary>

~~~~text
14/05/2026, 09:42                                              CKAD

              read-only filesystem
              permission mismatch

           The strongest candidates ALWAYS verify:

              user + filesystem + mounted volume permissions

                                            Sources
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=129)

</details>
