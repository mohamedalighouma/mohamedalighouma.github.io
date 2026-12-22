[← Study index](README.md) · [Exercises](practice.md)

# Common problems and fixes

### Page 1

<details>
<summary>CKAD — The Ultimate “Most Common Problems &amp; Fixes” Guide The patterns th</summary>

~~~~text
CKAD — The Ultimate “Most Common Problems & Fixes” Guide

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

        k get endpoints

        k get pods --show-labels

ROOT CAUSES

Selector mismatch ~80%
Pods not Ready ~15%
Wrong namespace ~5%

MOST COMMON FIX

Fix selector
        selector:

app: web
        labels:

app: nginx

Mismatch.

Fix labels or selector.

HUGE RULE

If:
        k get endpoints

shows:

<none>

then:

Service cannot reach Pods

2. POD RUNNING BUT APP STILL NOT WORKING
Symptoms

Pod Running
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Ultimate_Problems_Fixes_Compact.pdf#page=1)

</details>

### Page 2

<details>
<summary>But Service fails MOST COMMON CAUSE Readiness probe failing CHECK k get</summary>

~~~~text
But Service fails

MOST COMMON CAUSE

Readiness probe failing

CHECK
      k get pods

If:

0/1

or:

1/2

then Pod not Ready.

NEXT CHECK
      k describe pod

MOST COMMON FIXES

Wrong path → Fix /health
Wrong port → Match app port
App slow startup → Add initialDelaySeconds
Timeout too short → Increase timeout

3. CRASHLOOPBACKOFF
SUPER COMMON

FIRST RULE

Always use:
      k logs pod --previous

NOT only:
      k logs pod

ROOT CAUSES

App crash ~50%
Missing env vars ~20%
Bad command/args ~15%
Liveness probe ~10%
OOMKilled ~5%

CHECK FLOW
      k describe pod

      k logs pod --previous

4. IMAGEPULLBACKOFF
CHECK
      k describe pod

Read Events.

ROOT CAUSES

Wrong image/tag ~80%
Private registry auth ~15%
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Ultimate_Problems_Fixes_Compact.pdf#page=2)

</details>

### Page 3

<details>
<summary>Registry unavailable ~5% MOST COMMON FIX image: nginxx Should be: image:</summary>

~~~~text
Registry unavailable ~5%

MOST COMMON FIX
       image: nginxx

Should be:
       image: nginx

5. PENDING POD
FIRST CHECK
       k describe pod

ROOT CAUSES

PVC Pending ~40%
Not enough resources ~30%
Taints ~20%
Wrong nodeSelector ~10%

FIX FLOW

PVC issue:
       k get pvc

If Pending → storage problem.

Resource issue:

Insufficient cpu
Insufficient memory

Reduce requests.

Taint issue:

Need tolerations.

6. NETWORKPOLICY NOT WORKING
VERY COMMON HARD QUESTION

BIG RULE

NetworkPolicies are WHITELISTS

CHECK FLOW
       k describe netpol

       k get pods --show-labels

DNS TEST
       k exec pod -- nslookup kubernetes.default

If fails:

Allow port 53.

7. INGRESS NOT WORKING
ROOT CAUSES

Wrong host ~40%
Wrong service ~30%
No endpoints ~20%
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Ultimate_Problems_Fixes_Compact.pdf#page=3)

</details>

### Page 4

<details>
<summary>Wrong path ~10% CHECK FLOW k describe ingress k get svc k get endpoints</summary>

~~~~text
Wrong path ~10%

CHECK FLOW
      k describe ingress

      k get svc

      k get endpoints

BIGGEST TRAP

Ingress is fine.
Service behind ingress is broken.

8. CONFIGMAP ISSUES
CHECK
      k exec pod -- env

      k exec pod -- ls /path

FIX

Correct key/path.

9. SECRET ISSUES
CHECK
      k get secret -o yaml

Decode:
      echo VALUE | base64 -d

10. RESOURCE LIMITS / REQUESTS
BIGGEST TRAP

requests vs limits

CHECK
      k describe pod

FIX

Adjust values.

11. RESOURCEQUOTA FAILURES
Symptoms

Exceeded quota
Forbidden

CHECK
      k describe quota -n namespace

FIX

Reduce requests/limits.

12. RBAC ACCESS DENIED
THE COMMAND
      kubectl auth can-i
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Ultimate_Problems_Fixes_Compact.pdf#page=4)

</details>

### Page 5

<details>
<summary>CHECK FLOW k describe rolebinding kubectl auth can-i FIX Correct binding</summary>

~~~~text
CHECK FLOW
      k describe rolebinding

      kubectl auth can-i

FIX

Correct binding/namespace.

13. INITCONTAINER FAILURES
CHECK
      k describe pod

Look:

Init Containers

FIX

Fix InitContainer first.

14. VOLUME ISSUES
CHECK
      k describe pod

      k get pvc

FIX

Correct names/mounts.

15. MULTI-CONTAINER POD ISSUES
CHECK
      k describe pod

      k logs pod -c container

FIX

Verify shared EmptyDir.

16. PROBE FAILURES
Readiness = Controls traffic
Liveness = Restarts container
Startup = Protects slow apps

CHECK
      k describe pod

FIX

Correct endpoint/port/timing.

17. MOST IMPORTANT UNIVERSAL DEBUG FLOW
Step 1
      k get pods

Step 2
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Ultimate_Problems_Fixes_Compact.pdf#page=5)

</details>

### Page 6

<details>
<summary>k describe pod Step 3 k logs pod If restarting: k logs pod --previous St</summary>

~~~~text
      k describe pod

Step 3
      k logs pod

If restarting:
      k logs pod --previous

Step 4
      k get events

18. THE COMMANDS THAT SOLVE MOST OF CKAD
      k describe

      k logs

      k logs --previous

      k get endpoints

      k get events

      kubectl auth can-i

      kubectl explain

19. QUESTIONS ALMOST ALWAYS PRESENT
Pod
Deployment
Service
ConfigMap
Secret
Resources
Probes

20. QUESTIONS THAT COST THE MOST TIME
NetworkPolicy
Ingress
RBAC debugging

Do them LAST if stuck.

21. THE REAL SECRET TO PASS CKAD
You do NOT need to memorize Kubernetes deeply.

You need:

Pattern recognition
Fast verification
Systematic debugging

That’s what actually passes the exam.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Ultimate_Problems_Fixes_Compact.pdf#page=6)

</details>
