[← Study index](README.md) · [Exercises](practice.md)

# Debugging reference

### Page 1

<details>
<summary>CKAD Debugging Master Reference — ADHD Friendly + Print Friendly ULTIMAT</summary>

~~~~text
CKAD Debugging Master Reference — ADHD Friendly + Print
Friendly
 ULTIMATE CKAD DEBUG LOOP

 GET → DESCRIBE → LOGS → EXEC → FIX → RETEST

1. FAST GLOBAL DEBUG COMMANDS

 kubectl get all
 kubectl get events --sort-by=.metadata.creationTimestamp
 kubectl describe pod POD
 kubectl logs POD
 kubectl logs POD -c CONTAINER
 kubectl exec -it POD -- sh

 HACKS:
 • Always check EVENTS first
 • Events often reveal issue immediately
 • Describe is usually more useful than logs initially
 • Use -o wide constantly
 • Use watch kubectl get pods

2. POD STATUS DECODER

 Pending
 → scheduling / PVC / resources issue

 ImagePullBackOff
 → image typo / secret issue

 CrashLoopBackOff
 → app crash / command / env issue

 OOMKilled
 → memory limit too low

 Completed
 → container exited normally

 ContainerCreating
 → volume / image / mount issue
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Debugging_Master_Reference_ADHD_Print_Friendly.pdf#page=1)

</details>

### Page 2

<details>
<summary>3. SERVICE DEBUG FLOW USER ↓ SERVICE ↓ TARGETPORT ↓ POD IP ↓ CONTAINERPO</summary>

~~~~text
3. SERVICE DEBUG FLOW

  USER
  ↓
  SERVICE
  ↓
  TARGETPORT
  ↓
  POD IP
  ↓
  CONTAINERPORT
  ↓
  APPLICATION

  MOST COMMON FAILURE:
  selector mismatch

  CHECK:
  kubectl get svc
  kubectl describe svc
  kubectl get endpoints

  NO ENDPOINTS?
  → labels mismatch

4. PORT MAPPING MEMORY HACK

  containerPort
  = app listens inside container

  targetPort
  = forwards traffic to pod

  port
  = service exposed port

  NodePort
  = external node port

  MEMORY TRICK:
  port → service
  targetPort → pod
  containerPort → application
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Debugging_Master_Reference_ADHD_Print_Friendly.pdf#page=2)

</details>

### Page 3

<details>
<summary>5. INGRESS DEBUG CHECK: • ingress controller exists • ingressClassName c</summary>

~~~~text
5. INGRESS DEBUG

  CHECK:
  • ingress controller exists
  • ingressClassName correct
  • service name correct
  • service port correct
  • DNS correct
  • path correct

  TEST:
  curl HOST/PATH

  HACK:
  Most ingress problems are actually service problems.

6. CONFIGMAP / SECRET DEBUG

  SYMPTOMS:
  • missing env vars
  • startup crash
  • config file missing

  CHECK:
  kubectl describe pod POD

  VERY COMMON:
  wrong mountPath
  wrong key name
  wrong env reference

7. PVC / STORAGE DEBUG

  kubectl get pvc
  kubectl describe pvc

  PVC Pending?
  → storageClass issue

  CHECK:
  • accessModes
  • storageClassName
  • capacity

  INSIDE POD:
  df -h
  mount
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Debugging_Master_Reference_ADHD_Print_Friendly.pdf#page=3)

</details>

### Page 4

<details>
<summary>8. READINESS VS LIVENESS READINESS → can receive traffic LIVENESS → shou</summary>

~~~~text
8. READINESS VS LIVENESS

  READINESS
  → can receive traffic

  LIVENESS
  → should restart container

  COMMON FAILURES:
  • wrong path
  • wrong port
  • app slow startup
  • endpoint not returning 200

9. NETWORK DEBUG

  INSIDE POD:
  kubectl exec -it POD -- sh

  TOOLS:
  curl
  wget
  nslookup
  ping

  HACK:
  If DNS fails:
  nslookup SERVICE

  If service unreachable:
  curl SERVICE:PORT

10. SECURITYCONTEXT DEBUG

  SYMPTOMS:
  • Permission denied
  • Cannot write file
  • App crash

  CHECK:
  runAsUser
  fsGroup
  readOnlyRootFilesystem

  DEBUG:
  id
  ls -l
  whoami
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Debugging_Master_Reference_ADHD_Print_Friendly.pdf#page=4)

</details>

### Page 5

<details>
<summary>11. YAML EXAM HACKS FASTEST CKAD METHOD: kubectl create deployment test</summary>

~~~~text
11. YAML EXAM HACKS

  FASTEST CKAD METHOD:
  kubectl create deployment test --image=nginx --dry-run=client -o yaml > file.yaml

  THEN EDIT.

  ALWAYS:
  kubectl explain deployment.spec.template.spec

  INDENTATION KILLS PEOPLE.

12. TIME-SAVING CKAD HACKS

  kubectl get po
  kubectl get svc
  kubectl get ing
  kubectl get deploy

  ALIASES SAVE HUGE TIME.

  Use:
  :k for kubectl

  WATCH:
  watch kubectl get pods

  JSONPATH:
  kubectl get pod POD -o jsonpath='{.status.podIP}'

13. EXAM MINDSET

  DO NOT PANIC.

  90% OF CKAD FAILURES:
  • labels
  • ports
  • selectors
  • YAML indentation
  • wrong image
  • wrong path

  Fix smallest issue first.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Debugging_Master_Reference_ADHD_Print_Friendly.pdf#page=5)

</details>

### Page 6

<details>
<summary>14. ULTRA IMPORTANT TRAFFIC FLOW USER ↓ INGRESS ↓ SERVICE ↓ TARGETPORT ↓</summary>

~~~~text
14. ULTRA IMPORTANT TRAFFIC FLOW

  USER
  ↓
  INGRESS
  ↓
  SERVICE
  ↓
  TARGETPORT
  ↓
  POD
  ↓
  CONTAINERPORT
  ↓
  APPLICATION

  FOLLOW THE FLOW.
  ALWAYS.

  CKAD GOLDEN RULE

  When stuck:
  1. get
  2. describe
  3. logs
  4. exec
  5. verify labels
  6. verify ports
  7. verify selectors
  8. retest

  Most problems are SMALL mistakes.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Debugging_Master_Reference_ADHD_Print_Friendly.pdf#page=6)

</details>
