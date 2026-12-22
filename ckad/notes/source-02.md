[← Study index](README.md) · [Exercises](practice.md)

# Troubleshooting cheat sheet

### Page 1

<details>
<summary>CKAD ADHD-Friendly Troubleshooting Cheat Sheet Fast Pattern Recognition</summary>

~~~~text
     CKAD ADHD-Friendly Troubleshooting
               Cheat Sheet
Fast Pattern Recognition for the Exam

The BIGGEST CKAD secret:
The exam is mostly repeated troubleshooting patterns.

Strong candidates think like this:

Symptom → probable root cause → exact command

1. Pending
         Symptom                 Pending

         Usually Means           Scheduler issue (resources, taints, PVC, selectors)

         First Command           k describe po

2. CrashLoopBackOff
         Symptom                 CrashLoopBackOff

         Usually Means           App starts then crashes

         First Command           k logs pod --previous

3. ImagePullBackOff
         Symptom                 ImagePullBackOff

         Usually Means           Wrong image/tag/auth issue

         First Command           k describe po

4. Running but NOT Ready
         Symptom                 Running but NOT Ready

         Usually Means           Readiness probe failing
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_ADHD_Troubleshooting_CheatSheet.pdf#page=1)

</details>

### Page 2

<details>
<summary>First Command k describe po 5. Restarts increasing Symptom Restarts incr</summary>

~~~~text
     First Command   k describe po

5. Restarts increasing
     Symptom         Restarts increasing

     Usually Means   Liveness probe or app crash

     First Command   k logs pod --previous

6. No endpoints
     Symptom         No endpoints

     Usually Means   Service selector mismatch

     First Command   k describe svc

7. Service unreachable
     Symptom         Service unreachable

     Usually Means   targetPort mismatch

     First Command   k describe svc

8. DNS failing
     Symptom         DNS failing

     Usually Means   CoreDNS or networking issue

     First Command   k exec -it pod -- nslookup kubernetes.default

9. Forbidden
     Symptom         Forbidden

     Usually Means   RBAC issue

     First Command   k auth can-i

10. PVC Pending
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_ADHD_Troubleshooting_CheatSheet.pdf#page=2)

</details>

### Page 3

<details>
<summary>Symptom PVC Pending Usually Means StorageClass/PV issue First Command k</summary>

~~~~text
      Symptom         PVC Pending

      Usually Means   StorageClass/PV issue

      First Command   k describe pvc

11. Rollout stuck
      Symptom         Rollout stuck

      Usually Means   Readiness/image/crash problem

      First Command   k rollout status deploy/app

12. ConfigMap changed but app same
      Symptom         ConfigMap changed but app same

      Usually Means   Pods need restart

      First Command   k rollout restart deploy/app

13. Permission denied
      Symptom         Permission denied

      Usually Means   securityContext/fs issue

      First Command   k exec -it pod -- sh

14. Init:0/1
      Symptom         Init:0/1

      Usually Means   Init container failing

      First Command   k logs pod -c init

15. Ingress not routing
      Symptom         Ingress not routing

      Usually Means   Service name/port mismatch

      First Command   k describe ingress
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_ADHD_Troubleshooting_CheatSheet.pdf#page=3)

</details>

### Page 4

<details>
<summary>16. OOMKilled Symptom OOMKilled Usually Means Memory limit exceeded Firs</summary>

~~~~text
16. OOMKilled
     Symptom         OOMKilled

     Usually Means   Memory limit exceeded

     First Command   k describe po

17. ContainerCreating forever
     Symptom         ContainerCreating forever

     Usually Means   Volume/network/image issue

     First Command   k describe po

18. Connection refused
     Symptom         Connection refused

     Usually Means   App not listening on correct port

     First Command   Check container port

19. CronJob not running
     Symptom         CronJob not running

     Usually Means   Bad schedule or suspended

     First Command   k describe cronjob
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_ADHD_Troubleshooting_CheatSheet.pdf#page=4)

</details>

### Page 5

<details>
<summary>The 5 Commands That Solve MOST CKAD Problems k get po k describe po k lo</summary>

~~~~text
 The 5 Commands That Solve MOST CKAD
              Problems
k get po

k describe po

k logs pod

k logs pod --previous

k get events --sort-by=.metadata.creationTimestamp

Master workflow:

STATUS → EVENTS → LOGS → LABELS → PORTS → PROBES → RBAC → NETWORKPOLICY

If you train these patterns until they become automatic, you become FAST in CKAD.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/CKAD_ADHD_Troubleshooting_CheatSheet.pdf#page=5)

</details>
