[← Study index](README.md) · [Exercises](practice.md)

# Full study archive

[All sections](source-00.md) · Pages 651–715

### Page 651

<details>
<summary>14/05/2026, 09:42 CKAD 0/X nodes available: Insufficient cpu HUGE FIXES</summary>

~~~~text
14/05/2026, 09:42                           CKAD

              0/X nodes available:
              Insufficient cpu

           HUGE FIXES
           Fix

           lower requests

           scale cluster

           delete workloads

           763. MOST COMMON CAUSE #2
           Very common.

           CAUSE

              PVC Pending

           HUGE RESULT
           Pod waits forever for storage.

           HUGE CHECK

                    Bash

              k get pvc
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=1)

</details>

### Page 652

<details>
<summary>14/05/2026, 09:42 CKAD HUGE STATUS Pending 764. MOST COMMON CAUSE #3 Ver</summary>

~~~~text
14/05/2026, 09:42                         CKAD

           HUGE STATUS

              Pending

           764. MOST COMMON CAUSE #3
           Very common.

           CAUSE

              nodeSelector mismatch

           HUGE RESULT
           No node matches labels.

           HUGE CHECK

                    Bash

              k get nodes --show-labels

           HUGE FIX
           Correct selector labels.

           765. MOST COMMON CAUSE #4
           Very common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=2)

</details>

### Page 653

<details>
<summary>14/05/2026, 09:42 CKAD CAUSE taints without tolerations HUGE EVENT node(</summary>

~~~~text
14/05/2026, 09:42                                       CKAD

           CAUSE

              taints without tolerations

           HUGE EVENT

              node(s) had taint

           HUGE CHECK

                    Bash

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

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=3)

</details>

### Page 654

<details>
<summary>14/05/2026, 09:42 CKAD HUGE CHECK Bash k describe pod Look for: ErrImage</summary>

~~~~text
14/05/2026, 09:42                      CKAD

           HUGE CHECK

                    Bash

              k describe pod

           Look for:

              ErrImagePull

           767. MOST COMMON CAUSE #6
           Common.

           CAUSE

              volume mount problems

           HUGE SYMPTOMS
           Symptom

           mount failures

           volume setup errors

           HUGE CHECK

                    Bash

              k describe pod
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=4)

</details>

### Page 655

<details>
<summary>14/05/2026, 09:42 CKAD 768. RESOURCE REQUESTS DRIVE SCHEDULING Critical</summary>

~~~~text
14/05/2026, 09:42                                 CKAD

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

                    Bash

              k describe pod
              k get nodes
              k get pvc
              k get events

           HUGE BENEFIT
           Finds majority of causes quickly.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=5)

</details>

### Page 656

<details>
<summary>14/05/2026, 09:42 CKAD 770. ContainerCreating ≠ Pending Important distin</summary>

~~~~text
14/05/2026, 09:42                                         CKAD

           770. ContainerCreating ≠ Pending
           Important distinction.

           HUGE DIFFERENCE
           State                                Meaning

           Pending                              scheduling/dependency

           ContainerCreating                    startup setup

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=6)

</details>

### Page 657

<details>
<summary>14/05/2026, 09:42 CKAD 772. WATCH PENDING PODS LIVE Very useful. COMMAND</summary>

~~~~text
14/05/2026, 09:42                                  CKAD

           772. WATCH PENDING PODS LIVE
           Very useful.

           COMMAND

                    Bash

              k get pods -w

           HUGE BENEFIT
           Observe scheduling behavior directly.

           773. NODE CAPACITY CHECK
           Important.

           COMMAND

                    Bash

              k describe node

           HUGE SECTION

              Allocated resources

           HUGE BENEFIT
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=7)

</details>

### Page 658

<details>
<summary>14/05/2026, 09:42 CKAD Shows scheduler pressure. 774. MULTI-CONTAINER PE</summary>

~~~~text
14/05/2026, 09:42                                      CKAD

           Shows scheduler pressure.

           774. MULTI-CONTAINER PENDING ISSUES
           Sometimes appears.

           HUGE CAUSES
           Cause

           shared volume issues

           initContainer blocking

           image pull failures

           HUGE CHECK

                    Bash

              k describe pod

           775. AFFINITY/ANTI-AFFINITY PROBLEMS
           Less common but important.

           HUGE RESULT
           Scheduler cannot satisfy placement rules.

           HUGE EVENT
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=8)

</details>

### Page 659

<details>
<summary>14/05/2026, 09:42 CKAD didn&#x27;t match pod affinity rules 776. STORAGECLASS</summary>

~~~~text
14/05/2026, 09:42                               CKAD

              didn't match pod affinity rules

           776. STORAGECLASS ISSUES
           Very high frequency.

           HUGE RESULT
           PVC remains Pending forever.

           HUGE CHECK

                    Bash

              k get sc

           HUGE COMMON CAUSES
           Cause

           missing default StorageClass

           typo

           no provisioner

           777. EVENTS ARE THE REAL ANSWER
           Critical insight.

           HUGE REALITY
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=9)

</details>

### Page 660

<details>
<summary>14/05/2026, 09:42 CKAD Most Pending problems become obvious in: Events H</summary>

~~~~text
14/05/2026, 09:42                                     CKAD

           Most Pending problems become obvious in:

              Events

           HUGE MISTAKE
           Candidates ignore Events.

           778. FASTEST PENDING TROUBLESHOOTING MINDSET
           Very important.

           THINK

              Can Kubernetes:
              schedule it?
              mount it?
              pull it?
              start it?

           779. BIGGEST PENDING EXAM TRAPS
           Very high frequency.

           TOP TRAPS
           Trap                                        Frequency

           forgetting describe                         VERY HIGH

           PVC Pending                                 HIGH

           nodeSelector mismatch                       HIGH
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=10)

</details>

### Page 661

<details>
<summary>14/05/2026, 09:42 CKAD Trap Frequency taints HIGH 780. THE BIGGEST PENDI</summary>

~~~~text
14/05/2026, 09:42                                           CKAD

           Trap                                               Frequency

           taints                                             HIGH

           780. THE BIGGEST PENDING SECRET
           Most CKAD Pending Pods problems are NOT mysterious.

           They are usually:

              resource shortages
              PVC issues
              node label mismatches
              taints

           The strongest candidates immediately inspect:

              Events

                                                                          Give me more

           CKAD Ultimate Survival Patterns — Part 39
           The “ImagePullBackOff & container startup mastery” pack
           This is one of the MOST common CKAD failure categories.

           Most candidates panic when Pods cannot start…

           but ImagePullBackOff problems are usually:

              simple image mistakes
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=11)

</details>

### Page 662

<details>
<summary>14/05/2026, 09:42 CKAD 781. IMAGEPULLBACKOFF MEANS Core concept. HUGE ME</summary>

~~~~text
14/05/2026, 09:42                            CKAD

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

                    Bash

              k describe pod

           HUGE GOLDMINE
           Events section shows:

              exact pull failure reason

           783. MOST COMMON CAUSE #1
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=12)

</details>

### Page 663

<details>
<summary>14/05/2026, 09:42 CKAD VERY HIGH frequency. CAUSE wrong image name HUGE</summary>

~~~~text
14/05/2026, 09:42                      CKAD

           VERY HIGH frequency.

           CAUSE

              wrong image name

           HUGE EXAMPLES
           Wrong

           ngnix

           ubunut

           typo

           HUGE FIX
           Correct image spelling.

           784. MOST COMMON CAUSE #2
           VERY HIGH frequency.

           CAUSE

              wrong image tag

           HUGE EXAMPLES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=13)

</details>

### Page 664

<details>
<summary>14/05/2026, 09:42 CKAD Wrong nginx:999 app:v99 HUGE EVENT manifest unkno</summary>

~~~~text
14/05/2026, 09:42                                       CKAD

           Wrong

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=14)

</details>

### Page 665

<details>
<summary>14/05/2026, 09:42 CKAD imagePullSecrets 786. IMAGEPULLSECRET PATTERN Ver</summary>

~~~~text
14/05/2026, 09:42                                 CKAD

              imagePullSecrets

           786. IMAGEPULLSECRET PATTERN
           Very common.

           PATTERN

                    YAML

              imagePullSecrets:
              - name: regcred

           HUGE RULE
           Secret must exist in SAME namespace.

           787. MOST COMMON CAUSE #4
           Common.

           CAUSE

              registry/network unreachable

           HUGE EVENTS
           Event

           connection refused
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=15)

</details>

### Page 666

<details>
<summary>14/05/2026, 09:42 CKAD Event timeout DNS failure HUGE DEBUG Use debug Po</summary>

~~~~text
14/05/2026, 09:42                                   CKAD

           Event

           timeout

           DNS failure

           HUGE DEBUG
           Use debug Pod.

           788. ErrImagePull VS ImagePullBackOff
           Important distinction.

           HUGE FLOW
           State                               Meaning

           ErrImagePull                        immediate failure

           ImagePullBackOff                    retry/backoff mode

           HUGE RESULT
           Kubernetes retries automatically.

           789. IMAGEPULLPOLICY CONFUSION
           Very common.

           HUGE VALUES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=16)

</details>

### Page 667

<details>
<summary>14/05/2026, 09:42 CKAD Policy Meaning Always always pull IfNotPresent ca</summary>

~~~~text
14/05/2026, 09:42                                     CKAD

           Policy                               Meaning

           Always                               always pull

           IfNotPresent                         cache allowed

           Never                                local only

           HUGE TRAP
           Using:

                    YAML

              Never

           without local image.

           790. FAST IMAGE DEBUG FLOW
           Critical workflow.

           FLOW

                    Bash

              k describe pod
              k get events

           HUGE BENEFIT
           Finds most image issues instantly.

           791. VERIFY IMAGE USED BY POD
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=17)

</details>

### Page 668

<details>
<summary>14/05/2026, 09:42 CKAD Very important. COMMAND Bash k get pod pod \ -o j</summary>

~~~~text
14/05/2026, 09:42                                                   CKAD

           Very important.

           COMMAND

                    Bash

              k get pod pod \
              -o jsonpath='{.spec.containers[*].image}'

           HUGE BENEFIT
           Catches typos quickly.

           792. IMAGE ERRORS VS CRASHLOOPS
           Critical distinction.

           HUGE DIFFERENCE
           Error                                          Meaning

           ImagePullBackOff                               image never starts

           CrashLoopBackOff                               image starts then crashes

           HUGE RESULT
           Different debugging strategy.

           793. MULTI-CONTAINER IMAGE FAILURES
           Sometimes appears.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=18)

</details>

### Page 669

<details>
<summary>14/05/2026, 09:42 CKAD HUGE REALITY One bad image can block whole Pod. H</summary>

~~~~text
14/05/2026, 09:42                               CKAD

           HUGE REALITY
           One bad image can block whole Pod.

           HUGE CHECK

                    Bash

              k describe pod

           Look for:

              specific failing container

           794. INITCONTAINER IMAGE FAILURES
           Very important.

           HUGE RESULT
           Pod stuck in:

              Init:

           HUGE DEBUG

                    Bash

              k describe pod

           795. FASTEST IMAGE TROUBLESHOOTING MINDSET
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=19)

</details>

### Page 670

<details>
<summary>14/05/2026, 09:42 CKAD Very important. THINK Does image: exist? have cor</summary>

~~~~text
14/05/2026, 09:42                      CKAD

           Very important.

           THINK

              Does image:
              exist?
              have correct tag?
              require auth?
              pull successfully?

           796. COMMON REGISTRY SECRET MISTAKES
           Very high frequency.

           TOP TRAPS
           Trap                         Frequency

           wrong namespace              VERY HIGH

           wrong secret name            HIGH

           missing dockerconfigjson     HIGH

           797. VERIFY SECRET EXISTS
           Critical reflex.

           COMMAND

                    Bash

              k get secret
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=20)

</details>

### Page 671

<details>
<summary>14/05/2026, 09:42 CKAD HUGE CHECK Correct namespace. 798. EVENTS ARE EVE</summary>

~~~~text
14/05/2026, 09:42                                                CKAD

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
           Trap                                                   Frequency

           typo in image                                          VERY HIGH

           invalid tag                                            VERY HIGH

           forgetting imagePullSecrets                            HIGH

           wrong namespace                                        HIGH
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=21)

</details>

### Page 672

<details>
<summary>14/05/2026, 09:42 CKAD 800. THE BIGGEST IMAGEPULL SECRET Most CKAD image</summary>

~~~~text
14/05/2026, 09:42                                               CKAD

           800. THE BIGGEST IMAGEPULL SECRET
           Most CKAD image failures are NOT Kubernetes complexity.

           They are usually:

              typos
              bad tags
              registry auth issues

           The strongest candidates immediately inspect:

                    Bash

              k describe pod

           before touching YAML.

                                                                       Give me more

           CKAD Ultimate Survival Patterns — Part 40
           The “Ingress mastery” pack
           Ingress questions are VERY common in CKAD.

           Most candidates think Ingress is difficult networking.

           In reality, most Ingress failures are:

              simple routing mismatches

           801. INGRESS = HTTP ROUTER
           Core concept.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=22)

</details>

### Page 673

<details>
<summary>14/05/2026, 09:42 CKAD HUGE ROLE Ingress routes: host/path → Service → P</summary>

~~~~text
14/05/2026, 09:42                             CKAD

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=23)

</details>

### Page 674

<details>
<summary>14/05/2026, 09:42 CKAD 803. THE MOST IMPORTANT INGRESS DEBUG FLOW Critic</summary>

~~~~text
14/05/2026, 09:42                                       CKAD

           803. THE MOST IMPORTANT INGRESS DEBUG FLOW
           Critical exam reflex.

           FLOW

                    Bash

              k describe ingress
              k get svc
              k get endpoints

           HUGE BENEFIT
           Finds majority of problems quickly.

           804. 404 ERROR MEANS
           VERY important.

           HUGE MEANING
           Ingress rule mismatch.

           MOST COMMON CAUSES
           Cause                                 Frequency

           wrong host                            VERY HIGH

           wrong path                            HIGH

           typo                                  HIGH
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=24)

</details>

### Page 675

<details>
<summary>14/05/2026, 09:42 CKAD HUGE CHECK Bash k describe ingress 805. 502 BAD G</summary>

~~~~text
14/05/2026, 09:42                             CKAD

           HUGE CHECK

                    Bash

              k describe ingress

           805. 502 BAD GATEWAY MEANS
           Critical insight.

           HUGE MEANING
           Ingress reached backend Service…

           but backend failed.

           MOST COMMON CAUSES
           Cause

           no endpoints

           bad targetPort

           Pods unhealthy

           HUGE CHECK

                    Bash

              k get endpoints

           806. 503 SERVICE UNAVAILABLE MEANS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=25)

</details>

### Page 676

<details>
<summary>14/05/2026, 09:42 CKAD Very important. HUGE MEANING No healthy backend P</summary>

~~~~text
14/05/2026, 09:42                               CKAD

           Very important.

           HUGE MEANING
           No healthy backend Pods available.

           HUGE CHECKS

                    Bash

              k get pods
              k get endpoints

           807. HOST-BASED ROUTING
           Very common.

           PATTERN

                    YAML

              host: app.example.com

           HUGE RULE
           Requests must match:

              Host header

           HUGE TEST
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=26)

</details>

### Page 677

<details>
<summary>14/05/2026, 09:42 CKAD Bash curl -H &quot;Host: app.example.com&quot; 808. PATH-BA</summary>

~~~~text
14/05/2026, 09:42                                      CKAD

                    Bash

              curl -H "Host: app.example.com"

           808. PATH-BASED ROUTING
           Very common.

           PATTERN

                    YAML

              path: /api

           HUGE RESULT
           Only matching URLs route correctly.

           809. pathType CONFUSION
           Common trap.

           VALUES
           Type                                  Meaning

           Prefix                                starts with

           Exact                                 exact match

           HUGE TRAP
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=27)

</details>

### Page 678

<details>
<summary>14/05/2026, 09:42 CKAD Unexpected routing behavior. 810. INGRESS CLASS I</summary>

~~~~text
14/05/2026, 09:42                                 CKAD

           Unexpected routing behavior.

           810. INGRESS CLASS ISSUES
           Very common.

           HUGE RESULT
           Ingress ignored completely.

           HUGE CHECK

                    Bash

              k get ingressclass

           HUGE FIX
           Specify:

                    YAML

              ingressClassName:

           811. INGRESS CONTROLLER MUST EXIST
           Critical concept.

           HUGE RULE
           Ingress resource alone does NOTHING.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=28)

</details>

### Page 679

<details>
<summary>14/05/2026, 09:42 CKAD HUGE REQUIREMENT Need running controller: nginx i</summary>

~~~~text
14/05/2026, 09:42                            CKAD

           HUGE REQUIREMENT
           Need running controller:

              nginx ingress
              traefik
              etc.

           HUGE CHECK

                    Bash

              k get pods -A

           812. EMPTY ENDPOINTS BREAK INGRESS
           One of the BIGGEST exam truths.

           HUGE RULE
           If Service has:

              <none>

           Ingress cannot route traffic.

           HUGE CHECK

                    Bash

              k get endpoints

           813. WRONG TARGETPORT BREAKS INGRESS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=29)

</details>

### Page 680

<details>
<summary>14/05/2026, 09:42 CKAD Very common. HUGE FLOW Ingress OK → Service OK →</summary>

~~~~text
14/05/2026, 09:42                       CKAD

           Very common.

           HUGE FLOW

              Ingress OK
              → Service OK
              → targetPort wrong
              → traffic fails

           HUGE CHECK

                    Bash

              k describe svc

           814. TLS INGRESS QUESTIONS
           Sometimes appears.

           HUGE PATTERN

                    YAML

              tls:
              - hosts:

           HUGE REQUIREMENT
           TLS Secret must exist.

           HUGE CHECK
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=30)

</details>

### Page 681

<details>
<summary>14/05/2026, 09:42 CKAD Bash k get secret 815. TESTING INGRESS INTERNALLY</summary>

~~~~text
14/05/2026, 09:42                       CKAD

                    Bash

              k get secret

           815. TESTING INGRESS INTERNALLY
           Very useful.

           DEBUG POD

                    Bash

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=31)

</details>

### Page 682

<details>
<summary>14/05/2026, 09:42 CKAD Debug layer-by-layer. 817. MOST COMMON INGRESS EX</summary>

~~~~text
14/05/2026, 09:42                          CKAD

           Debug layer-by-layer.

           817. MOST COMMON INGRESS EXAM TRAPS
           Very high frequency.

           TOP TRAPS
           Trap                             Frequency

           wrong host                       VERY HIGH

           empty endpoints                  VERY HIGH

           wrong targetPort                 HIGH

           missing ingress controller       HIGH

           818. EVENTS HELP MASSIVELY
           Very important.

           HUGE COMMAND

                    Bash

              k describe ingress

           HUGE BENEFIT
           Controller validation errors.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=32)

</details>

### Page 683

<details>
<summary>14/05/2026, 09:42 CKAD 819. FASTEST INGRESS VERIFICATION FLOW Elite exam</summary>

~~~~text
14/05/2026, 09:42                                         CKAD

           819. FASTEST INGRESS VERIFICATION FLOW
           Elite exam habit.

           FLOW

                    Bash

              k get ingress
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

                                            Sources

                                                                     Give me more

           CKAD Ultimate Survival Patterns — Part 41
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=33)

</details>

### Page 684

<details>
<summary>14/05/2026, 09:42 CKAD The “NetworkPolicy mastery” pack NetworkPolicy is</summary>

~~~~text
14/05/2026, 09:42                                          CKAD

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=34)

</details>

### Page 685

<details>
<summary>14/05/2026, 09:42 CKAD HUGE DEFAULT Without policies: all Pods can talk</summary>

~~~~text
14/05/2026, 09:42                                         CKAD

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

           HUGE RULE
           Policies apply ONLY to Pods matching:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=35)

</details>

### Page 686

<details>
<summary>14/05/2026, 09:42 CKAD YAML podSelector: HUGE TRAP Selector matches noth</summary>

~~~~text
14/05/2026, 09:42                                      CKAD

                    YAML

              podSelector:

           HUGE TRAP
           Selector matches nothing.

           HUGE CHECK

                    Bash

              k get pods --show-labels

           825. INGRESS VS EGRESS
           Critical distinction.

           HUGE DIFFERENCE
           Type                                  Controls

           ingress                               incoming traffic

           egress                                outgoing traffic

           HUGE TRAP
           Candidates reverse them constantly.

           826. DEFAULT DENY PATTERN
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=36)

</details>

### Page 687

<details>
<summary>14/05/2026, 09:42 CKAD Very common. PATTERN YAML podSelector: {} policyT</summary>

~~~~text
14/05/2026, 09:42                           CKAD

           Very common.

           PATTERN

                    YAML

              podSelector: {}
              policyTypes:
              - Ingress

           HUGE RESULT
           All ingress traffic denied.

           827. ALLOW FROM SPECIFIC PODS
           Very common.

           PATTERN

                    YAML

              from:
              - podSelector:
                    matchLabels:
                      access: allowed

           HUGE RESULT
           Only labeled Pods may connect.

           828. NAMESPACESELECTOR CONFUSION
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=37)

</details>

### Page 688

<details>
<summary>14/05/2026, 09:42 CKAD Common trap. HUGE DIFFERENCE Selector Targets pod</summary>

~~~~text
14/05/2026, 09:42                         CKAD

           Common trap.

           HUGE DIFFERENCE
           Selector                       Targets

           podSelector                    Pods

           namespaceSelector              namespaces

           HUGE RESULT
           Wrong scope = broken policy.

           829. NETWORKPOLICY DEBUG FLOW
           Critical exam reflex.

           FLOW

                    Bash

              k describe netpol
              k get pods --show-labels
              k exec

           HUGE BENEFIT
           Fast policy visibility.

           830. TESTING NETWORKPOLICIES
           Very important.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=38)

</details>

### Page 689

<details>
<summary>14/05/2026, 09:42 CKAD DEBUG POD Bash k run test --rm -it \ --image=busy</summary>

~~~~text
14/05/2026, 09:42                                      CKAD

           DEBUG POD

                    Bash

              k run test --rm -it \
              --image=busybox -- sh

           TEST

                    Bash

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=39)

</details>

### Page 690

<details>
<summary>14/05/2026, 09:42 CKAD HUGE CHECK Bash nslookup kubernetes.default 832.</summary>

~~~~text
14/05/2026, 09:42                                  CKAD

           HUGE CHECK

                    Bash

              nslookup kubernetes.default

           832. ALLOW DNS RULE
           Very important.

           HUGE REQUIREMENT
           Need port:

              53

           HUGE PROTOCOLS
           Protocol

           UDP

           TCP

           833. NETWORKPOLICY REQUIRES CNI SUPPORT
           Critical concept.

           HUGE REALITY
           Not all CNIs support NetworkPolicies.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=40)

</details>

### Page 691

<details>
<summary>14/05/2026, 09:42 CKAD HUGE CHECK Bash k get pods -n kube-system COMMON</summary>

~~~~text
14/05/2026, 09:42                                     CKAD

           HUGE CHECK

                    Bash

              k get pods -n kube-system

           COMMON SUPPORTED CNIs
           CNI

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

                    Bash

              k get endpoints
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=41)

</details>

### Page 692

<details>
<summary>14/05/2026, 09:42 CKAD 835. MULTIPLE POLICIES STACK Important concept. H</summary>

~~~~text
14/05/2026, 09:42                                           CKAD

           835. MULTIPLE POLICIES STACK
           Important concept.

           HUGE RULE
           Policies combine additively.

           HUGE RESULT
           Traffic allowed only if ANY policy permits it.

           836. FASTEST NETWORKPOLICY TROUBLESHOOTING
           MINDSET
           Critical.

           THINK

              Which Pod?
              Which direction?
              Which labels?
              Which ports?

           837. MOST COMMON NETWORKPOLICY EXAM TRAPS
           Very high frequency.

           TOP TRAPS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=42)

</details>

### Page 693

<details>
<summary>14/05/2026, 09:42 CKAD Trap Frequency selector mismatch VERY HIGH DNS bl</summary>

~~~~text
14/05/2026, 09:42                        CKAD

           Trap                           Frequency

           selector mismatch              VERY HIGH

           DNS blocked                    VERY HIGH

           ingress/egress confusion       HIGH

           wrong labels                   HIGH

           838. VERIFYING LABELS IS MANDATORY
           Critical habit.

           HUGE COMMAND

                    Bash

              k get pods --show-labels

           HUGE REALITY
           Most policy failures are:

              label mismatches

           839. FASTEST NETWORKPOLICY VERIFICATION FLOW
           Elite exam habit.

           FLOW
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=43)

</details>

### Page 694

<details>
<summary>14/05/2026, 09:42 CKAD Bash k describe netpol k get pods --show-labels n</summary>

~~~~text
14/05/2026, 09:42                                              CKAD

                    Bash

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

                                                                           Give me more

           CKAD Ultimate Survival Patterns — Part 42
           The “Jobs & CronJobs mastery” pack
           Jobs and CronJobs appear VERY frequently in CKAD.

           Most candidates lose points because they forget:

              Jobs are NOT long-running apps

           They are:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=44)

</details>

### Page 695

<details>
<summary>14/05/2026, 09:42 CKAD run-to-completion workloads 841. JOB = FINITE TAS</summary>

~~~~text
14/05/2026, 09:42                                CKAD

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=45)

</details>

### Page 696

<details>
<summary>14/05/2026, 09:42 CKAD Use case backups cleanup reports 843. FAST JOB CR</summary>

~~~~text
14/05/2026, 09:42                               CKAD

           Use case

           backups

           cleanup

           reports

           843. FAST JOB CREATION
           Very important.

           COMMAND

                    Bash

              kubectl create job test \
              --image=busybox \
              -- echo hello

           HUGE BENEFIT
           Faster than YAML.

           844. FAST CRONJOB CREATION
           Very important.

           COMMAND

                    Bash

              kubectl create cronjob backup \
              --image=busybox \
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=46)

</details>

### Page 697

<details>
<summary>14/05/2026, 09:42 CKAD --schedule=&quot;*/5 * * * *&quot; \ -- echo hello HUGE BEN</summary>

~~~~text
14/05/2026, 09:42                          CKAD

              --schedule="*/5 * * * *" \
              -- echo hello

           HUGE BENEFIT
           Fast exam workflow.

           845. THE MOST IMPORTANT JOB CHECK
           Critical reflex.

           COMMAND

                    Bash

              k get jobs

           HUGE CHECK

              COMPLETIONS

           GOOD

              1/1

           846. JOB POD STATUS MATTERS
           Very important.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=47)

</details>

### Page 698

<details>
<summary>14/05/2026, 09:42 CKAD HUGE RULE Successful Job Pod status: Completed HU</summary>

~~~~text
14/05/2026, 09:42                                      CKAD

           HUGE RULE
           Successful Job Pod status:

              Completed

           HUGE TRAP
           Candidates think Completed means failure.

           847. JOB LOGS ARE CRITICAL
           Very important.

           COMMAND

                    Bash

              k logs job/test

           HUGE BENEFIT
           Shows actual task output.

           848. CRONJOB TESTING SECRET
           One of the BIGGEST exam hacks.

           HUGE RULE
           Never wait for schedule.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=48)

</details>

### Page 699

<details>
<summary>14/05/2026, 09:42 CKAD FAST TEST Bash kubectl create job \ --from=cronjo</summary>

~~~~text
14/05/2026, 09:42                                   CKAD

           FAST TEST

                    Bash

              kubectl create job \
              --from=cronjob/backup test-run

           HUGE BENEFIT
           Instant verification.

           849. CRON SCHEDULE TRAPS
           Very common.

           HUGE TRAPS
           Trap                                Meaning

            * * * * *                          every minute

            */5 * * * *                        every 5 min

           HUGE RESULT
           Wrong timing behavior.

           850. JOB FAILURE DEBUG FLOW
           Critical exam reflex.

           FLOW
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=49)

</details>

### Page 700

<details>
<summary>14/05/2026, 09:42 CKAD Bash k describe job k get pods k logs HUGE BENEFI</summary>

~~~~text
14/05/2026, 09:42                               CKAD

                    Bash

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

           HUGE DIFFERENCE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=50)

</details>

### Page 701

<details>
<summary>14/05/2026, 09:42 CKAD Field Meaning completions total successful runs p</summary>

~~~~text
14/05/2026, 09:42                                 CKAD

           Field                      Meaning

           completions                total successful runs

           parallelism                concurrent Pods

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

                    Bash

              k get cronjobs
              k get jobs
              k get pods

           854. HISTORY LIMITS
           Common topic.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=51)

</details>

### Page 702

<details>
<summary>14/05/2026, 09:42 CKAD HUGE FIELDS Field successfulJobsHistoryLimit fail</summary>

~~~~text
14/05/2026, 09:42                       CKAD

           HUGE FIELDS
           Field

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
           Bad

           nginx

           endless sleep

           server app
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=52)

</details>

### Page 703

<details>
<summary>14/05/2026, 09:42 CKAD 856. IMAGE CHOICE MATTERS Very important. BEST EX</summary>

~~~~text
14/05/2026, 09:42                           CKAD

           856. IMAGE CHOICE MATTERS
           Very important.

           BEST EXAM IMAGES
           Image

           busybox

           alpine

           HUGE BENEFIT
           Simple commands.

           857. CRASHLOOPS INSIDE JOBS
           Important.

           HUGE RESULT
           Failed Job retries repeatedly.

           HUGE CHECK

                    Bash

              k logs --previous

           858. FASTEST JOB TROUBLESHOOTING MINDSET
           Critical.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=53)

</details>

### Page 704

<details>
<summary>14/05/2026, 09:42 CKAD THINK Did task: start? run? exit? complete? 859.</summary>

~~~~text
14/05/2026, 09:42                                         CKAD

           THINK

              Did task:
              start?
              run?
              exit?
              complete?

           859. MOST COMMON JOB/CRONJOB EXAM TRAPS
           Very high frequency.

           TOP TRAPS
           Trap                                            Frequency

           waiting for CronJob schedule                    VERY HIGH

           Job never exits                                 VERY HIGH

           wrong cron syntax                               HIGH

           forgetting logs                                 HIGH

           860. THE BIGGEST JOB SECRET
           Most CKAD Job/CronJob problems are NOT Kubernetes complexity.

           They are usually:

              wrong schedule
              task never exiting
              bad command
              simple script failures

           The strongest candidates immediately verify:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=54)

</details>

### Page 705

<details>
<summary>14/05/2026, 09:42 CKAD Did the Job COMPLETE successfully? Give me more C</summary>

~~~~text
14/05/2026, 09:42                                         CKAD

              Did the Job COMPLETE successfully?

                                                                      Give me more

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=55)

</details>

### Page 706

<details>
<summary>14/05/2026, 09:42 CKAD charts 862. CHART = TEMPLATE PACKAGE Critical con</summary>

~~~~text
14/05/2026, 09:42                                CKAD

              charts

           862. CHART = TEMPLATE PACKAGE
           Critical concept.

           HUGE CONTENT
           Charts usually contain:

           Resource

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=56)

</details>

### Page 707

<details>
<summary>14/05/2026, 09:42 CKAD HUGE EXAMPLE Bash helm install web bitnami/nginx</summary>

~~~~text
14/05/2026, 09:42                              CKAD

           HUGE EXAMPLE

                    Bash

              helm install web bitnami/nginx

            web
           is release name.

           864. THE MOST IMPORTANT HELM COMMAND
           Critical reflex.

           COMMAND

                    Bash

              helm list

           HUGE BENEFIT
           Shows installed releases.

           HUGE CHECK

              STATUS

           865. FAST HELM INSTALL
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=57)

</details>

### Page 708

<details>
<summary>14/05/2026, 09:42 CKAD Very important. COMMAND Bash helm install web bit</summary>

~~~~text
14/05/2026, 09:42                                CKAD

           Very important.

           COMMAND

                    Bash

              helm install web bitnami/nginx

           HUGE BENEFIT
           Fast deployment.

           866. VERIFY HELM RESOURCES
           Critical habit.

           COMMAND

                    Bash

              k get all

           HUGE REALITY
           Helm success ≠ healthy application.

           867. HELM STATUS
           Very important.

           COMMAND
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=58)

</details>

### Page 709

<details>
<summary>14/05/2026, 09:42 CKAD Bash helm status web HUGE BENEFIT Shows release d</summary>

~~~~text
14/05/2026, 09:42                                  CKAD

                    Bash

              helm status web

           HUGE BENEFIT
           Shows release details and notes.

           868. HELM UPGRADE
           Very common.

           COMMAND

                    Bash

              helm upgrade web bitnami/nginx

           HUGE PURPOSE
           Update release configuration/version.

           869. HELM ROLLBACK
           Extremely important.

           COMMAND

                    Bash

              helm rollback web 1
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=59)

</details>

### Page 710

<details>
<summary>14/05/2026, 09:42 CKAD HUGE BENEFIT Fast recovery. 870. HELM HISTORY Ver</summary>

~~~~text
14/05/2026, 09:42                        CKAD

           HUGE BENEFIT
           Fast recovery.

           870. HELM HISTORY
           Very useful.

           COMMAND

                    Bash

              helm history web

           HUGE BENEFIT
           Shows revisions.

           871. VALUES FILES
           Very important.

           HUGE PURPOSE
           Customize chart behavior.

           COMMAND

                    Bash

              helm install web chart \
              -f values.yaml
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=60)

</details>

### Page 711

<details>
<summary>14/05/2026, 09:42 CKAD HUGE RESULT Reusable configuration. 872. --set SP</summary>

~~~~text
14/05/2026, 09:42                          CKAD

           HUGE RESULT
           Reusable configuration.

           872. --set SPEED HACK
           Critical exam trick.

           COMMAND

                    Bash

              helm install web chart \
              --set replicaCount=3

           HUGE BENEFIT
           Fast one-line overrides.

           873. VERIFYING VALUES APPLIED
           Important.

           COMMAND

                    Bash

              helm get values web

           HUGE BENEFIT
           Confirms configuration.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=61)

</details>

### Page 712

<details>
<summary>14/05/2026, 09:42 CKAD 874. HELM DEBUG FLOW Critical exam reflex. FLOW B</summary>

~~~~text
14/05/2026, 09:42                             CKAD

           874. HELM DEBUG FLOW
           Critical exam reflex.

           FLOW

                    Bash

              helm status
              k get pods
              k describe pod
              k logs

           HUGE BENEFIT
           Finds real failures quickly.

           875. HELM FAILURES ARE USUALLY NORMAL K8S
           FAILURES
           Critical insight.

           HUGE REALITY
           Most Helm problems are actually:

              Pod
              Service
              Ingress
              probe

           problems.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=62)

</details>

### Page 713

<details>
<summary>14/05/2026, 09:42 CKAD HUGE RESULT Use normal Kubernetes debugging. 876.</summary>

~~~~text
14/05/2026, 09:42                             CKAD

           HUGE RESULT
           Use normal Kubernetes debugging.

           876. HELM REPOS
           Important concept.

           COMMANDS

                    Bash

              helm repo add
              helm repo update

           HUGE PURPOSE
           Download chart indexes.

           877. CHART NOT FOUND ERRORS
           Very common.

           HUGE CAUSES
           Cause

           repo missing

           typo

           no repo update
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=63)

</details>

### Page 714

<details>
<summary>14/05/2026, 09:42 CKAD HUGE FIX Bash helm repo update 878. NAMESPACE ISS</summary>

~~~~text
14/05/2026, 09:42                                  CKAD

           HUGE FIX

                    Bash

              helm repo update

           878. NAMESPACE ISSUES
           Very common.

           HUGE TRAP
           Release installed in wrong namespace.

           HUGE FIX

                    Bash

              -n namespace

           HUGE CHECK

                    Bash

              helm list -A

           879. FASTEST HELM TROUBLESHOOTING MINDSET
           Critical.

           THINK
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=64)

</details>

### Page 715

<details>
<summary>14/05/2026, 09:42 CKAD Did Helm: install? create resources? start Pods?</summary>

~~~~text
14/05/2026, 09:42                                            CKAD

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

                                                                                 Give me more

           CKAD Ultimate Survival Patterns — Part 44
           The “Kustomize mastery” pack
           Kustomize appears often in CKAD because it tests whether you understand:

              configuration layering

           without templates.

           Most questions are about:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part6.pdf#page=65)

</details>
