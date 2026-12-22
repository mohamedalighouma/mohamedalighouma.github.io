[← Study index](README.md) · [Exercises](practice.md)

# Full study archive

[All sections](source-00.md) · Pages 131–195

### Page 131

<details>
<summary>alias k=kubectl Bash export do=&quot;--dry-run=client -o yaml&quot; Takes: ~3 seco</summary>

~~~~text
   alias k=kubectl
       Bash
   export do="--dry-run=client -o yaml"

Takes:

   ~3 seconds

Then the entire exam becomes faster.

What IS worth practicing
Practice using:

   k
   $do
   kubectl explain
   kubectl auth can-i
         Bash
until it becomes automatic.

That gives real speed safely.

Small improvement for your aliases
If you want cleaner setup during practice:

   alias k='kubectl'
   export do='--dry-run=client -o yaml'
         Bash

Single quotes are cleaner in shell aliases/exports.

Best CKAD setup block
This is the one many people use:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=1)

</details>

### Page 132

<details>
<summary>alias k=&#x27;kubectl&#x27; export do=&#x27;--dry-run=client -o yaml&#x27; complete -F __sta</summary>

~~~~text
   alias k='kubectl'
   export do='--dry-run=client -o yaml'
   complete -F __start_kubectl k
         Bash

The last line gives autocomplete for k .

Example:

   k get po<TAB>

becomes:

   k get pods

Huge quality-of-life improvement during the exam.

                                                 on the exam it's legal or not legal do that

As far as the official CKAD rules go, the generally accepted and safe approach is:

   Typing aliases manually inside the exam terminal = normal and accepted

Example:

   alias k='kubectl'
   export do='--dry-run=client -o yaml'
         Bash

This is extremely common in CKAD/CKA preparation.

What becomes risky is:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=2)

</details>

### Page 133

<details>
<summary>External automation tools Macro software Auto typing tools Scripts injec</summary>

~~~~text
   External automation tools
   Macro software
   Auto typing tools
   Scripts injected from outside
   Clipboard automation
   Keyboard remappers that auto-paste commands

because proctored exams can consider those external assistance or automation.

So your PowerToys Keyboard Manager setup is in a gray/risky area.

Even if harmless, the safer exam strategy is:

   Do NOT depend on external Windows automation.

Instead:
 1. Start exam
 2. Open terminal
 3. Paste/type:

   alias k='kubectl'
   export do='--dry-run=client -o yaml'
   complete -F __start_kubectl k
         Bash

That is fully normal and commonly used.

My recommendation:

   Use the alias setup manually.
   Do not use PowerToys/macros during the real exam.

You avoid any ambiguity with exam rules and avoid technical surprises.

                                   Sources

                               Give me the most common problems and questions and
                               the steps to resolve them, foe example if the problem is
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=3)

</details>

### Page 134

<details>
<summary>++++ so you must check ++++ because the proble is or is or is and it&#x27;s 8</summary>

~~~~text
                                ++++ so you must check ++++ because the proble is or is
                                or is and it's 80% and 10% and 5% and the question kkkk
                                is always on the exam and the questions llllll are rarely on
                                the exam and you will do that and that and this question is
                                alwas with piege and .......... i want complete guide for the
                                exam

CKAD Exam — Real Survival Guide
Most Common Problems, Traps, Questions & Fast Fix Workflows
This is the stuff that repeatedly appears in CKAD-style exams and mock exams.

The goal is:

   See problem
   Recognize pattern
   Run exact checks
   Fix fast
   Move on

0. THE MOST IMPORTANT CKAD RULE
CKAD is mostly:

   Debugging + verification + speed

NOT memorization.

1. MOST COMMON QUESTION TYPES (VERY IMPORTANT)
Approximate frequency from CKAD-style practice exams:
Topic                                                    Frequency

Pods / Deployments / Services                            ~90%

ConfigMaps / Secrets                                     ~80%
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=4)

</details>

### Page 135

<details>
<summary>Topic Frequency Resource limits / requests ~70% Probes ~70% Multi-contai</summary>

~~~~text
Topic                                Frequency

Resource limits / requests           ~70%

Probes                               ~70%

Multi-container Pods                 ~60%

RBAC basics                          ~50%

NetworkPolicy                        ~40%

Ingress                              ~40%

PVC / volumes                        ~40%

Helm                                 ~30%

StatefulSet                          ~20%

CRDs / Operators                     ~10%

2. THE BIGGEST CKAD TRAP
WRONG CONTEXT
Before EVERY question:

   kubectl config current-context
         Bash

This mistake destroys people.

Perfect answer in wrong cluster:

   ZERO points
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=5)

</details>

### Page 136

<details>
<summary>3. MOST COMMON REAL PROBLEM SERVICE NOT WORKING This is probably the #1</summary>

~~~~text
3. MOST COMMON REAL PROBLEM
SERVICE NOT WORKING
This is probably the #1 debugging scenario.

Symptoms

      curl fails
      wget fails
      No response
      Timeout

80% cause
Selector mismatch
Service selector does not match Pod labels.

FIRST COMMANDS

      k get svc
      k describe svc
      k get endpoints
      k get pods --show-labels
         Bash

IMPORTANT
If:

      k get endpoints
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=6)

</details>

### Page 137

<details>
<summary>shows: &lt;none&gt; then usually: Cause Probability Wrong selector ~80% Pods n</summary>

~~~~text
shows:

   <none>

then usually:

Cause                         Probability

Wrong selector                ~80%

Pods not Ready                ~15%

Wrong namespace               ~5%

FAST FIX
Compare:

   k describe svc
          Bash

with:

   k get pods --show-labels
          Bash

COMMON EXAM TRAP
Service selector:

   selector:
         app: web
          YAML

Pod label:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=7)

</details>

### Page 138

<details>
<summary>labels: app: nginx YAML No endpoints. 4. POD RUNNING BUT APP STILL BROKE</summary>

~~~~text
      labels:
         app: nginx
            YAML

No endpoints.

4. POD RUNNING BUT APP STILL BROKEN
This is usually:

READINESS PROBE

Symptoms

      Pod = Running
      But Service doesn't work

70% cause
Readiness probe failing.

CHECK

      k get pods
            Bash

If:

      0/1

or:

      1/2
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=8)

</details>

### Page 139

<details>
<summary>then Pod is not Ready. NEXT COMMAND k describe pod &lt;pod&gt; Bash Read: Read</summary>

~~~~text
then Pod is not Ready.

NEXT COMMAND

   k describe pod <pod>
         Bash

Read:

   Readiness probe failed

MOST COMMON FIXES
Problem                     Fix

Wrong path                  Fix /health

Wrong port                  Match containerPort

App starts slowly           Add initialDelaySeconds

Timeout too short           Increase timeout

5. CRASHLOOPBACKOFF
EXTREMELY common.

FIRST RULE
NEVER do only:

   k logs pod
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=9)

</details>

### Page 140

<details>
<summary>ALWAYS DO k logs &lt;pod&gt; --previous Bash because container already restart</summary>

~~~~text
ALWAYS DO

   k logs <pod> --previous
         Bash

because container already restarted.

Causes frequency
Cause                                  Probability

App crash                              ~50%

Bad env vars                           ~20%

Bad command                            ~15%

Liveness probe                         ~10%

OOMKilled                              ~5%

CHECK FLOW

   k describe pod
   k logs pod --previous
         Bash

IMPORTANT EXAM TRAP
Container command mistake:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=10)

</details>

### Page 141

<details>
<summary>command: [&quot;sleep&quot;] YAML args: [&quot;hello&quot;] Container crashes instantly. 6.</summary>

~~~~text
   command: ["sleep"]
         YAML
   args: ["hello"]

Container crashes instantly.

6. IMAGEPULLBACKOFF
Very common beginner trap.

CHECK

   k describe pod
         Bash

Read Events.

Causes
Cause                           Probability

Wrong image name/tag            ~80%

Private registry auth           ~15%

Registry issue                  ~5%

EXAM TRAP

   image: nginxx
         YAML

Typo.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=11)

</details>

### Page 142

<details>
<summary>7. PENDING POD FIRST COMMAND k describe pod Bash Read: Events Most commo</summary>

~~~~text
7. PENDING POD

FIRST COMMAND

      k describe pod
         Bash

Read:

      Events

Most common causes
Cause                   Probability

PVC Pending             ~40%

Not enough resources    ~30%

Taints                  ~20%

Wrong nodeSelector      ~10%

CHECK PVC

      k get pvc
         Bash

If:

      Pending

then storage issue.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=12)

</details>

### Page 143

<details>
<summary>8. NETWORKPOLICY One of the HARDEST exam topics. BIGGEST RULE NetworkPol</summary>

~~~~text
8. NETWORKPOLICY
One of the HARDEST exam topics.

BIGGEST RULE
NetworkPolicies are:

   WHITELISTS

NOT blacklists.

Once a Pod is selected:
ONLY allowed traffic works.

BIGGEST EXAM TRAP
Policy selector matches NO pods.

CHECK

   k describe netpol
   k get pods --show-labels
         Bash

SECOND BIGGEST TRAP
DNS blocked.

Symptoms
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=13)

</details>

### Page 144

<details>
<summary>nslookup fails wget service-name fails TEST k exec pod -- nslookup kuber</summary>

~~~~text
   nslookup fails
   wget service-name fails

TEST

   k exec pod -- nslookup kubernetes.default
         Bash

FIX
Allow UDP/TCP 53.

9. INGRESS
Very common.

Most common causes
Cause                                          Probability

Wrong host                                     ~40%

Wrong service                                  ~30%

No endpoints                                   ~20%

Wrong path                                     ~10%

CHECK FLOW
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=14)

</details>

### Page 145

<details>
<summary>k describe ingress k get svc k get endpoints Bash HUGE EXAM TRAP Ingress</summary>

~~~~text
   k describe ingress
   k get svc
   k get endpoints
         Bash

HUGE EXAM TRAP
Ingress backend service exists…

BUT endpoints are empty.

Meaning:

   Service broken
   NOT ingress

10. RBAC

THE ONLY COMMAND THAT MATTERS

   kubectl auth can-i
         Bash

Example

   kubectl auth can-i get pods \
   --as system:serviceaccount:dev:app
         Bash

Most common RBAC traps
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=15)

</details>

### Page 146

<details>
<summary>Trap Frequency Wrong namespace ~40% RoleBinding points wrong Role ~30% W</summary>

~~~~text
Trap                                  Frequency

Wrong namespace                       ~40%

RoleBinding points wrong Role         ~30%

Wrong ServiceAccount name             ~20%

Using Role instead of ClusterRole     ~10%

FAST CHECK

   k describe rolebinding
         Bash

11. CONFIGMAPS
Very common.

Most common traps
Trap                                Frequency

Wrong key                           ~50%

Wrong mount path                    ~30%

Forgot envFrom                      ~20%

VERIFY
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=16)

</details>

### Page 147

<details>
<summary>k exec pod -- env Bash k exec pod -- ls /path 12. SECRETS Same logic as</summary>

~~~~text
   k exec pod -- env
       Bash
   k exec pod -- ls /path

12. SECRETS
Same logic as ConfigMaps.

BIGGEST TRAP
Forgetting base64.

VERIFY

   k get secret secret-name -o yaml
         Bash

Decode:

   echo VALUE | base64 -d
         Bash

13. RESOURCE LIMITS
VERY COMMON.

IMPORTANT CONCEPT
requests
Minimum guaranteed resources.

limits
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=17)

</details>

### Page 148

<details>
<summary>Maximum allowed resources. BIGGEST EXAM TRAP Mixing requests and limits.</summary>

~~~~text
Maximum allowed resources.

BIGGEST EXAM TRAP
Mixing requests and limits.

VERIFY

   k describe pod
         Bash

Read:

   Requests
   Limits

14. RESOURCEQUOTA

WHAT IT DOES
Namespace-level limits.

Common exam scenario
Pod creation fails:

   Exceeded quota

CHECK
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=18)

</details>

### Page 149

<details>
<summary>k describe quota -n namespace Bash MOST COMMON FIX Reduce requests/limit</summary>

~~~~text
   k describe quota -n namespace
         Bash

MOST COMMON FIX
Reduce requests/limits.

15. MULTI-CONTAINER PODS
VERY COMMON in CKAD.

Types
Pattern                            Meaning

Sidecar                            helper container

InitContainer                      setup before app

Ambassador                         proxy

Adapter                            transform output

BIGGEST INITCONTAINER TRAP
Main container never starts.

Because InitContainer failed.

CHECK
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=19)

</details>

### Page 150

<details>
<summary>Bash pod k describe Read: Init Containers 16. VOLUME QUESTIONS Very comm</summary>

~~~~text
       Bash pod
   k describe

Read:

   Init Containers

16. VOLUME QUESTIONS
Very common.

EmptyDir
Temporary shared storage.

Destroyed with Pod.

PVC
Persistent storage.

Survives Pod restart.

COMMON EXAM TRAP
Using EmptyDir when persistence needed.

VERIFY
Write file:

   echo hello > /data/test
         Bash

Restart Pod.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=20)

</details>

### Page 151

<details>
<summary>If file disappears: EmptyDir 17. HELM Appears sometimes. Most important</summary>

~~~~text
If file disappears:

   EmptyDir

17. HELM
Appears sometimes.

Most important commands

   helm list
   helm install
   helm upgrade
   helm rollback
   helm status

         B h

EXAM TRAP
Wrong namespace.

CHECK

   helm list -A
         Bash

18. MOST IMPORTANT DEBUGGING WORKFLOW
ALWAYS:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=21)

</details>

### Page 152

<details>
<summary>Step 1 k get pods Bash Step 2 k describe pod Bash Step 3 k logs pod Bash</summary>

~~~~text
Step 1

   k get pods
         Bash

Step 2

   k describe pod
         Bash

Step 3

   k logs pod
         Bash

If restart:

   k logs pod --previous
         Bash

Step 4

   k get events
         Bash

19. QUESTIONS THAT ARE ALMOST ALWAYS PRESENT
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=22)

</details>

### Page 153

<details>
<summary>Topic Almost guaranteed Pod creation YES Deployment YES Service YES Conf</summary>

~~~~text
Topic                        Almost guaranteed

Pod creation                 YES

Deployment                   YES

Service                      YES

ConfigMap                    YES

Secret                       YES

Resource limits              YES

Probes                       YES

20. QUESTIONS THAT ARE RARE
Topic                                       Rare

CRDs                                        Rare

Operators                                   Rare

Advanced scheduling                         Rare

Advanced security                           Rare

21. QUESTIONS THAT WASTE TIME
Usually:

   NetworkPolicy
   Ingress
   RBAC debugging

Do easier questions first.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=23)

</details>

### Page 154

<details>
<summary>22. BEST EXAM STRATEGY FIRST PASS Do easy questions ONLY. Get points qui</summary>

~~~~text
22. BEST EXAM STRATEGY

FIRST PASS
Do easy questions ONLY.

Get points quickly.

SECOND PASS
Do debugging questions.

LAST PASS
Do NetworkPolicy / hard RBAC.

23. GOLDEN COMMANDS TO MEMORIZE

   k get all
   k describe
   k logs
   k logs --previous
   k exec -it
   k get endpoints
   k get events
   kubectl explain
   kubectl auth can-i

24. THE REAL CKAD SECRET
People fail because:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=24)

</details>

### Page 155

<details>
<summary>panic slow debugging manual YAML writing People pass because: pattern re</summary>

~~~~text
   panic
   slow debugging
   manual YAML writing

People pass because:

   pattern recognition
   fast verification
   systematic debugging

                                 Give me that on a MindMap

    Edit

                                 The same but on pdf format
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=25)

</details>

### Page 156

<details>
<summary>Download the CKAD MindMap PDF Give me the max of the MOST COMMON REAL PR</summary>

~~~~text
Download the CKAD MindMap PDF

                            Give me the max of the MOST COMMON REAL PROBLEM
                            and MOST COMMON FIXES ont the exam i want to cover
                            100% of the exams common problems and common fixes

CKAD — The Ultimate “Most Common Problems & Fixes”
Guide
The patterns that cover MOST real exam debugging scenarios
If you master these workflows, you cover a massive part of CKAD troubleshooting.

The exam repeats the SAME patterns again and again.

1. SERVICE NOT WORKING
MOST COMMON CKAD PROBLEM

Symptoms

   curl fails
   wget fails
   timeout
   connection refused

FIRST COMMANDS

   k get svc
   k describe svc
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=26)

</details>

### Page 157

<details>
<summary>k get endpoints k get pods --show-labels Bash ROOT CAUSES Cause Frequenc</summary>

~~~~text
      k get endpoints
      k get pods --show-labels
          Bash

ROOT CAUSES
Cause                            Frequency

Selector mismatch                ~80%

Pods not Ready                   ~15%

Wrong namespace                  ~5%

MOST COMMON FIX
Fix selector
Service:

      selector:
         app: web
          YAML

Pods:

      labels:
         app: nginx
          YAML

Mismatch.

Fix labels or selector.

HUGE RULE
If:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=27)

</details>

### Page 158

<details>
<summary>k get endpoints Bash shows: &lt;none&gt; then: Service cannot reach Pods 2. PO</summary>

~~~~text
      k get endpoints
            Bash

shows:

      <none>

then:

      Service cannot reach Pods

2. POD RUNNING BUT APP STILL NOT WORKING

Symptoms

      Pod Running
      But Service fails

MOST COMMON CAUSE
Readiness probe failing

CHECK

      k get pods
            Bash

If:

      0/1
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=28)

</details>

### Page 159

<details>
<summary>or: 1/2 then Pod not Ready. NEXT CHECK k describe pod Bash MOST COMMON F</summary>

~~~~text
or:

   1/2

then Pod not Ready.

NEXT CHECK

   k describe pod
         Bash

MOST COMMON FIXES
Problem               Fix

Wrong path            Fix /health

Wrong port            Match app port

App slow startup      Add initialDelaySeconds

Timeout too short     Increase timeout

3. CRASHLOOPBACKOFF
SUPER COMMON

FIRST RULE
Always use:

         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=29)

</details>

### Page 160

<details>
<summary>k logs pod --previous NOT only: k logs pod Bash ROOT CAUSES Cause Freque</summary>

~~~~text
   k logs pod --previous

NOT only:

   k logs pod
         Bash

ROOT CAUSES
Cause                            Frequency

App crash                        ~50%

Missing env vars                 ~20%

Bad command/args                 ~15%

Liveness probe                   ~10%

OOMKilled                        ~5%

CHECK FLOW

   k describe pod
   k logs pod --previous
         Bash

MOST COMMON FIXES
Problem                    Fix

Missing env                Add ConfigMap/Secret

Bad command                Fix args
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=30)

</details>

### Page 161

<details>
<summary>Problem Fix Probe too aggressive Increase delays OOMKilled Increase memo</summary>

~~~~text
Problem                 Fix

Probe too aggressive    Increase delays

OOMKilled               Increase memory

4. IMAGEPULLBACKOFF

CHECK

   k describe pod
         Bash

Read Events.

ROOT CAUSES
Cause                         Frequency

Wrong image/tag               ~80%

Private registry auth         ~15%

Registry unavailable          ~5%

MOST COMMON FIX
Fix typo.

Example:

         YAML
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=31)

</details>

### Page 162

<details>
<summary>image: nginxx Should be: image: nginx YAML 5. PENDING POD FIRST CHECK k</summary>

~~~~text
   image: nginxx

Should be:

   image: nginx
         YAML

5. PENDING POD

FIRST CHECK

   k describe pod
         Bash

Read Events.

ROOT CAUSES
Cause                   Frequency

PVC Pending             ~40%

Not enough resources    ~30%

Taints                  ~20%

Wrong nodeSelector      ~10%

FIX FLOW

PVC issue
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=32)

</details>

### Page 163

<details>
<summary>k get pvc Bash If: Pending storage problem. Resource issue Insufficient</summary>

~~~~text
      k get pvc
         Bash

If:

      Pending

storage problem.

Resource issue

      Insufficient cpu
      Insufficient memory

Reduce requests.

Taint issue
Need tolerations.

6. NETWORKPOLICY NOT WORKING
VERY COMMON HARD QUESTION

BIG RULE
NetworkPolicies are:

      WHITELISTS

ROOT CAUSES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=33)

</details>

### Page 164

<details>
<summary>Cause Frequency Wrong selector ~50% Forgot ingress rule ~25% DNS blocked</summary>

~~~~text
Cause                                           Frequency

Wrong selector                                  ~50%

Forgot ingress rule                             ~25%

DNS blocked                                     ~20%

Wrong namespace selector                        ~5%

CHECK FLOW

   k describe netpol
   k get pods --show-labels
         Bash

DNS TEST

   k exec pod -- nslookup kubernetes.default
         Bash

If fails:

Allow port 53.

MOST COMMON FIX
Selector mismatch.

7. INGRESS NOT WORKING
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=34)

</details>

### Page 165

<details>
<summary>ROOT CAUSES Cause Frequency Wrong host ~40% Wrong service ~30% No endpoi</summary>

~~~~text
ROOT CAUSES
Cause                               Frequency

Wrong host                          ~40%

Wrong service                       ~30%

No endpoints                        ~20%

Wrong path                          ~10%

CHECK FLOW

   k describe ingress
   k get svc
   k get endpoints
         Bash

BIGGEST TRAP
Ingress is fine.

Service behind ingress is broken.

FIX
Fix Service/endpoints.

8. CONFIGMAP ISSUES

ROOT CAUSES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=35)

</details>

### Page 166

<details>
<summary>Cause Frequency Wrong key ~50% Wrong mount path ~30% Forgot envFrom ~20%</summary>

~~~~text
Cause                         Frequency

Wrong key                     ~50%

Wrong mount path              ~30%

Forgot envFrom                ~20%

CHECK

   k exec pod -- env
   k exec pod -- ls /path
         Bash

FIX
Correct key/path.

9. SECRET ISSUES

ROOT CAUSES
Cause                           Frequency

Wrong key                       ~50%

Wrong mount path                ~25%

Forgot base64 understanding     ~25%

CHECK
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=36)

</details>

### Page 167

<details>
<summary>k get secret -o yaml Bash Decode: echo VALUE | base64 -d Bash 10. RESOUR</summary>

~~~~text
   k get secret -o yaml
         Bash

Decode:

   echo VALUE | base64 -d
         Bash

10. RESOURCE LIMITS / REQUESTS

BIGGEST TRAP
Confusing:

   requests
   vs
   limits

ROOT CAUSES
Cause                       Frequency

Requests too high           ~60%

Limits too low              ~40%

CHECK

   k describe pod
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=37)

</details>

### Page 168

<details>
<summary>FIX Adjust values. 11. RESOURCEQUOTA FAILURES Symptoms Exceeded quota Fo</summary>

~~~~text
FIX
Adjust values.

11. RESOURCEQUOTA FAILURES

Symptoms

   Exceeded quota
   Forbidden

CHECK

   k describe quota -n namespace
         Bash

MOST COMMON FIX
Reduce requests/limits.

12. RBAC ACCESS DENIED

THE COMMAND

   kubectl auth can-i
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=38)

</details>

### Page 169

<details>
<summary>ROOT CAUSES Cause Frequency Wrong namespace ~40% Wrong RoleBinding ~30%</summary>

~~~~text
ROOT CAUSES
Cause                            Frequency

Wrong namespace                  ~40%

Wrong RoleBinding                ~30%

Wrong ServiceAccount             ~20%

Role vs ClusterRole confusion    ~10%

CHECK FLOW

   k describe rolebinding
   kubectl auth can-i
         Bash

FIX
Correct binding/namespace.

13. INITCONTAINER FAILURES

Symptoms
Main container never starts.

CHECK

         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=39)

</details>

### Page 170

<details>
<summary>Bash k describe pod Look: Init Containers ROOT CAUSES Cause Frequency Ba</summary>

~~~~text
         Bash
   k describe pod

Look:

   Init Containers

ROOT CAUSES
Cause                      Frequency

Bad command                ~50%

Missing dependency         ~30%

Wrong mount                ~20%

FIX
Fix InitContainer first.

14. VOLUME ISSUES

ROOT CAUSES
Cause                       Frequency

Wrong mountPath             ~50%

PVC not Bound               ~30%

Wrong volume name           ~20%
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=40)

</details>

### Page 171

<details>
<summary>CHECK k describe pod k get pvc Bash FIX Correct names/mounts. 15. MULTI-</summary>

~~~~text
CHECK

   k describe pod
   k get pvc
         Bash

FIX
Correct names/mounts.

15. MULTI-CONTAINER POD ISSUES

ROOT CAUSES
Cause                         Frequency

Wrong shared volume           ~50%

Wrong container name          ~30%

Sidecar not writing logs      ~20%

CHECK

   k describe pod
   k logs pod -c container
         Bash

FIX
Verify shared EmptyDir.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=41)

</details>

### Page 172

<details>
<summary>16. PROBE FAILURES EXTREMELY COMMON Readiness Controls traffic. Liveness</summary>

~~~~text
16. PROBE FAILURES
EXTREMELY COMMON

Readiness
Controls traffic.

Liveness
Restarts container.

Startup
Protects slow apps.

ROOT CAUSES
Cause                 Frequency

Wrong endpoint        ~50%

Wrong port            ~30%

Delays too short      ~20%

CHECK

   k describe pod
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=42)

</details>

### Page 173

<details>
<summary>FIX Correct endpoint/port/timing. 17. MOST IMPORTANT UNIVERSAL DEBUG FLO</summary>

~~~~text
FIX
Correct endpoint/port/timing.

17. MOST IMPORTANT UNIVERSAL DEBUG FLOW
ALWAYS:

Step 1

   k get pods
         Bash

Step 2

   k describe pod
         Bash

Step 3

   k logs pod
         Bash

If restarting:

   k logs pod --previous
         Bash

Step 4
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=43)

</details>

### Page 174

<details>
<summary>k get events Bash 18. THE COMMANDS THAT SOLVE MOST OF CKAD k describe k</summary>

~~~~text
   k get events
         Bash

18. THE COMMANDS THAT SOLVE MOST OF CKAD

   k describe
   k logs
   k logs --previous
   k get endpoints
   k get events
   kubectl auth can-i
   kubectl explain

19. QUESTIONS ALMOST ALWAYS PRESENT
Topic                   Frequency

Pod                     VERY HIGH

Deployment              VERY HIGH

Service                 VERY HIGH

ConfigMap               VERY HIGH

Secret                  VERY HIGH

Resources               VERY HIGH

Probes                  HIGH

20. QUESTIONS THAT COST THE MOST TIME
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=44)

</details>

### Page 175

<details>
<summary>Topic Danger NetworkPolicy HIGH Ingress HIGH RBAC debugging HIGH Do them</summary>

~~~~text
Topic                                             Danger

NetworkPolicy                                     HIGH

Ingress                                           HIGH

RBAC debugging                                    HIGH

Do them LAST if stuck.

21. THE REAL SECRET TO PASS CKAD
You do NOT need to memorize Kubernetes deeply.

You need:

   Pattern recognition
   Fast verification
   Systematic debugging

That’s what actually passes the exam.

                               Sources

                                                           give me more

CKAD Ultimate Survival Patterns — Part 2
The hidden traps, repeated exam tricks, and “why is this broken?”
scenarios
These are the things that repeatedly waste time in CKAD.

If you recognize them instantly:

   You become VERY fast.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=45)

</details>

### Page 176

<details>
<summary>22. SERVICE EXISTS BUT NO TRAFFIC You already checked endpoints. Endpoin</summary>

~~~~text
22. SERVICE EXISTS BUT NO TRAFFIC
You already checked endpoints.

Endpoints EXIST.

But app still fails.

MOST COMMON CAUSES
Cause                             Frequency

Wrong targetPort                  ~60%

App listening different port      ~30%

App binds localhost only          ~10%

CHECK

   k describe svc
   k describe pod
         Bash

IMPORTANT
Service:

   targetPort: 8080
         YAML

Container:

         YAML
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=46)

</details>

### Page 177

<details>
<summary>containerPort: 80 Mismatch. FIX Match ports. HUGE EXAM TRAP Service port</summary>

~~~~text
   containerPort: 80

Mismatch.

FIX
Match ports.

HUGE EXAM TRAP
Service port:

   port: 80
   targetPort: 8080
         YAML

This is VALID.

Do NOT confuse them.

23. DNS NOT WORKING

Symptoms

   nslookup fails
   service-name unresolved

CHECK

   k exec pod -- nslookup kubernetes.default
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=47)

</details>

### Page 178

<details>
<summary>ROOT CAUSES Cause Frequency NetworkPolicy blocks DNS ~50% Wrong service</summary>

~~~~text
ROOT CAUSES
Cause                                 Frequency

NetworkPolicy blocks DNS              ~50%

Wrong service name                    ~40%

Wrong namespace                       ~10%

FIX
Allow:

   UDP/TCP 53

IMPORTANT TRAP
Inside namespace:

   mysql

works.

Cross-namespace:

   mysql.default.svc.cluster.local

needed.

24. ENV VARIABLE NOT PRESENT

Symptoms
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=48)

</details>

### Page 179

<details>
<summary>App crashes Missing configuration CHECK k exec pod -- env Bash ROOT CAUS</summary>

~~~~text
   App crashes
   Missing configuration

CHECK

   k exec pod -- env
          Bash

ROOT CAUSES
Cause                       Frequency

Wrong key                   ~50%

Wrong ConfigMap name        ~30%

Forgot envFrom              ~20%

FIX
Verify:

   configMapKeyRef:
          YAML

vs:

   configMapRef:
          YAML

BIG difference.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=49)

</details>

### Page 180

<details>
<summary>25. SECRET MOUNTED BUT FILE EMPTY ROOT CAUSES Cause Frequency Wrong key</summary>

~~~~text
25. SECRET MOUNTED BUT FILE EMPTY

ROOT CAUSES
Cause                                 Frequency

Wrong key                             ~60%

Wrong mount path                      ~25%

Secret recreated wrong                ~15%

CHECK

   k exec pod -- ls /mount
   k exec pod -- cat /mount/file
         Bash

FIX
Correct secret key names.

26. DEPLOYMENT UPDATE NOT WORKING

CHECK

   k rollout status deployment/web
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=50)

</details>

### Page 181

<details>
<summary>ROOT CAUSES Cause Frequency Pods failing readiness ~50% Bad image ~30% C</summary>

~~~~text
ROOT CAUSES
Cause                      Frequency

Pods failing readiness     ~50%

Bad image                  ~30%

CrashLoopBackOff           ~20%

FIX FLOW

   k get pods
   k describe pod
   k logs pod
         Bash

HUGE TRAP
Deployment exists.

BUT:

   READY 0/3

Meaning rollout failed.

27. HPA NOT SCALING
Rare but possible.

ROOT CAUSES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=51)

</details>

### Page 182

<details>
<summary>Cause Frequency metrics-server missing ~50% No CPU requests ~40% Wrong t</summary>

~~~~text
Cause                         Frequency

metrics-server missing        ~50%

No CPU requests               ~40%

Wrong target                  ~10%

CHECK

   k top pods
          Bash

If fails:

metrics-server issue.

IMPORTANT TRAP
HPA requires:

   resources:
         requests:
          YAML

Without CPU requests:

   No scaling

28. POD CANNOT WRITE FILES

ROOT CAUSES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=52)

</details>

### Page 183

<details>
<summary>Cause Frequency runAsUser issue ~50% fsGroup missing ~30% ReadOnly volum</summary>

~~~~text
Cause                     Frequency

runAsUser issue           ~50%

fsGroup missing           ~30%

ReadOnly volume           ~20%

CHECK

   k exec pod -- id
   k exec pod -- ls -l
         Bash

FIX
Add:

   fsGroup:
   runAsUser:
         YAML

29. SECURITYCONTEXT QUESTIONS
VERY common.

MOST COMMON TASKS
Task                     Frequency

runAsUser                HIGH

runAsNonRoot             HIGH
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=53)

</details>

### Page 184

<details>
<summary>Task Frequency drop capabilities HIGH privileged false MEDIUM COMMON TRA</summary>

~~~~text
Task                         Frequency

drop capabilities            HIGH

privileged false             MEDIUM

COMMON TRAP
Container still runs root.

CHECK

   k exec pod -- id
          Bash

FIX

   securityContext:
         runAsUser: 1000
          YAML

30. CAPABILITIES QUESTIONS
Very common in CKAD.

MOST COMMON

   drop:

          YAML
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=54)

</details>

### Page 185

<details>
<summary>- ALL or: add: - NET_ADMIN YAML HUGE TRAP Wrong indentation. CHECK k get</summary>

~~~~text
   - ALL

or:

   add:
   - NET_ADMIN
         YAML

HUGE TRAP
Wrong indentation.

CHECK

   k get pod -o yaml
         Bash

31. LIVENESS PROBE KILLS HEALTHY APP
VERY common.

Symptoms

   Restart count increasing

CHECK

   k describe pod
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=55)

</details>

### Page 186

<details>
<summary>Read: Liveness probe failed ROOT CAUSES Cause Frequency initialDelaySeco</summary>

~~~~text
Read:

   Liveness probe failed

ROOT CAUSES
Cause                              Frequency

initialDelaySeconds too small      ~70%

Wrong endpoint                     ~20%

Wrong port                         ~10%

FIX
Increase delay.

32. POD CAN’T START AFTER NODE RESTART

ROOT CAUSES
Cause                           Frequency

EmptyDir data lost              ~60%

PVC issue                       ~40%

BIG LESSON

   EmptyDir is temporary
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=56)

</details>

### Page 187

<details>
<summary>33. DAEMONSET QUESTIONS Rare but possible. BIG RULE DaemonSet: 1 Pod per</summary>

~~~~text
33. DAEMONSET QUESTIONS
Rare but possible.

BIG RULE
DaemonSet:

   1 Pod per Node

CHECK

   k get ds
   k get pods -o wide
         Bash

MOST COMMON ISSUE
Taints.

FIX
Add tolerations.

34. STATEFULSET QUESTIONS
Rare but dangerous.

BIG RULE
Pods start in order:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=57)

</details>

### Page 188

<details>
<summary>0 → 1 → 2 MOST COMMON ISSUE PVC issue. CHECK k get pvc Bash 35. JOB FAIL</summary>

~~~~text
   0 → 1 → 2

MOST COMMON ISSUE
PVC issue.

CHECK

   k get pvc
         Bash

35. JOB FAILS

CHECK

   k logs job/name
         Bash

ROOT CAUSES
Cause                Frequency

Bad command          ~70%

Wrong image          ~20%

Missing dependency   ~10%
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=58)

</details>

### Page 189

<details>
<summary>36. CRONJOB NOT RUNNING BIGGEST TRAP People wait. DON’T. TEST MANUALLY k</summary>

~~~~text
36. CRONJOB NOT RUNNING

BIGGEST TRAP
People wait.

DON’T.

TEST MANUALLY

   kubectl create job --from=cronjob/myjob test
         Bash

37. INGRESS RETURNS 404

ROOT CAUSES
Cause                                             Frequency

Wrong host                                        ~50%

Wrong path                                        ~30%

Service broken                                    ~20%

TEST

   curl -H "Host: example.com" http://IP
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=59)

</details>

### Page 190

<details>
<summary>HUGE TRAP You MUST send Host header. 38. YAML GENERATION HACK NEVER STAR</summary>

~~~~text
HUGE TRAP
You MUST send Host header.

38. YAML GENERATION HACK

NEVER START EMPTY
Always:

   k run nginx --image=nginx --dry-run=client -o yaml
         Bash

BIG TIME SAVER
You avoid:

   apiVersion mistakes
   indentation mistakes
   field mistakes

39. kubectl explain = EXAM CHEATCODE
Forgot structure?

USE

   kubectl explain pod.spec.containers.livenessProbe
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=60)

</details>

### Page 191

<details>
<summary>HUGE ADVANTAGE Faster than docs. 40. THE MOST IMPORTANT CKAD SKILL NOT Y</summary>

~~~~text
HUGE ADVANTAGE
Faster than docs.

40. THE MOST IMPORTANT CKAD SKILL
NOT YAML.

NOT theory.

It is:

    Fast systematic debugging

THE UNIVERSAL EXAM FLOW

1

    k get pods
         Bash

2

    k describe pod
         Bash

3

    k logs pod
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=61)

</details>

### Page 192

<details>
<summary>If restart: k logs pod --previous Bash 4 k get svc k get endpoints Bash</summary>

~~~~text
If restart:

    k logs pod --previous
         Bash

4

    k get svc
    k get endpoints
         Bash

5

    kubectl auth can-i
         Bash

41. BIGGEST EXAM TIME WASTERS
Trap                            Danger

Writing YAML manually           EXTREME

Forgetting context              EXTREME

Ignoring Events                 EXTREME

Not checking endpoints          EXTREME

Debugging randomly              EXTREME

42. MOST IMPORTANT COMMANDS IN ENTIRE CKAD
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=62)

</details>

### Page 193

<details>
<summary>k describe k logs k logs --previous k get endpoints k get events kubectl</summary>

~~~~text
   k describe
   k logs
   k logs --previous
   k get endpoints
   k get events
   kubectl explain
   kubectl auth can-i

If you master these:

   You can solve most CKAD debugging questions.

                                 Sources

                                                            Give me more

CKAD Ultimate Survival Patterns — Part 3
The “hidden killer” scenarios that repeatedly appear in CKAD labs &
exams
This part focuses on:

   The weird bugs
   The sneaky traps
   The time-killers
   The “everything looks correct but still broken”

These are the things that separate:

   pass
   vs
   panic

43. POD IS RUNNING BUT CONTAINER NOT READY
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=63)

</details>

### Page 194

<details>
<summary>Symptoms STATUS = Running READY = 0/1 This confuses MANY people. IMPORTA</summary>

~~~~text
Symptoms

   STATUS = Running
   READY = 0/1

This confuses MANY people.

IMPORTANT

   Running ≠ Ready

MOST COMMON CAUSES
Cause                         Frequency

Readiness probe failing       ~70%

App startup incomplete        ~20%

Wrong probe port/path         ~10%

CHECK

   k describe pod
         Bash

Look for:

   Readiness probe failed

FIX
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=64)

</details>

### Page 195

<details>
<summary>Correct: path: port: initialDelaySeconds: YAML HUGE CKAD LESSON Services</summary>

~~~~text
Correct:

   path:
   port:
   initialDelaySeconds:
         YAML

HUGE CKAD LESSON
Services ONLY send traffic to:

   Ready Pods

44. POD KEEPS RESTARTING

CHECK

   k get pods
         Bash

Look:

   RESTARTS

MOST COMMON CAUSES
Cause                            Frequency

Liveness probe                   ~40%

App crash                        ~40%
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part2.pdf#page=65)

</details>
