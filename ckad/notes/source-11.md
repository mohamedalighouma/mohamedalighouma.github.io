[← Study index](README.md) · [Exercises](practice.md)

# Survival guide

### Page 1

<details>
<summary>CKAD Exam — Real Survival Guide Most Common Problems, Traps, Questions &amp;</summary>

~~~~text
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
Pods / Deployments / Services ~90%
ConfigMaps / Secrets ~80%
Resource limits / requests ~70%
Probes ~70%
Multi-container Pods ~60%
RBAC basics ~50%
NetworkPolicy ~40%
Ingress ~40%
PVC / volumes ~40%
Helm ~30%
StatefulSet ~20%
CRDs / Operators ~10%

2. THE BIGGEST CKAD TRAP
WRONG CONTEXT

Before EVERY question:
     kubectl config current-context

Perfect answer in wrong cluster:

ZERO points

3. MOST COMMON REAL PROBLEM
SERVICE NOT WORKING

Symptoms:

curl fails
wget fails
No response
Timeout

80% cause:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Real_Survival_Guide_Compact.pdf#page=1)

</details>

### Page 2

<details>
<summary>Selector mismatch FIRST COMMANDS k get svc k describe svc k get endpoint</summary>

~~~~text
Selector mismatch

FIRST COMMANDS
      k get svc

      k describe svc

      k get endpoints

      k get pods --show-labels

If k get endpoints shows <none>

Usually:
Wrong selector ~80%
Pods not Ready ~15%
Wrong namespace ~5%

FAST FIX
      k describe svc

Compare with:
      k get pods --show-labels

4. POD RUNNING BUT APP STILL BROKEN
Usually:
READINESS PROBE

CHECK
      k get pods

If:
0/1
1/2

Then Pod not Ready.

NEXT COMMAND
      k describe pod <pod>

Read:
Readiness probe failed

5. CRASHLOOPBACKOFF
EXTREMELY common.

NEVER only:
      k logs pod

ALWAYS:
      k logs <pod> --previous

CHECK FLOW
      k describe pod

      k logs pod --previous

6. IMAGEPULLBACKOFF
CHECK
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Real_Survival_Guide_Compact.pdf#page=2)

</details>

### Page 3

<details>
<summary>k describe pod Most common: Wrong image/tag ~80% Exam trap: image: nginx</summary>

~~~~text
    k describe pod

Most common:
Wrong image/tag ~80%

Exam trap:
    image: nginxx

Should be:
    image: nginx

7. PENDING POD
FIRST COMMAND
    k describe pod

CHECK PVC
    k get pvc

If Pending:
storage issue.

8. NETWORKPOLICY
BIGGEST RULE

WHITELISTS

CHECK
    k describe netpol

    k get pods --show-labels

TEST DNS
    k exec pod -- nslookup kubernetes.default

Allow UDP/TCP 53.

9. INGRESS
CHECK FLOW
    k describe ingress

    k get svc

    k get endpoints

BIG TRAP

Service broken
NOT ingress

10. RBAC
THE COMMAND
    kubectl auth can-i

CHECK
    k describe rolebinding

11. CONFIGMAPS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Real_Survival_Guide_Compact.pdf#page=3)

</details>

### Page 4

<details>
<summary>VERIFY k exec pod -- env k exec pod -- ls /path 12. SECRETS VERIFY k get</summary>

~~~~text
VERIFY
     k exec pod -- env

     k exec pod -- ls /path

12. SECRETS
VERIFY
     k get secret secret-name -o yaml

Decode:
     echo VALUE | base64 -d

13. RESOURCE LIMITS
IMPORTANT

requests = minimum
limits = maximum

VERIFY
     k describe pod

14. RESOURCEQUOTA
CHECK
     k describe quota -n namespace

Most common fix:
Reduce requests/limits

15. MULTI-CONTAINER PODS
BIGGEST TRAP

InitContainer failed

CHECK
     k describe pod

Read:
Init Containers

16. VOLUME QUESTIONS
EmptyDir = temporary
PVC = persistent

VERIFY
     echo hello > /data/test

Restart Pod

If file disappears:
EmptyDir

17. HELM
IMPORTANT COMMANDS
     helm list
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Real_Survival_Guide_Compact.pdf#page=4)

</details>

### Page 5

<details>
<summary>helm install helm upgrade helm rollback helm status CHECK helm list -A 1</summary>

~~~~text
      helm install

      helm upgrade

      helm rollback

      helm status

CHECK
      helm list -A

18. MOST IMPORTANT DEBUGGING WORKFLOW
Step 1
      k get pods

Step 2
      k describe pod

Step 3
      k logs pod

If restart:
      k logs pod --previous

Step 4
      k get events

19. QUESTIONS ALMOST ALWAYS PRESENT
Pod creation
Deployment
Service
ConfigMap
Secret
Resource limits
Probes

20. QUESTIONS THAT ARE RARE
CRDs
Operators
Advanced scheduling
Advanced security

21. QUESTIONS THAT WASTE TIME
NetworkPolicy
Ingress
RBAC debugging

Do easier questions first.

22. BEST EXAM STRATEGY
FIRST PASS
Easy questions only
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Real_Survival_Guide_Compact.pdf#page=5)

</details>

### Page 6

<details>
<summary>SECOND PASS Debugging questions LAST PASS NetworkPolicy / hard RBAC 23.</summary>

~~~~text
SECOND PASS
Debugging questions

LAST PASS
NetworkPolicy / hard RBAC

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

panic
slow debugging
manual YAML writing

People pass because:

pattern recognition
fast verification
systematic debugging
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Real_Survival_Guide_Compact.pdf#page=6)

</details>
