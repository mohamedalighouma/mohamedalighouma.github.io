[← Study index](README.md) · [Exercises](practice.md)

# Systematic debugging

### Page 1

<details>
<summary>CKAD Systematic Debugging Mindmap — ADHD Friendly Golden ADHD-friendly D</summary>

~~~~text
CKAD Systematic Debugging Mindmap — ADHD Friendly

Golden ADHD-friendly Debug Rule:
GET → DESCRIBE → LOGS → EXEC → FIX → RETEST

1. Pod Not Running

    STATUS TYPES:
    • Pending
    • ImagePullBackOff
    • CrashLoopBackOff
    • Error

    MAIN COMMANDS:
    kubectl get pods
    kubectl describe pod POD
    kubectl logs POD
    kubectl logs POD -c CONTAINER

2. Service Not Working

    TRAFFIC FLOW:
    USER → SERVICE → TARGETPORT → POD → CONTAINERPORT → APPLICATION

    MOST COMMON FAILURE:
    port ≠ targetPort ≠ containerPort

    DEBUG:
    kubectl get svc
    kubectl describe svc SVC
    kubectl get endpoints

3. Ingress Not Working
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Systematic_Debugging_Mindmap_ADHD_Friendly.pdf#page=1)

</details>

### Page 2

<details>
<summary>CHECK: • ingress controller • ingressClassName • service name • service</summary>

~~~~text
   CHECK:
   • ingress controller
   • ingressClassName
   • service name
   • service port
   • path
   • DNS / host

   DEBUG:
   kubectl get ingress
   kubectl describe ingress NAME
   curl HOST/PATH

4. ConfigMap / Secret Issues

   SYMPTOMS:
   • missing env vars
   • file missing
   • app startup failure

   CHECK:
   kubectl get cm
   kubectl get secret
   kubectl describe pod POD

5. PVC / Storage Issues

   CHECK:
   kubectl get pvc
   kubectl describe pvc PVC

   COMMON ISSUES:
   • storageClass missing
   • wrong access mode
   • insufficient storage

6. Networking Debug
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Systematic_Debugging_Mindmap_ADHD_Friendly.pdf#page=2)

</details>

### Page 3

<details>
<summary>INSIDE POD: kubectl exec -it POD -- sh TOOLS: • curl • wget • nslookup •</summary>

~~~~text
   INSIDE POD:
   kubectl exec -it POD -- sh

   TOOLS:
   • curl
   • wget
   • nslookup
   • ping

7. Readiness / Liveness Failures

   SYMPTOMS:
   • restarting pods
   • READY 0/1
   • no traffic

   CHECK:
   kubectl describe pod POD

   LOOK FOR:
   Readiness probe failed
   Liveness probe failed

8. SecurityContext Failures

   SYMPTOMS:
   • Permission denied
   • Cannot write file
   • Volume inaccessible

   CHECK:
   runAsUser
   fsGroup
   readOnlyRootFilesystem

   DEBUG:
   kubectl exec -it POD -- id
   kubectl exec -it POD -- ls -l

9. YAML Debugging
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Systematic_Debugging_Mindmap_ADHD_Friendly.pdf#page=3)

</details>

### Page 4

<details>
<summary>FAST METHOD: kubectl apply -f file.yaml THEN: kubectl explain deployment</summary>

~~~~text
   FAST METHOD:
   kubectl apply -f file.yaml

   THEN:
   kubectl explain deployment.spec.template.spec

   RULE:
   Indentation kills people in CKAD.

10. Ultimate CKAD Exam Workflow

   STEP 1:
   kubectl get pods

   STEP 2:
   kubectl describe pod

   STEP 3:
   kubectl logs

   STEP 4:
   kubectl get svc,endpoints

   STEP 5:
   kubectl exec

   STEP 6:
   Fix smallest issue first

   90% OF CKAD DEBUGGING = FOLLOW THE TRAFFIC FLOW

   USER → INGRESS → SERVICE → TARGETPORT → POD → CONTAINERPORT → APPLICATION
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Systematic_Debugging_Mindmap_ADHD_Friendly.pdf#page=4)

</details>
