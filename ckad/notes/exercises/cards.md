[All topics](README.md)

# Card crosswalk

| Reference | Source | Exercise |
|---|---|---|
| [C001](../cards-01.md#card-1) | THE MOST IMPORTANT CKAD RULE | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C002](../cards-01.md#card-2) | MOST COMMON QUESTION TYPES (VERY IMPORTANT) | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C003](../cards-01.md#card-3) | THE BIGGEST CKAD TRAP | [A resource seems to be missing. Confirm the cluster and namespace before recreating it.](workflow.md#exercise-4) |
| [C004](../cards-01.md#card-4) | MOST COMMON REAL PROBLEM | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C005](../cards-01.md#card-5) | POD RUNNING BUT APP STILL BROKEN | [A Pod is Running but receives no Service traffic. Prove whether readiness is the cause.](probes.md#exercise-1) |
| [C006](../cards-01.md#card-6) | CRASHLOOPBACKOFF | [A container is in CrashLoopBackOff. Recover the previous failure and distinguish the cause from the retry delay.](diagnosis.md#exercise-3) |
| [C007](../cards-01.md#card-7) | IMAGEPULLBACKOFF | [Distinguish a missing image tag from a crashing application and repair the Deployment.](diagnosis.md#exercise-9) |
| [C008](../cards-01.md#card-8) | PENDING POD | [A Pod remains Pending. Decide whether it is unscheduled or waiting after placement.](scheduling.md#exercise-1) |
| [C009](../cards-01.md#card-9) | NETWORKPOLICY | [A client is allowed by the server’s ingress rule yet cannot connect. Explain why.](networking.md#exercise-7) |
| [C010](../cards-01.md#card-10) | INGRESS | [Trace an Ingress rule from hostname to the serving process.](networking.md#exercise-1) |
| [C011](../cards-01.md#card-11) | RBAC | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C012](../cards-01.md#card-12) | CONFIGMAPS | [Create a ConfigMap with one literal and one file. Check the generated keys.](configuration.md#exercise-1) |
| [C013](../cards-01.md#card-13) | SECRETS | [Create a Secret from a local test file and confirm the key exists without printing its value.](configuration.md#exercise-6) |
| [C014](../cards-01.md#card-14) | RESOURCE LIMITS | [Set CPU and memory requests and limits. Determine why a lightly used node still rejects the Pod.](scheduling.md#exercise-5) |
| [C015](../cards-01.md#card-15) | RESOURCEQUOTA | [A namespace rejects new workloads because its quota is exhausted. Quantify the shortfall.](scheduling.md#exercise-8) |
| [C016](../cards-01.md#card-16) | MULTI-CONTAINER PODS | [Choose an init container, a continuously running helper or separate Pods for three tasks.](containers.md#exercise-1) |
| [C017](../cards-01.md#card-17) | VOLUME QUESTIONS | [Predict what happens to scratch data across container restart, Pod replacement and StatefulSet recreation.](storage.md#exercise-1) |
| [C018](../cards-01.md#card-18) | HELM | [Install a local chart as release demo in dev and locate it across namespaces.](packaging.md#exercise-1) |
| [C019](../cards-01.md#card-19) | MOST IMPORTANT DEBUGGING WORKFLOW | [Triage an unfamiliar application failure before editing anything.](diagnosis.md#exercise-1) |
| [C020](../cards-01.md#card-20) | QUESTIONS ALMOST ALWAYS PRESENT | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C021](../cards-01.md#card-21) | QUESTIONS THAT ARE RARE | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C022](../cards-02.md#card-1) | QUESTIONS THAT WASTE TIME | [Two tasks remain. One is blocked and one is familiar. What do you do?](workflow.md#exercise-2) |
| [C023](../cards-02.md#card-2) | BEST EXAM STRATEGY | [Two tasks remain. One is blocked and one is familiar. What do you do?](workflow.md#exercise-2) |
| [C024](../cards-02.md#card-3) | GOLDEN COMMANDS TO MEMORIZE | [Inventory the current namespace and find objects omitted by get all.](workflow.md#exercise-13) |
| [C025](../cards-02.md#card-4) | THE REAL CKAD SECRET | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C026](../cards-02.md#card-5) | SERVICE EXISTS BUT NO TRAFFIC | [Expose deployment shop on 8080 while nginx listens on 80. Trace the packet.](services.md#exercise-3) |
| [C027](../cards-02.md#card-6) | DNS NOT WORKING | [Resolve shop from a different namespace and distinguish a typo from a DNS outage.](services.md#exercise-7) |
| [C028](../cards-02.md#card-7) | ENV VARIABLE NOT PRESENT | [An expected environment variable is absent. Check the actual key, source and container.](configuration.md#exercise-4) |
| [C029](../cards-02.md#card-8) | SECRET MOUNTED BUT FILE EMPTY | [A required Secret key is missing or the projected file is empty. Locate the mismatch.](configuration.md#exercise-8) |
| [C030](../cards-02.md#card-9) | DEPLOYMENT UPDATE NOT WORKING | [Upgrade frontend to nginx:1.27, check the rollout, then restore its previous template.](pod-design.md#exercise-6) |
| [C031](../cards-02.md#card-10) | HPA NOT SCALING | [Configure CPU autoscaling between two and five replicas and investigate unknown utilization.](scheduling.md#exercise-11) |
| [C032](../cards-02.md#card-11) | POD CANNOT WRITE FILES | [Diagnose permission denied on a mounted directory without switching to root.](security.md#exercise-2) |
| [C033](../cards-02.md#card-12) | SECURITYCONTEXT QUESTIONS | [Run all containers as UID 1000 and override just one container’s group.](security.md#exercise-1) |
| [C034](../cards-02.md#card-13) | CAPABILITIES QUESTIONS | [Remove unnecessary Linux capabilities and prevent privilege escalation. Which exception might a low-port listener need?](security.md#exercise-5) |
| [C035](../cards-02.md#card-14) | LIVENESS PROBE KILLS HEALTHY APP | [A healthy but slow application restarts during peaks. Which probe timing fields should change?](probes.md#exercise-7) |
| [C036](../cards-02.md#card-15) | POD CAN’T START AFTER NODE RESTART | [Choose a node with disk=ssd and diagnose an unmatched selector.](scheduling.md#exercise-2) |
| [C037](../cards-02.md#card-16) | DAEMONSET QUESTIONS | [A node agent is missing on one node. Decide whether the DaemonSet should cover it.](stateful.md#exercise-1) |
| [C038](../cards-02.md#card-17) | STATEFULSET QUESTIONS | [Predict the first two Pod names and stable DNS names for StatefulSet db with governing Service peers in dev.](stateful.md#exercise-2) |
| [C039](../cards-02.md#card-18) | JOB FAILS | [A Job never completes. Separate retries from a process that never exits.](jobs.md#exercise-2) |
| [C040](../cards-02.md#card-19) | CRONJOB NOT RUNNING | [Manual runs work but scheduled Jobs are missing. Find the scheduler constraint.](jobs.md#exercise-6) |
| [C041](../cards-02.md#card-20) | INGRESS RETURNS 404 | [An HTTP request by IP returns 404. Test the intended virtual host.](networking.md#exercise-2) |
| [C042](../cards-02.md#card-21) | YAML GENERATION HACK | [Generate a two-replica Deployment manifest, validate it and apply it.](workflow.md#exercise-8) |
| [C043](../cards-02.md#card-22) | kubectl explain = EXAM CHEATCODE | [Find the exact path and allowed fields for a container readiness probe in a Deployment.](workflow.md#exercise-9) |
| [C044](../cards-02.md#card-23) | THE MOST IMPORTANT CKAD SKILL | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C045](../cards-03.md#card-1) | BIGGEST EXAM TIME WASTERS | [Two tasks remain. One is blocked and one is familiar. What do you do?](workflow.md#exercise-2) |
| [C046](../cards-03.md#card-2) | MOST IMPORTANT COMMANDS IN ENTIRE CKAD | [Inventory the current namespace and find objects omitted by get all.](workflow.md#exercise-13) |
| [C047](../cards-03.md#card-3) | POD IS RUNNING BUT CONTAINER NOT READY | [Watch a Pod transition from Pending to Running and detect restarts.](diagnosis.md#exercise-8) |
| [C048](../cards-03.md#card-4) | POD KEEPS RESTARTING | [A container is in CrashLoopBackOff. Recover the previous failure and distinguish the cause from the retry delay.](diagnosis.md#exercise-3) |
| [C049](../cards-03.md#card-5) | SERVICE WORKS INSIDE CLUSTER BUT NOT OUTSIDE | [Choose ClusterIP, NodePort or LoadBalancer for three access requirements.](services.md#exercise-8) |
| [C050](../cards-03.md#card-6) | POD CANNOT RESOLVE SERVICE NAME | [Resolve shop from a different namespace and distinguish a typo from a DNS outage.](services.md#exercise-7) |
| [C051](../cards-03.md#card-7) | EMPTYDIR QUESTIONS | [Predict what happens to scratch data across container restart, Pod replacement and StatefulSet recreation.](storage.md#exercise-1) |
| [C052](../cards-03.md#card-8) | PVC QUESTIONS | [Request a 1 GiB volume and wait for provisioning.](storage.md#exercise-2) |
| [C053](../cards-03.md#card-9) | MULTI-CONTAINER POD QUESTIONS | [Choose an init container, a continuously running helper or separate Pods for three tasks.](containers.md#exercise-1) |
| [C054](../cards-03.md#card-10) | SIDECAR QUESTIONS | [Add a continuously running log reader to an existing Pod template.](containers.md#exercise-4) |
| [C055](../cards-03.md#card-11) | INITCONTAINER QUESTIONS | [Seed an emptyDir before nginx starts and serve the generated page.](containers.md#exercise-2) |
| [C056](../cards-03.md#card-12) | CONFIGMAP VOLUME QUESTIONS | [Mount a ConfigMap as files. Where does app.conf appear?](configuration.md#exercise-9) |
| [C057](../cards-03.md#card-13) | SECRET ENV QUESTIONS | [Inject only key from the demo Secret into an environment variable.](configuration.md#exercise-7) |
| [C058](../cards-03.md#card-14) | RBAC QUESTIONS | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C059](../cards-03.md#card-15) | RESOURCE REQUESTS/LIMITS QUESTIONS | [Set CPU and memory requests and limits. Determine why a lightly used node still rejects the Pod.](scheduling.md#exercise-5) |
| [C060](../cards-03.md#card-16) | LIMITRANGE QUESTIONS | [A single Pod is rejected even though quota remains. Find applicable per-container defaults and bounds.](scheduling.md#exercise-9) |
| [C061](../cards-03.md#card-17) | RESOURCEQUOTA QUESTIONS | [A namespace rejects new workloads because its quota is exhausted. Quantify the shortfall.](scheduling.md#exercise-8) |
| [C062](../cards-03.md#card-18) | NETWORKPOLICY QUESTIONS | [A client is allowed by the server’s ingress rule yet cannot connect. Explain why.](networking.md#exercise-7) |
| [C063](../cards-03.md#card-19) | INGRESS QUESTIONS | [Trace an Ingress rule from hostname to the serving process.](networking.md#exercise-1) |
| [C064](../cards-03.md#card-20) | THE BIGGEST UNIVERSAL CKAD HACK | [Prove a change fixed the requested behavior before moving on.](workflow.md#exercise-19) |
| [C065](../cards-04.md#card-1) | THE MOST IMPORTANT CKAD PATTERNS | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C066](../cards-04.md#card-2) | THE REAL EXAM SECRET | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C067](../cards-04.md#card-3) | EVERYTHING LOOKS CORRECT… BUT SERVICE STILL FAILS | [A resource seems to be missing. Confirm the cluster and namespace before recreating it.](workflow.md#exercise-4) |
| [C068](../cards-04.md#card-4) | POD READY = FALSE | [A Pod is Running but receives no Service traffic. Prove whether readiness is the cause.](probes.md#exercise-1) |
| [C069](../cards-04.md#card-5) | WRONG CONTAINER DEBUGGING | [A two-container Pod is 1/2 Ready. Identify and inspect the failing container.](containers.md#exercise-6) |
| [C070](../cards-04.md#card-6) | PORT FORWARDING QUESTIONS | [Test a Service from your laptop without changing its type.](services.md#exercise-9) |
| [C071](../cards-04.md#card-7) | WRONG NAMESPACE | [A resource seems to be missing. Confirm the cluster and namespace before recreating it.](workflow.md#exercise-4) |
| [C072](../cards-04.md#card-8) | SECRET EXISTS BUT APP STILL FAILS | [A required Secret key is missing or the projected file is empty. Locate the mismatch.](configuration.md#exercise-8) |
| [C073](../cards-04.md#card-9) | CONFIGMAP EXISTS BUT ENV VAR EMPTY | [An expected environment variable is absent. Check the actual key, source and container.](configuration.md#exercise-4) |
| [C074](../cards-04.md#card-10) | WRONG YAML INDENTATION | [A YAML file parses but the API rejects a misplaced field. Locate the error.](workflow.md#exercise-10) |
| [C075](../cards-04.md#card-11) | PROBE CONFIGURATION TRAPS | [A probe reports a 404 or refusal. Test the configured path and port.](probes.md#exercise-6) |
| [C076](../cards-04.md#card-12) | STARTUPPROBE QUESTIONS | [Allow roughly two minutes for startup without weakening steady-state liveness.](probes.md#exercise-5) |
| [C077](../cards-04.md#card-13) | WRONG COMMAND / ARGS | [A shell pipeline was passed as one executable name. Repair the container command.](diagnosis.md#exercise-6) |
| [C078](../cards-04.md#card-14) | OOMKILLED | [Prove a container was OOMKilled before changing its memory limit.](scheduling.md#exercise-7) |
| [C079](../cards-04.md#card-15) | UNSCHEDULABLE PODS | [A Pod remains Pending. Decide whether it is unscheduled or waiting after placement.](scheduling.md#exercise-1) |
| [C080](../cards-04.md#card-16) | TAINTS & TOLERATIONS | [Allow a Pod onto a node tainted dedicated=apps:NoSchedule.](scheduling.md#exercise-3) |
| [C081](../cards-04.md#card-17) | NETWORKPOLICY DNS TRAP | [Restore DNS for an egress-isolated client without allowing all destinations.](networking.md#exercise-11) |
| [C082](../cards-04.md#card-18) | WRONG LABELS | [Repair the shop Service selector when its app value is shpo and the Pods use shop.](services.md#exercise-2) |
| [C083](../cards-04.md#card-19) | DEPLOYMENT EXISTS BUT NO PODS | [A Deployment has no healthy Pods. Find where reconciliation stopped.](pod-design.md#exercise-4) |
| [C084](../cards-04.md#card-20) | REPLICASET EXISTS BUT NO PODS | [A Deployment has no healthy Pods. Find where reconciliation stopped.](pod-design.md#exercise-4) |
| [C085](../cards-05.md#card-1) | ADMISSION CONTROL FAILURES | [Separate admission rejection from a scheduling failure.](scheduling.md#exercise-10) |
| [C086](../cards-05.md#card-2) | SERVICEACCOUNT QUESTIONS | [Create an identity for a workload and check the identity it actually uses.](rbac.md#exercise-1) |
| [C087](../cards-05.md#card-3) | HELM QUESTIONS | [Apply a values file while overriding only replicaCount. Verify the effective value.](packaging.md#exercise-3) |
| [C088](../cards-05.md#card-4) | CRONJOB QUESTIONS | [Schedule a date print every five minutes and identify the controller chain.](jobs.md#exercise-4) |
| [C089](../cards-05.md#card-5) | kubectl explain — THE EXAM WEAPON | [Find the exact path and allowed fields for a container readiness probe in a Deployment.](workflow.md#exercise-9) |
| [C090](../cards-05.md#card-6) | THE MOST IMPORTANT UNIVERSAL CHECKLIST | [Triage an unfamiliar application failure before editing anything.](diagnosis.md#exercise-1) |
| [C091](../cards-05.md#card-7) | THE MOST IMPORTANT EXAM SECRET | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C092](../cards-05.md#card-8) | POD CAN’T CONNECT TO SERVICE | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C093](../cards-05.md#card-9) | POD CAN RESOLVE DNS BUT CONNECTION REFUSED | [DNS works but the client gets connection refused. Compare the Pod and Service paths.](services.md#exercise-5) |
| [C094](../cards-05.md#card-10) | APP WORKS LOCALLY BUT NOT THROUGH SERVICE | [DNS works but the client gets connection refused. Compare the Pod and Service paths.](services.md#exercise-5) |
| [C095](../cards-05.md#card-11) | DEPLOYMENT HAS AVAILABLE REPLICAS = 0 | [Old replicas serve traffic while a new revision crashes. Find the failing version.](pod-design.md#exercise-9) |
| [C096](../cards-05.md#card-12) | REPLICASET KEEPS CREATING/DELETING PODS | [A Deployment has no healthy Pods. Find where reconciliation stopped.](pod-design.md#exercise-4) |
| [C097](../cards-05.md#card-13) | READINESS VS LIVENESS CONFUSION | [Choose probes for dependency outages, a deadlock and a slow boot.](probes.md#exercise-2) |
| [C098](../cards-05.md#card-14) | STARTUPPROBE SAVES EVERYTHING | [Allow roughly two minutes for startup without weakening steady-state liveness.](probes.md#exercise-5) |
| [C099](../cards-05.md#card-15) | PROBE PATH TRAPS | [A probe reports a 404 or refusal. Test the configured path and port.](probes.md#exercise-6) |
| [C100](../cards-05.md#card-16) | WRONG CONTAINER NAME | [A two-container Pod is 1/2 Ready. Identify and inspect the failing container.](containers.md#exercise-6) |
| [C101](../cards-05.md#card-17) | EMPTYDIR SHARING FAILS | [A sidecar cannot see a file written by the app. Prove that the mounts share storage.](containers.md#exercise-5) |
| [C102](../cards-05.md#card-18) | CONFIGMAP NOT UPDATING INSIDE POD | [A ConfigMap was edited but the app still uses old values. Choose the refresh method.](configuration.md#exercise-5) |
| [C103](../cards-05.md#card-19) | SECRET ENV VAR NOT PRESENT | [Inject only key from the demo Secret into an environment variable.](configuration.md#exercise-7) |
| [C104](../cards-05.md#card-20) | NETWORKPOLICY ALLOWS INGRESS BUT NOT EGRESS | [A client is allowed by the server’s ingress rule yet cannot connect. Explain why.](networking.md#exercise-7) |
| [C105](../cards-06.md#card-1) | POD CAN’T PULL PRIVATE IMAGE | [A private image returns unauthorized. Wire an existing registry Secret into the Pod.](diagnosis.md#exercise-10) |
| [C106](../cards-06.md#card-2) | PVC MOUNT FAILS | [A claim is Bound but the expected path is empty. Inspect the mount chain.](storage.md#exercise-6) |
| [C107](../cards-06.md#card-3) | JOB NEVER COMPLETES | [A Job never completes. Separate retries from a process that never exits.](jobs.md#exercise-2) |
| [C108](../cards-06.md#card-4) | CRONJOB DOESN’T RUN | [Manual runs work but scheduled Jobs are missing. Find the scheduler constraint.](jobs.md#exercise-6) |
| [C109](../cards-06.md#card-5) | ROLEBINDING LOOKS CORRECT BUT ACCESS DENIED | [Access is denied despite a RoleBinding. Match the effective subject to the grant.](rbac.md#exercise-3) |
| [C110](../cards-06.md#card-6) | SERVICEACCOUNT TOKEN QUESTIONS | [Check for a projected service account token without revealing it. Disable automatic mounting for an app that does not need the API.](rbac.md#exercise-7) |
| [C111](../cards-06.md#card-7) | RESOURCEQUOTA BLOCKS EVERYTHING | [A namespace rejects new workloads because its quota is exhausted. Quantify the shortfall.](scheduling.md#exercise-8) |
| [C112](../cards-06.md#card-8) | LIMITRANGE REJECTS POD | [A single Pod is rejected even though quota remains. Find applicable per-container defaults and bounds.](scheduling.md#exercise-9) |
| [C113](../cards-06.md#card-9) | THE MOST IMPORTANT SERVICE DEBUGGING FLOW | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C114](../cards-06.md#card-10) | THE MOST IMPORTANT POD DEBUGGING FLOW | [Triage an unfamiliar application failure before editing anything.](diagnosis.md#exercise-1) |
| [C115](../cards-06.md#card-11) | THE BIGGEST CKAD EXAM SECRET | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C116](../cards-06.md#card-12) | IF YOU SEE “CrashLoopBackOff” | [A container is in CrashLoopBackOff. Recover the previous failure and distinguish the cause from the retry delay.](diagnosis.md#exercise-3) |
| [C117](../cards-06.md#card-13) | IF YOU SEE “Running” BUT APP FAILS | [A Pod is Running but receives no Service traffic. Prove whether readiness is the cause.](probes.md#exercise-1) |
| [C118](../cards-06.md#card-14) | IF YOU SEE “” IN ENDPOINTS | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C119](../cards-06.md#card-15) | IF YOU SEE “ImagePullBackOff” | [Distinguish a missing image tag from a crashing application and repair the Deployment.](diagnosis.md#exercise-9) |
| [C120](../cards-06.md#card-16) | IF YOU SEE “OOMKilled” | [Prove a container was OOMKilled before changing its memory limit.](scheduling.md#exercise-7) |
| [C121](../cards-06.md#card-17) | IF YOU SEE “Pending” | [A Pod remains Pending. Decide whether it is unscheduled or waiting after placement.](scheduling.md#exercise-1) |
| [C122](../cards-06.md#card-18) | IF NETWORKPOLICY FAILS | [A client is allowed by the server’s ingress rule yet cannot connect. Explain why.](networking.md#exercise-7) |
| [C123](../cards-06.md#card-19) | IF INGRESS RETURNS 404 | [An HTTP request by IP returns 404. Test the intended virtual host.](networking.md#exercise-2) |
| [C124](../cards-06.md#card-20) | IF RBAC FAILS | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C125](../cards-07.md#card-1) | IF CONFIGMAP DOESN’T WORK | [An expected environment variable is absent. Check the actual key, source and container.](configuration.md#exercise-4) |
| [C126](../cards-07.md#card-2) | IF SECRET DOESN’T WORK | [A required Secret key is missing or the projected file is empty. Locate the mismatch.](configuration.md#exercise-8) |
| [C127](../cards-07.md#card-3) | IF SERVICE EXISTS BUT CONNECTION REFUSED | [DNS works but the client gets connection refused. Compare the Pod and Service paths.](services.md#exercise-5) |
| [C128](../cards-07.md#card-4) | IF MULTI-CONTAINER POD FAILS | [A two-container Pod is 1/2 Ready. Identify and inspect the failing container.](containers.md#exercise-6) |
| [C129](../cards-07.md#card-5) | IF INITCONTAINER STUCK | [A Pod is stuck at Init:0/1. Check a setup container waiting for a dependency.](containers.md#exercise-3) |
| [C130](../cards-07.md#card-6) | IF SERVICEACCOUNT ACCESS FAILS | [Access is denied despite a RoleBinding. Match the effective subject to the grant.](rbac.md#exercise-3) |
| [C131](../cards-07.md#card-7) | IF POD CANNOT WRITE FILES | [Diagnose permission denied on a mounted directory without switching to root.](security.md#exercise-2) |
| [C132](../cards-07.md#card-8) | IF HPA DOESN’T SCALE | [Configure CPU autoscaling between two and five replicas and investigate unknown utilization.](scheduling.md#exercise-11) |
| [C133](../cards-07.md#card-9) | IF CRONJOB DOESN’T RUN | [Manual runs work but scheduled Jobs are missing. Find the scheduler constraint.](jobs.md#exercise-6) |
| [C134](../cards-07.md#card-10) | IF YAML KEEPS BREAKING | [A YAML file parses but the API rejects a misplaced field. Locate the error.](workflow.md#exercise-10) |
| [C135](../cards-07.md#card-11) | THE BIGGEST EXAM PATTERN | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C136](../cards-07.md#card-12) | THE FASTEST UNIVERSAL DEBUGGING METHOD | [Triage an unfamiliar application failure before editing anything.](diagnosis.md#exercise-1) |
| [C137](../cards-07.md#card-13) | THE MOST IMPORTANT CKAD COMMANDS | [Inventory the current namespace and find objects omitted by get all.](workflow.md#exercise-13) |
| [C138](../cards-07.md#card-14) | THE REAL DIFFERENCE BETWEEN PASS & FAIL | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C139](../cards-07.md#card-15) | THE “SERVICE BROKEN” REFLEX | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C140](../cards-07.md#card-16) | THE “POD BROKEN” REFLEX | [Triage an unfamiliar application failure before editing anything.](diagnosis.md#exercise-1) |
| [C141](../cards-07.md#card-17) | THE “APP CRASHING” REFLEX | [A container is in CrashLoopBackOff. Recover the previous failure and distinguish the cause from the retry delay.](diagnosis.md#exercise-3) |
| [C142](../cards-07.md#card-18) | THE “NETWORK BROKEN” REFLEX | [Separate a timeout from a DNS failure using a real client.](services.md#exercise-6) |
| [C143](../cards-07.md#card-19) | THE “RBAC BROKEN” REFLEX | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C144](../cards-07.md#card-20) | THE “YAML BROKEN” REFLEX | [A YAML file parses but the API rejects a misplaced field. Locate the error.](workflow.md#exercise-10) |
| [C145](../cards-08.md#card-1) | THE “PROBE BROKEN” REFLEX | [A probe reports a 404 or refusal. Test the configured path and port.](probes.md#exercise-6) |
| [C146](../cards-08.md#card-2) | THE “PVC BROKEN” REFLEX | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C147](../cards-08.md#card-3) | THE “CONFIGMAP BROKEN” REFLEX | [An expected environment variable is absent. Check the actual key, source and container.](configuration.md#exercise-4) |
| [C148](../cards-08.md#card-4) | THE “SECRET BROKEN” REFLEX | [A required Secret key is missing or the projected file is empty. Locate the mismatch.](configuration.md#exercise-8) |
| [C149](../cards-08.md#card-5) | THE “INGRESS BROKEN” REFLEX | [Trace an Ingress rule from hostname to the serving process.](networking.md#exercise-1) |
| [C150](../cards-08.md#card-6) | THE “NETWORKPOLICY BROKEN” REFLEX | [A client is allowed by the server’s ingress rule yet cannot connect. Explain why.](networking.md#exercise-7) |
| [C151](../cards-08.md#card-7) | THE “WRONG NAMESPACE” REFLEX | [A resource seems to be missing. Confirm the cluster and namespace before recreating it.](workflow.md#exercise-4) |
| [C152](../cards-08.md#card-8) | THE “RESOURCE ISSUE” REFLEX | [Set CPU and memory requests and limits. Determine why a lightly used node still rejects the Pod.](scheduling.md#exercise-5) |
| [C153](../cards-08.md#card-9) | THE “INITCONTAINER STUCK” REFLEX | [A Pod is stuck at Init:0/1. Check a setup container waiting for a dependency.](containers.md#exercise-3) |
| [C154](../cards-08.md#card-10) | THE “EMPTYDIR” REFLEX | [Predict what happens to scratch data across container restart, Pod replacement and StatefulSet recreation.](storage.md#exercise-1) |
| [C155](../cards-08.md#card-11) | THE “SERVICEACCOUNT” REFLEX | [Create an identity for a workload and check the identity it actually uses.](rbac.md#exercise-1) |
| [C156](../cards-08.md#card-12) | THE “HELM ISSUE” REFLEX | [Helm reports deployed but the app is unavailable. Find the failing layer.](packaging.md#exercise-5) |
| [C157](../cards-08.md#card-13) | THE “CRONJOB ISSUE” REFLEX | [Manual runs work but scheduled Jobs are missing. Find the scheduler constraint.](jobs.md#exercise-6) |
| [C158](../cards-08.md#card-14) | THE “LABELS ARE EVERYTHING” RULE | [Repair the shop Service selector when its app value is shpo and the Pods use shop.](services.md#exercise-2) |
| [C159](../cards-08.md#card-15) | THE BIGGEST YAML TIME SAVER | [Generate a two-replica Deployment manifest, validate it and apply it.](workflow.md#exercise-8) |
| [C160](../cards-08.md#card-16) | THE BIGGEST CKAD EXAM SECRET | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C161](../cards-08.md#card-17) | “FIX THE BROKEN SERVICE” | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C162](../cards-08.md#card-18) | “FIX THE CRASHING POD” | [A container is in CrashLoopBackOff. Recover the previous failure and distinguish the cause from the retry delay.](diagnosis.md#exercise-3) |
| [C163](../cards-08.md#card-19) | “CONFIGURE A READINESS PROBE” | [Configure HTTP readiness for an app listening on 8080.](probes.md#exercise-3) |
| [C164](../cards-08.md#card-20) | “FIX THE NETWORKPOLICY” | [A client is allowed by the server’s ingress rule yet cannot connect. Explain why.](networking.md#exercise-7) |
| [C165](../cards-09.md#card-1) | “CREATE A CONFIGMAP AND USE IT” | [Create a ConfigMap with one literal and one file. Check the generated keys.](configuration.md#exercise-1) |
| [C166](../cards-09.md#card-2) | “CREATE A SECRET AND CONSUME IT” | [Create a Secret from a local test file and confirm the key exists without printing its value.](configuration.md#exercise-6) |
| [C167](../cards-09.md#card-3) | “FIX THE INGRESS” | [Trace an Ingress rule from hostname to the serving process.](networking.md#exercise-1) |
| [C168](../cards-09.md#card-4) | “FIX THE RBAC” | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C169](../cards-09.md#card-5) | “FIX THE RESOURCE LIMITS” | [Set CPU and memory requests and limits. Determine why a lightly used node still rejects the Pod.](scheduling.md#exercise-5) |
| [C170](../cards-09.md#card-6) | “FIX THE PVC” | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C171](../cards-09.md#card-7) | “FIX THE MULTI-CONTAINER POD” | [A two-container Pod is 1/2 Ready. Identify and inspect the failing container.](containers.md#exercise-6) |
| [C172](../cards-09.md#card-8) | “FIX THE INITCONTAINER” | [A Pod is stuck at Init:0/1. Check a setup container waiting for a dependency.](containers.md#exercise-3) |
| [C173](../cards-09.md#card-9) | “FIX THE CRONJOB” | [Manual runs work but scheduled Jobs are missing. Find the scheduler constraint.](jobs.md#exercise-6) |
| [C174](../cards-09.md#card-10) | “FIX THE DEPLOYMENT” | [A Deployment has no healthy Pods. Find where reconciliation stopped.](pod-design.md#exercise-4) |
| [C175](../cards-09.md#card-11) | “FIX THE SERVICEACCOUNT” | [Create an identity for a workload and check the identity it actually uses.](rbac.md#exercise-1) |
| [C176](../cards-09.md#card-12) | “FIX THE YAML” | [A YAML file parses but the API rejects a misplaced field. Locate the error.](workflow.md#exercise-10) |
| [C177](../cards-09.md#card-13) | “DEBUG THIS APPLICATION” | [Triage an unfamiliar application failure before editing anything.](diagnosis.md#exercise-1) |
| [C178](../cards-09.md#card-14) | THE BIGGEST EXAM MINDSET SHIFT | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C179](../cards-09.md#card-15) | THE REAL CKAD SUPERPOWER | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C180](../cards-09.md#card-16) | SERVICE SELECTOR ≠ POD LABELS | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C181](../cards-09.md#card-17) | WRONG targetPort | [Expose deployment shop on 8080 while nginx listens on 80. Trace the packet.](services.md#exercise-3) |
| [C182](../cards-09.md#card-18) | WRONG CONTAINER NAME | [A two-container Pod is 1/2 Ready. Identify and inspect the failing container.](containers.md#exercise-6) |
| [C183](../cards-09.md#card-19) | WRONG SECRET KEY | [A required Secret key is missing or the projected file is empty. Locate the mismatch.](configuration.md#exercise-8) |
| [C184](../cards-09.md#card-20) | WRONG CONFIGMAP KEY | [An expected environment variable is absent. Check the actual key, source and container.](configuration.md#exercise-4) |
| [C185](../cards-10.md#card-1) | WRONG NAMESPACE | [A resource seems to be missing. Confirm the cluster and namespace before recreating it.](workflow.md#exercise-4) |
| [C186](../cards-10.md#card-2) | READINESS PROBE WRONG PATH | [A probe reports a 404 or refusal. Test the configured path and port.](probes.md#exercise-6) |
| [C187](../cards-10.md#card-3) | LIVENESS PROBE TOO AGGRESSIVE | [A healthy but slow application restarts during peaks. Which probe timing fields should change?](probes.md#exercise-7) |
| [C188](../cards-10.md#card-4) | FORGETTING “--previous” | [A container is in CrashLoopBackOff. Recover the previous failure and distinguish the cause from the retry delay.](diagnosis.md#exercise-3) |
| [C189](../cards-10.md#card-5) | POD RUNNING BUT NOT READY | [A Pod is Running but receives no Service traffic. Prove whether readiness is the cause.](probes.md#exercise-1) |
| [C190](../cards-10.md#card-6) | NETWORKPOLICY SELECTOR MATCHES NOTHING | [Which Pods does a policy select, and which Pods are allowed peers?](networking.md#exercise-8) |
| [C191](../cards-10.md#card-7) | DNS BLOCKED BY NETWORKPOLICY | [Restore DNS for an egress-isolated client without allowing all destinations.](networking.md#exercise-11) |
| [C192](../cards-10.md#card-8) | PVC EXISTS BUT POD STILL PENDING | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C193](../cards-10.md#card-9) | EMPTYDIR EXPECTED TO PERSIST | [Predict what happens to scratch data across container restart, Pod replacement and StatefulSet recreation.](storage.md#exercise-1) |
| [C194](../cards-10.md#card-10) | WRONG RoleBinding NAMESPACE | [Access is denied despite a RoleBinding. Match the effective subject to the grant.](rbac.md#exercise-3) |
| [C195](../cards-10.md#card-11) | MISSING imagePullSecrets | [A private image returns unauthorized. Wire an existing registry Secret into the Pod.](diagnosis.md#exercise-10) |
| [C196](../cards-10.md#card-12) | HPA DOESN’T SCALE | [Configure CPU autoscaling between two and five replicas and investigate unknown utilization.](scheduling.md#exercise-11) |
| [C197](../cards-10.md#card-13) | WRONG SERVICE TYPE | [Choose ClusterIP, NodePort or LoadBalancer for three access requirements.](services.md#exercise-8) |
| [C198](../cards-10.md#card-14) | INGRESS 404 | [An HTTP request by IP returns 404. Test the intended virtual host.](networking.md#exercise-2) |
| [C199](../cards-10.md#card-15) | YAML INDENTATION DESTROYS EVERYTHING | [A YAML file parses but the API rejects a misplaced field. Locate the error.](workflow.md#exercise-10) |
| [C200](../cards-10.md#card-16) | EVENTS SECTION = GOLD | [Find recent events for one Pod without unrelated namespace noise.](diagnosis.md#exercise-2) |
| [C201](../cards-10.md#card-17) | THE BIGGEST CKAD TIME SAVER | [Generate a two-replica Deployment manifest, validate it and apply it.](workflow.md#exercise-8) |
| [C202](../cards-10.md#card-18) | THE UNIVERSAL CKAD DEBUGGING FLOW | [Triage an unfamiliar application failure before editing anything.](diagnosis.md#exercise-1) |
| [C203](../cards-10.md#card-19) | THE REAL EXAM DIFFERENCE | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C204](../cards-10.md#card-20) | THE FINAL BIG LESSON | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C205](../cards-12.md#card-1) | IF POD STATUS = Pending | [A Pod remains Pending. Decide whether it is unscheduled or waiting after placement.](scheduling.md#exercise-1) |
| [C206](../cards-12.md#card-2) | IF POD STATUS = Error | [A failed Pod has no current logs. Was the application ever started?](diagnosis.md#exercise-4) |
| [C207](../cards-12.md#card-3) | IF POD STATUS = CrashLoopBackOff | [A container is in CrashLoopBackOff. Recover the previous failure and distinguish the cause from the retry delay.](diagnosis.md#exercise-3) |
| [C208](../cards-12.md#card-4) | IF POD STATUS = Running BUT APP FAILS | [A Pod is Running but receives no Service traffic. Prove whether readiness is the cause.](probes.md#exercise-1) |
| [C209](../cards-12.md#card-5) | IF SERVICE EXISTS BUT APP FAILS | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C210](../cards-12.md#card-6) | IF CONNECTION REFUSED | [DNS works but the client gets connection refused. Compare the Pod and Service paths.](services.md#exercise-5) |
| [C211](../cards-12.md#card-7) | IF DNS FAILS | [Resolve shop from a different namespace and distinguish a typo from a DNS outage.](services.md#exercise-7) |
| [C212](../cards-12.md#card-8) | IF NETWORKPOLICY FAILS | [A client is allowed by the server’s ingress rule yet cannot connect. Explain why.](networking.md#exercise-7) |
| [C213](../cards-12.md#card-9) | IF RBAC FAILS | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C214](../cards-12.md#card-10) | IF SECRET FAILS | [A required Secret key is missing or the projected file is empty. Locate the mismatch.](configuration.md#exercise-8) |
| [C215](../cards-12.md#card-11) | IF CONFIGMAP FAILS | [An expected environment variable is absent. Check the actual key, source and container.](configuration.md#exercise-4) |
| [C216](../cards-12.md#card-12) | IF PVC STUCK PENDING | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C217](../cards-12.md#card-13) | IF MULTI-CONTAINER POD FAILS | [A two-container Pod is 1/2 Ready. Identify and inspect the failing container.](containers.md#exercise-6) |
| [C218](../cards-12.md#card-14) | IF INITCONTAINER STUCK | [A Pod is stuck at Init:0/1. Check a setup container waiting for a dependency.](containers.md#exercise-3) |
| [C219](../cards-12.md#card-15) | IF CRONJOB FAILS | [Manual runs work but scheduled Jobs are missing. Find the scheduler constraint.](jobs.md#exercise-6) |
| [C220](../cards-12.md#card-16) | IF HPA DOESN’T SCALE | [Configure CPU autoscaling between two and five replicas and investigate unknown utilization.](scheduling.md#exercise-11) |
| [C221](../cards-12.md#card-17) | IF INGRESS RETURNS 404 | [An HTTP request by IP returns 404. Test the intended virtual host.](networking.md#exercise-2) |
| [C222](../cards-12.md#card-18) | IF INGRESS RETURNS 502/503 | [Investigate 502 or 503 responses with a matching rule.](networking.md#exercise-3) |
| [C223](../cards-12.md#card-19) | IF YAML KEEPS FAILING | [A YAML file parses but the API rejects a misplaced field. Locate the error.](workflow.md#exercise-10) |
| [C224](../cards-12.md#card-20) | THE BIGGEST EXAM ADVANTAGE | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C225](../cards-13.md#card-1) | NEVER READ EVERYTHING FIRST | [Turn “create web in dev, two replicas on port 80” into a verification checklist.](workflow.md#exercise-3) |
| [C226](../cards-13.md#card-2) | THE “80/20 DEBUG RULE” | [Triage an unfamiliar application failure before editing anything.](diagnosis.md#exercise-1) |
| [C227](../cards-13.md#card-3) | THE “LABELS FIRST” RULE | [Repair the shop Service selector when its app value is shpo and the Pods use shop.](services.md#exercise-2) |
| [C228](../cards-13.md#card-4) | THE “ENDPOINTS TELL THE TRUTH” RULE | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C229](../cards-13.md#card-5) | THE “READY IS MORE IMPORTANT THAN RUNNING” RULE | [A Pod is Running but receives no Service traffic. Prove whether readiness is the cause.](probes.md#exercise-1) |
| [C230](../cards-13.md#card-6) | THE “EVENTS ARE GOLD” RULE | [Find recent events for one Pod without unrelated namespace noise.](diagnosis.md#exercise-2) |
| [C231](../cards-13.md#card-7) | THE “LOGS BEFORE YAML” RULE | [A failed Pod has no current logs. Was the application ever started?](diagnosis.md#exercise-4) |
| [C232](../cards-13.md#card-8) | THE “PREVIOUS LOGS” RULE | [A container is in CrashLoopBackOff. Recover the previous failure and distinguish the cause from the retry delay.](diagnosis.md#exercise-3) |
| [C233](../cards-13.md#card-9) | THE “GENERATE FIRST” RULE | [Generate a two-replica Deployment manifest, validate it and apply it.](workflow.md#exercise-8) |
| [C234](../cards-13.md#card-10) | THE “kubectl explain” RULE | [Find the exact path and allowed fields for a container readiness probe in a Deployment.](workflow.md#exercise-9) |
| [C235](../cards-13.md#card-11) | THE “SHORT DEBUG LOOP” RULE | [Prove a change fixed the requested behavior before moving on.](workflow.md#exercise-19) |
| [C236](../cards-13.md#card-12) | THE “MOVE ON FAST” RULE | [Two tasks remain. One is blocked and one is familiar. What do you do?](workflow.md#exercise-2) |
| [C237](../cards-13.md#card-13) | THE “PARTIAL POINTS” RULE | [Two tasks remain. One is blocked and one is familiar. What do you do?](workflow.md#exercise-2) |
| [C238](../cards-13.md#card-14) | THE “NETWORKPOLICY = DNS” RULE | [Restore DNS for an egress-isolated client without allowing all destinations.](networking.md#exercise-11) |
| [C239](../cards-13.md#card-15) | THE “SERVICE ISSUE = ENDPOINTS” RULE | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C240](../cards-13.md#card-16) | THE “INGRESS ISSUE = SERVICE ISSUE” RULE | [Trace an Ingress rule from hostname to the serving process.](networking.md#exercise-1) |
| [C241](../cards-13.md#card-17) | THE “FORBIDDEN” RULE | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C242](../cards-13.md#card-18) | THE “OOMKILLED” RULE | [Prove a container was OOMKilled before changing its memory limit.](scheduling.md#exercise-7) |
| [C243](../cards-13.md#card-19) | THE “PENDING” RULE | [A Pod remains Pending. Decide whether it is unscheduled or waiting after placement.](scheduling.md#exercise-1) |
| [C244](../cards-13.md#card-20) | THE BIGGEST CKAD EXAM SECRET | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C245](../cards-14.md#card-1) | “CREATE A POD FAST” | [Create nginx1, nginx2 and nginx3 with app=v1 and verify the selection.](pod-design.md#exercise-1) |
| [C246](../cards-14.md#card-2) | “FIX A SERVICE” | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C247](../cards-14.md#card-3) | “FIX A CRASHING POD” | [A container is in CrashLoopBackOff. Recover the previous failure and distinguish the cause from the retry delay.](diagnosis.md#exercise-3) |
| [C248](../cards-14.md#card-4) | “CREATE A CONFIGMAP” | [Create a ConfigMap with one literal and one file. Check the generated keys.](configuration.md#exercise-1) |
| [C249](../cards-14.md#card-5) | “CREATE A SECRET” | [Create a Secret from a local test file and confirm the key exists without printing its value.](configuration.md#exercise-6) |
| [C250](../cards-14.md#card-6) | “MOUNT SECRET/CONFIGMAP” | [Mount a ConfigMap as files. Where does app.conf appear?](configuration.md#exercise-9) |
| [C251](../cards-14.md#card-7) | “CREATE READINESS PROBE” | [Configure HTTP readiness for an app listening on 8080.](probes.md#exercise-3) |
| [C252](../cards-14.md#card-8) | “CREATE LIVENESS PROBE” | [Restart a wedged process after three consecutive failed health checks.](probes.md#exercise-4) |
| [C253](../cards-14.md#card-9) | “CREATE NETWORKPOLICY” | [Allow only app=api Pods from namespace frontend to reach app=db on TCP 5432.](networking.md#exercise-10) |
| [C254](../cards-14.md#card-10) | “CREATE RBAC” | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C255](../cards-14.md#card-11) | “CREATE PVC” | [Request a 1 GiB volume and wait for provisioning.](storage.md#exercise-2) |
| [C256](../cards-14.md#card-12) | “CREATE MULTI-CONTAINER POD” | [Choose an init container, a continuously running helper or separate Pods for three tasks.](containers.md#exercise-1) |
| [C257](../cards-14.md#card-13) | “CREATE INITCONTAINER” | [Seed an emptyDir before nginx starts and serve the generated page.](containers.md#exercise-2) |
| [C258](../cards-14.md#card-14) | “CREATE CRONJOB” | [Schedule a date print every five minutes and identify the controller chain.](jobs.md#exercise-4) |
| [C259](../cards-14.md#card-15) | “FIX INGRESS” | [Trace an Ingress rule from hostname to the serving process.](networking.md#exercise-1) |
| [C260](../cards-14.md#card-16) | “FIX HPA” | [Configure CPU autoscaling between two and five replicas and investigate unknown utilization.](scheduling.md#exercise-11) |
| [C261](../cards-14.md#card-17) | “FIX RESOURCE ISSUES” | [Set CPU and memory requests and limits. Determine why a lightly used node still rejects the Pod.](scheduling.md#exercise-5) |
| [C262](../cards-14.md#card-18) | “FIX FORBIDDEN” | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C263](../cards-14.md#card-19) | THE BIGGEST TIME SAVER IN CKAD | [Generate a two-replica Deployment manifest, validate it and apply it.](workflow.md#exercise-8) |
| [C264](../cards-14.md#card-20) | THE REAL CKAD ADVANTAGE | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C265](../cards-15.md#card-1) | k describe = THE KING COMMAND | [Find recent events for one Pod without unrelated namespace noise.](diagnosis.md#exercise-2) |
| [C266](../cards-15.md#card-2) | k logs --previous = THE CRASH SOLVER | [A container is in CrashLoopBackOff. Recover the previous failure and distinguish the cause from the retry delay.](diagnosis.md#exercise-3) |
| [C267](../cards-15.md#card-3) | k get endpoints = THE SERVICE TRUTH | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C268](../cards-15.md#card-4) | kubectl auth can-i = THE RBAC WEAPON | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C269](../cards-15.md#card-5) | kubectl explain = THE YAML LIFE SAVER | [Find the exact path and allowed fields for a container readiness probe in a Deployment.](workflow.md#exercise-9) |
| [C270](../cards-15.md#card-6) | k get pods --show-labels | [Repair the shop Service selector when its app value is shpo and the Pods use shop.](services.md#exercise-2) |
| [C271](../cards-15.md#card-7) | nslookup = THE DNS TEST | [Resolve shop from a different namespace and distinguish a typo from a DNS outage.](services.md#exercise-7) |
| [C272](../cards-15.md#card-8) | wget = THE CONNECTIVITY TEST | [Separate a timeout from a DNS failure using a real client.](services.md#exercise-6) |
| [C273](../cards-15.md#card-9) | k exec = THE INSIDE VIEW | [Inspect the current directory and user in one container without opening a shell.](workflow.md#exercise-17) |
| [C274](../cards-15.md#card-10) | k get events | [Find recent events for one Pod without unrelated namespace noise.](diagnosis.md#exercise-2) |
| [C275](../cards-15.md#card-11) | k top | [Find the extra CPU requested by a sidecar and compare it with actual usage.](scheduling.md#exercise-6) |
| [C276](../cards-15.md#card-12) | k rollout status | [Upgrade frontend to nginx:1.27, check the rollout, then restore its previous template.](pod-design.md#exercise-6) |
| [C277](../cards-15.md#card-13) | k rollout undo | [Upgrade frontend to nginx:1.27, check the rollout, then restore its previous template.](pod-design.md#exercise-6) |
| [C278](../cards-15.md#card-14) | k get pvc | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C279](../cards-15.md#card-15) | k describe pvc | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C280](../cards-15.md#card-16) | k get svc | [Expose deployment shop on 8080 while nginx listens on 80. Trace the packet.](services.md#exercise-3) |
| [C281](../cards-15.md#card-17) | k get ingress | [The Ingress has no address. Check whether a controller handles it.](networking.md#exercise-5) |
| [C282](../cards-15.md#card-18) | k describe quota | [A namespace rejects new workloads because its quota is exhausted. Quantify the shortfall.](scheduling.md#exercise-8) |
| [C283](../cards-15.md#card-19) | THE UNIVERSAL CKAD TOOLKIT | [Inventory the current namespace and find objects omitted by get all.](workflow.md#exercise-13) |
| [C284](../cards-15.md#card-20) | THE BIGGEST CKAD REALIZATION | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C285](../cards-16.md#card-1) | WRONG NAMESPACE | [A resource seems to be missing. Confirm the cluster and namespace before recreating it.](workflow.md#exercise-4) |
| [C286](../cards-16.md#card-2) | LABEL TYPO | [Repair the shop Service selector when its app value is shpo and the Pods use shop.](services.md#exercise-2) |
| [C287](../cards-16.md#card-3) | WRONG targetPort | [Expose deployment shop on 8080 while nginx listens on 80. Trace the packet.](services.md#exercise-3) |
| [C288](../cards-16.md#card-4) | WRONG CONTAINER NAME | [A two-container Pod is 1/2 Ready. Identify and inspect the failing container.](containers.md#exercise-6) |
| [C289](../cards-16.md#card-5) | WRONG CONFIGMAP/SECRET KEY | [A required Secret key is missing or the projected file is empty. Locate the mismatch.](configuration.md#exercise-8) |
| [C290](../cards-16.md#card-6) | WRONG PATH IN PROBE | [A probe reports a 404 or refusal. Test the configured path and port.](probes.md#exercise-6) |
| [C291](../cards-16.md#card-7) | WRONG PORT IN PROBE | [A probe reports a 404 or refusal. Test the configured path and port.](probes.md#exercise-6) |
| [C292](../cards-16.md#card-8) | FORGETTING --previous | [A container is in CrashLoopBackOff. Recover the previous failure and distinguish the cause from the retry delay.](diagnosis.md#exercise-3) |
| [C293](../cards-16.md#card-9) | WRONG VOLUME NAME | [A claim is Bound but the expected path is empty. Inspect the mount chain.](storage.md#exercise-6) |
| [C294](../cards-16.md#card-10) | WRONG MOUNT PATH | [A claim is Bound but the expected path is empty. Inspect the mount chain.](storage.md#exercise-6) |
| [C295](../cards-16.md#card-11) | WRONG RBAC SUBJECT | [Access is denied despite a RoleBinding. Match the effective subject to the grant.](rbac.md#exercise-3) |
| [C296](../cards-16.md#card-12) | FORGETTING RESOURCE REQUESTS | [Set CPU and memory requests and limits. Determine why a lightly used node still rejects the Pod.](scheduling.md#exercise-5) |
| [C297](../cards-16.md#card-13) | MISSING DNS IN NETWORKPOLICY | [Restore DNS for an egress-isolated client without allowing all destinations.](networking.md#exercise-11) |
| [C298](../cards-16.md#card-14) | WRONG INGRESS HOST | [An HTTP request by IP returns 404. Test the intended virtual host.](networking.md#exercise-2) |
| [C299](../cards-16.md#card-15) | WRONG IMAGE TAG | [Distinguish a missing image tag from a crashing application and repair the Deployment.](diagnosis.md#exercise-9) |
| [C300](../cards-16.md#card-16) | FORGETTING READINESS | [A Pod is Running but receives no Service traffic. Prove whether readiness is the cause.](probes.md#exercise-1) |
| [C301](../cards-16.md#card-17) | WRONG SELECTOR IN DEPLOYMENT | [Validate the relationship between Deployment selectors and Pod template labels.](pod-design.md#exercise-5) |
| [C302](../cards-16.md#card-18) | FORGETTING initialDelaySeconds | [A healthy but slow application restarts during peaks. Which probe timing fields should change?](probes.md#exercise-7) |
| [C303](../cards-16.md#card-19) | WAITING TOO LONG TO DEBUG | [Two tasks remain. One is blocked and one is familiar. What do you do?](workflow.md#exercise-2) |
| [C304](../cards-16.md#card-20) | THE BIGGEST CKAD TRUTH | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C305](../cards-17.md#card-1) | NEVER TYPE LONG COMMANDS TWICE | [Set up a Bash alias and reusable dry-run flags. Generate a Pod without creating it.](workflow.md#exercise-6) |
| [C306](../cards-17.md#card-2) | TAB COMPLETION IS A SUPERPOWER | [Enable Bash completion for kubectl and its alias.](workflow.md#exercise-7) |
| [C307](../cards-17.md#card-3) | COPY RESOURCE NAMES FROM QUESTION | [Turn “create web in dev, two replicas on port 80” into a verification checklist.](workflow.md#exercise-3) |
| [C308](../cards-17.md#card-4) | USE IMPERATIVE COMMANDS FIRST | [Choose between an imperative command and a saved manifest.](workflow.md#exercise-12) |
| [C309](../cards-17.md#card-5) | GENERATE YAML — DON’T START EMPTY | [Generate a two-replica Deployment manifest, validate it and apply it.](workflow.md#exercise-8) |
| [C310](../cards-17.md#card-6) | EDIT ONLY WHAT MATTERS | [Change just the replica count of an existing Deployment interactively.](workflow.md#exercise-11) |
| [C311](../cards-17.md#card-7) | USE kubectl explain INSTEAD OF MEMORY | [Find the exact path and allowed fields for a container readiness probe in a Deployment.](workflow.md#exercise-9) |
| [C312](../cards-17.md#card-8) | USE SHORT DEBUG LOOPS | [Triage an unfamiliar application failure before editing anything.](diagnosis.md#exercise-1) |
| [C313](../cards-17.md#card-9) | ALWAYS CHECK EVENTS EARLY | [Find recent events for one Pod without unrelated namespace noise.](diagnosis.md#exercise-2) |
| [C314](../cards-17.md#card-10) | USE k get endpoints CONSTANTLY | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C315](../cards-17.md#card-11) | DEBUG INSIDE THE POD | [Inspect the current directory and user in one container without opening a shell.](workflow.md#exercise-17) |
| [C316](../cards-17.md#card-12) | USE TEMP DEBUG PODS | [Launch a temporary client to test a cluster-local address.](workflow.md#exercise-18) |
| [C317](../cards-17.md#card-13) | TEST CRONJOBS IMMEDIATELY | [Test the pulse template immediately without waiting for its schedule.](jobs.md#exercise-5) |
| [C318](../cards-17.md#card-14) | VERIFY AFTER EVERY TASK | [Prove a change fixed the requested behavior before moving on.](workflow.md#exercise-19) |
| [C319](../cards-17.md#card-15) | STOP OVER-DEBUGGING | [Two tasks remain. One is blocked and one is familiar. What do you do?](workflow.md#exercise-2) |
| [C320](../cards-17.md#card-16) | MOVE ON AGGRESSIVELY | [Two tasks remain. One is blocked and one is familiar. What do you do?](workflow.md#exercise-2) |
| [C321](../cards-17.md#card-17) | USE MENTAL PATTERN MATCHING | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C322](../cards-17.md#card-18) | MINIMIZE CONTEXT SWITCHING | [Keep two practice tasks in different namespaces from affecting each other.](workflow.md#exercise-5) |
| [C323](../cards-17.md#card-19) | THE “5-MINUTE RECOVERY” TRICK | [Two tasks remain. One is blocked and one is familiar. What do you do?](workflow.md#exercise-2) |
| [C324](../cards-17.md#card-20) | THE REAL CKAD EXAM SECRET | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C325](../cards-18.md#card-1) | POD = Pending | [A Pod remains Pending. Decide whether it is unscheduled or waiting after placement.](scheduling.md#exercise-1) |
| [C326](../cards-18.md#card-2) | POD = CrashLoopBackOff | [A container is in CrashLoopBackOff. Recover the previous failure and distinguish the cause from the retry delay.](diagnosis.md#exercise-3) |
| [C327](../cards-18.md#card-3) | POD = Running BUT SERVICE FAILS | [A Pod is Running but receives no Service traffic. Prove whether readiness is the cause.](probes.md#exercise-1) |
| [C328](../cards-18.md#card-4) | SERVICE EXISTS BUT NO TRAFFIC | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C329](../cards-18.md#card-5) | CONNECTION REFUSED | [DNS works but the client gets connection refused. Compare the Pod and Service paths.](services.md#exercise-5) |
| [C330](../cards-18.md#card-6) | TIMEOUT | [Separate a timeout from a DNS failure using a real client.](services.md#exercise-6) |
| [C331](../cards-18.md#card-7) | FORBIDDEN | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C332](../cards-18.md#card-8) | IMAGEPULLBACKOFF | [Distinguish a missing image tag from a crashing application and repair the Deployment.](diagnosis.md#exercise-9) |
| [C333](../cards-18.md#card-9) | OOMKILLED | [Prove a container was OOMKilled before changing its memory limit.](scheduling.md#exercise-7) |
| [C334](../cards-18.md#card-10) | PROBE FAILED | [A probe reports a 404 or refusal. Test the configured path and port.](probes.md#exercise-6) |
| [C335](../cards-18.md#card-11) | NO ENDPOINTS | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C336](../cards-18.md#card-12) | DNS FAILS | [Resolve shop from a different namespace and distinguish a typo from a DNS outage.](services.md#exercise-7) |
| [C337](../cards-18.md#card-13) | PVC = Pending | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C338](../cards-18.md#card-14) | INIT:0/1 | [A Pod is stuck at Init:0/1. Check a setup container waiting for a dependency.](containers.md#exercise-3) |
| [C339](../cards-18.md#card-15) | INGRESS = 404 | [An HTTP request by IP returns 404. Test the intended virtual host.](networking.md#exercise-2) |
| [C340](../cards-18.md#card-16) | INGRESS = 502/503 | [Investigate 502 or 503 responses with a matching rule.](networking.md#exercise-3) |
| [C341](../cards-18.md#card-17) | NETWORKPOLICY NOT WORKING | [A client is allowed by the server’s ingress rule yet cannot connect. Explain why.](networking.md#exercise-7) |
| [C342](../cards-18.md#card-18) | HPA NOT SCALING | [Configure CPU autoscaling between two and five replicas and investigate unknown utilization.](scheduling.md#exercise-11) |
| [C343](../cards-18.md#card-19) | MULTI-CONTAINER POD CONFUSION | [A two-container Pod is 1/2 Ready. Identify and inspect the failing container.](containers.md#exercise-6) |
| [C344](../cards-18.md#card-20) | THE BIGGEST CKAD REALIZATION | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C345](../cards-19.md#card-1) | THE “RUNNING POD” TRAP | [A Pod is Running but receives no Service traffic. Prove whether readiness is the cause.](probes.md#exercise-1) |
| [C346](../cards-19.md#card-2) | THE “SERVICE EXISTS” TRAP | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C347](../cards-19.md#card-3) | THE “INGRESS IS BROKEN” TRAP | [Trace an Ingress rule from hostname to the serving process.](networking.md#exercise-1) |
| [C348](../cards-19.md#card-4) | THE “YAML LOOKS GOOD” TRAP | [A YAML file parses but the API rejects a misplaced field. Locate the error.](workflow.md#exercise-10) |
| [C349](../cards-19.md#card-5) | THE “NO LOGS” TRAP | [A failed Pod has no current logs. Was the application ever started?](diagnosis.md#exercise-4) |
| [C350](../cards-19.md#card-6) | THE “PORT CONFUSION” TRAP | [Expose deployment shop on 8080 while nginx listens on 80. Trace the packet.](services.md#exercise-3) |
| [C351](../cards-19.md#card-7) | THE “LABEL MISMATCH” TRAP | [Repair the shop Service selector when its app value is shpo and the Pods use shop.](services.md#exercise-2) |
| [C352](../cards-19.md#card-8) | THE “DNS VS NETWORK” TRAP | [Separate a timeout from a DNS failure using a real client.](services.md#exercise-6) |
| [C353](../cards-19.md#card-9) | THE “FORBIDDEN” TRAP | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C354](../cards-19.md#card-10) | THE “PROBE KILLS HEALTHY APP” TRAP | [A healthy but slow application restarts during peaks. Which probe timing fields should change?](probes.md#exercise-7) |
| [C355](../cards-19.md#card-11) | THE “MULTI-CONTAINER CONFUSION” TRAP | [A two-container Pod is 1/2 Ready. Identify and inspect the failing container.](containers.md#exercise-6) |
| [C356](../cards-19.md#card-12) | THE “PVC BLOCKS EVERYTHING” TRAP | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C357](../cards-19.md#card-13) | THE “NETWORKPOLICY BLOCKS DNS” TRAP | [Restore DNS for an egress-isolated client without allowing all destinations.](networking.md#exercise-11) |
| [C358](../cards-19.md#card-14) | THE “HPA DOES NOTHING” TRAP | [Configure CPU autoscaling between two and five replicas and investigate unknown utilization.](scheduling.md#exercise-11) |
| [C359](../cards-19.md#card-15) | THE “WRONG CONTEXT” TRAP | [A resource seems to be missing. Confirm the cluster and namespace before recreating it.](workflow.md#exercise-4) |
| [C360](../cards-19.md#card-16) | THE “WAITING TOO LONG” TRAP | [Two tasks remain. One is blocked and one is familiar. What do you do?](workflow.md#exercise-2) |
| [C361](../cards-19.md#card-17) | THE “TOO MUCH YAML” TRAP | [Change just the replica count of an existing Deployment interactively.](workflow.md#exercise-11) |
| [C362](../cards-19.md#card-18) | THE “MEMORIZATION” TRAP | [Find the exact path and allowed fields for a container readiness probe in a Deployment.](workflow.md#exercise-9) |
| [C363](../cards-19.md#card-19) | THE “RANDOM DEBUGGING” TRAP | [Triage an unfamiliar application failure before editing anything.](diagnosis.md#exercise-1) |
| [C364](../cards-19.md#card-20) | THE BIGGEST HIDDEN CKAD SECRET | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C365](../cards-20.md#card-1) | THE “ENV VARIABLE” PATTERN | [Expose ConfigMap key MODE as APP_MODE and set a separate literal LOG_LEVEL.](configuration.md#exercise-2) |
| [C366](../cards-20.md#card-2) | THE “envFrom” PATTERN | [Import all environment-compatible keys from settings with a prefix.](configuration.md#exercise-3) |
| [C367](../cards-20.md#card-3) | THE “CONFIGMAP VOLUME” PATTERN | [Mount a ConfigMap as files. Where does app.conf appear?](configuration.md#exercise-9) |
| [C368](../cards-20.md#card-4) | THE “SECRET VOLUME” PATTERN | [Mount the demo Secret read-only at /etc/demo.](configuration.md#exercise-10) |
| [C369](../cards-20.md#card-5) | THE “READINESS PROBE” PATTERN | [Configure HTTP readiness for an app listening on 8080.](probes.md#exercise-3) |
| [C370](../cards-20.md#card-6) | THE “LIVENESS PROBE” PATTERN | [Restart a wedged process after three consecutive failed health checks.](probes.md#exercise-4) |
| [C371](../cards-20.md#card-7) | THE “RESOURCE LIMITS” PATTERN | [Set CPU and memory requests and limits. Determine why a lightly used node still rejects the Pod.](scheduling.md#exercise-5) |
| [C372](../cards-20.md#card-8) | THE “SECURITYCONTEXT” PATTERN | [Run all containers as UID 1000 and override just one container’s group.](security.md#exercise-1) |
| [C373](../cards-20.md#card-9) | THE “CAPABILITIES DROP” PATTERN | [Remove unnecessary Linux capabilities and prevent privilege escalation. Which exception might a low-port listener need?](security.md#exercise-5) |
| [C374](../cards-20.md#card-10) | THE “PVC MOUNT” PATTERN | [Mount claim data at /data in a test workload.](storage.md#exercise-3) |
| [C375](../cards-20.md#card-11) | THE “INITCONTAINER” PATTERN | [Seed an emptyDir before nginx starts and serve the generated page.](containers.md#exercise-2) |
| [C376](../cards-20.md#card-12) | THE “MULTI-CONTAINER POD” PATTERN | [Choose an init container, a continuously running helper or separate Pods for three tasks.](containers.md#exercise-1) |
| [C377](../cards-20.md#card-13) | THE “NODESELECTOR” PATTERN | [Choose a node with disk=ssd and diagnose an unmatched selector.](scheduling.md#exercise-2) |
| [C378](../cards-20.md#card-14) | THE “TOLERATIONS” PATTERN | [Allow a Pod onto a node tainted dedicated=apps:NoSchedule.](scheduling.md#exercise-3) |
| [C379](../cards-20.md#card-15) | THE “NETWORKPOLICY” PATTERN | [Allow only app=api Pods from namespace frontend to reach app=db on TCP 5432.](networking.md#exercise-10) |
| [C380](../cards-20.md#card-16) | THE “SERVICE SELECTOR” PATTERN | [Repair the shop Service selector when its app value is shpo and the Pods use shop.](services.md#exercise-2) |
| [C381](../cards-20.md#card-17) | THE “INGRESS RULE” PATTERN | [Route /store and its children to shop without matching /storefront.](networking.md#exercise-4) |
| [C382](../cards-20.md#card-18) | THE “HPA” PATTERN | [Configure CPU autoscaling between two and five replicas and investigate unknown utilization.](scheduling.md#exercise-11) |
| [C383](../cards-20.md#card-19) | THE “ROLE/RBAC” PATTERN | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C384](../cards-20.md#card-20) | THE BIGGEST YAML CKAD SECRET | [A YAML file parses but the API rejects a misplaced field. Locate the error.](workflow.md#exercise-10) |
| [C385](../cards-21.md#card-1) | UNIVERSAL POD DEBUG FLOW | [Triage an unfamiliar application failure before editing anything.](diagnosis.md#exercise-1) |
| [C386](../cards-21.md#card-2) | SERVICE DEBUG FLOW | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C387](../cards-21.md#card-3) | NETWORK DEBUG FLOW | [Separate a timeout from a DNS failure using a real client.](services.md#exercise-6) |
| [C388](../cards-21.md#card-4) | RBAC DEBUG FLOW | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C389](../cards-21.md#card-5) | PVC DEBUG FLOW | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C390](../cards-21.md#card-6) | PROBE DEBUG FLOW | [A probe reports a 404 or refusal. Test the configured path and port.](probes.md#exercise-6) |
| [C391](../cards-21.md#card-7) | INGRESS DEBUG FLOW | [Trace an Ingress rule from hostname to the serving process.](networking.md#exercise-1) |
| [C392](../cards-21.md#card-8) | NETWORKPOLICY DEBUG FLOW | [A client is allowed by the server’s ingress rule yet cannot connect. Explain why.](networking.md#exercise-7) |
| [C393](../cards-21.md#card-9) | MULTI-CONTAINER DEBUG FLOW | [A two-container Pod is 1/2 Ready. Identify and inspect the failing container.](containers.md#exercise-6) |
| [C394](../cards-21.md#card-10) | INITCONTAINER DEBUG FLOW | [A Pod is stuck at Init:0/1. Check a setup container waiting for a dependency.](containers.md#exercise-3) |
| [C395](../cards-21.md#card-11) | IMAGEPULL DEBUG FLOW | [Distinguish a missing image tag from a crashing application and repair the Deployment.](diagnosis.md#exercise-9) |
| [C396](../cards-21.md#card-12) | OOM DEBUG FLOW | [Prove a container was OOMKilled before changing its memory limit.](scheduling.md#exercise-7) |
| [C397](../cards-21.md#card-13) | HPA DEBUG FLOW | [Configure CPU autoscaling between two and five replicas and investigate unknown utilization.](scheduling.md#exercise-11) |
| [C398](../cards-21.md#card-14) | DEPLOYMENT DEBUG FLOW | [A Deployment has no healthy Pods. Find where reconciliation stopped.](pod-design.md#exercise-4) |
| [C399](../cards-21.md#card-15) | CRONJOB DEBUG FLOW | [Manual runs work but scheduled Jobs are missing. Find the scheduler constraint.](jobs.md#exercise-6) |
| [C400](../cards-21.md#card-16) | CONFIGMAP/SECRET DEBUG FLOW | [A required Secret key is missing or the projected file is empty. Locate the mismatch.](configuration.md#exercise-8) |
| [C401](../cards-21.md#card-17) | NODE/SCHEDULING DEBUG FLOW | [A Pod remains Pending. Decide whether it is unscheduled or waiting after placement.](scheduling.md#exercise-1) |
| [C402](../cards-21.md#card-18) | THE “DESCRIBE FIRST” STRATEGY | [Find recent events for one Pod without unrelated namespace noise.](diagnosis.md#exercise-2) |
| [C403](../cards-21.md#card-19) | THE “VERIFY IMMEDIATELY” STRATEGY | [Prove a change fixed the requested behavior before moving on.](workflow.md#exercise-19) |
| [C404](../cards-21.md#card-20) | THE BIGGEST CKAD TROUBLESHOOTING SECRET | [Triage an unfamiliar application failure before editing anything.](diagnosis.md#exercise-1) |
| [C405](../cards-22.md#card-1) | READING TOO MUCH YAML | [Change just the replica count of an existing Deployment interactively.](workflow.md#exercise-11) |
| [C406](../cards-22.md#card-2) | WRITING YAML FROM SCRATCH | [Generate a two-replica Deployment manifest, validate it and apply it.](workflow.md#exercise-8) |
| [C407](../cards-22.md#card-3) | RANDOM DEBUGGING | [Triage an unfamiliar application failure before editing anything.](diagnosis.md#exercise-1) |
| [C408](../cards-22.md#card-4) | IGNORING EVENTS | [Find recent events for one Pod without unrelated namespace noise.](diagnosis.md#exercise-2) |
| [C409](../cards-22.md#card-5) | DEBUGGING WITHOUT --previous | [A container is in CrashLoopBackOff. Recover the previous failure and distinguish the cause from the retry delay.](diagnosis.md#exercise-3) |
| [C410](../cards-22.md#card-6) | TRUSTING “RUNNING” | [A Pod is Running but receives no Service traffic. Prove whether readiness is the cause.](probes.md#exercise-1) |
| [C411](../cards-22.md#card-7) | FORGETTING ENDPOINTS | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C412](../cards-22.md#card-8) | OVER-DEBUGGING OBVIOUS ISSUES | [Two tasks remain. One is blocked and one is familiar. What do you do?](workflow.md#exercise-2) |
| [C413](../cards-22.md#card-9) | WAITING TOO LONG ON ONE QUESTION | [Two tasks remain. One is blocked and one is familiar. What do you do?](workflow.md#exercise-2) |
| [C414](../cards-22.md#card-10) | NOT VERIFYING AFTER FIXES | [Prove a change fixed the requested behavior before moving on.](workflow.md#exercise-19) |
| [C415](../cards-22.md#card-11) | MANUAL TYPING EVERYWHERE | [Set up a Bash alias and reusable dry-run flags. Generate a Pod without creating it.](workflow.md#exercise-6) |
| [C416](../cards-22.md#card-12) | NOT USING IMPERATIVE COMMANDS | [Choose between an imperative command and a saved manifest.](workflow.md#exercise-12) |
| [C417](../cards-22.md#card-13) | MEMORIZING EVERYTHING | [Find the exact path and allowed fields for a container readiness probe in a Deployment.](workflow.md#exercise-9) |
| [C418](../cards-22.md#card-14) | JUMPING BETWEEN CONTEXTS MENTALLY | [A resource seems to be missing. Confirm the cluster and namespace before recreating it.](workflow.md#exercise-4) |
| [C419](../cards-22.md#card-15) | PANIC DEBUGGING | [Triage an unfamiliar application failure before editing anything.](diagnosis.md#exercise-1) |
| [C420](../cards-22.md#card-16) | CHANGING TOO MANY VARIABLES | [Change just the replica count of an existing Deployment interactively.](workflow.md#exercise-11) |
| [C421](../cards-22.md#card-17) | NOT TESTING INSIDE THE POD | [Inspect the current directory and user in one container without opening a shell.](workflow.md#exercise-17) |
| [C422](../cards-22.md#card-18) | NOT USING TEMP DEBUG PODS | [Launch a temporary client to test a cluster-local address.](workflow.md#exercise-18) |
| [C423](../cards-22.md#card-19) | FORGETTING THE EXAM IS PATTERN-BASED | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C424](../cards-22.md#card-20) | THE BIGGEST CKAD TIME SECRET | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C425](../cards-23.md#card-1) | SEE POD STATUS FAST | [Inventory the current namespace and find objects omitted by get all.](workflow.md#exercise-13) |
| [C426](../cards-23.md#card-2) | SEE MORE DETAILS FAST | [Inventory the current namespace and find objects omitted by get all.](workflow.md#exercise-13) |
| [C427](../cards-23.md#card-3) | SEE LABELS FAST | [Repair the shop Service selector when its app value is shpo and the Pods use shop.](services.md#exercise-2) |
| [C428](../cards-23.md#card-4) | DESCRIBE EVERYTHING | [Find recent events for one Pod without unrelated namespace noise.](diagnosis.md#exercise-2) |
| [C429](../cards-23.md#card-5) | LOGS FIRST | [A failed Pod has no current logs. Was the application ever started?](diagnosis.md#exercise-4) |
| [C430](../cards-23.md#card-6) | CHECK ENDPOINTS AUTOMATICALLY | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C431](../cards-23.md#card-7) | EXEC INTO POD AUTOMATICALLY | [Inspect the current directory and user in one container without opening a shell.](workflow.md#exercise-17) |
| [C432](../cards-23.md#card-8) | TEST DNS AUTOMATICALLY | [Resolve shop from a different namespace and distinguish a typo from a DNS outage.](services.md#exercise-7) |
| [C433](../cards-23.md#card-9) | TEST CONNECTIVITY AUTOMATICALLY | [Separate a timeout from a DNS failure using a real client.](services.md#exercise-6) |
| [C434](../cards-23.md#card-10) | VERIFY RBAC AUTOMATICALLY | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C435](../cards-23.md#card-11) | GENERATE YAML AUTOMATICALLY | [Generate a two-replica Deployment manifest, validate it and apply it.](workflow.md#exercise-8) |
| [C436](../cards-23.md#card-12) | USE kubectl explain AUTOMATICALLY | [Find the exact path and allowed fields for a container readiness probe in a Deployment.](workflow.md#exercise-9) |
| [C437](../cards-23.md#card-13) | CHECK EVENTS AUTOMATICALLY | [Find recent events for one Pod without unrelated namespace noise.](diagnosis.md#exercise-2) |
| [C438](../cards-23.md#card-14) | CHECK PVC FAST | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C439](../cards-23.md#card-15) | CHECK DEPLOYMENT FAST | [A Deployment has no healthy Pods. Find where reconciliation stopped.](pod-design.md#exercise-4) |
| [C440](../cards-23.md#card-16) | TEST CRONJOBS FAST | [Test the pulse template immediately without waiting for its schedule.](jobs.md#exercise-5) |
| [C441](../cards-23.md#card-17) | CREATE DEBUG POD FAST | [Launch a temporary client to test a cluster-local address.](workflow.md#exercise-18) |
| [C442](../cards-23.md#card-18) | SWITCH CONTEXT FAST | [A resource seems to be missing. Confirm the cluster and namespace before recreating it.](workflow.md#exercise-4) |
| [C443](../cards-23.md#card-19) | VERIFY AFTER EVERY TASK | [Prove a change fixed the requested behavior before moving on.](workflow.md#exercise-19) |
| [C444](../cards-23.md#card-20) | THE BIGGEST CKAD COMMAND SECRET | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C445](../cards-24.md#card-1) | THE GRADER DOES NOT CARE ABOUT BEAUTIFUL YAML | [Turn “create web in dev, two replicas on port 80” into a verification checklist.](workflow.md#exercise-3) |
| [C446](../cards-24.md#card-2) | THE GRADER CHECKS RESOURCE EXISTENCE | [Turn “create web in dev, two replicas on port 80” into a verification checklist.](workflow.md#exercise-3) |
| [C447](../cards-24.md#card-3) | THE GRADER CHECKS NAMES EXACTLY | [Turn “create web in dev, two replicas on port 80” into a verification checklist.](workflow.md#exercise-3) |
| [C448](../cards-24.md#card-4) | THE GRADER CHECKS NAMESPACE | [A resource seems to be missing. Confirm the cluster and namespace before recreating it.](workflow.md#exercise-4) |
| [C449](../cards-24.md#card-5) | THE GRADER CHECKS FUNCTIONALITY | [Turn “create web in dev, two replicas on port 80” into a verification checklist.](workflow.md#exercise-3) |
| [C450](../cards-24.md#card-6) | THE GRADER CHECKS LABEL MATCHING | [Repair the shop Service selector when its app value is shpo and the Pods use shop.](services.md#exercise-2) |
| [C451](../cards-24.md#card-7) | THE GRADER CHECKS PORT CONNECTIVITY | [Expose deployment shop on 8080 while nginx listens on 80. Trace the packet.](services.md#exercise-3) |
| [C452](../cards-24.md#card-8) | THE GRADER CHECKS PROBES | [A probe reports a 404 or refusal. Test the configured path and port.](probes.md#exercise-6) |
| [C453](../cards-24.md#card-9) | THE GRADER CHECKS RBAC FUNCTIONALLY | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C454](../cards-24.md#card-10) | THE GRADER CHECKS NETWORKPOLICY BEHAVIOR | [Allow only app=api Pods from namespace frontend to reach app=db on TCP 5432.](networking.md#exercise-10) |
| [C455](../cards-24.md#card-11) | THE GRADER CHECKS PVC BINDING | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C456](../cards-24.md#card-12) | THE GRADER CHECKS CONTAINER IMAGE | [Distinguish a missing image tag from a crashing application and repair the Deployment.](diagnosis.md#exercise-9) |
| [C457](../cards-24.md#card-13) | THE GRADER CHECKS ENV VARIABLES | [An expected environment variable is absent. Check the actual key, source and container.](configuration.md#exercise-4) |
| [C458](../cards-24.md#card-14) | THE GRADER CHECKS MOUNTED FILES | [A claim is Bound but the expected path is empty. Inspect the mount chain.](storage.md#exercise-6) |
| [C459](../cards-24.md#card-15) | THE GRADER CHECKS ROLLING UPDATES | [Upgrade frontend to nginx:1.27, check the rollout, then restore its previous template.](pod-design.md#exercise-6) |
| [C460](../cards-24.md#card-16) | THE GRADER CHECKS MULTI-CONTAINER FUNCTIONALITY | [A two-container Pod is 1/2 Ready. Identify and inspect the failing container.](containers.md#exercise-6) |
| [C461](../cards-24.md#card-17) | THE GRADER CHECKS DNS/NETWORKING | [Separate a timeout from a DNS failure using a real client.](services.md#exercise-6) |
| [C462](../cards-24.md#card-18) | THE GRADER CHECKS WHAT QUESTION ASKED | [Turn “create web in dev, two replicas on port 80” into a verification checklist.](workflow.md#exercise-3) |
| [C463](../cards-24.md#card-19) | THE GRADER REWARDS VERIFICATION | [Prove a change fixed the requested behavior before moving on.](workflow.md#exercise-19) |
| [C464](../cards-24.md#card-20) | THE BIGGEST CKAD GRADING SECRET | [Turn “create web in dev, two replicas on port 80” into a verification checklist.](workflow.md#exercise-3) |
| [C465](../cards-25.md#card-1) | “FIX THE BROKEN SERVICE” | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C466](../cards-25.md#card-2) | “FIX CRASHLOOPBACKOFF” | [A container is in CrashLoopBackOff. Recover the previous failure and distinguish the cause from the retry delay.](diagnosis.md#exercise-3) |
| [C467](../cards-25.md#card-3) | “CREATE CONFIGMAP + CONSUME IT” | [Create a ConfigMap with one literal and one file. Check the generated keys.](configuration.md#exercise-1) |
| [C468](../cards-25.md#card-4) | “CREATE SECRET + CONSUME IT” | [Create a Secret from a local test file and confirm the key exists without printing its value.](configuration.md#exercise-6) |
| [C469](../cards-25.md#card-5) | “FIX READINESS PROBE” | [Configure HTTP readiness for an app listening on 8080.](probes.md#exercise-3) |
| [C470](../cards-25.md#card-6) | “FIX LIVENESS PROBE” | [Restart a wedged process after three consecutive failed health checks.](probes.md#exercise-4) |
| [C471](../cards-25.md#card-7) | “CREATE NETWORKPOLICY” | [Allow only app=api Pods from namespace frontend to reach app=db on TCP 5432.](networking.md#exercise-10) |
| [C472](../cards-25.md#card-8) | “FIX INGRESS” | [Trace an Ingress rule from hostname to the serving process.](networking.md#exercise-1) |
| [C473](../cards-25.md#card-9) | “FIX RBAC” | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C474](../cards-25.md#card-10) | “FIX PVC PENDING” | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C475](../cards-25.md#card-11) | “CREATE MULTI-CONTAINER POD” | [A two-container Pod is 1/2 Ready. Identify and inspect the failing container.](containers.md#exercise-6) |
| [C476](../cards-25.md#card-12) | “CREATE INITCONTAINER” | [Seed an emptyDir before nginx starts and serve the generated page.](containers.md#exercise-2) |
| [C477](../cards-25.md#card-13) | “FIX IMAGEPULLBACKOFF” | [Distinguish a missing image tag from a crashing application and repair the Deployment.](diagnosis.md#exercise-9) |
| [C478](../cards-25.md#card-14) | “CREATE SERVICEACCOUNT + RBAC” | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C479](../cards-25.md#card-15) | “FIX HPA” | [Configure CPU autoscaling between two and five replicas and investigate unknown utilization.](scheduling.md#exercise-11) |
| [C480](../cards-25.md#card-16) | “ROLLING UPDATE + ROLLBACK” | [Upgrade frontend to nginx:1.27, check the rollout, then restore its previous template.](pod-design.md#exercise-6) |
| [C481](../cards-25.md#card-17) | “DEBUG DNS” | [Resolve shop from a different namespace and distinguish a typo from a DNS outage.](services.md#exercise-7) |
| [C482](../cards-25.md#card-18) | “FIX PENDING POD” | [A Pod remains Pending. Decide whether it is unscheduled or waiting after placement.](scheduling.md#exercise-1) |
| [C483](../cards-25.md#card-19) | “GENERATE YAML FAST” | [Generate a two-replica Deployment manifest, validate it and apply it.](workflow.md#exercise-8) |
| [C484](../cards-25.md#card-20) | THE BIGGEST REAL CKAD SECRET | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C485](../cards-26.md#card-1) | SERVICE SELECTOR DOES NOT MATCH POD LABELS | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C486](../cards-26.md#card-2) | WRONG targetPort | [Expose deployment shop on 8080 while nginx listens on 80. Trace the packet.](services.md#exercise-3) |
| [C487](../cards-26.md#card-3) | POD RUNNING BUT NOT READY | [A Pod is Running but receives no Service traffic. Prove whether readiness is the cause.](probes.md#exercise-1) |
| [C488](../cards-26.md#card-4) | FORGETTING --previous | [A container is in CrashLoopBackOff. Recover the previous failure and distinguish the cause from the retry delay.](diagnosis.md#exercise-3) |
| [C489](../cards-26.md#card-5) | WRONG NAMESPACE | [A resource seems to be missing. Confirm the cluster and namespace before recreating it.](workflow.md#exercise-4) |
| [C490](../cards-26.md#card-6) | FORGETTING TO VERIFY | [Prove a change fixed the requested behavior before moving on.](workflow.md#exercise-19) |
| [C491](../cards-26.md#card-7) | USING WRONG CONTAINER LOGS | [A two-container Pod is 1/2 Ready. Identify and inspect the failing container.](containers.md#exercise-6) |
| [C492](../cards-26.md#card-8) | NETWORKPOLICY LABEL MISMATCH | [Which Pods does a policy select, and which Pods are allowed peers?](networking.md#exercise-8) |
| [C493](../cards-26.md#card-9) | FORGETTING DNS IN NETWORKPOLICY | [Restore DNS for an egress-isolated client without allowing all destinations.](networking.md#exercise-11) |
| [C494](../cards-26.md#card-10) | PVC EXISTS BUT NEVER BINDS | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C495](../cards-26.md#card-11) | WRONG IMAGE TAG | [Distinguish a missing image tag from a crashing application and repair the Deployment.](diagnosis.md#exercise-9) |
| [C496](../cards-26.md#card-12) | BAD YAML INDENTATION | [A YAML file parses but the API rejects a misplaced field. Locate the error.](workflow.md#exercise-10) |
| [C497](../cards-26.md#card-13) | READINESS/LIVENESS CONFUSION | [Choose probes for dependency outages, a deadlock and a slow boot.](probes.md#exercise-2) |
| [C498](../cards-26.md#card-14) | MOUNT PATH TYPO | [A claim is Bound but the expected path is empty. Inspect the mount chain.](storage.md#exercise-6) |
| [C499](../cards-26.md#card-15) | WRONG SECRET/CONFIGMAP KEY | [A required Secret key is missing or the projected file is empty. Locate the mismatch.](configuration.md#exercise-8) |
| [C500](../cards-26.md#card-16) | NODESELECTOR WITH NO MATCHING NODE | [Choose a node with disk=ssd and diagnose an unmatched selector.](scheduling.md#exercise-2) |
| [C501](../cards-26.md#card-17) | RBAC BOUND TO WRONG SUBJECT | [Access is denied despite a RoleBinding. Match the effective subject to the grant.](rbac.md#exercise-3) |
| [C502](../cards-26.md#card-18) | FORGETTING HOST HEADER IN INGRESS TESTS | [An HTTP request by IP returns 404. Test the intended virtual host.](networking.md#exercise-2) |
| [C503](../cards-26.md#card-19) | PANIC EDITING | [Change just the replica count of an existing Deployment interactively.](workflow.md#exercise-11) |
| [C504](../cards-26.md#card-20) | THE BIGGEST CKAD TRAP SECRET | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C505](../cards-27.md#card-1) | NEVER HOLD TOO MANY THINGS IN MEMORY | [Turn “create web in dev, two replicas on port 80” into a verification checklist.](workflow.md#exercise-3) |
| [C506](../cards-27.md#card-2) | COPY-PASTE EVERYTHING IMPORTANT | [Turn “create web in dev, two replicas on port 80” into a verification checklist.](workflow.md#exercise-3) |
| [C507](../cards-27.md#card-3) | USE A FIXED DEBUGGING ORDER | [Triage an unfamiliar application failure before editing anything.](diagnosis.md#exercise-1) |
| [C508](../cards-27.md#card-4) | KEEP COMMAND PATTERNS IDENTICAL | [Set up a Bash alias and reusable dry-run flags. Generate a Pod without creating it.](workflow.md#exercise-6) |
| [C509](../cards-27.md#card-5) | REDUCE DECISION FATIGUE | [Keep two practice tasks in different namespaces from affecting each other.](workflow.md#exercise-5) |
| [C510](../cards-27.md#card-6) | USE VISUAL PATTERNS | [Triage an unfamiliar application failure before editing anything.](diagnosis.md#exercise-1) |
| [C511](../cards-27.md#card-7) | NEVER OVER-READ THE QUESTION | [Turn “create web in dev, two replicas on port 80” into a verification checklist.](workflow.md#exercise-3) |
| [C512](../cards-27.md#card-8) | VERIFY CONSTANTLY | [Prove a change fixed the requested behavior before moving on.](workflow.md#exercise-19) |
| [C513](../cards-27.md#card-9) | AVOID “PERFECTION MODE” | [Two tasks remain. One is blocked and one is familiar. What do you do?](workflow.md#exercise-2) |
| [C514](../cards-27.md#card-10) | USE IMPERATIVE COMMANDS AGGRESSIVELY | [Choose between an imperative command and a saved manifest.](workflow.md#exercise-12) |
| [C515](../cards-27.md#card-11) | LIMIT CONTEXT SWITCHING | [Keep two practice tasks in different namespaces from affecting each other.](workflow.md#exercise-5) |
| [C516](../cards-27.md#card-12) | USE MINI-WINS | [Two tasks remain. One is blocked and one is familiar. What do you do?](workflow.md#exercise-2) |
| [C517](../cards-27.md#card-13) | DO NOT PANIC ON HARD QUESTIONS | [Two tasks remain. One is blocked and one is familiar. What do you do?](workflow.md#exercise-2) |
| [C518](../cards-27.md#card-14) | KEEP TERMINAL OUTPUT CLEAN | [Inventory the current namespace and find objects omitted by get all.](workflow.md#exercise-13) |
| [C519](../cards-27.md#card-15) | USE SHORT COMMANDS | [Set up a Bash alias and reusable dry-run flags. Generate a Pod without creating it.](workflow.md#exercise-6) |
| [C520](../cards-27.md#card-16) | TRUST REPETITION | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C521](../cards-27.md#card-17) | USE “CHECKPOINT THINKING” | [Turn “create web in dev, two replicas on port 80” into a verification checklist.](workflow.md#exercise-3) |
| [C522](../cards-27.md#card-18) | NEVER DEBUG BLINDLY | [Triage an unfamiliar application failure before editing anything.](diagnosis.md#exercise-1) |
| [C523](../cards-27.md#card-19) | THINK IN “SYMPTOM → ROOT CAUSE” | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C524](../cards-27.md#card-20) | THE BIGGEST ADHD CKAD SECRET | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C525](../cards-28.md#card-1) | kubectl explain | [Find the exact path and allowed fields for a container readiness probe in a Deployment.](workflow.md#exercise-9) |
| [C526](../cards-28.md#card-2) | RECURSIVE EXPLAIN | [Find the exact path and allowed fields for a container readiness probe in a Deployment.](workflow.md#exercise-9) |
| [C527](../cards-28.md#card-3) | JSONPATH = MASSIVE SPEED BOOST | [Print Pod names, IPs and nodes, then extract just one IP for a script.](workflow.md#exercise-14) |
| [C528](../cards-28.md#card-4) | WATCH MODE | [Watch a Pod transition from Pending to Running and detect restarts.](diagnosis.md#exercise-8) |
| [C529](../cards-28.md#card-5) | CUSTOM COLUMNS | [Print Pod names, IPs and nodes, then extract just one IP for a script.](workflow.md#exercise-14) |
| [C530](../cards-28.md#card-6) | SORTING OUTPUT | [List only Pending production Pods, oldest first.](workflow.md#exercise-15) |
| [C531](../cards-28.md#card-7) | LABEL FILTERING | [List only Pending production Pods, oldest first.](workflow.md#exercise-15) |
| [C532](../cards-28.md#card-8) | FIELD SELECTORS | [List only Pending production Pods, oldest first.](workflow.md#exercise-15) |
| [C533](../cards-28.md#card-9) | DRY RUN YAML GENERATION | [Generate a two-replica Deployment manifest, validate it and apply it.](workflow.md#exercise-8) |
| [C534](../cards-28.md#card-10) | INLINE EDITING WITH kubectl edit | [Change just the replica count of an existing Deployment interactively.](workflow.md#exercise-11) |
| [C535](../cards-28.md#card-11) | FAST SCALING | [Create frontend with two replicas, then scale it to four.](pod-design.md#exercise-3) |
| [C536](../cards-28.md#card-12) | FAST IMAGE UPDATE | [Upgrade frontend to nginx:1.27, check the rollout, then restore its previous template.](pod-design.md#exercise-6) |
| [C537](../cards-28.md#card-13) | PORT FORWARDING | [Test a Service from your laptop without changing its type.](services.md#exercise-9) |
| [C538](../cards-28.md#card-14) | TEMP DEBUG PODS | [Launch a temporary client to test a cluster-local address.](workflow.md#exercise-18) |
| [C539](../cards-28.md#card-15) | COPYING FILES | [Copy a configuration file from the app container for inspection.](workflow.md#exercise-16) |
| [C540](../cards-28.md#card-16) | EXECUTION SHORTCUTS | [Inspect the current directory and user in one container without opening a shell.](workflow.md#exercise-17) |
| [C541](../cards-28.md#card-17) | ALL RESOURCES VIEW | [Inventory the current namespace and find objects omitted by get all.](workflow.md#exercise-13) |
| [C542](../cards-28.md#card-18) | EVENTS TIMELINE | [Find recent events for one Pod without unrelated namespace noise.](diagnosis.md#exercise-2) |
| [C543](../cards-28.md#card-19) | ROLLOUT COMMANDS | [Upgrade frontend to nginx:1.27, check the rollout, then restore its previous template.](pod-design.md#exercise-6) |
| [C544](../cards-28.md#card-20) | THE BIGGEST KUBECTL SECRET | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C545](../cards-29.md#card-1) | BASIC CONTAINER PATTERN | [Create nginx1, nginx2 and nginx3 with app=v1 and verify the selection.](pod-design.md#exercise-1) |
| [C546](../cards-29.md#card-2) | PORT EXPOSURE PATTERN | [Expose deployment shop on 8080 while nginx listens on 80. Trace the packet.](services.md#exercise-3) |
| [C547](../cards-29.md#card-3) | ENV VARIABLE PATTERN | [Expose ConfigMap key MODE as APP_MODE and set a separate literal LOG_LEVEL.](configuration.md#exercise-2) |
| [C548](../cards-29.md#card-4) | CONFIGMAP ENV PATTERN | [Expose ConfigMap key MODE as APP_MODE and set a separate literal LOG_LEVEL.](configuration.md#exercise-2) |
| [C549](../cards-29.md#card-5) | SECRET ENV PATTERN | [Inject only key from the demo Secret into an environment variable.](configuration.md#exercise-7) |
| [C550](../cards-29.md#card-6) | envFrom PATTERN | [Import all environment-compatible keys from settings with a prefix.](configuration.md#exercise-3) |
| [C551](../cards-29.md#card-7) | CONFIGMAP VOLUME PATTERN | [Mount a ConfigMap as files. Where does app.conf appear?](configuration.md#exercise-9) |
| [C552](../cards-29.md#card-8) | SECRET VOLUME PATTERN | [Mount the demo Secret read-only at /etc/demo.](configuration.md#exercise-10) |
| [C553](../cards-29.md#card-9) | EMPTYDIR PATTERN | [Predict what happens to scratch data across container restart, Pod replacement and StatefulSet recreation.](storage.md#exercise-1) |
| [C554](../cards-29.md#card-10) | PVC MOUNT PATTERN | [Mount claim data at /data in a test workload.](storage.md#exercise-3) |
| [C555](../cards-29.md#card-11) | READINESS PROBE PATTERN | [Configure HTTP readiness for an app listening on 8080.](probes.md#exercise-3) |
| [C556](../cards-29.md#card-12) | LIVENESS PROBE PATTERN | [Restart a wedged process after three consecutive failed health checks.](probes.md#exercise-4) |
| [C557](../cards-29.md#card-13) | RESOURCE REQUESTS/LIMITS PATTERN | [Set CPU and memory requests and limits. Determine why a lightly used node still rejects the Pod.](scheduling.md#exercise-5) |
| [C558](../cards-29.md#card-14) | SECURITYCONTEXT PATTERN | [Run all containers as UID 1000 and override just one container’s group.](security.md#exercise-1) |
| [C559](../cards-29.md#card-15) | CAPABILITIES DROP PATTERN | [Remove unnecessary Linux capabilities and prevent privilege escalation. Which exception might a low-port listener need?](security.md#exercise-5) |
| [C560](../cards-29.md#card-16) | INITCONTAINER PATTERN | [Seed an emptyDir before nginx starts and serve the generated page.](containers.md#exercise-2) |
| [C561](../cards-29.md#card-17) | SIDECAR PATTERN | [Add a continuously running log reader to an existing Pod template.](containers.md#exercise-4) |
| [C562](../cards-29.md#card-18) | NODESELECTOR PATTERN | [Choose a node with disk=ssd and diagnose an unmatched selector.](scheduling.md#exercise-2) |
| [C563](../cards-29.md#card-19) | TOLERATION PATTERN | [Allow a Pod onto a node tainted dedicated=apps:NoSchedule.](scheduling.md#exercise-3) |
| [C564](../cards-29.md#card-20) | THE BIGGEST YAML RECOGNITION SECRET | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C565](../cards-30.md#card-1) | DEPLOYMENT = DESIRED STATE ENGINE | [A Deployment has no healthy Pods. Find where reconciliation stopped.](pod-design.md#exercise-4) |
| [C566](../cards-30.md#card-2) | REPLICASET RELATIONSHIP | [A Deployment has no healthy Pods. Find where reconciliation stopped.](pod-design.md#exercise-4) |
| [C567](../cards-30.md#card-3) | FAST DEPLOYMENT CREATION | [Create frontend with two replicas, then scale it to four.](pod-design.md#exercise-3) |
| [C568](../cards-30.md#card-4) | FAST SCALING | [Create frontend with two replicas, then scale it to four.](pod-design.md#exercise-3) |
| [C569](../cards-30.md#card-5) | FAST IMAGE UPDATE | [Upgrade frontend to nginx:1.27, check the rollout, then restore its previous template.](pod-design.md#exercise-6) |
| [C570](../cards-30.md#card-6) | ROLLOUT STATUS | [Upgrade frontend to nginx:1.27, check the rollout, then restore its previous template.](pod-design.md#exercise-6) |
| [C571](../cards-30.md#card-7) | ROLLBACK COMMAND | [Upgrade frontend to nginx:1.27, check the rollout, then restore its previous template.](pod-design.md#exercise-6) |
| [C572](../cards-30.md#card-8) | ROLLOUT HISTORY | [Upgrade frontend to nginx:1.27, check the rollout, then restore its previous template.](pod-design.md#exercise-6) |
| [C573](../cards-30.md#card-9) | SPECIFIC REVISION ROLLBACK | [Restore revision 2 from the retained rollout history.](pod-design.md#exercise-7) |
| [C574](../cards-30.md#card-10) | ROLLING UPDATE STRATEGY | [Allow one extra replica during rollout and require all desired replicas to stay available.](pod-design.md#exercise-8) |
| [C575](../cards-30.md#card-11) | READINESS PROBES CONTROL ROLLOUTS | [Allow one extra replica during rollout and require all desired replicas to stay available.](pod-design.md#exercise-8) |
| [C576](../cards-30.md#card-12) | DEPLOYMENT DEBUG FLOW | [A Deployment has no healthy Pods. Find where reconciliation stopped.](pod-design.md#exercise-4) |
| [C577](../cards-30.md#card-13) | IMAGEPULLBACKOFF DURING ROLLOUT | [Distinguish a missing image tag from a crashing application and repair the Deployment.](diagnosis.md#exercise-9) |
| [C578](../cards-30.md#card-14) | CRASHLOOPBACKOFF DURING ROLLOUT | [Old replicas serve traffic while a new revision crashes. Find the failing version.](pod-design.md#exercise-9) |
| [C579](../cards-30.md#card-15) | ZERO-DOWNTIME SECRET | [Allow one extra replica during rollout and require all desired replicas to stay available.](pod-design.md#exercise-8) |
| [C580](../cards-30.md#card-16) | kubectl rollout pause | [Batch an image update and environment change into one rollout.](pod-design.md#exercise-10) |
| [C581](../cards-30.md#card-17) | WATCHING PODS LIVE | [Watch a Pod transition from Pending to Running and detect restarts.](diagnosis.md#exercise-8) |
| [C582](../cards-30.md#card-18) | DEPLOYMENT LABELS ARE CRITICAL | [Validate the relationship between Deployment selectors and Pod template labels.](pod-design.md#exercise-5) |
| [C583](../cards-30.md#card-19) | FASTEST SAFE ROLLOUT FLOW | [Upgrade frontend to nginx:1.27, check the rollout, then restore its previous template.](pod-design.md#exercise-6) |
| [C584](../cards-30.md#card-20) | THE BIGGEST DEPLOYMENT SECRET | [A Deployment has no healthy Pods. Find where reconciliation stopped.](pod-design.md#exercise-4) |
| [C585](../cards-32.md#card-1) | EMPTYDIR = TEMPORARY STORAGE | [Predict what happens to scratch data across container restart, Pod replacement and StatefulSet recreation.](storage.md#exercise-1) |
| [C586](../cards-32.md#card-2) | EMPTYDIR USE CASES | [Predict what happens to scratch data across container restart, Pod replacement and StatefulSet recreation.](storage.md#exercise-1) |
| [C587](../cards-32.md#card-3) | PVC = PERSISTENT STORAGE | [Request a 1 GiB volume and wait for provisioning.](storage.md#exercise-2) |
| [C588](../cards-32.md#card-4) | PVC MOUNT PATTERN | [Mount claim data at /data in a test workload.](storage.md#exercise-3) |
| [C589](../cards-32.md#card-5) | PVC DEBUG FLOW | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C590](../cards-32.md#card-6) | PVC STATUS MEANINGS | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C591](../cards-32.md#card-7) | STORAGECLASS ISSUES | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C592](../cards-32.md#card-8) | ACCESS MODES | [Select an access mode for one node, several writing nodes or exactly one Pod.](storage.md#exercise-5) |
| [C593](../cards-32.md#card-9) | VOLUMEMOUNTS + VOLUMES MUST MATCH | [A claim is Bound but the expected path is empty. Inspect the mount chain.](storage.md#exercise-6) |
| [C594](../cards-32.md#card-10) | CONFIGMAP VOLUME PATTERN | [Mount a ConfigMap as files. Where does app.conf appear?](configuration.md#exercise-9) |
| [C595](../cards-32.md#card-11) | SECRET VOLUME PATTERN | [Mount the demo Secret read-only at /etc/demo.](configuration.md#exercise-10) |
| [C596](../cards-32.md#card-12) | READONLY SECRET MOUNTS | [Mount the demo Secret read-only at /etc/demo.](configuration.md#exercise-10) |
| [C597](../cards-32.md#card-13) | INITCONTAINER + SHARED VOLUME | [Seed an emptyDir before nginx starts and serve the generated page.](containers.md#exercise-2) |
| [C598](../cards-32.md#card-14) | SIDECAR + SHARED VOLUME | [Add a continuously running log reader to an existing Pod template.](containers.md#exercise-4) |
| [C599](../cards-32.md#card-15) | HOSTPATH VOLUMES | [Why does a hostPath file disappear when the Pod moves to another node?](storage.md#exercise-7) |
| [C600](../cards-32.md#card-16) | SUBPATH TRAP | [Mount just app.conf without hiding the application’s existing directory.](storage.md#exercise-8) |
| [C601](../cards-32.md#card-17) | FILE PERMISSIONS ISSUES | [Diagnose permission denied on a mounted directory without switching to root.](security.md#exercise-2) |
| [C602](../cards-32.md#card-18) | STORAGE DEBUGGING INSIDE POD | [A claim is Bound but the expected path is empty. Inspect the mount chain.](storage.md#exercise-6) |
| [C603](../cards-32.md#card-19) | THE FASTEST STORAGE TROUBLESHOOTING MINDSET | [A claim is Bound but the expected path is empty. Inspect the mount chain.](storage.md#exercise-6) |
| [C604](../cards-32.md#card-20) | THE BIGGEST STORAGE SECRET | [Predict what happens to scratch data across container restart, Pod replacement and StatefulSet recreation.](storage.md#exercise-1) |
| [C605](../cards-33.md#card-1) | READINESS PROBE = TRAFFIC CONTROL | [A Pod is Running but receives no Service traffic. Prove whether readiness is the cause.](probes.md#exercise-1) |
| [C606](../cards-33.md#card-2) | LIVENESS PROBE = RESTART CONTROL | [Restart a wedged process after three consecutive failed health checks.](probes.md#exercise-4) |
| [C607](../cards-33.md#card-3) | STARTUP PROBE = SLOW APP PROTECTION | [Allow roughly two minutes for startup without weakening steady-state liveness.](probes.md#exercise-5) |
| [C608](../cards-33.md#card-4) | READINESS PROBE PATTERN | [Configure HTTP readiness for an app listening on 8080.](probes.md#exercise-3) |
| [C609](../cards-33.md#card-5) | LIVENESS PROBE PATTERN | [Restart a wedged process after three consecutive failed health checks.](probes.md#exercise-4) |
| [C610](../cards-33.md#card-6) | PROBE DEBUG FLOW | [A probe reports a 404 or refusal. Test the configured path and port.](probes.md#exercise-6) |
| [C611](../cards-33.md#card-7) | THE BIGGEST READINESS LESSON | [A Pod is Running but receives no Service traffic. Prove whether readiness is the cause.](probes.md#exercise-1) |
| [C612](../cards-33.md#card-8) | READINESS + ENDPOINTS CONNECTION | [A Pod is Running but receives no Service traffic. Prove whether readiness is the cause.](probes.md#exercise-1) |
| [C613](../cards-33.md#card-9) | COMMON PROBE TYPES | [Test readiness using the presence of a file inside the container.](probes.md#exercise-8) |
| [C614](../cards-33.md#card-10) | EXEC PROBE PATTERN | [Test readiness using the presence of a file inside the container.](probes.md#exercise-8) |
| [C615](../cards-33.md#card-11) | TCP PROBE PATTERN | [Check whether a non-HTTP server accepts TCP connections.](probes.md#exercise-9) |
| [C616](../cards-33.md#card-12) | INITIAL DELAY SECONDS | [A healthy but slow application restarts during peaks. Which probe timing fields should change?](probes.md#exercise-7) |
| [C617](../cards-33.md#card-13) | PERIOD SECONDS | [A healthy but slow application restarts during peaks. Which probe timing fields should change?](probes.md#exercise-7) |
| [C618](../cards-33.md#card-14) | TIMEOUT SECONDS | [A healthy but slow application restarts during peaks. Which probe timing fields should change?](probes.md#exercise-7) |
| [C619](../cards-33.md#card-15) | FAILURE THRESHOLD | [A healthy but slow application restarts during peaks. Which probe timing fields should change?](probes.md#exercise-7) |
| [C620](../cards-33.md#card-16) | MANUAL PROBE TESTING | [A probe reports a 404 or refusal. Test the configured path and port.](probes.md#exercise-6) |
| [C621](../cards-33.md#card-17) | PROBE DEBUGGING INSIDE CONTAINER | [A probe reports a 404 or refusal. Test the configured path and port.](probes.md#exercise-6) |
| [C622](../cards-33.md#card-18) | LIVENESS CAN CREATE CRASHLOOPBACKOFF | [A healthy but slow application restarts during peaks. Which probe timing fields should change?](probes.md#exercise-7) |
| [C623](../cards-33.md#card-19) | READINESS CAN CREATE “INVISIBLE FAILURE” | [A Pod is Running but receives no Service traffic. Prove whether readiness is the cause.](probes.md#exercise-1) |
| [C624](../cards-33.md#card-20) | THE BIGGEST PROBE SECRET | [Choose probes for dependency outages, a deadlock and a slow boot.](probes.md#exercise-2) |
| [C625](../cards-34.md#card-1) | SERVICEACCOUNT = IDENTITY | [Create an identity for a workload and check the identity it actually uses.](rbac.md#exercise-1) |
| [C626](../cards-34.md#card-2) | RBAC = AUTHORIZATION | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C627](../cards-34.md#card-3) | ROLE VS CLUSTERROLE | [Reuse one ClusterRole in two namespaces without granting cluster-wide access.](rbac.md#exercise-4) |
| [C628](../cards-34.md#card-4) | ROLEBINDING VS CLUSTERROLEBINDING | [Reuse one ClusterRole in two namespaces without granting cluster-wide access.](rbac.md#exercise-4) |
| [C629](../cards-34.md#card-5) | THE MOST IMPORTANT RBAC COMMAND | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C630](../cards-34.md#card-6) | ROLE PATTERN | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C631](../cards-34.md#card-7) | ROLEBINDING PATTERN | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C632](../cards-34.md#card-8) | THE BIGGEST RBAC TRAP | [Access is denied despite a RoleBinding. Match the effective subject to the grant.](rbac.md#exercise-3) |
| [C633](../cards-34.md#card-9) | SERVICEACCOUNT IN POD SPEC | [Create an identity for a workload and check the identity it actually uses.](rbac.md#exercise-1) |
| [C634](../cards-34.md#card-10) | RBAC DEBUG FLOW | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C635](../cards-34.md#card-11) | COMMON VERBS | [Write a rule to watch Deployments and compare it with a rule for Pods.](rbac.md#exercise-5) |
| [C636](../cards-34.md#card-12) | API GROUP CONFUSION | [Write a rule to watch Deployments and compare it with a rule for Pods.](rbac.md#exercise-5) |
| [C637](../cards-34.md#card-13) | SECRET ACCESS QUESTIONS | [Limit a workload to reading a single named Secret without list or watch.](rbac.md#exercise-6) |
| [C638](../cards-34.md#card-14) | CLUSTERROLE REUSE | [Reuse one ClusterRole in two namespaces without granting cluster-wide access.](rbac.md#exercise-4) |
| [C639](../cards-34.md#card-15) | TOKEN INSIDE POD | [Check for a projected service account token without revealing it. Disable automatic mounting for an app that does not need the API.](rbac.md#exercise-7) |
| [C640](../cards-34.md#card-16) | CHECK WHICH SA POD USES | [Create an identity for a workload and check the identity it actually uses.](rbac.md#exercise-1) |
| [C641](../cards-34.md#card-17) | FORBIDDEN ERRORS | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C642](../cards-34.md#card-18) | LEAST PRIVILEGE PRINCIPLE | [Limit a workload to reading a single named Secret without list or watch.](rbac.md#exercise-6) |
| [C643](../cards-34.md#card-19) | FASTEST RBAC MINDSET | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C644](../cards-34.md#card-20) | THE BIGGEST RBAC SECRET | [Grant a reader permission to get and list Pods in dev. Prove it cannot delete them.](rbac.md#exercise-2) |
| [C645](../cards-36.md#card-1) | MULTI-CONTAINER POD = SHARED LIFECYCLE | [Choose an init container, a continuously running helper or separate Pods for three tasks.](containers.md#exercise-1) |
| [C646](../cards-36.md#card-2) | INITCONTAINER VS SIDECAR | [Choose an init container, a continuously running helper or separate Pods for three tasks.](containers.md#exercise-1) |
| [C647](../cards-36.md#card-3) | INITCONTAINER FLOW | [Seed an emptyDir before nginx starts and serve the generated page.](containers.md#exercise-2) |
| [C648](../cards-36.md#card-4) | INITCONTAINER PATTERN | [Seed an emptyDir before nginx starts and serve the generated page.](containers.md#exercise-2) |
| [C649](../cards-36.md#card-5) | INITCONTAINER FAILURE BEHAVIOR | [A Pod is stuck at Init:0/1. Check a setup container waiting for a dependency.](containers.md#exercise-3) |
| [C650](../cards-36.md#card-6) | INITCONTAINER DEBUG FLOW | [A Pod is stuck at Init:0/1. Check a setup container waiting for a dependency.](containers.md#exercise-3) |
| [C651](../cards-36.md#card-7) | SIDECAR CONCEPT | [Add a continuously running log reader to an existing Pod template.](containers.md#exercise-4) |
| [C652](../cards-36.md#card-8) | SIDECAR PATTERN | [Add a continuously running log reader to an existing Pod template.](containers.md#exercise-4) |
| [C653](../cards-36.md#card-9) | SHARED EMPTYDIR PATTERN | [A sidecar cannot see a file written by the app. Prove that the mounts share storage.](containers.md#exercise-5) |
| [C654](../cards-36.md#card-10) | SIDECAR LOGGING FLOW | [Add a continuously running log reader to an existing Pod template.](containers.md#exercise-4) |
| [C655](../cards-36.md#card-11) | CONTAINER COMMUNICATION VIA LOCALHOST | [How can a helper reach an HTTP server in the same Pod without a Service?](containers.md#exercise-7) |
| [C656](../cards-36.md#card-12) | MULTI-CONTAINER DEBUG FLOW | [A two-container Pod is 1/2 Ready. Identify and inspect the failing container.](containers.md#exercise-6) |
| [C657](../cards-36.md#card-13) | -c FLAG IS CRITICAL | [A two-container Pod is 1/2 Ready. Identify and inspect the failing container.](containers.md#exercise-6) |
| [C658](../cards-36.md#card-14) | SHARED VOLUME DEBUGGING | [A sidecar cannot see a file written by the app. Prove that the mounts share storage.](containers.md#exercise-5) |
| [C659](../cards-36.md#card-15) | INITCONTAINER WAITING PATTERN | [A Pod is stuck at Init:0/1. Check a setup container waiting for a dependency.](containers.md#exercise-3) |
| [C660](../cards-36.md#card-16) | SIDECAR RESOURCE PROBLEMS | [Find the extra CPU requested by a sidecar and compare it with actual usage.](scheduling.md#exercise-6) |
| [C661](../cards-36.md#card-17) | MULTI-CONTAINER READINESS ISSUES | [A two-container Pod is 1/2 Ready. Identify and inspect the failing container.](containers.md#exercise-6) |
| [C662](../cards-36.md#card-18) | FASTEST MULTI-CONTAINER TROUBLESHOOTING MINDSET | [A two-container Pod is 1/2 Ready. Identify and inspect the failing container.](containers.md#exercise-6) |
| [C663](../cards-36.md#card-19) | MOST COMMON MULTI-CONTAINER EXAM TRAPS | [A two-container Pod is 1/2 Ready. Identify and inspect the failing container.](containers.md#exercise-6) |
| [C664](../cards-36.md#card-20) | THE BIGGEST MULTI-CONTAINER SECRET | [Choose an init container, a continuously running helper or separate Pods for three tasks.](containers.md#exercise-1) |
| [C665](../cards-37.md#card-1) | IMPERATIVE COMMANDS SAVE THE EXAM | [Choose between an imperative command and a saved manifest.](workflow.md#exercise-12) |
| [C666](../cards-37.md#card-2) | THE MOST IMPORTANT CKAD VARIABLE | [Set up a Bash alias and reusable dry-run flags. Generate a Pod without creating it.](workflow.md#exercise-6) |
| [C667](../cards-37.md#card-3) | THE k ALIAS | [Set up a Bash alias and reusable dry-run flags. Generate a Pod without creating it.](workflow.md#exercise-6) |
| [C668](../cards-37.md#card-4) | FAST YAML GENERATION FLOW | [Generate a two-replica Deployment manifest, validate it and apply it.](workflow.md#exercise-8) |
| [C669](../cards-37.md#card-5) | kubectl explain IS A SUPERPOWER | [Find the exact path and allowed fields for a container readiness probe in a Deployment.](workflow.md#exercise-9) |
| [C670](../cards-37.md#card-6) | --recursive TRICK | [Find the exact path and allowed fields for a container readiness probe in a Deployment.](workflow.md#exercise-9) |
| [C671](../cards-37.md#card-7) | TAB COMPLETION SAVES HUGE TIME | [Enable Bash completion for kubectl and its alias.](workflow.md#exercise-7) |
| [C672](../cards-37.md#card-8) | COPY/PASTE RESOURCE NAMES | [Enable Bash completion for kubectl and its alias.](workflow.md#exercise-7) |
| [C673](../cards-37.md#card-9) | ALWAYS VERIFY IMMEDIATELY | [Prove a change fixed the requested behavior before moving on.](workflow.md#exercise-19) |
| [C674](../cards-37.md#card-10) | THE 8-MINUTE RULE | [Two tasks remain. One is blocked and one is familiar. What do you do?](workflow.md#exercise-2) |
| [C675](../cards-37.md#card-11) | describe IS YOUR BEST FRIEND | [Find recent events for one Pod without unrelated namespace noise.](diagnosis.md#exercise-2) |
| [C676](../cards-37.md#card-12) | EVENTS SOLVE MOST PROBLEMS | [Find recent events for one Pod without unrelated namespace noise.](diagnosis.md#exercise-2) |
| [C677](../cards-37.md#card-13) | --previous SAVES CRASHLOOPS | [A container is in CrashLoopBackOff. Recover the previous failure and distinguish the cause from the retry delay.](diagnosis.md#exercise-3) |
| [C678](../cards-37.md#card-14) | FAST DEBUG POD | [Launch a temporary client to test a cluster-local address.](workflow.md#exercise-18) |
| [C679](../cards-37.md#card-15) | ENDPOINTS REVEAL SERVICE TRUTH | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C680](../cards-37.md#card-16) | ALWAYS CHECK LABELS | [Repair the shop Service selector when its app value is shpo and the Pods use shop.](services.md#exercise-2) |
| [C681](../cards-37.md#card-17) | watch MINDSET | [Watch a Pod transition from Pending to Running and detect restarts.](diagnosis.md#exercise-8) |
| [C682](../cards-37.md#card-18) | FASTEST EXAM DEBUG FLOW | [Triage an unfamiliar application failure before editing anything.](diagnosis.md#exercise-1) |
| [C683](../cards-37.md#card-19) | BIGGEST TIME-WASTING MISTAKES | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C684](../cards-37.md#card-20) | THE BIGGEST CKAD SPEED SECRET | [Design a five-minute drill that tests recognition instead of recall.](workflow.md#exercise-1) |
| [C685](../cards-38.md#card-1) | CRASHLOOPBACKOFF MEANS | [A container is in CrashLoopBackOff. Recover the previous failure and distinguish the cause from the retry delay.](diagnosis.md#exercise-3) |
| [C686](../cards-38.md#card-2) | THE MOST IMPORTANT COMMAND | [A container is in CrashLoopBackOff. Recover the previous failure and distinguish the cause from the retry delay.](diagnosis.md#exercise-3) |
| [C687](../cards-38.md#card-3) | describe REVEALS ROOT CAUSE | [A container is in CrashLoopBackOff. Recover the previous failure and distinguish the cause from the retry delay.](diagnosis.md#exercise-3) |
| [C688](../cards-38.md#card-4) | MOST COMMON CRASHLOOP CAUSE #1 | [An expected environment variable is absent. Check the actual key, source and container.](configuration.md#exercise-4) |
| [C689](../cards-38.md#card-5) | MOST COMMON CAUSE #2 | [A required Secret key is missing or the projected file is empty. Locate the mismatch.](configuration.md#exercise-8) |
| [C690](../cards-38.md#card-6) | MOST COMMON CAUSE #3 | [A healthy but slow application restarts during peaks. Which probe timing fields should change?](probes.md#exercise-7) |
| [C691](../cards-38.md#card-7) | MOST COMMON CAUSE #4 | [A shell pipeline was passed as one executable name. Repair the container command.](diagnosis.md#exercise-6) |
| [C692](../cards-38.md#card-8) | MOST COMMON CAUSE #5 | [Prove a container was OOMKilled before changing its memory limit.](scheduling.md#exercise-7) |
| [C693](../cards-38.md#card-9) | MOST COMMON CAUSE #6 | [The app exits because its database is unavailable. How do you separate DNS from startup ordering?](diagnosis.md#exercise-7) |
| [C694](../cards-38.md#card-10) | FASTEST CRASHLOOP FLOW | [A container is in CrashLoopBackOff. Recover the previous failure and distinguish the cause from the retry delay.](diagnosis.md#exercise-3) |
| [C695](../cards-38.md#card-11) | EXIT CODES MATTER | [Compare exit codes 0, 1 and 137 in a restarting workload.](diagnosis.md#exercise-5) |
| [C696](../cards-38.md#card-12) | Running DOES NOT MEAN HEALTHY | [A Pod is Running but receives no Service traffic. Prove whether readiness is the cause.](probes.md#exercise-1) |
| [C697](../cards-38.md#card-13) | WATCHING RESTARTS LIVE | [Watch a Pod transition from Pending to Running and detect restarts.](diagnosis.md#exercise-8) |
| [C698](../cards-38.md#card-14) | READINESS VS CRASHLOOPS | [Choose probes for dependency outages, a deadlock and a slow boot.](probes.md#exercise-2) |
| [C699](../cards-38.md#card-15) | INITCONTAINER CRASHES | [A Pod is stuck at Init:0/1. Check a setup container waiting for a dependency.](containers.md#exercise-3) |
| [C700](../cards-38.md#card-16) | IMAGE ERRORS ≠ CRASHLOOPBACKOFF | [Distinguish a missing image tag from a crashing application and repair the Deployment.](diagnosis.md#exercise-9) |
| [C701](../cards-38.md#card-17) | FILESYSTEM/PERMISSION FAILURES | [Diagnose permission denied on a mounted directory without switching to root.](security.md#exercise-2) |
| [C702](../cards-38.md#card-18) | APPLICATION LOGS ARE EVERYTHING | [A failed Pod has no current logs. Was the application ever started?](diagnosis.md#exercise-4) |
| [C703](../cards-38.md#card-19) | BIGGEST CRASHLOOP EXAM TRAPS | [A container is in CrashLoopBackOff. Recover the previous failure and distinguish the cause from the retry delay.](diagnosis.md#exercise-3) |
| [C704](../cards-38.md#card-20) | THE BIGGEST CRASHLOOP SECRET | [A container is in CrashLoopBackOff. Recover the previous failure and distinguish the cause from the retry delay.](diagnosis.md#exercise-3) |
| [C705](../cards-39.md#card-1) | THE MOST IMPORTANT COMMAND | [A Pod remains Pending. Decide whether it is unscheduled or waiting after placement.](scheduling.md#exercise-1) |
| [C706](../cards-39.md#card-2) | MOST COMMON PENDING CAUSE #1 | [Set CPU and memory requests and limits. Determine why a lightly used node still rejects the Pod.](scheduling.md#exercise-5) |
| [C707](../cards-39.md#card-3) | MOST COMMON CAUSE #2 | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C708](../cards-39.md#card-4) | MOST COMMON CAUSE #3 | [Choose a node with disk=ssd and diagnose an unmatched selector.](scheduling.md#exercise-2) |
| [C709](../cards-39.md#card-5) | MOST COMMON CAUSE #4 | [Allow a Pod onto a node tainted dedicated=apps:NoSchedule.](scheduling.md#exercise-3) |
| [C710](../cards-39.md#card-6) | MOST COMMON CAUSE #5 | [A private image returns unauthorized. Wire an existing registry Secret into the Pod.](diagnosis.md#exercise-10) |
| [C711](../cards-39.md#card-7) | MOST COMMON CAUSE #6 | [A claim is Bound but the expected path is empty. Inspect the mount chain.](storage.md#exercise-6) |
| [C712](../cards-39.md#card-8) | RESOURCE REQUESTS DRIVE SCHEDULING | [Set CPU and memory requests and limits. Determine why a lightly used node still rejects the Pod.](scheduling.md#exercise-5) |
| [C713](../cards-39.md#card-9) | FASTEST PENDING DEBUG FLOW | [A Pod remains Pending. Decide whether it is unscheduled or waiting after placement.](scheduling.md#exercise-1) |
| [C714](../cards-39.md#card-10) | ContainerCreating ≠ Pending | [A Pod remains Pending. Decide whether it is unscheduled or waiting after placement.](scheduling.md#exercise-1) |
| [C715](../cards-39.md#card-11) | IMAGEPULLBACKOFF RELATIONSHIP | [Distinguish a missing image tag from a crashing application and repair the Deployment.](diagnosis.md#exercise-9) |
| [C716](../cards-39.md#card-12) | WATCH PENDING PODS LIVE | [Watch a Pod transition from Pending to Running and detect restarts.](diagnosis.md#exercise-8) |
| [C717](../cards-39.md#card-13) | NODE CAPACITY CHECK | [Set CPU and memory requests and limits. Determine why a lightly used node still rejects the Pod.](scheduling.md#exercise-5) |
| [C718](../cards-39.md#card-14) | MULTI-CONTAINER PENDING ISSUES | [Find the extra CPU requested by a sidecar and compare it with actual usage.](scheduling.md#exercise-6) |
| [C719](../cards-39.md#card-15) | AFFINITY/ANTI-AFFINITY PROBLEMS | [A Pod cannot satisfy required anti-affinity. Identify the conflicting placement.](scheduling.md#exercise-4) |
| [C720](../cards-39.md#card-16) | STORAGECLASS ISSUES | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C721](../cards-39.md#card-17) | EVENTS ARE THE REAL ANSWER | [Find recent events for one Pod without unrelated namespace noise.](diagnosis.md#exercise-2) |
| [C722](../cards-39.md#card-18) | FASTEST PENDING TROUBLESHOOTING MINDSET | [A Pod remains Pending. Decide whether it is unscheduled or waiting after placement.](scheduling.md#exercise-1) |
| [C723](../cards-39.md#card-19) | BIGGEST PENDING EXAM TRAPS | [A Pod remains Pending. Decide whether it is unscheduled or waiting after placement.](scheduling.md#exercise-1) |
| [C724](../cards-39.md#card-20) | THE BIGGEST PENDING SECRET | [A Pod remains Pending. Decide whether it is unscheduled or waiting after placement.](scheduling.md#exercise-1) |
| [C725](../cards-40.md#card-1) | IMAGEPULLBACKOFF MEANS | [Distinguish a missing image tag from a crashing application and repair the Deployment.](diagnosis.md#exercise-9) |
| [C726](../cards-40.md#card-2) | THE MOST IMPORTANT COMMAND | [Distinguish a missing image tag from a crashing application and repair the Deployment.](diagnosis.md#exercise-9) |
| [C727](../cards-40.md#card-3) | MOST COMMON CAUSE #1 | [Distinguish a missing image tag from a crashing application and repair the Deployment.](diagnosis.md#exercise-9) |
| [C728](../cards-40.md#card-4) | MOST COMMON CAUSE #2 | [Distinguish a missing image tag from a crashing application and repair the Deployment.](diagnosis.md#exercise-9) |
| [C729](../cards-40.md#card-5) | MOST COMMON CAUSE #3 | [A private image returns unauthorized. Wire an existing registry Secret into the Pod.](diagnosis.md#exercise-10) |
| [C730](../cards-40.md#card-6) | IMAGEPULLSECRET PATTERN | [A private image returns unauthorized. Wire an existing registry Secret into the Pod.](diagnosis.md#exercise-10) |
| [C731](../cards-40.md#card-7) | MOST COMMON CAUSE #4 | [An image pull times out on one node only. Where should you look?](diagnosis.md#exercise-11) |
| [C732](../cards-40.md#card-8) | ErrImagePull VS ImagePullBackOff | [Distinguish a missing image tag from a crashing application and repair the Deployment.](diagnosis.md#exercise-9) |
| [C733](../cards-40.md#card-9) | IMAGEPULLPOLICY CONFUSION | [Choose a pull policy for a versioned image that should reuse a local copy.](diagnosis.md#exercise-12) |
| [C734](../cards-40.md#card-10) | FAST IMAGE DEBUG FLOW | [Distinguish a missing image tag from a crashing application and repair the Deployment.](diagnosis.md#exercise-9) |
| [C735](../cards-40.md#card-11) | VERIFY IMAGE USED BY POD | [Distinguish a missing image tag from a crashing application and repair the Deployment.](diagnosis.md#exercise-9) |
| [C736](../cards-40.md#card-12) | IMAGE ERRORS VS CRASHLOOPS | [Distinguish a missing image tag from a crashing application and repair the Deployment.](diagnosis.md#exercise-9) |
| [C737](../cards-40.md#card-13) | MULTI-CONTAINER IMAGE FAILURES | [Find which image failed when both init and application containers exist.](diagnosis.md#exercise-13) |
| [C738](../cards-40.md#card-14) | INITCONTAINER IMAGE FAILURES | [Find which image failed when both init and application containers exist.](diagnosis.md#exercise-13) |
| [C739](../cards-40.md#card-15) | FASTEST IMAGE TROUBLESHOOTING MINDSET | [Distinguish a missing image tag from a crashing application and repair the Deployment.](diagnosis.md#exercise-9) |
| [C740](../cards-40.md#card-16) | COMMON REGISTRY SECRET MISTAKES | [A private image returns unauthorized. Wire an existing registry Secret into the Pod.](diagnosis.md#exercise-10) |
| [C741](../cards-40.md#card-17) | VERIFY SECRET EXISTS | [A private image returns unauthorized. Wire an existing registry Secret into the Pod.](diagnosis.md#exercise-10) |
| [C742](../cards-40.md#card-18) | EVENTS ARE EVERYTHING | [Distinguish a missing image tag from a crashing application and repair the Deployment.](diagnosis.md#exercise-9) |
| [C743](../cards-40.md#card-19) | BIGGEST IMAGEPULL EXAM TRAPS | [Distinguish a missing image tag from a crashing application and repair the Deployment.](diagnosis.md#exercise-9) |
| [C744](../cards-40.md#card-20) | THE BIGGEST IMAGEPULL SECRET | [Distinguish a missing image tag from a crashing application and repair the Deployment.](diagnosis.md#exercise-9) |
| [C745](../cards-41.md#card-1) | INGRESS = HTTP ROUTER | [Trace an Ingress rule from hostname to the serving process.](networking.md#exercise-1) |
| [C746](../cards-41.md#card-2) | INGRESS DOES NOT TALK TO PODS DIRECTLY | [Trace an Ingress rule from hostname to the serving process.](networking.md#exercise-1) |
| [C747](../cards-41.md#card-3) | THE MOST IMPORTANT INGRESS DEBUG FLOW | [Trace an Ingress rule from hostname to the serving process.](networking.md#exercise-1) |
| [C748](../cards-41.md#card-4) | 404 ERROR MEANS | [An HTTP request by IP returns 404. Test the intended virtual host.](networking.md#exercise-2) |
| [C749](../cards-41.md#card-5) | 502 BAD GATEWAY MEANS | [Investigate 502 or 503 responses with a matching rule.](networking.md#exercise-3) |
| [C750](../cards-41.md#card-6) | 503 SERVICE UNAVAILABLE MEANS | [Investigate 502 or 503 responses with a matching rule.](networking.md#exercise-3) |
| [C751](../cards-41.md#card-7) | HOST-BASED ROUTING | [An HTTP request by IP returns 404. Test the intended virtual host.](networking.md#exercise-2) |
| [C752](../cards-41.md#card-8) | PATH-BASED ROUTING | [Route /store and its children to shop without matching /storefront.](networking.md#exercise-4) |
| [C753](../cards-41.md#card-9) | pathType CONFUSION | [Route /store and its children to shop without matching /storefront.](networking.md#exercise-4) |
| [C754](../cards-41.md#card-10) | INGRESS CLASS ISSUES | [The Ingress has no address. Check whether a controller handles it.](networking.md#exercise-5) |
| [C755](../cards-41.md#card-11) | INGRESS CONTROLLER MUST EXIST | [The Ingress has no address. Check whether a controller handles it.](networking.md#exercise-5) |
| [C756](../cards-41.md#card-12) | EMPTY ENDPOINTS BREAK INGRESS | [Investigate 502 or 503 responses with a matching rule.](networking.md#exercise-3) |
| [C757](../cards-41.md#card-13) | WRONG TARGETPORT BREAKS INGRESS | [Expose deployment shop on 8080 while nginx listens on 80. Trace the packet.](services.md#exercise-3) |
| [C758](../cards-41.md#card-14) | TLS INGRESS QUESTIONS | [Attach a TLS Secret to the shop host.](networking.md#exercise-6) |
| [C759](../cards-41.md#card-15) | TESTING INGRESS INTERNALLY | [An HTTP request by IP returns 404. Test the intended virtual host.](networking.md#exercise-2) |
| [C760](../cards-41.md#card-16) | FASTEST INGRESS TROUBLESHOOTING MINDSET | [Trace an Ingress rule from hostname to the serving process.](networking.md#exercise-1) |
| [C761](../cards-41.md#card-17) | MOST COMMON INGRESS EXAM TRAPS | [Trace an Ingress rule from hostname to the serving process.](networking.md#exercise-1) |
| [C762](../cards-41.md#card-18) | EVENTS HELP MASSIVELY | [The Ingress has no address. Check whether a controller handles it.](networking.md#exercise-5) |
| [C763](../cards-41.md#card-19) | FASTEST INGRESS VERIFICATION FLOW | [An HTTP request by IP returns 404. Test the intended virtual host.](networking.md#exercise-2) |
| [C764](../cards-41.md#card-20) | THE BIGGEST INGRESS SECRET | [Trace an Ingress rule from hostname to the serving process.](networking.md#exercise-1) |
| [C765](../cards-42.md#card-1) | NETWORKPOLICY IS A FIREWALL | [A client is allowed by the server’s ingress rule yet cannot connect. Explain why.](networking.md#exercise-7) |
| [C766](../cards-42.md#card-2) | DEFAULT KUBERNETES NETWORKING | [A client is allowed by the server’s ingress rule yet cannot connect. Explain why.](networking.md#exercise-7) |
| [C767](../cards-42.md#card-3) | THE MOST IMPORTANT NETWORKPOLICY RULE | [Which Pods does a policy select, and which Pods are allowed peers?](networking.md#exercise-8) |
| [C768](../cards-42.md#card-4) | PODSELECTOR IS EVERYTHING | [Which Pods does a policy select, and which Pods are allowed peers?](networking.md#exercise-8) |
| [C769](../cards-42.md#card-5) | INGRESS VS EGRESS | [A client is allowed by the server’s ingress rule yet cannot connect. Explain why.](networking.md#exercise-7) |
| [C770](../cards-42.md#card-6) | DEFAULT DENY PATTERN | [Isolate all Pods for incoming traffic only in a disposable namespace.](networking.md#exercise-9) |
| [C771](../cards-42.md#card-7) | ALLOW FROM SPECIFIC PODS | [Allow only app=api Pods from namespace frontend to reach app=db on TCP 5432.](networking.md#exercise-10) |
| [C772](../cards-42.md#card-8) | NAMESPACESELECTOR CONFUSION | [Allow only app=api Pods from namespace frontend to reach app=db on TCP 5432.](networking.md#exercise-10) |
| [C773](../cards-42.md#card-9) | NETWORKPOLICY DEBUG FLOW | [A client is allowed by the server’s ingress rule yet cannot connect. Explain why.](networking.md#exercise-7) |
| [C774](../cards-42.md#card-10) | TESTING NETWORKPOLICIES | [Prove an allow rule works and a second client remains blocked.](networking.md#exercise-12) |
| [C775](../cards-42.md#card-11) | DNS BREAKAGE IS EXTREMELY COMMON | [Restore DNS for an egress-isolated client without allowing all destinations.](networking.md#exercise-11) |
| [C776](../cards-42.md#card-12) | ALLOW DNS RULE | [Restore DNS for an egress-isolated client without allowing all destinations.](networking.md#exercise-11) |
| [C777](../cards-42.md#card-13) | NETWORKPOLICY REQUIRES CNI SUPPORT | [Prove an allow rule works and a second client remains blocked.](networking.md#exercise-12) |
| [C778](../cards-42.md#card-14) | EMPTY ENDPOINTS ≠ NETWORKPOLICY | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C779](../cards-42.md#card-15) | MULTIPLE POLICIES STACK | [Prove an allow rule works and a second client remains blocked.](networking.md#exercise-12) |
| [C780](../cards-42.md#card-16) | FASTEST NETWORKPOLICY TROUBLESHOOTING MINDSET | [A client is allowed by the server’s ingress rule yet cannot connect. Explain why.](networking.md#exercise-7) |
| [C781](../cards-42.md#card-17) | MOST COMMON NETWORKPOLICY EXAM TRAPS | [A client is allowed by the server’s ingress rule yet cannot connect. Explain why.](networking.md#exercise-7) |
| [C782](../cards-42.md#card-18) | VERIFYING LABELS IS MANDATORY | [Which Pods does a policy select, and which Pods are allowed peers?](networking.md#exercise-8) |
| [C783](../cards-42.md#card-19) | FASTEST NETWORKPOLICY VERIFICATION FLOW | [Prove an allow rule works and a second client remains blocked.](networking.md#exercise-12) |
| [C784](../cards-42.md#card-20) | THE BIGGEST NETWORKPOLICY SECRET | [A client is allowed by the server’s ingress rule yet cannot connect. Explain why.](networking.md#exercise-7) |
| [C785](../cards-43.md#card-1) | JOB = FINITE TASK | [Run a one-time BusyBox Job named report that prints done.](jobs.md#exercise-1) |
| [C786](../cards-43.md#card-2) | CRONJOB = SCHEDULED JOB | [Schedule a date print every five minutes and identify the controller chain.](jobs.md#exercise-4) |
| [C787](../cards-43.md#card-3) | FAST JOB CREATION | [Run a one-time BusyBox Job named report that prints done.](jobs.md#exercise-1) |
| [C788](../cards-43.md#card-4) | FAST CRONJOB CREATION | [Schedule a date print every five minutes and identify the controller chain.](jobs.md#exercise-4) |
| [C789](../cards-43.md#card-5) | THE MOST IMPORTANT JOB CHECK | [Run a one-time BusyBox Job named report that prints done.](jobs.md#exercise-1) |
| [C790](../cards-43.md#card-6) | JOB POD STATUS MATTERS | [Run a one-time BusyBox Job named report that prints done.](jobs.md#exercise-1) |
| [C791](../cards-43.md#card-7) | JOB LOGS ARE CRITICAL | [Run a one-time BusyBox Job named report that prints done.](jobs.md#exercise-1) |
| [C792](../cards-43.md#card-8) | CRONJOB TESTING SECRET | [Test the pulse template immediately without waiting for its schedule.](jobs.md#exercise-5) |
| [C793](../cards-43.md#card-9) | CRON SCHEDULE TRAPS | [Schedule a date print every five minutes and identify the controller chain.](jobs.md#exercise-4) |
| [C794](../cards-43.md#card-10) | JOB FAILURE DEBUG FLOW | [A Job never completes. Separate retries from a process that never exits.](jobs.md#exercise-2) |
| [C795](../cards-43.md#card-11) | BACKOFFLIMIT CONCEPT | [Require three successful completions with at most two concurrent workers and a limited retry budget.](jobs.md#exercise-3) |
| [C796](../cards-43.md#card-12) | PARALLELISM VS COMPLETIONS | [Require three successful completions with at most two concurrent workers and a limited retry budget.](jobs.md#exercise-3) |
| [C797](../cards-43.md#card-13) | CRONJOB CREATES JOBS | [Schedule a date print every five minutes and identify the controller chain.](jobs.md#exercise-4) |
| [C798](../cards-43.md#card-14) | HISTORY LIMITS | [Keep two successes and one failure while pausing future runs.](jobs.md#exercise-7) |
| [C799](../cards-43.md#card-15) | JOBS SHOULD EXIT | [Run a one-time BusyBox Job named report that prints done.](jobs.md#exercise-1) |
| [C800](../cards-43.md#card-16) | IMAGE CHOICE MATTERS | [A Job never completes. Separate retries from a process that never exits.](jobs.md#exercise-2) |
| [C801](../cards-43.md#card-17) | CRASHLOOPS INSIDE JOBS | [A Job never completes. Separate retries from a process that never exits.](jobs.md#exercise-2) |
| [C802](../cards-43.md#card-18) | FASTEST JOB TROUBLESHOOTING MINDSET | [A Job never completes. Separate retries from a process that never exits.](jobs.md#exercise-2) |
| [C803](../cards-43.md#card-19) | MOST COMMON JOB/CRONJOB EXAM TRAPS | [A Job never completes. Separate retries from a process that never exits.](jobs.md#exercise-2) |
| [C804](../cards-43.md#card-20) | THE BIGGEST JOB SECRET | [Run a one-time BusyBox Job named report that prints done.](jobs.md#exercise-1) |
| [C805](../cards-44.md#card-1) | HELM = KUBERNETES PACKAGE MANAGER | [Install a local chart as release demo in dev and locate it across namespaces.](packaging.md#exercise-1) |
| [C806](../cards-44.md#card-2) | CHART = TEMPLATE PACKAGE | [Install a local chart as release demo in dev and locate it across namespaces.](packaging.md#exercise-1) |
| [C807](../cards-44.md#card-3) | RELEASE = INSTALLED CHART | [Install a local chart as release demo in dev and locate it across namespaces.](packaging.md#exercise-1) |
| [C808](../cards-44.md#card-4) | THE MOST IMPORTANT HELM COMMAND | [Install a local chart as release demo in dev and locate it across namespaces.](packaging.md#exercise-1) |
| [C809](../cards-44.md#card-5) | FAST HELM INSTALL | [Install a local chart as release demo in dev and locate it across namespaces.](packaging.md#exercise-1) |
| [C810](../cards-44.md#card-6) | VERIFY HELM RESOURCES | [Helm reports deployed but the app is unavailable. Find the failing layer.](packaging.md#exercise-5) |
| [C811](../cards-44.md#card-7) | HELM STATUS | [Helm reports deployed but the app is unavailable. Find the failing layer.](packaging.md#exercise-5) |
| [C812](../cards-44.md#card-8) | HELM UPGRADE | [Apply a values file while overriding only replicaCount. Verify the effective value.](packaging.md#exercise-3) |
| [C813](../cards-44.md#card-9) | HELM ROLLBACK | [Recover a Helm release using a known working revision.](packaging.md#exercise-4) |
| [C814](../cards-44.md#card-10) | HELM HISTORY | [Recover a Helm release using a known working revision.](packaging.md#exercise-4) |
| [C815](../cards-44.md#card-11) | VALUES FILES | [Apply a values file while overriding only replicaCount. Verify the effective value.](packaging.md#exercise-3) |
| [C816](../cards-44.md#card-12) | --set SPEED HACK | [Apply a values file while overriding only replicaCount. Verify the effective value.](packaging.md#exercise-3) |
| [C817](../cards-44.md#card-13) | VERIFYING VALUES APPLIED | [Apply a values file while overriding only replicaCount. Verify the effective value.](packaging.md#exercise-3) |
| [C818](../cards-44.md#card-14) | HELM DEBUG FLOW | [Helm reports deployed but the app is unavailable. Find the failing layer.](packaging.md#exercise-5) |
| [C819](../cards-44.md#card-15) | HELM FAILURES ARE USUALLY NORMAL K8S FAILURES | [Helm reports deployed but the app is unavailable. Find the failing layer.](packaging.md#exercise-5) |
| [C820](../cards-44.md#card-16) | HELM REPOS | [A chart cannot be found. Separate a missing repository from a wrong version.](packaging.md#exercise-2) |
| [C821](../cards-44.md#card-17) | CHART NOT FOUND ERRORS | [A chart cannot be found. Separate a missing repository from a wrong version.](packaging.md#exercise-2) |
| [C822](../cards-44.md#card-18) | NAMESPACE ISSUES | [Install a local chart as release demo in dev and locate it across namespaces.](packaging.md#exercise-1) |
| [C823](../cards-44.md#card-19) | FASTEST HELM TROUBLESHOOTING MINDSET | [Helm reports deployed but the app is unavailable. Find the failing layer.](packaging.md#exercise-5) |
| [C824](../cards-44.md#card-20) | THE BIGGEST HELM SECRET | [Helm reports deployed but the app is unavailable. Find the failing layer.](packaging.md#exercise-5) |
| [C825](../cards-45.md#card-1) | KUSTOMIZE = YAML CUSTOMIZATION | [Design two environments sharing a base without copying the Deployment.](packaging.md#exercise-6) |
| [C826](../cards-45.md#card-2) | BASE VS OVERLAY | [Design two environments sharing a base without copying the Deployment.](packaging.md#exercise-6) |
| [C827](../cards-45.md#card-3) | THE MOST IMPORTANT FILE | [Design two environments sharing a base without copying the Deployment.](packaging.md#exercise-6) |
| [C828](../cards-45.md#card-4) | PREVIEW BEFORE APPLYING | [An overlay appears to have no effect. Preview the intended directory and apply only its rendered output.](packaging.md#exercise-7) |
| [C829](../cards-45.md#card-5) | APPLY KUSTOMIZE | [An overlay appears to have no effect. Preview the intended directory and apply only its rendered output.](packaging.md#exercise-7) |
| [C830](../cards-45.md#card-6) | COMMON KUSTOMIZE STRUCTURE | [Design two environments sharing a base without copying the Deployment.](packaging.md#exercise-6) |
| [C831](../cards-45.md#card-7) | IMAGE OVERRIDES | [Change nginx’s image tag and set two replicas in an overlay.](packaging.md#exercise-8) |
| [C832](../cards-45.md#card-8) | REPLICA OVERRIDES | [Change nginx’s image tag and set two replicas in an overlay.](packaging.md#exercise-8) |
| [C833](../cards-45.md#card-9) | COMMONLABELS | [Add a team label without rewriting existing selectors.](packaging.md#exercise-9) |
| [C834](../cards-45.md#card-10) | PATCHES ARE THE CORE POWER | [Patch one container by name without replacing a sibling container.](packaging.md#exercise-10) |
| [C835](../cards-45.md#card-11) | STRATEGIC MERGE PATCH | [Patch one container by name without replacing a sibling container.](packaging.md#exercise-10) |
| [C836](../cards-45.md#card-12) | JSON PATCH | [Replace a specific scalar using a JSON patch in an overlay.](packaging.md#exercise-11) |
| [C837](../cards-45.md#card-13) | KUSTOMIZE DEBUG FLOW | [An overlay appears to have no effect. Preview the intended directory and apply only its rendered output.](packaging.md#exercise-7) |
| [C838](../cards-45.md#card-14) | BIGGEST KUSTOMIZE TRAP | [An overlay appears to have no effect. Preview the intended directory and apply only its rendered output.](packaging.md#exercise-7) |
| [C839](../cards-45.md#card-15) | OVERLAY DEBUGGING | [An overlay appears to have no effect. Preview the intended directory and apply only its rendered output.](packaging.md#exercise-7) |
| [C840](../cards-45.md#card-16) | LABEL SELECTOR SIDE EFFECTS | [Add a team label without rewriting existing selectors.](packaging.md#exercise-9) |
| [C841](../cards-45.md#card-17) | KUSTOMIZE VS HELM | [Design two environments sharing a base without copying the Deployment.](packaging.md#exercise-6) |
| [C842](../cards-45.md#card-18) | FASTEST KUSTOMIZE TROUBLESHOOTING MINDSET | [An overlay appears to have no effect. Preview the intended directory and apply only its rendered output.](packaging.md#exercise-7) |
| [C843](../cards-45.md#card-19) | MOST COMMON KUSTOMIZE EXAM TRAPS | [An overlay appears to have no effect. Preview the intended directory and apply only its rendered output.](packaging.md#exercise-7) |
| [C844](../cards-45.md#card-20) | THE BIGGEST KUSTOMIZE SECRET | [An overlay appears to have no effect. Preview the intended directory and apply only its rendered output.](packaging.md#exercise-7) |
| [C845](../cards-46.md#card-1) | PVC = STORAGE REQUEST | [Request a 1 GiB volume and wait for provisioning.](storage.md#exercise-2) |
| [C846](../cards-46.md#card-2) | THE MOST IMPORTANT STORAGE COMMAND | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C847](../cards-46.md#card-3) | PVC PENDING = HUGE EXAM SIGNAL | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C848](../cards-46.md#card-4) | CHECK STORAGECLASSES | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C849](../cards-46.md#card-5) | STORAGECLASS TYPO TRAP | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C850](../cards-46.md#card-6) | ACCESS MODES CONFUSION | [Select an access mode for one node, several writing nodes or exactly one Pod.](storage.md#exercise-5) |
| [C851](../cards-46.md#card-7) | MOUNTPATH VS VOLUME NAME | [A claim is Bound but the expected path is empty. Inspect the mount chain.](storage.md#exercise-6) |
| [C852](../cards-46.md#card-8) | FAST PVC DEBUG FLOW | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C853](../cards-46.md#card-9) | EMPTYDIR VS PVC | [Predict what happens to scratch data across container restart, Pod replacement and StatefulSet recreation.](storage.md#exercise-1) |
| [C854](../cards-46.md#card-10) | HOSTPATH WARNING | [Why does a hostPath file disappear when the Pod moves to another node?](storage.md#exercise-7) |
| [C855](../cards-46.md#card-11) | CONFIGMAP/SECRET VOLUMES | [Mount a ConfigMap as files. Where does app.conf appear?](configuration.md#exercise-9) |
| [C856](../cards-46.md#card-12) | SUBPATH TRAP | [Mount just app.conf without hiding the application’s existing directory.](storage.md#exercise-8) |
| [C857](../cards-46.md#card-13) | READONLY SECRET VOLUMES | [Mount the demo Secret read-only at /etc/demo.](configuration.md#exercise-10) |
| [C858](../cards-46.md#card-14) | MULTI-CONTAINER SHARED VOLUMES | [A sidecar cannot see a file written by the app. Prove that the mounts share storage.](containers.md#exercise-5) |
| [C859](../cards-46.md#card-15) | INITCONTAINERS + VOLUMES | [Seed an emptyDir before nginx starts and serve the generated page.](containers.md#exercise-2) |
| [C860](../cards-46.md#card-16) | VOLUME MOUNT FAILURES | [A claim is Bound but the expected path is empty. Inspect the mount chain.](storage.md#exercise-6) |
| [C861](../cards-46.md#card-17) | FILESYSTEM PERMISSIONS | [Diagnose permission denied on a mounted directory without switching to root.](security.md#exercise-2) |
| [C862](../cards-46.md#card-18) | FASTEST STORAGE TROUBLESHOOTING MINDSET | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C863](../cards-46.md#card-19) | MOST COMMON STORAGE EXAM TRAPS | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C864](../cards-46.md#card-20) | THE BIGGEST STORAGE SECRET | [Predict what happens to scratch data across container restart, Pod replacement and StatefulSet recreation.](storage.md#exercise-1) |
| [C865](../cards-47.md#card-1) | SERVICE = STABLE NETWORK ACCESS | [Compare DNS answers for an ordinary and a headless Service.](services.md#exercise-10) |
| [C866](../cards-47.md#card-2) | THE MOST IMPORTANT SERVICE COMMAND | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C867](../cards-47.md#card-3) | EMPTY ENDPOINTS = HUGE PROBLEM | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C868](../cards-47.md#card-4) | SELECTOR MISMATCH = MOST COMMON SERVICE FAILURE | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C869](../cards-47.md#card-5) | TARGETPORT VS PORT CONFUSION | [Expose deployment shop on 8080 while nginx listens on 80. Trace the packet.](services.md#exercise-3) |
| [C870](../cards-47.md#card-6) | SERVICE TYPES | [Choose ClusterIP, NodePort or LoadBalancer for three access requirements.](services.md#exercise-8) |
| [C871](../cards-47.md#card-7) | FAST SERVICE CREATION | [Expose deployment shop on 8080 while nginx listens on 80. Trace the packet.](services.md#exercise-3) |
| [C872](../cards-47.md#card-8) | VERIFY SERVICE PORTS | [Expose deployment shop on 8080 while nginx listens on 80. Trace the packet.](services.md#exercise-3) |
| [C873](../cards-47.md#card-9) | DNS INSIDE KUBERNETES | [Resolve shop from a different namespace and distinguish a typo from a DNS outage.](services.md#exercise-7) |
| [C874](../cards-47.md#card-10) | DNS TESTING | [Resolve shop from a different namespace and distinguish a typo from a DNS outage.](services.md#exercise-7) |
| [C875](../cards-47.md#card-11) | DNS FAILURES ARE VERY COMMON | [Resolve shop from a different namespace and distinguish a typo from a DNS outage.](services.md#exercise-7) |
| [C876](../cards-47.md#card-12) | SERVICE NAME TYPO TRAP | [Resolve shop from a different namespace and distinguish a typo from a DNS outage.](services.md#exercise-7) |
| [C877](../cards-47.md#card-13) | CROSS-NAMESPACE DNS | [Resolve shop from a different namespace and distinguish a typo from a DNS outage.](services.md#exercise-7) |
| [C878](../cards-47.md#card-14) | HEADLESS SERVICES | [Compare DNS answers for an ordinary and a headless Service.](services.md#exercise-10) |
| [C879](../cards-47.md#card-15) | NODEPORT TRAPS | [Choose ClusterIP, NodePort or LoadBalancer for three access requirements.](services.md#exercise-8) |
| [C880](../cards-47.md#card-16) | SERVICE DEBUG FLOW | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C881](../cards-47.md#card-17) | SERVICES DO NOT CHECK APP HEALTH | [DNS works but the client gets connection refused. Compare the Pod and Service paths.](services.md#exercise-5) |
| [C882](../cards-47.md#card-18) | FASTEST SERVICE TROUBLESHOOTING MINDSET | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C883](../cards-47.md#card-19) | MOST COMMON SERVICE/DNS EXAM TRAPS | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C884](../cards-47.md#card-20) | THE BIGGEST SERVICE SECRET | [A Service exists but has no usable backends. Find the first broken link.](services.md#exercise-1) |
| [C885](../cards-48.md#card-1) | PROBES = HEALTH CHECKS | [Choose probes for dependency outages, a deadlock and a slow boot.](probes.md#exercise-2) |
| [C886](../cards-48.md#card-2) | READINESS PROBE | [A Pod is Running but receives no Service traffic. Prove whether readiness is the cause.](probes.md#exercise-1) |
| [C887](../cards-48.md#card-3) | LIVENESS PROBE | [Restart a wedged process after three consecutive failed health checks.](probes.md#exercise-4) |
| [C888](../cards-48.md#card-4) | STARTUP PROBE | [Allow roughly two minutes for startup without weakening steady-state liveness.](probes.md#exercise-5) |
| [C889](../cards-48.md#card-5) | MOST IMPORTANT PROBE DEBUG COMMAND | [A probe reports a 404 or refusal. Test the configured path and port.](probes.md#exercise-6) |
| [C890](../cards-48.md#card-6) | HTTP PROBE PATTERN | [Configure HTTP readiness for an app listening on 8080.](probes.md#exercise-3) |
| [C891](../cards-48.md#card-7) | TCP PROBES | [Check whether a non-HTTP server accepts TCP connections.](probes.md#exercise-9) |
| [C892](../cards-48.md#card-8) | EXEC PROBES | [Test readiness using the presence of a file inside the container.](probes.md#exercise-8) |
| [C893](../cards-48.md#card-9) | INITIALDELAYSECONDS | [A healthy but slow application restarts during peaks. Which probe timing fields should change?](probes.md#exercise-7) |
| [C894](../cards-48.md#card-10) | PERIODSECONDS | [A healthy but slow application restarts during peaks. Which probe timing fields should change?](probes.md#exercise-7) |
| [C895](../cards-48.md#card-11) | FAILURETHRESHOLD | [A healthy but slow application restarts during peaks. Which probe timing fields should change?](probes.md#exercise-7) |
| [C896](../cards-48.md#card-12) | SUCCESSFUL READINESS FLOW | [A Pod is Running but receives no Service traffic. Prove whether readiness is the cause.](probes.md#exercise-1) |
| [C897](../cards-48.md#card-13) | READINESS FAILURE SYMPTOMS | [A Pod is Running but receives no Service traffic. Prove whether readiness is the cause.](probes.md#exercise-1) |
| [C898](../cards-48.md#card-14) | LIVENESS FAILURE SYMPTOMS | [A healthy but slow application restarts during peaks. Which probe timing fields should change?](probes.md#exercise-7) |
| [C899](../cards-48.md#card-15) | STARTUP PROBE SAVES APPS | [Allow roughly two minutes for startup without weakening steady-state liveness.](probes.md#exercise-5) |
| [C900](../cards-48.md#card-16) | FAST PROBE DEBUG FLOW | [A probe reports a 404 or refusal. Test the configured path and port.](probes.md#exercise-6) |
| [C901](../cards-48.md#card-17) | CURL INSIDE CONTAINER | [A probe reports a 404 or refusal. Test the configured path and port.](probes.md#exercise-6) |
| [C902](../cards-48.md#card-18) | PROBES + SERVICES RELATIONSHIP | [A Pod is Running but receives no Service traffic. Prove whether readiness is the cause.](probes.md#exercise-1) |
| [C903](../cards-48.md#card-19) | MOST COMMON PROBE EXAM TRAPS | [A probe reports a 404 or refusal. Test the configured path and port.](probes.md#exercise-6) |
| [C904](../cards-48.md#card-20) | THE BIGGEST PROBE SECRET | [Choose probes for dependency outages, a deadlock and a slow boot.](probes.md#exercise-2) |
| [C905](../cards-49.md#card-1) | STATEFULSET = STATEFUL APPLICATIONS | [Predict the first two Pod names and stable DNS names for StatefulSet db with governing Service peers in dev.](stateful.md#exercise-2) |
| [C906](../cards-49.md#card-2) | STABLE POD NAMES | [Predict the first two Pod names and stable DNS names for StatefulSet db with governing Service peers in dev.](stateful.md#exercise-2) |
| [C907](../cards-49.md#card-3) | STABLE STORAGE | [Give each replica a 1 GiB claim. Which claim should the replacement of db-0 reuse?](stateful.md#exercise-3) |
| [C908](../cards-49.md#card-4) | ORDERED STARTUP | [db-1 never appears while db-0 is unready. Explain the effect of Pod management policy.](stateful.md#exercise-4) |
| [C909](../cards-49.md#card-5) | ORDERED TERMINATION | [db-1 never appears while db-0 is unready. Explain the effect of Pod management policy.](stateful.md#exercise-4) |
| [C910](../cards-49.md#card-6) | HEADLESS SERVICE REQUIREMENT | [Predict the first two Pod names and stable DNS names for StatefulSet db with governing Service peers in dev.](stateful.md#exercise-2) |
| [C911](../cards-49.md#card-7) | STABLE DNS NAMES | [Predict the first two Pod names and stable DNS names for StatefulSet db with governing Service peers in dev.](stateful.md#exercise-2) |
| [C912](../cards-49.md#card-8) | VOLUMECLAIMTEMPLATES | [Give each replica a 1 GiB claim. Which claim should the replacement of db-0 reuse?](stateful.md#exercise-3) |
| [C913](../cards-49.md#card-9) | FAST STATEFULSET DEBUG FLOW | [db-1 never appears while db-0 is unready. Explain the effect of Pod management policy.](stateful.md#exercise-4) |
| [C914](../cards-49.md#card-10) | PVC PROBLEMS ARE VERY COMMON | [A claim stays Pending. Distinguish delayed binding from incompatible storage.](storage.md#exercise-4) |
| [C915](../cards-49.md#card-11) | SCALING DIFFERENCE | [db-1 never appears while db-0 is unready. Explain the effect of Pod management policy.](stateful.md#exercise-4) |
| [C916](../cards-49.md#card-12) | DELETING PODS | [Give each replica a 1 GiB claim. Which claim should the replacement of db-0 reuse?](stateful.md#exercise-3) |
| [C917](../cards-49.md#card-13) | STATEFULSET UPDATE STRATEGY | [A StatefulSet template changed but existing Pods keep the old image. Why?](stateful.md#exercise-5) |
| [C918](../cards-49.md#card-14) | PARALLEL POD MANAGEMENT | [db-1 never appears while db-0 is unready. Explain the effect of Pod management policy.](stateful.md#exercise-4) |
| [C919](../cards-49.md#card-15) | EMPTYDIR INSIDE STATEFULSETS | [Predict what happens to scratch data across container restart, Pod replacement and StatefulSet recreation.](storage.md#exercise-1) |
| [C920](../cards-49.md#card-16) | SERVICE + STATEFULSET RELATIONSHIP | [Predict the first two Pod names and stable DNS names for StatefulSet db with governing Service peers in dev.](stateful.md#exercise-2) |
| [C921](../cards-49.md#card-17) | FASTEST STATEFULSET TROUBLESHOOTING MINDSET | [db-1 never appears while db-0 is unready. Explain the effect of Pod management policy.](stateful.md#exercise-4) |
| [C922](../cards-49.md#card-18) | MOST COMMON STATEFULSET EXAM TRAPS | [db-1 never appears while db-0 is unready. Explain the effect of Pod management policy.](stateful.md#exercise-4) |
| [C923](../cards-49.md#card-19) | VERIFYING STATEFULSET STORAGE | [Give each replica a 1 GiB claim. Which claim should the replacement of db-0 reuse?](stateful.md#exercise-3) |
| [C924](../cards-49.md#card-20) | THE BIGGEST STATEFULSET SECRET | [Predict the first two Pod names and stable DNS names for StatefulSet db with governing Service peers in dev.](stateful.md#exercise-2) |
| [C925](../cards-50.md#card-1) | SECURITYCONTEXT CONTROLS PRIVILEGES | [Run all containers as UID 1000 and override just one container’s group.](security.md#exercise-1) |
| [C926](../cards-50.md#card-2) | POD VS CONTAINER SECURITYCONTEXT | [Run all containers as UID 1000 and override just one container’s group.](security.md#exercise-1) |
| [C927](../cards-50.md#card-3) | RUNASUSER | [Run all containers as UID 1000 and override just one container’s group.](security.md#exercise-1) |
| [C928](../cards-50.md#card-4) | PERMISSION DENIED ERRORS | [Diagnose permission denied on a mounted directory without switching to root.](security.md#exercise-2) |
| [C929](../cards-50.md#card-5) | FSGROUP | [Grant a non-root process group access to a compatible volume.](security.md#exercise-3) |
| [C930](../cards-50.md#card-6) | READONLYROOTFILESYSTEM | [An app with a read-only root filesystem needs scratch space in /tmp. Keep the root immutable.](security.md#exercise-4) |
| [C931](../cards-50.md#card-7) | CAPABILITIES | [Remove unnecessary Linux capabilities and prevent privilege escalation. Which exception might a low-port listener need?](security.md#exercise-5) |
| [C932](../cards-50.md#card-8) | PRIVILEGED CONTAINERS | [Remove unnecessary Linux capabilities and prevent privilege escalation. Which exception might a low-port listener need?](security.md#exercise-5) |
| [C933](../cards-50.md#card-9) | FAST SECURITY DEBUG FLOW | [Diagnose permission denied on a mounted directory without switching to root.](security.md#exercise-2) |
| [C934](../cards-50.md#card-10) | CHECK CONTAINER USER | [Diagnose permission denied on a mounted directory without switching to root.](security.md#exercise-2) |
| [C935](../cards-50.md#card-11) | VOLUME PERMISSION FAILURES | [Diagnose permission denied on a mounted directory without switching to root.](security.md#exercise-2) |
| [C936](../cards-50.md#card-12) | ROOT VS NON-ROOT | [Run all containers as UID 1000 and override just one container’s group.](security.md#exercise-1) |
| [C937](../cards-50.md#card-13) | ALLOWPRIVILEGEESCALATION | [Remove unnecessary Linux capabilities and prevent privilege escalation. Which exception might a low-port listener need?](security.md#exercise-5) |
| [C938](../cards-50.md#card-14) | SECURE EXAM MINDSET | [Limit a workload to reading a single named Secret without list or watch.](rbac.md#exercise-6) |
| [C939](../cards-50.md#card-15) | YAML INDENTATION TRAPS | [A YAML file parses but the API rejects a misplaced field. Locate the error.](workflow.md#exercise-10) |
| [C940](../cards-50.md#card-16) | EXEC INTO CONTAINER IS CRITICAL | [Inspect the current directory and user in one container without opening a shell.](workflow.md#exercise-17) |
| [C941](../cards-50.md#card-17) | FASTEST SECURITY TROUBLESHOOTING MINDSET | [Diagnose permission denied on a mounted directory without switching to root.](security.md#exercise-2) |
| [C942](../cards-50.md#card-18) | MOST COMMON SECURITYCONTEXT EXAM TRAPS | [Diagnose permission denied on a mounted directory without switching to root.](security.md#exercise-2) |
| [C943](../cards-50.md#card-19) | BIGGEST SECURITYCONTEXT EXAM PATTERN | [Diagnose permission denied on a mounted directory without switching to root.](security.md#exercise-2) |
| [C944](../cards-50.md#card-20) | THE BIGGEST SECURITYCONTEXT SECRET | [Diagnose permission denied on a mounted directory without switching to root.](security.md#exercise-2) |
