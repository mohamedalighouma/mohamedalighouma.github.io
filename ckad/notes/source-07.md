[← Study index](README.md) · [Exercises](practice.md)

# Exam shortcuts • full edition

### Page 1

<details>
<summary>CKAD Exam Hacks &amp; Life Savers — ADHD Friendly This is the stuff that act</summary>

~~~~text
CKAD Exam Hacks & Life Savers — ADHD
Friendly

This is the stuff that actually saves points and time during the exam.

Not theory.

Not “learn Kubernetes deeply”.

This is:

How to survive the exam fast.

1. The REAL CKAD mindset

CKAD is NOT:

Can you memorize Kubernetes?

CKAD IS:

Can you create/fix/debug resources FAST?

2. The biggest CKAD secret

You do NOT need perfect YAML memory.

You need:

    kubectl

--dry-run=client

-o yaml

    kubectl explain
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Exam_Hacks_ADHD_Friendly.pdf#page=1)

</details>

### Page 2

<details>
<summary>These 2 commands carry the entire exam. 3. THE MOST IMPORTANT ALIAS Befo</summary>

~~~~text
These 2 commands carry the entire exam.

3. THE MOST IMPORTANT ALIAS

Before exam starts:

    alias k=kubectl

Massive time saver.

Optional:

    export do="--dry-run=client -o yaml"

Then:

    k run nginx --image=nginx $do > pod.yaml

Instead of:

    kubectl run nginx --image=nginx --dry-run=client -o yaml > pod.yaml

Over 20 questions:

Huge energy savings.

4. THE BIGGEST LIFE SAVER

NEVER WRITE YAML FROM SCRATCH

Bad:

Open empty file

Write entire YAML manually

You will:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Exam_Hacks_ADHD_Friendly.pdf#page=2)

</details>

### Page 3

<details>
<summary>Lose time Forget indentation Miss fields Make syntax mistakes Instead: A</summary>

~~~~text
Lose time

Forget indentation

Miss fields

Make syntax mistakes

Instead:

ALWAYS generate template

Pod:

      k run nginx --image=nginx $do > pod.yaml

Deployment:

      k create deployment web --image=nginx $do > deploy.yaml

Service:

      k expose deployment web --port=80 $do > svc.yaml

Then edit.

This alone can save:

20–30 minutes

5. kubectl explain = cheat code

Forgot YAML structure?

DON’T GOOGLE.

Use:

      kubectl explain pod.spec.containers.resources

Or:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Exam_Hacks_ADHD_Friendly.pdf#page=3)

</details>

### Page 4

<details>
<summary>kubectl explain deployment.spec.template.spec.containers.livenessProbe T</summary>

~~~~text
      kubectl explain deployment.spec.template.spec.containers.livenessProbe

This is MUCH faster than searching docs.

6. The CKAD exam pattern

Almost every question is:

Create

Fix

Debug

Verify

Not theory.

7. MOST COMMON CKAD QUESTION TYPES

A. Create Pod

Very common.

Example:

Create a pod nginx with image nginx:1.25

Fastest:

      k run nginx --image=nginx:1.25

B. Generate YAML and modify
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Exam_Hacks_ADHD_Friendly.pdf#page=4)

</details>

### Page 5

<details>
<summary>Example: Add resource limits Add securityContext Add ConfigMap Workflow:</summary>

~~~~text
Example:

Add resource limits

Add securityContext

Add ConfigMap

Workflow:

    k run nginx --image=nginx $do > pod.yaml

    vi pod.yaml

    k apply -f pod.yaml

C. Debug broken pod

VERY common.

Most important commands:

    k describe pod <pod>

    k logs <pod>

    k logs <pod> --previous

If CrashLoopBackOff:

    k logs <pod> --previous

This is HUGE.

D. Service not working

MOST COMMON ISSUE:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Exam_Hacks_ADHD_Friendly.pdf#page=5)

</details>

### Page 6

<details>
<summary>Selector mismatch Always check: k get svc k describe svc k get endpoints</summary>

~~~~text
Selector mismatch

Always check:

    k get svc

    k describe svc

    k get endpoints

    k get pods --show-labels

If endpoints show:

<none>

Your Service is not targeting Pods correctly.

E. Ingress not working

Always check:

    k describe ingress

    k get svc

    k get endpoints

Most common problems:

Wrong host

Wrong path

Wrong service name

No endpoints

F. RBAC
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Exam_Hacks_ADHD_Friendly.pdf#page=6)

</details>

### Page 7

<details>
<summary>THE command: kubectl auth can-i Example: kubectl auth can-i get pods \ -</summary>

~~~~text
THE command:

    kubectl auth can-i

Example:

    kubectl auth can-i get pods \

    --as=system:serviceaccount:dev:app-user \

-n dev

G. ConfigMap / Secret

Verification commands:

    k exec pod -- env

    k exec pod -- cat /path/file

H. Resource limits

Verify:

    k describe pod

Look for:

Requests:

Limits:

I. NetworkPolicy

Most important hack:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Exam_Hacks_ADHD_Friendly.pdf#page=7)

</details>

### Page 8

<details>
<summary>NetworkPolicies are whitelist rules. Once selected: Only explicitly allo</summary>

~~~~text
NetworkPolicies are whitelist rules.

Once selected:

Only explicitly allowed traffic works.

Verification:

    k get netpol

    k describe netpol

Testing:

    k run test --rm -it --image=busybox -- sh

Then inside:

    wget service-name

8. The BIGGEST debugging workflow

When something fails:

Step 1

    k get pods

Check:

STATUS

READY

RESTARTS

Step 2
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Exam_Hacks_ADHD_Friendly.pdf#page=8)

</details>

### Page 9

<details>
<summary>k describe pod &lt;pod&gt; Read: Events: Events solve HALF the exam. Step 3 k</summary>

~~~~text
    k describe pod <pod>

Read:

Events:

Events solve HALF the exam.

Step 3

    k logs <pod>

If restarting:

    k logs <pod> --previous

9. The GOLDEN CKAD COMMANDS

If you memorize ONLY these, you're already dangerous:

    k get all

    k describe pod

    k logs

    k exec -it

    k get events

    k get endpoints

    kubectl auth can-i

    kubectl explain
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Exam_Hacks_ADHD_Friendly.pdf#page=9)

</details>

### Page 10

<details>
<summary>10. Time management hack You have around: 2 hours 15–20 questions Meanin</summary>

~~~~text
10. Time management hack

You have around:

2 hours

15–20 questions

Meaning:

~6 minutes per question

Rule:

If stuck > 8 minutes:

SKIP.

Do not emotionally attach to one question.

11. The biggest zero-point mistake

WRONG CONTEXT.

Always:

    kubectl config current-context

Questions may switch clusters.

Perfect answer in wrong context:

ZERO points.

12. ADHD survival strategy

DO NOT try to remember everything.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Exam_Hacks_ADHD_Friendly.pdf#page=10)

</details>

### Page 11

<details>
<summary>Instead remember workflows. Example: Pod failing? → get pods → describe</summary>

~~~~text
Instead remember workflows.

Example:

Pod failing?

→ get pods

→ describe

→ logs

→ events

Service broken?

→ describe svc

→ get endpoints

→ labels

RBAC issue?

→ auth can-i

13. FASTEST YAML editing trick

Generate YAML:

    k run nginx --image=nginx $do > pod.yaml

Then:

    vi pod.yaml

Inside vim:

Shift + G

Jump to bottom instantly.

14. YAML indentation hack
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Exam_Hacks_ADHD_Friendly.pdf#page=11)

</details>

### Page 12

<details>
<summary>Most CKAD YAML errors: Bad indentation Rule: 2 spaces only NO tabs 15. T</summary>

~~~~text
Most CKAD YAML errors:

Bad indentation

Rule:

2 spaces only

NO tabs

15. The easiest points in the exam

Usually:

Pods

Deployments

Services

ConfigMaps

Secrets

Resource limits

Do these FIRST.

16. Hardest questions usually

Usually:

Ingress

NetworkPolicy

RBAC debugging

Multi-container pods

Leave for later if needed.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Exam_Hacks_ADHD_Friendly.pdf#page=12)

</details>

### Page 13

<details>
<summary>17. The hidden killer Readiness probes. Pod can be: Running BUT Service</summary>

~~~~text
17. The hidden killer

Readiness probes.

Pod can be:

Running

BUT Service still broken.

Why?

Pod is not Ready

Check:

      k get pods

If:

0/1

Check:

      k describe pod

18. The MOST important Service debugging
command

      k get endpoints

If:

<none>

Then:

Selector mismatch
Pods not Ready
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Exam_Hacks_ADHD_Friendly.pdf#page=13)

</details>

### Page 14

<details>
<summary>Wrong namespace 19. The easiest way to test networking Create temporary</summary>

~~~~text
Wrong namespace

19. The easiest way to test networking

Create temporary pod:

    k run test --rm -it --image=busybox -- sh

Inside:

    wget service-name

    nslookup service-name

This is a MASSIVE exam lifesaver.

20. CKAD mental model

Think:

Pods run applications

Services expose Pods

Ingress exposes Services

NetworkPolicy filters traffic

RBAC controls permissions

21. FAST verification habit

After EVERY task:

    k get
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Exam_Hacks_ADHD_Friendly.pdf#page=14)

</details>

### Page 15

<details>
<summary>k describe Do NOT trust yourself. Verify everything. 22. Most useful imp</summary>

~~~~text
    k describe

Do NOT trust yourself.

Verify everything.

22. Most useful imperative commands

Pod

    k run nginx --image=nginx

Deployment

    k create deployment web --image=nginx

Service

    k expose deployment web --port=80

Scale

    k scale deployment web --replicas=3

Update image

    k set image deployment/web nginx=nginx:1.25

Rollback

    k rollout undo deployment/web
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Exam_Hacks_ADHD_Friendly.pdf#page=15)

</details>

### Page 16

<details>
<summary>23. CKAD memory cards kubectl explain = YAML helper kubectl auth can-i =</summary>

~~~~text
23. CKAD memory cards

    kubectl explain

= YAML helper

    kubectl auth can-i

= RBAC verification

    kubectl get endpoints

= real Pod IPs behind Service

describe + logs + events

= debugging trio

--previous

= crashed container logs

24. Final exam survival rule

CKAD is NOT won by:

memorization

It is won by:

speed

verification

debugging workflow

That’s the real exam.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Exam_Hacks_ADHD_Friendly.pdf#page=16)

</details>
