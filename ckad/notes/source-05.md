[← Study index](README.md) · [Exercises](practice.md)

# Debug flow • print edition

### Page 1

<details>
<summary>CKAD Debug Flow Mindmap — ADHD Friendly + Print Friendly ■■■■■■■■■■■■■■■</summary>

~~~~text
CKAD Debug Flow Mindmap — ADHD Friendly + Print Friendly
                                 ■■■■■■■■■■■■■■■■■■■■■■■■■
                                 ■  CKAD DEBUG FLOW     ■
                                 ■■■■■■■■■■■■■■■■■■■■■■■■■
                                           ■
                         ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■
                         ■                                   ■
                   "NOT WORKING"                      FIRST REFLEX
                         ■                                   ■
                         ■                          kubectl get all
                         ■                          kubectl get events
                         ■                          kubectl describe ...
                         ■                          kubectl logs ...

   ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■

   1. POD NOT RUNNING
   ■■■■■■■■■■■■■■■■■■

   kubectl get pods

   STATUS?

   ■■■ Pending
   ■    ■■ No resources?
   ■    ■■ PVC issue?
   ■    ■■ NodeSelector/Taints?
   ■    ■■ Image pull waiting?

   ■■■ ImagePullBackOff
   ■    ■■ Wrong image name
   ■    ■■ Wrong tag
   ■    ■■ Private registry secret missing
   ■    ■■ No internet access

   ■■■ CrashLoopBackOff
   ■    ■■ App crashing
   ■    ■■ Wrong command
   ■    ■■ Missing env var
   ■    ■■ Missing config file
   ■    ■■ Permission issue

   ■■■ Error
        ■■ Bad YAML
        ■■ Volume mount issue
        ■■ SecurityContext issue

   COMMANDS:
   kubectl describe pod POD
   kubectl logs POD
   kubectl logs POD -c CONTAINER

   ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■

   2. SERVICE NOT WORKING
   ■■■■■■■■■■■■■■■■■■■■■■

   Traffic not reaching app?

   CHECK FLOW:

   USER
    ↓
   SERVICE
    ↓
   TARGETPORT
    ↓
   POD IP
    ↓
   CONTAINER PORT
    ↓
   APPLICATION

   MOST COMMON FAILURE:
   port ≠ targetPort ≠ containerPort

   DEBUG:

   kubectl get svc
   kubectl describe svc SVC
   kubectl get endpoints

   NO ENDPOINTS?
   → selector mismatch

   CHECK LABELS:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Debug_Flow_Mindmap_Print_Friendly.pdf#page=1)

</details>

### Page 2

<details>
<summary>kubectl get pods --show-labels ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■</summary>

~~~~text
kubectl get pods --show-labels

■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■

3. INGRESS NOT WORKING
■■■■■■■■■■■■■■■■■■■■■■

CHECK:

■■ ingress controller installed?
■■ correct ingressClassName?
■■ service name correct?
■■ service port correct?
■■ path correct?
■■ DNS/host correct?

DEBUG:

kubectl get ingress
kubectl describe ingress NAME

TEST:
curl HOST/PATH

■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■

4. CONFIGMAP / SECRET ISSUES
■■■■■■■■■■■■■■■■■■■■■■■■■■■■

Symptoms:

■■ app starts but fails
■■ env vars missing
■■ file missing
■■ wrong mounted path

DEBUG:

kubectl describe pod POD

CHECK:

env:
  valueFrom:

OR

volumeMounts:
volumes:

VERIFY:
kubectl get cm
kubectl get secret

■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■

5. VOLUME / PVC ISSUES
■■■■■■■■■■■■■■■■■■■■■■

PVC Pending?

CHECK:

kubectl get pvc
kubectl describe pvc PVC

COMMON ISSUES:

■■ storageClass missing
■■ wrong access mode
■■ insufficient storage
■■ PV unavailable

INSIDE POD:
df -h
mount

■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■

6. NETWORKING DEBUG
■■■■■■■■■■■■■■■■■■■

TEST INSIDE POD:

kubectl exec -it POD -- sh

TOOLS:
wget
curl
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Debug_Flow_Mindmap_Print_Friendly.pdf#page=2)

</details>

### Page 3

<details>
<summary>nslookup ping CHECK: ■■ DNS resolution ■■ service connectivity ■■ port l</summary>

~~~~text
nslookup
ping

CHECK:

■■ DNS resolution
■■ service connectivity
■■ port listening
■■ app responding

VERY COMMON:
service works internally
but not externally

■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■

7. READINESS / LIVENESS FAILURES
■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■

Symptoms:

■■ pod restarting
■■ service no traffic
■■ READY 0/1

CHECK:

kubectl describe pod POD

LOOK FOR:

Liveness probe failed
Readiness probe failed

COMMON ISSUES:

■■ wrong path
■■ wrong port
■■ app slow startup
■■ endpoint returns non-200

■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■

8. SECURITYCONTEXT FAILURES
■■■■■■■■■■■■■■■■■■■■■■■■■■■

Symptoms:

■■ Permission denied
■■ Cannot write file
■■ App crashes at startup
■■ Volume inaccessible

CHECK:

runAsUser
fsGroup
readOnlyRootFilesystem

DEBUG:

kubectl exec -it POD -- id
kubectl exec -it POD -- ls -l

■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■

9. YAML DEBUGGING
■■■■■■■■■■■■■■■■■

FASTEST CKAD METHOD:

kubectl apply -f file.yaml

ERROR?
→ READ LINE NUMBER

THEN:

kubectl explain deployment.spec.template.spec

GOLDEN RULE:
indentation kills people in CKAD

■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■

10. SYSTEMATIC CKAD EXAM METHOD
■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■

STEP 1:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Debug_Flow_Mindmap_Print_Friendly.pdf#page=3)

</details>

### Page 4

<details>
<summary>kubectl get pods STEP 2: kubectl describe pod STEP 3: kubectl logs STEP</summary>

~~~~text
kubectl get pods

STEP 2:
kubectl describe pod

STEP 3:
kubectl logs

STEP 4:
kubectl get svc/endpoints

STEP 5:
kubectl exec for live testing

STEP 6:
Fix smallest issue first

■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■

ULTRA IMPORTANT CKAD PRINCIPLE
■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■

90% OF CKAD DEBUGGING =
FOLLOWING THE TRAFFIC FLOW

USER
→ INGRESS
→ SERVICE
→ TARGETPORT
→ POD
→ CONTAINERPORT
→ APPLICATION

ADHD-FRIENDLY RULE:

GET
DESCRIBE
LOGS
EXEC
FIX
RETEST
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Debug_Flow_Mindmap_Print_Friendly.pdf#page=4)

</details>
