[← Study index](README.md) · [Exercises](practice.md)

# Full study archive

[All sections](source-00.md) · Pages 1–65

### Page 1

<details>
<summary>Help me to prepare for my ckad exam on this subject Thought for 24s This</summary>

~~~~text
                                        Help me to prepare for my ckad exam on this subject

Thought for 24s

This subject in your photo is Kubernetes SecurityContext + Linux capabilities, and yes, it
is directly relevant for CKAD: the official CKAD curriculum includes Application Security:
SecurityContexts, Capabilities, etc. under the Application Environment, Configuration
and Security domain, which is 25% of the exam. CKAD is also a hands-on, 2-hour
performance-based exam.       Linux Foundatio…

1. The idea in simple words
A securityContext tells Kubernetes:

    “Run this Pod/Container with these security rules.”

It can control things like:

   runAsUser: 1000
   runAsNonRoot: true
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=1)

</details>

### Page 2

<details>
<summary>allowPrivilegeEscalation: false capabilities: drop: - ALL add: - NET_BIN</summary>

~~~~text
   allowPrivilegeEscalation: false
   capabilities:
         drop:
         - ALL
         add:
         - NET_BIND_SERVICE

Kubernetes documentation says a security context defines privilege and access control
settings for Pods or Containers, including UID/GID, privileged/unprivileged mode, Linux
capabilities, AppArmor, seccomp, and privilege escalation controls.   Kubernetes

2. Very important CKAD distinction
There are two levels:

Pod-level securityContext
Applies to all containers in the Pod.

   spec:
         securityContext:
           runAsUser: 1000
           runAsGroup: 3000
           fsGroup: 2000

          YAML
Good for:

   runAsUser
   runAsGroup
   fsGroup
   supplementalGroups
          YAML

Container-level securityContext
Applies only to that container.

   containers:
   - name: app
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=2)

</details>

### Page 3

<details>
<summary>image: nginx securityContext: allowPrivilegeEscalation: false capabiliti</summary>

~~~~text
         image: nginx
         securityContext:
           allowPrivilegeEscalation: false
           capabilities:
             drop:
             - ALL
             add:
             - NET_BIND_SERVICE

Good for:

   allowPrivilegeEscalation
   capabilities
   readOnlyRootFilesystem
   privileged
          YAML
In CKAD, if the question says “configure the container”, put it under:

   spec:
         containers:
         - securityContext:
          YAML

If it says “configure the pod to run as user 1000”, you can put it under:

   spec:
         securityContext:
          YAML

3. Correct YAML from your note
Your note is almost correct. A clean CKAD-style example would be:

   apiVersion: v1
   kind: Pod
   metadata:
         name: secure-pod
   spec:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=3)

</details>

### Page 4

<details>
<summary>securityContext: runAsUser: 1000 runAsNonRoot: true containers: - name:</summary>

~~~~text
         securityContext:
          runAsUser: 1000
          runAsNonRoot: true
         containers:
         - name: nginx
          image: nginx
          ports:
          - containerPort: 80
          securityContext:
             allowPrivilegeEscalation: false
             capabilities:
                drop:
                - ALL
                add:
                - NET_BIND_SERVICE

 NET_BIND_SERVICE allows a process to bind to privileged ports below 1024, such as port
80.      man7.org

4. What each field means
Field                                          Meaning

 runAsUser: 1000                               Run process as Linux user ID 1000 instead of root

 runAsNonRoot: true                            Kubernetes should not allow the container to run as root

 allowPrivilegeEscalation: false               Prevent the process from gaining more privileges than its
                                               parent

 capabilities.drop: ["ALL"]                    Remove all Linux capabilities from the container

 capabilities.add:                             Add only the specific capability needed
["NET_BIND_SERVICE"]

 readOnlyRootFilesystem: true                  Make the container root filesystem read-only

Kubernetes docs specifically explain that allowPrivilegeEscalation controls whether a
process can gain more privileges than its parent process.           Kubernetes

5. CKAD exam pattern
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=4)

</details>

### Page 5

<details>
<summary>You may see a task like this: Create a Pod named secure-nginx using imag</summary>

~~~~text
You may see a task like this:

    Create a Pod named secure-nginx using image nginx .
    The container must run as user 1000 .
    It must not allow privilege escalation.
    Drop all Linux capabilities.
    Add only NET_BIND_SERVICE .

Answer:

   kubectl run secure-nginx --image=nginx --dry-run=client -o yaml > pod.yaml
          Bash

Edit:

   vim pod.yaml
          Bash

Final YAML:

   apiVersion: v1
   kind: Pod
   metadata:
         name: secure-nginx
   spec:
         securityContext:
           runAsUser: 1000
           runAsNonRoot: true
         containers:
         - name: secure-nginx
           image: nginx
           securityContext:
             allowPrivilegeEscalation: false
             capabilities:
               drop:
               - ALL
               add:
               - NET_BIND_SERVICE

Apply:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=5)

</details>

### Page 6

<details>
<summary>kubectl apply -f pod.yaml Bash Verify: kubectl get pod secure-nginx kube</summary>

~~~~text
   kubectl apply -f pod.yaml
          Bash

Verify:

   kubectl get pod secure-nginx
   kubectl describe pod secure-nginx
          Bash

6. Deployment example
CKAD may ask you to update an existing Deployment.

   apiVersion: apps/v1
   kind: Deployment
   metadata:
         name: secure-web
   spec:
         replicas: 1
         selector:
          matchLabels:
             app: secure-web
         template:
          metadata:
             labels:
              app: secure-web
          spec:
             securityContext:
              runAsUser: 1000
              runAsNonRoot: true
             containers:
             - name: nginx
              image: nginx
              securityContext:
                  allowPrivilegeEscalation: false
                  capabilities:
                     drop:
                     - ALL
                     add:
                     - NET_BIND_SERVICE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=6)

</details>

### Page 7

<details>
<summary>Important: in a Deployment, securityContext goes inside: spec: template:</summary>

~~~~text
Important: in a Deployment, securityContext goes inside:

   spec:
         template:
          spec:
          YAML

Not directly under the Deployment spec .

7. Fast exam memory trick
Remember it like this:

   Pod securityContext = identity
   Container securityContext = privileges

So:

   runAsUser         → usually Pod level
   runAsNonRoot      → Pod or container level
   fsGroup           → Pod level
   capabilities      → Container level
   allowPrivilegeEscalation → Container level
   readOnlyRootFilesystem    → Container level

8. Mini practice for you
Create this without looking:

      Pod name: app-secure
      Image: nginx
      Run as user 1000
      Must run as non-root
      Disable privilege escalation
      Drop all capabilities
      Add NET_BIND_SERVICE

Expected structure:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=7)

</details>

### Page 8

<details>
<summary>apiVersion: v1 kind: Pod metadata: name: app-secure spec: securityContex</summary>

~~~~text
   apiVersion: v1
   kind: Pod
   metadata:
         name: app-secure
   spec:
         securityContext:
           runAsUser: 1000
           runAsNonRoot: true
         containers:
         - name: app-secure
           image: nginx
           securityContext:
             allowPrivilegeEscalation: false
             capabilities:
               drop:
               - ALL
               add:
               - NET_BIND_SERVICE

This is exactly the kind of YAML you need to be fast with for CKAD.

                                         Sources

                                    What mean this: allowPrivilegeEscalation: false

                                    Prevent the process from gaining more privileges than its
                                    parent

Thought for a couple of seconds

 allowPrivilegeEscalation: false means:

    The process inside the container is not allowed to become more powerful than it was
    when it started.

In Linux, some programs can gain extra privileges after they start, for example by using:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=8)

</details>

### Page 9

<details>
<summary>setuid sudo-like YAML behavior extra Linux capabilities So Kubernetes te</summary>

~~~~text
   setuid
   sudo-like
       YAML behavior
   extra Linux capabilities

So Kubernetes tells the container:

   securityContext:
         allowPrivilegeEscalation: false
          YAML

Meaning:

   Do not let this process increase its permissions.

Simple example
Imagine the container starts as a normal user:

   user 1000

Without protection, a vulnerable program might try to become:

   root

With:

   allowPrivilegeEscalation: false
          YAML

Kubernetes blocks that kind of privilege increase.

What means “parent process”?
When a container starts, it has an initial process, usually PID 1:

   nginx
   python app.py
   node server.js

Any process launched inside the container is a child process.

So this sentence:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=9)

</details>

### Page 10

<details>
<summary>Prevent the process from gaining more privileges than its parent means:</summary>

~~~~text
    Prevent the process from gaining more privileges than its parent

means:

    A child process cannot become more privileged than the process that started it.

CKAD memory trick
Use this in secure containers:

   securityContext:
         allowPrivilegeEscalation: false
          YAML

It is a container-level security setting, so put it here:

   containers:
   - name: app
         image: nginx
         securityContext:
           allowPrivilegeEscalation: false

          YAML
Not at the Pod level.

                                                    Mastering K8s Network Policies for CKAD

Thought for 19s

Absolutely — for CKAD, NetworkPolicies are mostly about reading labels correctly and
writing small YAML fast. The CKAD currently includes “Demonstrate basic understanding
of NetworkPolicies” under Services and Networking, and the exam is hands-on from the
command line.           Linux Foundatio…

1. What is a NetworkPolicy?
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=10)

</details>

### Page 11

<details>
<summary>A NetworkPolicy controls which Pods can talk to which Pods, and sometime</summary>

~~~~text
A NetworkPolicy controls which Pods can talk to which Pods, and sometimes which
external IPs they can reach.

Think of it like a Kubernetes firewall for Pods:

   frontend Pod         --->   backend Pod      --->   database Pod

Without NetworkPolicy, traffic is allowed by default. Kubernetes docs say that if no policies
exist in a namespace, all ingress and egress traffic is allowed for Pods in that namespace.
  Kubernetes

NetworkPolicies work at Layer 3 / Layer 4, meaning IP address + port level, for protocols
like TCP and UDP. They do not understand HTTP paths like /api/login .        Kubernetes

Important: your cluster must use a CNI plugin that supports NetworkPolicy. If not, creating
the YAML has no effect.            Kubernetes

2. The golden CKAD idea
NetworkPolicy is not mainly about Services.

It selects Pods.

   podSelector:
         matchLabels:
           app: backend
          YAML

This means:

   This policy applies to Pods with label app=backend.

Then you define what is allowed:

   ingress:
   - from:
         - podSelector:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=11)

</details>

### Page 12

<details>
<summary>matchLabels: YAML app: frontend This means: Allow traffic coming from Po</summary>

~~~~text
            matchLabels:
          YAML
               app: frontend

This means:

   Allow traffic coming from Pods with label app=frontend.

So the mental model is:

   podSelector = target Pods protected by this policy
   ingress.from = who can enter those target Pods
   egress.to = where those target Pods can go

3. Basic structure

   apiVersion: networking.k8s.io/v1
   kind: NetworkPolicy
   metadata:
         name: allow-frontend-to-backend
         namespace: default
   spec:
         podSelector:
           matchLabels:
             app: backend
         policyTypes:
         - Ingress
         ingress:
         - from:
           - podSelector:
               matchLabels:
                   app: frontend
           ports:
           - protocol: TCP
             port: 80

Meaning:

   Apply this policy to Pods with app=backend.
   Allow ingress only from Pods with app=frontend.
   Only allow TCP port 80.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=12)

</details>

### Page 13

<details>
<summary>4. Very important: default deny This is the most common CKAD pattern. De</summary>

~~~~text
4. Very important: default deny
This is the most common CKAD pattern.

Deny all ingress in a namespace

   apiVersion: networking.k8s.io/v1
   kind: NetworkPolicy
   metadata:
         name: default-deny-ingress
   spec:
         podSelector: {}
         policyTypes:
         - Ingress

Meaning:

   Select all Pods in this namespace.
   Deny all incoming traffic to them.

 podSelector: {} means all Pods in the namespace.

Kubernetes docs show this exact pattern for default deny ingress.   Kubernetes

Deny all egress

   apiVersion: networking.k8s.io/v1
   kind: NetworkPolicy
   metadata:
         name: default-deny-egress
   spec:
         podSelector: {}
         policyTypes:
         - Egress

Meaning:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=13)

</details>

### Page 14

<details>
<summary>Select all Pods. Deny all outgoing traffic. Careful: default deny egress</summary>

~~~~text
   Select all Pods.
   Deny all outgoing traffic.

Careful: default deny egress also blocks DNS, so applications may fail to resolve names
unless DNS egress is allowed.       Kubernetes

Deny all ingress and egress

   apiVersion: networking.k8s.io/v1
   kind: NetworkPolicy
   metadata:
         name: default-deny-all
   spec:
         podSelector: {}
         policyTypes:
         - Ingress
         - Egress

Meaning:

   No traffic in.
   No traffic out.

5. Allow frontend to access backend
Scenario:

   frontend Pod label: app=frontend
   backend Pod label: app=backend
   backend listens on port 8080

Policy:

   apiVersion: networking.k8s.io/v1
   kind: NetworkPolicy
   metadata:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=14)

</details>

### Page 15

<details>
<summary>name: allow-frontend-to-backend spec: podSelector: matchLabels: app: bac</summary>

~~~~text
         name: allow-frontend-to-backend
   spec:
         podSelector:
           matchLabels:
             app: backend
         policyTypes:
         - Ingress
         ingress:
         - from:
           - podSelector:
               matchLabels:
                   app: frontend
           ports:
           - protocol: TCP
             port: 8080

Read it like this:

   For backend Pods:
         allow incoming traffic
         from frontend Pods
         on TCP port 8080

This is probably the most CKAD-like example.

6. Allow traffic from another namespace
NetworkPolicies are namespace-scoped. A podSelector alone selects Pods only in the
same namespace as the policy. Kubernetes docs state that podSelector in from or to
selects Pods in the same namespace as the NetworkPolicy.   Kubernetes

To allow traffic from another namespace, use namespaceSelector .

Example:

   Namespace: frontend
   Pod label: app=frontend

   Namespace: backend
   Pod label: app=backend

First, label the namespace:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=15)

</details>

### Page 16

<details>
<summary>kubectl label namespace frontend access=allowed Bash Then create the pol</summary>

~~~~text
   kubectl label namespace frontend access=allowed
          Bash

Then create the policy in the backend namespace:

   apiVersion: networking.k8s.io/v1
   kind: NetworkPolicy
   metadata:
         name: allow-from-frontend-namespace
         namespace: backend
   spec:
         podSelector:
           matchLabels:
             app: backend
         policyTypes:
         - Ingress
         ingress:
         - from:
           - namespaceSelector:
               matchLabels:
                   access: allowed
           ports:
           - protocol: TCP
             port: 8080

Meaning:

   Allow traffic to backend Pods
   from any Pod in namespaces with label access=allowed
   on TCP 8080.

7. Namespace + Pod selector together
This one is exam-dangerous.

Correct: allow specific Pods from specific namespace
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=16)

</details>

### Page 17

<details>
<summary>ingress: - from: - namespaceSelector: matchLabels: access: allowed podSe</summary>

~~~~text
   ingress:
   - from:
         - namespaceSelector:
             matchLabels:
               access: allowed
           podSelector:
             matchLabels:
             app: frontend
          YAML

Meaning:

   Allow Pods with app=frontend
   inside namespaces with access=allowed.

Same list item = AND.

Different meaning: two separate list items

   ingress:
   - from:
         - namespaceSelector:
             matchLabels:
               access: allowed
         - podSelector:
             matchLabels:
               app: frontend

Meaning:

   Allow any Pod from namespaces with access=allowed
   OR
   allow Pods with app=frontend in the current namespace.

Separate list items = OR.

Kubernetes documentation explicitly warns that YAML indentation changes the meaning
here: one from element with both selectors means Pods matching the pod label inside
namespaces matching the namespace label; two separate from elements means either
condition can allow traffic.     Kubernetes
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=17)

</details>

### Page 18

<details>
<summary>This is a huge CKAD trap. 8. Allow egress to DNS If you create default d</summary>

~~~~text
This is a huge CKAD trap.

8. Allow egress to DNS
If you create default deny egress, DNS can break.

Common DNS allow policy:

   apiVersion: networking.k8s.io/v1
   kind: NetworkPolicy
   metadata:
         name: allow-dns-egress
   spec:
         podSelector: {}
         policyTypes:
         - Egress
         egress:
         - to:
           - namespaceSelector:
                 matchLabels:
                   kubernetes.io/metadata.name: kube-system
               podSelector:
                 matchLabels:
                   k8s-app: kube-dns
           ports:
           - protocol: UDP
               port: 53
           - protocol: TCP
               port: 53

Meaning:

   All Pods in this namespace can reach kube-dns on port 53.

Kubernetes adds the immutable label kubernetes.io/metadata.name to namespaces, with
the namespace name as its value, so you can use it to target namespaces by name.
  Kubernetes

9. Allow egress from app to database
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=18)

</details>

### Page 19

<details>
<summary>Scenario: app Pods: app=api db Pods: app=db db port: 5432 Policy: apiVer</summary>

~~~~text
Scenario:

   app Pods: app=api
   db Pods: app=db
   db port: 5432

Policy:

   apiVersion: networking.k8s.io/v1
   kind: NetworkPolicy
   metadata:
         name: allow-api-to-db
   spec:
         podSelector:
           matchLabels:
             app: api
         policyTypes:
         - Egress
         egress:
         - to:
           - podSelector:
                 matchLabels:
                   app: db
           ports:
           - protocol: TCP
             port: 5432

Meaning:

   Pods with app=api can go out only to Pods with app=db on TCP 5432.

Remember: for Pod-to-Pod traffic to work, both sides must allow it if both sides are
isolated: the source egress policy and the destination ingress policy must allow the
connection.          Kubernetes

10. The 5 CKAD rules to memorize
Rule 1
No NetworkPolicy means:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=19)

</details>

### Page 20

<details>
<summary>Everything is allowed. Rule 2 Once a Pod is selected by an Ingress polic</summary>

~~~~text
   Everything is allowed.

Rule 2
Once a Pod is selected by an Ingress policy:

   Ingress becomes restricted.
   Only allowed ingress rules work.

Rule 3
Once a Pod is selected by an Egress policy:

   Egress becomes restricted.
   Only allowed egress rules work.

Rule 4
NetworkPolicies are additive.

There is no rule order like firewall rules.

   Policy A allows frontend.
   Policy B allows monitoring.
   Result = frontend + monitoring allowed.

Kubernetes docs say NetworkPolicies do not conflict; they combine additively, and the
order does not affect the result.     Kubernetes

Rule 5
NetworkPolicy does not select Services.

It selects Pods by labels.

11. Fast kubectl workflow for CKAD
Create YAML quickly:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=20)

</details>

### Page 21

<details>
<summary>kubectl create networkpolicy allow-frontend \ --pod-selector=app=backend</summary>

~~~~text
   kubectl create networkpolicy allow-frontend \
         --pod-selector=app=backend \
          Bash
         --dry-run=client -o yaml > netpol.yaml

But honestly, for CKAD, I prefer using a template because NetworkPolicy YAML is easier to
control manually.

Check labels:

   kubectl get pods --show-labels
   kubectl get ns --show-labels
          Bash

Describe policy:

   kubectl describe networkpolicy allow-frontend-to-backend
          Bash

Kubernetes docs also recommend kubectl describe when you are unsure how selectors
were interpreted.       Kubernetes

Test traffic:

   kubectl run tmp --rm -it --image=busybox:1.36 -- sh
          Bash

Inside the Pod:

   wget -qO- http://backend-service:8080
          Bash

Or use curl:

   kubectl run curl --rm -it --image=curlimages/curl -- sh
          Bash

Then:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=21)

</details>

### Page 22

<details>
<summary>curl backend-service:8080 Bash 12. CKAD mini-scenario Question: In names</summary>

~~~~text
   curl backend-service:8080
          Bash

12. CKAD mini-scenario
Question:

    In namespace prod , allow only Pods with label role=frontend to access Pods with
    label role=backend on port 80 .

Answer:

   apiVersion: networking.k8s.io/v1
   kind: NetworkPolicy
   metadata:
         name: allow-frontend-to-backend
         namespace: prod
   spec:
         podSelector:
           matchLabels:
             role: backend
         policyTypes:
         - Ingress
         ingress:
         - from:
           - podSelector:
               matchLabels:
                   role: frontend
           ports:
           - protocol: TCP
             port: 80

Fast check:

   kubectl -n prod get pods --show-labels
   kubectl -n prod apply -f netpol.yaml
   kubectl -n prod describe netpol allow-frontend-to-backend
          Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=22)

</details>

### Page 23

<details>
<summary>13. Your exam cheat sentence Memorize this: NetworkPolicy selects target</summary>

~~~~text
13. Your exam cheat sentence
Memorize this:

   NetworkPolicy selects target Pods with spec.podSelector.
   Ingress controls who can enter them.
   Egress controls where they can go.
   Default is allow all, but once selected by a policy, only allowed traffic passes.

For CKAD, if you master default deny, allow from podSelector, allow from
namespaceSelector, and egress DNS, you are already very strong on NetworkPolicies.

                                        Sources

                                                                      give all this in pdf file

Thought for 3m 49s

Done — I created and visually checked the PDF. It includes the CKAD NetworkPolicy guide,
YAML examples, default-deny patterns, DNS egress, AND/OR selector traps, kubectl
workflow, and practice scenarios. I also added official references from Linux Foundation
and Kubernetes docs.     training.linuxfou… +2

Download the PDF

                                        Sources

                                  Skip to SidebarSkip to Content

                                  DevOps Blog
                                  Search
                                  Sign Up Free!

                                  50% Off* Sale
                                  Dashboard
                                  For Individuals
                                  Pricing
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=23)

</details>

### Page 24

<details>
<summary>Pl d Show more Thought for 4m 0s Done — I created an organized CKAD veri</summary>

~~~~text
                               Pl        d
                               Show more

Thought for 4m 0s

Done — I created an organized CKAD verification PDF from the content, with sections,
command tables, troubleshooting flows, and a quick reference card.

Download the PDF

                                                                               EmptyDir

Thought for 8s

 emptyDir is a temporary volume created for a Pod.

It starts empty when the Pod is created, and it can be used by one or more containers
inside the same Pod. Kubernetes says emptyDir storage is tied to the Pod lifetime, and it
can come from the node disk or RAM.        Kubernetes

Simple meaning

   emptyDir = temporary shared folder inside a Pod

Example:

   Pod
   ├── app container
   │     └── /data
   └── sidecar container
         └── /data

   Both containers can read/write the same emptyDir volume.

Important CKAD rule
An emptyDir survives container restart, but does not survive Pod deletion.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=24)

</details>

### Page 25

<details>
<summary>Situation Data in emptyDir Container crashes and restarts Kept Pod is de</summary>

~~~~text
Situation                                           Data in emptyDir

Container crashes and restarts                      Kept

Pod is deleted                                      Lost

Pod is rescheduled to another node                  Lost

Same Pod has two containers sharing it              Shared

Kubernetes describes ephemeral volumes as having a lifetime linked to a specific Pod;
when the Pod ceases to exist, Kubernetes destroys ephemeral volumes.            Kubernetes

Basic YAML example

   apiVersion: v1
   kind: Pod
   metadata:
         name: emptydir-demo
   spec:
         containers:
         - name: app
          image: busybox
          command: ["sh", "-c", "while true; do echo hello >> /data/log.txt; sleep 5; done"]
          volumeMounts:
          - name: cache-volume
             mountPath: /data

         volumes:
         - name: cache-volume
          emptyDir: {}

Read it like this:

   Create a volume named cache-volume.
   The volume type is emptyDir.
   Mount it inside the container at /data.

Multi-container example
Very common CKAD pattern:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=25)

</details>

### Page 26

<details>
<summary>apiVersion: v1 kind: Pod metadata: name: shared-emptydir spec: container</summary>

~~~~text
   apiVersion: v1
   kind: Pod
   metadata:
         name: shared-emptydir
   spec:
         containers:
         - name: writer
           image: busybox
           command: ["sh", "-c", "echo hello > /shared/message.txt && sleep 3600"]
           volumeMounts:
           - name: shared-data
             mountPath: /shared

         - name: reader
           image: busybox
           command: ["sh", "-c", "cat /shared/message.txt && sleep 3600"]
           volumeMounts:
           - name: shared-data
             mountPath: /shared

         volumes:
         - name: shared-data
           emptyDir: {}

Both containers use the same volume name:

   name: shared-data
          YAML

But each container can mount it at the same or different path.

 emptyDir with memory
You can make emptyDir use RAM instead of disk:

   volumes:
   - name: cache
         emptyDir:
           medium: Memory
          YAML
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=26)

</details>

### Page 27

<details>
<summary>This is faster, but it consumes memory from the node/container environme</summary>

~~~~text
This is faster, but it consumes memory from the node/container environment, so do not
use it for big data.

CKAD verification commands
Create the Pod:

   kubectl apply -f pod.yaml
         Bash

Check the volume:

   kubectl describe pod emptydir-demo
         Bash

Test writing data:

   kubectl exec emptydir-demo -- sh -c "echo test > /data/file.txt"
   kubectl exec emptydir-demo -- cat /data/file.txt
         Bash

For multi-container Pods:

   kubectl exec shared-emptydir -c writer -- cat /shared/message.txt
   kubectl exec shared-emptydir -c reader -- cat /shared/message.txt
         Bash

Difference between emptyDir and PVC
Feature                        emptyDir                               PVC

Lifetime                       Pod lifetime                           Independent from Pod

Survives Pod deletion          No                                     Yes

Good for                       Cache, temp files, sharing files       Databases, uploads,
                               between containers                     persistent data
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=27)

</details>

### Page 28

<details>
<summary>Feature emptyDir PVC CKAD use case Init container writes file, app Persi</summary>

~~~~text
Feature                          emptyDir                                    PVC

CKAD use case                    Init container writes file, app             Persistent storage
                                 container reads it

CKAD memory trick

   emptyDir = empty at Pod start, deleted at Pod end.
   PVC = persistent after Pod deletion.

For the exam, remember this structure:

   volumeMounts:
   - name: my-volume
         mountPath: /some/path

   volumes:
   - name: my-volume
         emptyDir: {}

                                    Sources

                                                                   give me this in a organized pdf file

Thought for 2m 3s

Done — I created the organized PDF for CKAD emptyDir and checked the rendered
pages.

Download the PDF

                                                                                   admission controls
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=28)

</details>

### Page 29

<details>
<summary>Thought for 5s For CKAD, Admission Controls means: Kubernetes checks you</summary>

~~~~text
Thought for 5s

For CKAD, Admission Controls means:

    Kubernetes checks your request after authentication and authorization, but before
    saving the object in etcd.

So the order is:

   1. Authentication   → Who are you?
   2. Authorization    → Are you allowed to do this?
   3. Admission        → Is this object valid and acceptable?
   4. Persistence      → Save object in etcd

Kubernetes official docs define admission controllers as code that intercepts requests to
the API server before persistence, after the request is authenticated and authorized.
  Kubernetes

1. Simple example
You run:

   kubectl apply -f pod.yaml
         Bash

Kubernetes first checks:

   Are you authenticated?   → yes
   Are you authorized?      → yes
   Is this Pod acceptable? → admission control checks

Admission control may say:

   Yes, create it.
   No, reject it.
   Or modify it before creating it.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=29)

</details>

### Page 30

<details>
<summary>2. Two types of Admission Controllers 1. Mutating Admission Controller I</summary>

~~~~text
2. Two types of Admission Controllers
1. Mutating Admission Controller
It can change the object before it is saved.

Example:

   You create a Pod without default CPU/memory limits.
   LimitRange can automatically add default values.

So this:

   resources: {}
          YAML

can become:

   resources:
         requests:
          cpu: 100m
          memory: 128Mi
         limits:
          cpu: 500m
          memory: 512Mi

2. Validating Admission Controller
It can accept or reject the object.

Example:

   You create a Pod that violates Pod Security rules.
   Admission rejects it.

Example error:

   Error from server (Forbidden): violates PodSecurity "restricted"

Admission webhooks can be mutating or validating; Kubernetes docs say mutating
webhooks are called first and can modify objects, then validating webhooks can allow or
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=30)

</details>

### Page 31

<details>
<summary>reject them. Kubernetes 3. CKAD-important admission examples For CKAD, y</summary>

~~~~text
reject them.       Kubernetes

3. CKAD-important admission examples
For CKAD, you do not usually configure API server admission plugins directly.

You mainly need to understand their effects through:

   ResourceQuota
   LimitRange
   Pod Security Admission

4. ResourceQuota
A ResourceQuota limits the total resources allowed in a namespace.

Example:

   apiVersion: v1
   kind: ResourceQuota
   metadata:
         name: compute-quota
         namespace: dev
   spec:
         hard:
           pods: "5"
           requests.cpu: "1"
           requests.memory: 1Gi
           limits.cpu: "2"
           limits.memory: 2Gi

Meaning:

   In namespace dev:
   - maximum 5 Pods
   - total CPU requests cannot exceed 1 CPU
   - total memory requests cannot exceed 1Gi
   - total CPU limits cannot exceed 2 CPU
   - total memory limits cannot exceed 2Gi
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=31)

</details>

### Page 32

<details>
<summary>Kubernetes docs define ResourceQuota as a constraint that limits aggrega</summary>

~~~~text
Kubernetes docs define ResourceQuota as a constraint that limits aggregate resource
consumption per namespace.               Kubernetes

Verify:

   kubectl describe quota -n dev
          Bash

Example output:

   Resource               Used    Hard
   pods                   3       5
   requests.cpu           500m    1
   limits.memory          1Gi     2Gi

Common admission error:

   exceeded quota: compute-quota

5. LimitRange
A LimitRange controls resource requests/limits for individual Pods or containers in a
namespace.

Example:

   apiVersion: v1
   kind: LimitRange
   metadata:
         name: container-limits
         namespace: dev
   spec:
         limits:
         - type: Container
           default:
             cpu: 500m
             memory: 512Mi
           defaultRequest:
             cpu: 100m
             memory: 128Mi
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=32)

</details>

### Page 33

<details>
<summary>min: cpu: 50m memory: 64Mi max: cpu: &quot;1&quot; memory: 1Gi Meaning: For each c</summary>

~~~~text
          min:
            cpu: 50m
            memory: 64Mi
          max:
            cpu: "1"
            memory: 1Gi

Meaning:

   For each container:
   - If no limit is provided, add default limit.
   - If no request is provided, add default request.
   - Reject containers below min.
   - Reject containers above max.

Kubernetes docs describe LimitRange as a policy that constrains resource allocations such
as requests and limits for objects in a namespace.     Kubernetes

Verify:

   kubectl describe limitrange -n dev
          Bash

Check if defaults were added:

   kubectl describe pod <pod-name> -n dev | grep -A 10 "Limits\|Requests"
          Bash

6. Pod Security Admission
Pod Security Admission checks if Pods respect security rules.

It uses three levels:

   privileged     → very permissive
   baseline       → basic restrictions
   restricted     → strongest standard restrictions

Kubernetes docs say Pod Security Admission enforces requirements on Pod security
context and related fields using the Pod Security Standards levels: privileged , baseline ,
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=33)

</details>

### Page 34

<details>
<summary>and restricted . Kubernetes Example namespace labels: kubectl label ns d</summary>

~~~~text
and restricted .           Kubernetes

Example namespace labels:

   kubectl label ns dev pod-security.kubernetes.io/enforce=restricted
   kubectl label ns dev pod-security.kubernetes.io/warn=restricted
   kubectl label ns dev pod-security.kubernetes.io/audit=restricted
          Bash

Then a risky Pod may be rejected.

Example bad Pod:

   apiVersion: v1
   kind: Pod
   metadata:
         name: bad-pod
         namespace: dev
   spec:
         containers:
         - name: nginx
           image: nginx
           securityContext:
             privileged: true

Possible error:

   Error from server (Forbidden): violates PodSecurity "restricted"

A more secure Pod may need:

   securityContext:
         runAsNonRoot: true
         seccompProfile:
           type: RuntimeDefault
   containers:
   - name: nginx
         image: nginx
         securityContext:
           allowPrivilegeEscalation: false
           capabilities:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=34)

</details>

### Page 35

<details>
<summary>drop: - ALL 7. CKAD verification commands Check quotas kubectl get quota</summary>

~~~~text
          drop:
          - ALL

7. CKAD verification commands
Check quotas

   kubectl get quota -n <namespace>
   kubectl describe quota -n <namespace>
         Bash

Check LimitRange

   kubectl get limitrange -n <namespace>
   kubectl describe limitrange -n <namespace>
         Bash

Check Pod Security labels

   kubectl get ns <namespace> --show-labels
         Bash

Or:

   kubectl get ns <namespace> -o yaml | grep pod-security
         Bash

Dry-run before applying

   kubectl apply --dry-run=server -f pod.yaml
         Bash

Very useful: --dry-run=server asks the API server to validate the object, so admission
checks can be triggered without actually creating it.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=35)

</details>

### Page 36

<details>
<summary>8. Common CKAD scenario Task: In namespace dev , a ResourceQuota exists.</summary>

~~~~text
8. Common CKAD scenario
Task:

    In namespace dev , a ResourceQuota exists. Create a Pod with CPU and memory
    requests/limits so it is accepted.

First check quota:

   kubectl describe quota -n dev
          Bash

Check LimitRange:

   kubectl describe limitrange -n dev
          Bash

Then create a Pod with resources:

   apiVersion: v1
   kind: Pod
   metadata:
         name: nginx
         namespace: dev
   spec:
         containers:
         - name: nginx
           image: nginx
           resources:
             requests:
               cpu: 100m
               memory: 128Mi
             limits:
               cpu: 500m
               memory: 512Mi

Apply:

   kubectl apply -f pod.yaml
          Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=36)

</details>

### Page 37

<details>
<summary>Verify: kubectl get pod nginx -n dev kubectl describe pod nginx -n dev k</summary>

~~~~text
Verify:

   kubectl get pod nginx -n dev
   kubectl describe pod nginx -n dev
   kubectl describe quota -n dev
          Bash

9. Common errors and meanings
Error                           Meaning                        Fix

 exceeded quota                 Namespace quota limit          Lower requests/limits or remove
                                reached                        resources

 must specify limits.cpu        LimitRange requires CPU        Add resources.limits.cpu
                                limit

 must specify                   LimitRange requires            Add resources.requests.memory
requests.memory                 memory request

 violates PodSecurity           Pod security settings are      Add secure securityContext
restricted                      not allowed

 forbidden                      Admission or                   Read exact error message
                                authorization rejected it

10. CKAD memory trick

   Authentication = Who are you?
   Authorization   = Can you do it?
   Admission       = Is what you are creating acceptable?

And for exam:

   ResourceQuota = namespace total limits
   LimitRange      = per-container / per-pod limits and defaults
   Pod Security    = security rules for Pods
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=37)

</details>

### Page 38

<details>
<summary>This is the part to master for CKAD. Sources kubectl expose deploy foo -</summary>

~~~~text
This is the part to master for CKAD.

                                Sources

                               kubectl expose deploy foo --port=6262 --target-
                               port=8080
                               kubectl get service foo # you will see ClusterIP as well as
                               port 6262
                               kubectl get endpoints foo # you will see the IPs of the
                               three replica pods, listening on port 8080

Thought for 7s

Yes — this is a classic CKAD Service verification pattern.

   kubectl expose deploy foo --port=6262 --target-port=8080
         Bash

This creates a Service named foo for the Deployment foo .

Meaning:

   Service port: 6262
   Pod/container port: 8080
   Service type: ClusterIP by default

So traffic flow is:

   Client inside cluster
            |
            v
   Service foo:6262
            |
            v
   Pod IP:8080

Example:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=38)

</details>

### Page 39

<details>
<summary>foo Service ClusterIP: 10.96.120.55 Port: 6262 TargetPort: 8080 The Serv</summary>

~~~~text
   foo Service
   ClusterIP: 10.96.120.55
   Port: 6262
   TargetPort: 8080

The Service receives traffic on 6262, then forwards it to the selected Pods on 8080.

Command 1

   kubectl get service foo
         Bash

You may see something like:

   NAME    TYPE         CLUSTER-IP     EXTERNAL-IP   PORT(S)      AGE
   foo     ClusterIP    10.96.120.55   <none>        6262/TCP     20s

Important point:

   PORT(S) = 6262/TCP

That is the Service port, not the container port.

Command 2

   kubectl get endpoints foo
         Bash

You may see:

   NAME    ENDPOINTS                                      AGE
   foo     10.42.1.12:8080,10.42.2.15:8080,10.42.3.20:8080     20s

This means:

   The Service foo forwards traffic to 3 Pods.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=39)

</details>

### Page 40

<details>
<summary>Each Pod receives traffic on port 8080. Because the Deployment has 3 rep</summary>

~~~~text
   Each Pod receives traffic on port 8080.

Because the Deployment has 3 replicas.

Service port vs targetPort
Very important for CKAD:

   ports:
   - port: 6262
         targetPort: 8080
          YAML

Meaning:

   port            = Service port
   targetPort = Container/Pod port

So:

   foo:6262       --->   pod-ip:8080

Generated Service YAML
The command roughly creates something like this:

   apiVersion: v1
   kind: Service
   metadata:
         name: foo
   spec:
         type: ClusterIP
         selector:
           app: foo
         ports:
         - port: 6262
           targetPort: 8080
           protocol: TCP
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=40)

</details>

### Page 41

<details>
<summary>The most important part is the selector: selector: app: foo YAML The Ser</summary>

~~~~text
The most important part is the selector:

   selector:
         app: foo
          YAML

The Service sends traffic only to Pods whose labels match this selector.

CKAD verification workflow
After exposing the Deployment:

   kubectl get svc foo
   kubectl describe svc foo
   kubectl get endpoints foo
   kubectl get pods -l app=foo -o wide
          Bash
You should verify:

   Service exists
   Service port is 6262
   TargetPort is 8080
   Endpoints are not empty
   Endpoints point to the Pod IPs
   Pods are Ready

If endpoints are empty
If this returns:

   ENDPOINTS: <none>

Then usually one of these is wrong:

   kubectl describe svc foo
          Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=41)

</details>

### Page 42

<details>
<summary>Check selector: Selector: app=foo Then compare with Pod labels: kubectl</summary>

~~~~text
Check selector:

   Selector: app=foo

Then compare with Pod labels:

   kubectl get pods --show-labels
         Bash

Also check Pods are Ready:

   kubectl get pods -l app=foo
         Bash

Pods must be Ready to appear in Service endpoints.

Memory trick

   kubectl get svc foo       = shows Service IP and Service port
   kubectl get endpoints foo = shows real Pod IPs and target port

For your example:

   Service foo:6262
   forwards to
   3 replica Pods on port 8080

                                                                    kubectl get endpoints

Thought for 4s

 kubectl get endpoints shows the real backend Pod IPs behind a Service.

Think of it like:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=42)

</details>

### Page 43

<details>
<summary>Service = stable virtual IP/name Endpoints = real Pods receiving the tra</summary>

~~~~text
   Service = stable virtual IP/name
   Endpoints = real Pods receiving the traffic

Example:

   kubectl get endpoints
         Bash

Output:

   NAME         ENDPOINTS                                      AGE
   foo          10.42.1.12:8080,10.42.2.15:8080,10.42.3.20:8080     2m
   kubernetes   10.0.0.1:6443                                  5d

For Service foo , this means:

   foo Service forwards traffic to:
   - Pod IP 10.42.1.12 on port 8080
   - Pod IP 10.42.2.15 on port 8080
   - Pod IP 10.42.3.20 on port 8080

So if you created:

   kubectl expose deploy foo --port=6262 --target-port=8080
         Bash

Then:

   kubectl get svc foo
         Bash

shows:

   Service port = 6262

And:

         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=43)

</details>

### Page 44

<details>
<summary>kubectl get endpoints foo shows: Pod target port = 8080 Traffic flow: fo</summary>

~~~~text
   kubectl get endpoints foo

shows:

   Pod target port = 8080

Traffic flow:

   foo Service:6262   --->    Pod IP:8080

Very important CKAD use
Use it to check if a Service is really connected to Pods:

   kubectl get endpoints foo
         Bash

Good result:

   foo    10.42.1.12:8080,10.42.2.15:8080

Bad result:

   foo    <none>

 <none> means the Service has no backend Pods. Usually one of these is wrong:

   kubectl describe svc foo
   kubectl get pods --show-labels
         Bash

Check:

   Service selector must match Pod labels
   Pods must be Ready
   targetPort must match the container port

CKAD memory trick:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=44)

</details>

### Page 45

<details>
<summary>kubectl get svc = Service virtual IP + service port kubectl get endpoint</summary>

~~~~text
   kubectl get svc      = Service virtual IP + service port
   kubectl get endpoints = real Pod IPs + target port

                               give me this in a pdf file for revision to the ckad exam for
                               adhd person: ![](https://gaforgithub.azurewebsites.net/api?
                               repo=CKAD-exercises/configuration&empty)
                               # Configuration (18%)

                               [ConfigMaps](#configmaps)

                               [SecurityContext](#securitycontext)

                               [Resource Requests and Limits](#resource-requests-and-
                               limits)
                               Show more

Thought for 3m 59s

Done — I created the organized ADHD-friendly CKAD Configuration revision PDF and
checked the rendered pages.

Download the PDF

                               Aide-mémoire
                               Aide-mémoire kubectl : commandes essentielles pour
                               l'administration de clusters Kubernetes
                               SFEIR Institute
                               •
                               4 mars 2026
                               Administration cluster Kubernetes
                               Dans cette section
                               Guide complet
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=45)

</details>

### Page 46

<details>
<summary>Guide complet : installer un cluster Kubernetes multi- nœuds avec kubead</summary>

~~~~text
                                  Guide complet : installer un cluster Kubernetes multi-
                                  nœuds avec kubeadm
                                  Show more

Thought for 10s

Voici une version organisée, propre et utile pour révision Kubernetes / CKAD-CKA, sans
les parties marketing.

Aide-mémoire kubectl — Version organisée
0. Setup rapide pour examen

   alias k=kubectl
   alias kgp='kubectl get pods'
   alias kgs='kubectl get svc'
   export do='--dry-run=client -o yaml'
   export now='--force --grace-period=0'

         B h
Vim YAML :

   cat >> ~/.vimrc << 'EOF'
   set number
   set tabstop=2
   set shiftwidth=2
   set expandtab
   EOF

Commandes à vérifier toujours :

   kubectl config current-context
   kubectl config get-contexts
   kubectl config use-context <context>
         Bash

1. Commandes essentielles kubectl
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=46)

</details>

### Page 47

<details>
<summary>Action Commande Lister kubectl get Voir détails kubectl describe Créer /</summary>

~~~~text
Action                              Commande

Lister                              kubectl get

Voir détails                        kubectl describe

Créer / modifier                    kubectl apply -f

Supprimer                           kubectl delete

Éditer                              kubectl edit

Logs                                kubectl logs

Shell dans un Pod                   kubectl exec -it

Générer YAML                        --dry-run=client -o yaml

Exemples :

   kubectl get pods
   kubectl get pods -A
   kubectl get pods -o wide
   kubectl describe pod <pod>
   kubectl apply -f file.yaml
   kubectl delete pod <pod>

2. Pods
Lister les Pods

   kubectl get pods
   kubectl get pods -A
   kubectl get pods -o wide
   kubectl get pods --show-labels
         Bash

Filtrer avec labels
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=47)

</details>

### Page 48

<details>
<summary>kubectl get pods -l app=nginx kubectl get pods -l app=nginx,env=prod Bas</summary>

~~~~text
   kubectl get pods -l app=nginx
   kubectl get pods -l app=nginx,env=prod
         Bash

Trier par date

   kubectl get pods --sort-by='.metadata.creationTimestamp'
         Bash

Générer un Pod YAML

   kubectl run nginx --image=nginx $do > pod.yaml
         Bash

Créer un Pod directement

   kubectl run nginx --image=nginx
         Bash

Supprimer rapidement

   kubectl delete pod nginx --force --grace-period=0
         Bash

Ou avec variable :

   kubectl delete pod nginx $now
         Bash

3. Deployments et ReplicaSets
Créer un Deployment
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=48)

</details>

### Page 49

<details>
<summary>kubectl create deployment nginx --image=nginx Bash Avec replicas : kubec</summary>

~~~~text
   kubectl create deployment nginx --image=nginx
         Bash

Avec replicas :

   kubectl create deployment nginx --image=nginx --replicas=3
         Bash

Générer YAML :

   kubectl create deployment nginx --image=nginx --replicas=3 $do > deploy.yaml
         Bash

Vérifier

   kubectl get deployment
   kubectl get rs
   kubectl get pods -l app=nginx
   kubectl rollout status deployment/nginx
         Bash

Scale

   kubectl scale deployment/nginx --replicas=5
         Bash

Update image

   kubectl set image deployment/nginx nginx=nginx:1.25
         Bash

Rollout

   kubectl rollout status deployment/nginx
   kubectl rollout history deployment/nginx
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=49)

</details>

### Page 50

<details>
<summary>kubectl rollout pause deployment/nginx kubectl rollout resume deployment</summary>

~~~~text
   kubectl rollout pause deployment/nginx
   kubectl rollout resume deployment/nginx
   kubectl rollout undo deployment/nginx
   kubectl rollout undo deployment/nginx --to-revision=2

4. Services et Endpoints
Exposer un Pod

   kubectl expose pod nginx --port=80 --name=nginx-svc
         Bash

Exposer un Deployment

   kubectl expose deployment nginx --port=80 --type=ClusterIP
         Bash

Avec targetPort :

   kubectl expose deployment foo --port=6262 --target-port=8080
         Bash

Signification :

   Service foo:6262   --->   Pod IP:8080

Vérifier le Service

   kubectl get svc
   kubectl get svc -o wide
   kubectl describe svc <service>
         Bash

Vérifier les Endpoints
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=50)

</details>

### Page 51

<details>
<summary>kubectl get endpoints kubectl get endpoints &lt;service&gt; Bash Si endpoints</summary>

~~~~text
   kubectl get endpoints
   kubectl get endpoints <service>
         Bash

Si endpoints = <none> , vérifier :

   kubectl describe svc <service>
   kubectl get pods --show-labels
   kubectl get pods -l <selector>
         Bash

Causes fréquentes :

   Selector du Service incorrect
   Labels des Pods incorrects
   Pods pas Ready
   targetPort incorrect

5. Namespaces et contextes
Namespaces

   kubectl get namespaces
   kubectl create namespace staging
   kubectl get all -n kube-system
         Bash

Définir namespace par défaut :

   kubectl config set-context --current --namespace=production
         Bash

Contextes
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=51)

</details>

### Page 52

<details>
<summary>kubectl config current-context kubectl config get-contexts kubectl Bashc</summary>

~~~~text
   kubectl config current-context
   kubectl config get-contexts
   kubectl
       Bashconfig use-context <context>
   kubectl config view --minify

Règle examen :

   Toujours vérifier le contexte avant de répondre.

6. Logs et debugging
Logs simples

   kubectl logs <pod>
   kubectl logs <pod> -f
   kubectl logs <pod> --tail=100
         Bash

CrashLoopBackOff
Commande très importante :

   kubectl logs <pod> --previous
         Bash

Puis :

   kubectl describe pod <pod>
   kubectl get events --sort-by='.lastTimestamp'
         Bash

Multi-container Pod

   kubectl logs <pod> -c <container>
   kubectl exec -it <pod> -c <container> -- /bin/sh
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=52)

</details>

### Page 53

<details>
<summary>Shell dans un Pod kubectl exec -it &lt;pod&gt; -- /bin/sh kubectl exec -it &lt;po</summary>

~~~~text
Shell dans un Pod

   kubectl exec -it <pod> -- /bin/sh
   kubectl exec -it <pod> -- /bin/bash
         Bash

Tester une commande dans un Pod

   kubectl exec <pod> -- env
   kubectl exec <pod> -- ls /etc
   kubectl exec <pod> -- cat /etc/config/key
         Bash

7. Events
Voir les events récents

   kubectl get events --sort-by='.lastTimestamp'
         Bash

Events Warning seulement

   kubectl get events --field-selector type=Warning
         Bash

Events d’un namespace

   kubectl get events -n production --sort-by='.lastTimestamp'
         Bash

À retenir :

   describe + logs + events = trio de debug Kubernetes
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=53)

</details>

### Page 54

<details>
<summary>8. ConfigMaps Créer depuis literal kubectl create configmap app-config -</summary>

~~~~text
8. ConfigMaps
Créer depuis literal

   kubectl create configmap app-config --from-literal=DB_HOST=mysql.default.svc
          Bash

Créer depuis fichier

   kubectl create configmap app-config --from-file=config.properties
          Bash

Voir le contenu

   kubectl get configmap app-config -o yaml
   kubectl describe configmap app-config
          Bash

Éditer

   kubectl edit configmap app-config
          Bash

Injecter ConfigMap en variable d’environnement

   env:
   - name: DB_HOST
         valueFrom:
           configMapKeyRef:
             name: app-config
             key: DB_HOST

Injecter tout le ConfigMap
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=54)

</details>

### Page 55

<details>
<summary>envFrom: - configMapRef: name: app-config YAML Monter ConfigMap comme vo</summary>

~~~~text
   envFrom:
   - configMapRef:
          name: app-config
          YAML

Monter ConfigMap comme volume

   volumes:
   - name: config-volume
         configMap:
           name: app-config

   containers:
   - name: nginx
         image: nginx
         volumeMounts:
         - name: config-volume
           mountPath: /etc/config

9. Secrets
Créer un Secret

   kubectl create secret generic db-creds \
         --from-literal=username=admin \
         --from-literal=password=S3cureP@ss
          Bash

Créer un Secret TLS

   kubectl create secret tls my-tls-secret \
         --cert=tls.crt \
         --key=tls.key
          Bash

Voir le Secret
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=55)

</details>

### Page 56

<details>
<summary>kubectl get secret db-creds -o yaml kubectl describe secret db-creds Bas</summary>

~~~~text
   kubectl get secret db-creds -o yaml
   kubectl describe secret db-creds
          Bash

Décoder une valeur

   kubectl get secret db-creds -o jsonpath='{.data.password}' | base64 -d
          Bash

Secret en variable d’environnement

   env:
   - name: PASSWORD
         valueFrom:
           secretKeyRef:
             name: db-creds
             key: password

Secret en volume

   volumes:
   - name: secret-volume
         secret:
           secretName: db-creds

   containers:
   - name: nginx
         image: nginx
         volumeMounts:
         - name: secret-volume
           mountPath: /etc/secrets
           readOnly: true

10. Resource Requests et Limits
Exemple Pod avec ressources
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=56)

</details>

### Page 57

<details>
<summary>apiVersion: v1 kind: Pod metadata: name: nginx spec: containers: - name:</summary>

~~~~text
   apiVersion: v1
   kind: Pod
   metadata:
         name: nginx
   spec:
         containers:
         - name: nginx
           image: nginx
           resources:
             requests:
               cpu: "100m"
               memory: "256Mi"
             limits:
               cpu: "200m"
               memory: "512Mi"

Vérifier

   kubectl describe pod nginx
          Bash

Chercher :

   Requests
   Limits

11. LimitRange
Un LimitRange définit des limites par Pod ou Container dans un namespace.

Exemple

   apiVersion: v1
   kind: LimitRange
   metadata:
         name: ns-memory-limit
         namespace: limitrange
   spec:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=57)

</details>

### Page 58

<details>
<summary>limits: - type: Pod min: memory: &quot;100Mi&quot; max: memory: &quot;500Mi&quot; Vérifier k</summary>

~~~~text
         limits:
         - type: Pod
           min:
             memory: "100Mi"
           max:
             memory: "500Mi"

Vérifier

   kubectl get limitrange -n limitrange
   kubectl describe limitrange ns-memory-limit -n limitrange
          Bash

Erreur fréquente :

   maximum memory usage per Pod is 500Mi

12. ResourceQuota
Un ResourceQuota limite les ressources totales dans un namespace.

Créer namespace

   kubectl create ns one
          Bash

Exemple ResourceQuota

   apiVersion: v1
   kind: ResourceQuota
   metadata:
         name: my-rq
         namespace: one
   spec:
         hard:
           requests.cpu: "1"
           requests.memory: 1Gi
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=58)

</details>

### Page 59

<details>
<summary>limits.cpu: &quot;2&quot; limits.memory: 2Gi YAML Version impérative kubectl creat</summary>

~~~~text
          limits.cpu: "2"
          limits.memory: 2Gi
          YAML

Version impérative

   kubectl create quota my-rq \
         --namespace=one \
         --hard=requests.cpu=1,requests.memory=1Gi,limits.cpu=2,limits.memory=2Gi
          Bash

Vérifier

   kubectl get resourcequota -n one
   kubectl describe resourcequota my-rq -n one
          Bash

Erreur classique :

   exceeded quota

13. ServiceAccounts
Lister

   kubectl get sa
   kubectl get sa -A
          Bash

Créer

   kubectl create serviceaccount myuser
          Bash

Ou court :
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=59)

</details>

### Page 60

<details>
<summary>kubectl create sa myuser Bash Utiliser dans un Pod apiVersion: v1 kind:</summary>

~~~~text
   kubectl create sa myuser
          Bash

Utiliser dans un Pod

   apiVersion: v1
   kind: Pod
   metadata:
         name: nginx
   spec:
         serviceAccountName: myuser
         containers:
         - name: nginx
          image: nginx

Vérifier

   kubectl get pod nginx -o jsonpath='{.spec.serviceAccountName}'
          Bash

Créer un token

   kubectl create token myuser
          Bash

14. Nodes — plutôt CKA que CKAD
Lister les nodes

   kubectl get nodes
   kubectl get nodes -o wide
   kubectl describe node <node>
          Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=60)

</details>

### Page 61

<details>
<summary>Ressources kubectl top nodes kubectl top pods Bash Maintenance node kube</summary>

~~~~text
Ressources

   kubectl top nodes
   kubectl top pods
         Bash

Maintenance node

   kubectl cordon <node>
   kubectl drain <node> --ignore-daemonsets --delete-emptydir-data
   kubectl uncordon <node>
         Bash

Taints

   kubectl describe node <node> | grep Taints
   kubectl taint nodes <node> key=value:NoSchedule
         Bash

Pour CKAD, connaître ces commandes est utile, mais ce n’est pas le cœur de l’examen.

15. Debug réseau
Pod temporaire BusyBox

   kubectl run test --rm -it --image=busybox:1.28 -- sh
         Bash

Dedans :

   wget -qO- http://service-name:80
   nslookup service-name
         Bash

Pod curl
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=61)

</details>

### Page 62

<details>
<summary>kubectl run test-curl --rm -it --image=curlimages/curl -- sh Bash Dedans</summary>

~~~~text
   kubectl run test-curl --rm -it --image=curlimages/curl -- sh
         Bash

Dedans :

   curl -v http://service-name:80
         Bash

Vérifier DNS Service

   kubectl exec <pod> -- nslookup <service>
         Bash

16. Ingress
Lister

   kubectl get ingress
   kubectl get ingress -A
         Bash

Décrire

   kubectl describe ingress <name>
         Bash

Voir les IngressClass

   kubectl get ingressclass
         Bash

Tester
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=62)

</details>

### Page 63

<details>
<summary>curl -H &quot;Host: example.com&quot; http://&lt;ingress-ip&gt;/path Bash Erreurs fréque</summary>

~~~~text
   curl -H "Host: example.com" http://<ingress-ip>/path
         Bash

Erreurs fréquentes :

Erreur                                 Cause probable

404                                    Host/path incorrect

502                                    Service backend sans endpoints

503                                    Pods backend pas Ready

17. Commandes de génération YAML — très importantes
CKAD
Pod

   kubectl run nginx --image=nginx $do > pod.yaml
         Bash

Deployment

   kubectl create deployment nginx --image=nginx $do > deploy.yaml
         Bash

Service

   kubectl expose pod nginx --port=80 --name=nginx-svc $do > svc.yaml
         Bash

ConfigMap

         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=63)

</details>

### Page 64

<details>
<summary>kubectl create configmap app-config --from-literal=key=value $do &gt; cm.ya</summary>

~~~~text
   kubectl create configmap app-config --from-literal=key=value $do > cm.yaml

Secret

   kubectl create secret generic mysecret --from-literal=password=mypass $do > secret.yaml
         Bash

À retenir :

   Generate → Edit → Apply → Verify

Exemple :

   kubectl run nginx --image=nginx $do > pod.yaml
   vi pod.yaml
   kubectl apply -f pod.yaml
   kubectl get pod nginx
   kubectl describe pod nginx

         B h

18. Problèmes fréquents
Problème                         Cause probable                   Commande utile

 CrashLoopBackOff                App crash                        kubectl logs <pod> --previous

 ImagePullBackOff                Image incorrecte ou registry     kubectl describe pod <pod>
                                 privé

 Pending                         Pas de ressources, PVC,          kubectl describe pod <pod>
                                 nodeSelector

 OOMKilled                       Mémoire insuffisante             kubectl describe pod <pod>

Service sans endpoints           Selector/labels incorrects       kubectl get endpoints

Ingress 404                      Host/path incorrect              kubectl describe ingress
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=64)

</details>

### Page 65

<details>
<summary>Problème Cause probable Commande utile PVC unbound PV ou StorageClass ku</summary>

~~~~text
Problème                            Cause probable              Commande utile

PVC unbound                         PV ou StorageClass          kubectl get pv,pvc -A
                                    manquant

19. Workflow de troubleshooting rapide
Pod ne démarre pas

   kubectl get pod <pod>
   kubectl describe pod <pod>
   kubectl get events --sort-by='.lastTimestamp'
         Bash

Pod crash

   kubectl logs <pod>
   kubectl logs <pod> --previous
   kubectl describe pod <pod>
         Bash

Service ne marche pas

   kubectl get svc <service>
   kubectl get endpoints <service>
   kubectl describe svc <service>
   kubectl get pods --show-labels
         Bash

ConfigMap ou Secret pas chargé

   kubectl describe pod <pod>
   kubectl exec <pod> -- env
   kubectl exec <pod> -- ls /path
   kubectl exec <pod> -- cat /path/key
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=65)

</details>
