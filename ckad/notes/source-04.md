[← Study index](README.md) · [Exercises](practice.md)

# Debug flow • visual edition

### Page 1

<details>
<summary>CKAD Debug Flow Master Mindmap ADHD-friendly • Print-friendly • Rapid Tr</summary>

~~~~text
CKAD Debug Flow Master Mindmap
ADHD-friendly • Print-friendly • Rapid Troubleshooting Reference • Optimized for CKAD Exam Pressure

     ULTIMATE CKAD DEBUG LOOP

     GET → DESCRIBE → LOGS → EXEC → FIX → RETEST

1. Pod Not Running
     Main command:
     kubectl get pods

     Pending
     • No resources
     • PVC issue
     • NodeSelector / taints
     • Image pull waiting

     ImagePullBackOff
     • Wrong image
     • Wrong tag
     • Secret missing

     CrashLoopBackOff
     • App crashing
     • Wrong command
     • Missing env vars
     • Permission issue

     Commands
     kubectl describe pod POD
     kubectl logs POD
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Debug_Flow_Beautiful_ADHD_Styled.pdf#page=1)

</details>

### Page 2

<details>
<summary>2. Service Debug Flow Traffic Flow USER → SERVICE → TARGETPORT → POD → C</summary>

~~~~text
2. Service Debug Flow
   Traffic Flow

   USER → SERVICE → TARGETPORT → POD → CONTAINERPORT → APPLICATION

   Most common failure:
   port ≠ targetPort ≠ containerPort

   Debug
   kubectl get svc
   kubectl describe svc
   kubectl get endpoints

   No endpoints?
   → selector mismatch

3. Ingress Debug
   Check:
   • ingress controller installed
   • ingressClassName correct
   • service name correct
   • service port correct
   • path correct
   • DNS correct

   Commands
   kubectl get ingress
   kubectl describe ingress NAME

   Test
   curl HOST/PATH

4. ConfigMap / Secret Issues
   Symptoms
   • Missing env vars
   • App startup failure
   • Missing files

   Verify
   kubectl get cm
   kubectl get secret
   kubectl describe pod POD

   Very common:
   wrong mountPath
   wrong key name
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Debug_Flow_Beautiful_ADHD_Styled.pdf#page=2)

</details>

### Page 3

<details>
<summary>5. Storage / PVC Debug Commands kubectl get pvc kubectl describe pvc PVC</summary>

~~~~text
5. Storage / PVC Debug
   Commands
   kubectl get pvc
   kubectl describe pvc PVC

   Common issues
   • storageClass missing
   • wrong access mode
   • insufficient storage

   Inside pod
   df -h
   mount

6. Networking Debug
   Inside pod
   kubectl exec -it POD -- sh

   Tools
   curl
   wget
   nslookup
   ping

   Check
   • DNS resolution
   • service connectivity
   • app response

7. Readiness & Liveness
   Symptoms
   • pod restarting
   • READY 0/1
   • no traffic

   Look for
   Readiness probe failed
   Liveness probe failed

   Common issues
   • wrong path
   • wrong port
   • slow startup
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Debug_Flow_Beautiful_ADHD_Styled.pdf#page=3)

</details>

### Page 4

<details>
<summary>8. SecurityContext Failures Symptoms • Permission denied • Cannot write</summary>

~~~~text
8. SecurityContext Failures
   Symptoms
   • Permission denied
   • Cannot write file
   • Volume inaccessible

   Check
   runAsUser
   fsGroup
   readOnlyRootFilesystem

   Debug
   id
   ls -l

9. YAML Debugging
   Fastest method
   kubectl apply -f file.yaml

   Error?
   → Read line number carefully

   Then
   kubectl explain deployment.spec.template.spec

   Golden rule
   Indentation kills people in CKAD.

10. Ultimate CKAD Principle
   90% OF CKAD DEBUGGING = FOLLOWING THE TRAFFIC FLOW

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Debug_Flow_Beautiful_ADHD_Styled.pdf#page=4)

</details>

### Page 5

<details>
<summary>CKAD ADHD QUICK MEMORY RULE GET DESCRIBE LOGS EXEC FIX RETEST</summary>

~~~~text
CKAD ADHD QUICK MEMORY RULE

GET
DESCRIBE
LOGS
EXEC
FIX
RETEST
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_Debug_Flow_Beautiful_ADHD_Styled.pdf#page=5)

</details>
