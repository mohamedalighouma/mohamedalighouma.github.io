[← Study index](README.md) · [Exercises](practice.md)

# Full study archive

[All sections](source-00.md) · Pages 66–130

### Page 66

<details>
<summary>20. Mini carte mémoire CKAD get = voir rapidement describe = comprendre</summary>

~~~~text
20. Mini carte mémoire CKAD

   get           = voir rapidement
   describe      = comprendre pourquoi
   logs          = voir l’erreur application
   events        = voir l’erreur Kubernetes
   exec          = tester depuis l’intérieur du Pod
   endpoints = vérifier Service → Pods

   Service port = port exposé par le Service
   targetPort      = port du container / Pod

   ConfigMap = configuration non sensible
   Secret        = données sensibles encodées base64

   ResourceQuota = limite totale du namespace
   LimitRange        = limite/default par Pod ou Container

   --dry-run=client -o yaml = générer YAML sans créer

    1/2

                                                                kubectl get endpoints <service>

Thought for a couple of seconds

   kubectl get endpoints <service>
          Bash

means:

    Show the real Pod IPs behind this Service.

Example:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=66)

</details>

### Page 67

<details>
<summary>kubectl get endpoints foo Bash Possible output: NAME ENDPOINTS AGE foo 1</summary>

~~~~text
   kubectl get endpoints foo
         Bash

Possible output:

   NAME    ENDPOINTS                                      AGE
   foo     10.42.1.12:8080,10.42.2.15:8080,10.42.3.20:8080     5m

Meaning:

   Service foo sends traffic to:
   - Pod 10.42.1.12 on port 8080
   - Pod 10.42.2.15 on port 8080
   - Pod 10.42.3.20 on port 8080

So if you created:

   kubectl expose deployment foo --port=6262 --target-port=8080
         Bash

Then:

   kubectl get svc foo
         Bash

shows the Service port:

   6262/TCP

And:

   kubectl get endpoints foo
         Bash

shows the Pod target port:

   10.42.x.x:8080

Traffic flow:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=67)

</details>

### Page 68

<details>
<summary>Service foo:6262 ---&gt; Pod IP:8080 Very important for CKAD If you see: fo</summary>

~~~~text
   Service foo:6262   --->   Pod IP:8080

Very important for CKAD
If you see:

   foo    <none>

It means the Service has no Pods behind it.

Most common causes:

   1. Service selector does not match Pod labels
   2. Pods are not Ready
   3. Wrong namespace
   4. Deployment has no running replicas

Debug quickly:

   kubectl describe svc <service>
   kubectl get pods --show-labels
   kubectl get pods -l <selector>
   kubectl get pods -o wide
         Bash
Memory trick:

   kubectl get svc <service>         = virtual Service IP + service port
   kubectl get endpoints <service> = real Pod IPs + targetPort

                                    Sources

                                 explain to me: resources limits requests and namespace
                                 ResourceQuota

Thought for 9s

Bien sûr. Pour CKAD, retiens ça comme un système à 3 niveaux :
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=68)

</details>

### Page 69

<details>
<summary>Container resources = ce que demande / peut utiliser un container Pod re</summary>

~~~~text
   Container resources = ce que demande / peut utiliser un container
   Pod resources            = somme des containers du Pod
   ResourceQuota            = plafond total du namespace

1. resources.requests
 requests = minimum réservé / demandé.

Kubernetes utilise les requests pour décider sur quel node placer le Pod.

Exemple :

   resources:
         requests:
          cpu: "100m"
          memory: "256Mi"
          YAML
Signification :

   Ce container demande au moins :
   - 100m CPU
   - 256Mi memory

Pour le scheduler :

   Est-ce qu’un node a assez de CPU/memory disponible pour ce Pod ?
   Oui → le Pod peut être planifié
   Non → le Pod reste Pending

Kubernetes indique qu’un container est garanti d’avoir au moins la mémoire qu’il
demande via request .          Kubernetes

2. resources.limits
 limits = maximum autorisé.

Exemple :
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=69)

</details>

### Page 70

<details>
<summary>resources: limits: cpu: &quot;200m&quot; memory: &quot;512Mi&quot; YAML Signification : Ce c</summary>

~~~~text
   resources:
         limits:
          cpu: "200m"
          memory: "512Mi"
          YAML
Signification :

   Ce container ne doit pas dépasser :
   - 200m CPU
   - 512Mi memory

Différence importante :
Ressource                                Si le container dépasse la limite

CPU                                      Il est ralenti / throttled

Memory                                   Il peut être tué avec OOMKilled

Kubernetes précise qu’un container ne peut pas utiliser plus de mémoire que sa limite.
  Kubernetes

3. Exemple complet Pod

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=70)

</details>

### Page 71

<details>
<summary>Lecture simple : Je demande 100m CPU et 256Mi RAM. Je peux monter au max</summary>

~~~~text
Lecture simple :

   Je demande 100m CPU et 256Mi RAM.
   Je peux monter au maximum à 200m CPU et 512Mi RAM.

4. CPU units
CPU peut être écrit comme :

   cpu: "1"
         YAML

ou :

   cpu: "1000m"
         YAML

C’est la même chose :

   1 CPU = 1000m
   500m    = 0.5 CPU
   100m    = 0.1 CPU

Pour CKAD, tu verras souvent :

   100m
   250m
   500m
   1

5. Memory units
Memory peut être écrite comme :

   128Mi
   256Mi
   512Mi
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=71)

</details>

### Page 72

<details>
<summary>1Gi 2Gi Pour CKAD, utilise généralement : memory: &quot;256Mi&quot; YAML ou : memo</summary>

~~~~text
   1Gi
   2Gi

Pour CKAD, utilise généralement :

   memory: "256Mi"
         YAML

ou :

   memory: "1Gi"
         YAML

6. Pod resources = somme des containers
Si un Pod a 2 containers :

   container app:
   requests.cpu = 100m
   requests.memory = 256Mi

   container sidecar:
   requests.cpu = 50m
   requests.memory = 128Mi

Alors le Pod demande au total :

   Pod requests:
   CPU     = 150m
   Memory = 384Mi

Kubernetes explique que les requests/limits d’un Pod correspondent à la somme des
requests/limits des containers du Pod.   Kubernetes

7. ResourceQuota namespace
 ResourceQuota = limite totale pour tout le namespace.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=72)

</details>

### Page 73

<details>
<summary>Il ne limite pas un seul Pod. Il limite la somme de tous les Pods / obje</summary>

~~~~text
Il ne limite pas un seul Pod.
Il limite la somme de tous les Pods / objets dans un namespace.

Exemple :

   apiVersion: v1
   kind: ResourceQuota
   metadata:
         name: my-rq
         namespace: one
   spec:
         hard:
           requests.cpu: "1"
           requests.memory: 1Gi
           limits.cpu: "2"
           limits.memory: 2Gi

Signification :

   Dans le namespace one, tous les Pods ensemble ne peuvent pas dépasser :

   Total requests.cpu          ≤ 1 CPU
   Total requests.memory ≤ 1Gi
   Total limits.cpu            ≤ 2 CPU
   Total limits.memory         ≤ 2Gi

Kubernetes définit ResourceQuota comme une contrainte qui limite la consommation
totale de ressources par namespace.      Kubernetes

8. Exemple avec quota
Namespace one a ce quota :

   requests.cpu: 1
   requests.memory: 1Gi
   limits.cpu: 2
   limits.memory: 2Gi

Tu crées ce Pod :
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=73)

</details>

### Page 74

<details>
<summary>resources: requests: cpu: &quot;500m&quot; memory: &quot;512Mi&quot; limits: cpu: &quot;1&quot; memory</summary>

~~~~text
   resources:
         requests:
          cpu: "500m"
          memory: "512Mi"
         limits:
          cpu: "1"
          memory: "1Gi"

Résultat :

   Accepté

Car :

   500m ≤ 1 CPU
   512Mi ≤ 1Gi
   1 CPU ≤ 2 CPU
   1Gi ≤ 2Gi

Mais ce Pod :

   resources:
         requests:
          cpu: "2"
          memory: "3Gi"
         limits:
          cpu: "3"
          memory: "4Gi"

Résultat :

   Refusé

Parce qu’il dépasse le quota :

   requests.cpu 2 > 1
   requests.memory 3Gi > 1Gi
   limits.cpu 3 > 2
   limits.memory 4Gi > 2Gi
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=74)

</details>

### Page 75

<details>
<summary>Erreur typique : exceeded quota 9. Commande impérative ResourceQuota kub</summary>

~~~~text
Erreur typique :

   exceeded quota

9. Commande impérative ResourceQuota

   kubectl create quota my-rq \
         --namespace=one \
         --hard=requests.cpu=1,requests.memory=1Gi,limits.cpu=2,limits.memory=2Gi
          Bash

Vérifier :

   kubectl get resourcequota -n one
   kubectl describe resourcequota my-rq -n one
          Bash

Tu peux voir quelque chose comme :

   Resource                  Used    Hard
   requests.cpu              500m    1
   requests.memory           512Mi   1Gi
   limits.cpu                1       2
   limits.memory             1Gi     2Gi

10. Différence entre LimitRange et ResourceQuota
Très important pour CKAD :
Objet                                       Niveau                Rôle

 resources.requests                         Container             Ce que le container demande

 resources.limits                           Container             Maximum autorisé pour le container

 LimitRange                                 Namespace             Min/max/default par Pod ou
                                                                  container
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=75)

</details>

### Page 76

<details>
<summary>Objet Niveau Rôle ResourceQuota Namespace Total maximum du namespace Kub</summary>

~~~~text
Objet                                     Niveau                     Rôle

 ResourceQuota                            Namespace                  Total maximum du namespace

Kubernetes décrit LimitRange comme une politique qui contraint les requests/limits
applicables à des objets dans un namespace, tandis que ResourceQuota limite la
consommation totale du namespace.             Kubernetes +1

11. CKAD memory trick

   requests = reservation for scheduling
   limits       = maximum allowed usage
   quota        = total budget of the namespace

Ou en français :

   requests = ce que je réserve
   limits       = ce que je ne dois pas dépasser
   quota        = budget total du namespace

12. CKAD verification commands
Après avoir créé un Pod :

   kubectl describe pod <pod-name>
         Bash

Cherche :

   Requests:
   Limits:

Pour vérifier le quota :

   kubectl describe quota -n <namespace>
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=76)

</details>

### Page 77

<details>
<summary>Pour voir les Pods du namespace : kubectl get pods -n &lt;namespace&gt; Bash P</summary>

~~~~text
Pour voir les Pods du namespace :

   kubectl get pods -n <namespace>
          Bash

Pour diagnostiquer un refus :

   kubectl get events -n <namespace> --sort-by='.lastTimestamp'
          Bash

13. Mini résumé ultra simple

   resources.requests:
         Kubernetes réserve ces ressources pour placer le Pod.

   resources.limits:
         Kubernetes empêche le container de dépasser ces valeurs.

   ResourceQuota:
         Kubernetes empêche tout le namespace de dépasser un budget total.

Exemple mental :

   requests = place réservée au restaurant
   limits        = maximum que tu peux consommer
   quota         = budget total de toute l’équipe

                                     Sources

                                    can you give me that as a github file and interactive adhd
                                    friendly

Thought for 49s

Done — I made it as a GitHub-ready Markdown file with ADHD-friendly structure:
collapsible self-tests, Mermaid diagram, checkboxes, mini lab, memory cards, and clean
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=77)

</details>

### Page 78

<details>
<summary>command blocks. Download the GitHub README file give me that on pdf to p</summary>

~~~~text
command blocks.

Download the GitHub README file

                              give me that on pdf to print but dont consume so much
                              color

Thought for 2m 1s

Done — I created a print-friendly, low-color PDF for CKAD revision on requests, limits,
LimitRange, and ResourceQuota.

Download the PDF

                                                 verify the yaml parts on the document:

Thought for 5m 26s

Yes, you were right — the YAML indentation in the previous PDF was broken, so it would
be invalid for Kubernetes.

I fixed the document and regenerated a print-friendly low-color PDF with YAML
indentation preserved and checked.

Use this corrected version:

Download the fixed PDF
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=78)

</details>

### Page 79

<details>
<summary>I want a revision for the config map for the CKAD exam adhd friendly Tho</summary>

~~~~text
                                     I want a revision for the config map for the CKAD exam
                                     adhd friendly

Thought for 7s

Here is an ADHD-friendly CKAD revision guide for ConfigMaps — focused, visual, and
exam-oriented.

CKAD ConfigMap Revision
1. What is a ConfigMap?
A ConfigMap stores non-sensitive configuration.

Use it for:

   APP_MODE=prod
   DB_HOST=mysql
   LOG_LEVEL=debug
   config.properties
   nginx.conf

Do not use ConfigMap for passwords. Use Secret for that.

Memory trick:

   ConfigMap = normal config
   Secret       = sensitive config

2. Create ConfigMap — imperative commands
From literals

   kubectl create configmap app-config \
         --from-literal=APP_MODE=prod \
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=79)

</details>

### Page 80

<details>
<summary>--from-literal=LOG_LEVEL=debug Bash Short version: kubectl create cm app</summary>

~~~~text
         --from-literal=LOG_LEVEL=debug
          Bash

Short version:

   kubectl create cm app-config \
         --from-literal=APP_MODE=prod \
         --from-literal=LOG_LEVEL=debug
          Bash

Verify:

   kubectl get cm app-config -o yaml
   kubectl describe cm app-config
          Bash

From file
Create file:

   echo "DB_HOST=mysql" > config.txt
          Bash

Create ConfigMap:

   kubectl create configmap file-config --from-file=config.txt
          Bash

Verify:

   kubectl get cm file-config -o yaml
          Bash

Result:

   data:
         config.txt: |
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=80)

</details>

### Page 81

<details>
<summary>DB_HOST=mysql YAML Important: The key becomes the file name: config.txt</summary>

~~~~text
           DB_HOST=mysql
          YAML

Important:

   The key becomes the file name: config.txt
   The value becomes the file content.

From env file
Create env file:

   cat > config.env << EOF
   APP_MODE=prod
   LOG_LEVEL=debug
   EOF
          Bash
Create ConfigMap:

   kubectl create configmap env-config --from-env-file=config.env
          Bash

Verify:

   kubectl get cm env-config -o yaml
          Bash

Result:

   data:
         APP_MODE: prod
         LOG_LEVEL: debug
          YAML

3. Use ConfigMap in a Pod
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=81)

</details>

### Page 82

<details>
<summary>There are 3 common CKAD patterns: 1. Single env variable 2. All env vari</summary>

~~~~text
There are 3 common CKAD patterns:

   1. Single env variable
   2. All env variables
   3. Mounted as files

4. Pattern 1 — Use one key as env variable
Create ConfigMap:

   kubectl create configmap app-config --from-literal=APP_MODE=prod
          Bash

Generate Pod YAML:

   kubectl run nginx --image=nginx --dry-run=client -o yaml > pod.yaml
          Bash

Edit:

   apiVersion: v1
   kind: Pod
   metadata:
         name: nginx
   spec:
         containers:
         - name: nginx
          image: nginx
           env:
          - name: MODE
             valueFrom:
               configMapKeyRef:
                  name: app-config
                  key: APP_MODE

Apply:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=82)

</details>

### Page 83

<details>
<summary>Bashapply -f pod.yaml kubectl Verify: kubectl exec nginx -- env | grep M</summary>

~~~~text
       Bashapply -f pod.yaml
   kubectl

Verify:

   kubectl exec nginx -- env | grep MODE
          Bash

Expected:

   MODE=prod

Memory trick:

   env + configMapKeyRef = one key only

5. Pattern 2 — Load all keys as env variables
Create ConfigMap:

   kubectl create configmap app-config \
         --from-literal=APP_MODE=prod \
         --from-literal=LOG_LEVEL=debug
          Bash

Pod YAML:

   apiVersion: v1
   kind: Pod
   metadata:
         name: nginx
   spec:
         containers:
         - name: nginx
          image: nginx
          envFrom:
           - configMapRef:
               name: app-config
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=83)

</details>

### Page 84

<details>
<summary>Apply: kubectl apply -f pod.yaml Bash Verify: kubectl exec nginx -- env</summary>

~~~~text
Apply:

   kubectl apply -f pod.yaml
          Bash

Verify:

   kubectl exec nginx -- env | grep APP_MODE
   kubectl exec nginx -- env | grep LOG_LEVEL
          Bash

Expected:

   APP_MODE=prod
   LOG_LEVEL=debug

Memory trick:

   envFrom + configMapRef = all keys

6. Pattern 3 — Mount ConfigMap as volume
Create ConfigMap:

   kubectl create configmap app-config \
         --from-literal=APP_MODE=prod \
         --from-literal=LOG_LEVEL=debug
          Bash

Pod YAML:

   apiVersion: v1
   kind: Pod
   metadata:
         name: nginx
   spec:
         containers:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=84)

</details>

### Page 85

<details>
<summary>- name: nginx image: nginx volumeMounts: - name: config-volume mountPath</summary>

~~~~text
         - name: nginx
           image: nginx
           volumeMounts:
           - name: config-volume
             mountPath: /etc/config

         volumes:
         - name: config-volume
           configMap:
             name: app-config

Apply:

   kubectl apply -f pod.yaml
          Bash

Verify:

   kubectl exec nginx -- ls /etc/config
   kubectl exec nginx -- cat /etc/config/APP_MODE
   kubectl exec nginx -- cat /etc/config/LOG_LEVEL
          Bash

Expected:

   APP_MODE file contains: prod
   LOG_LEVEL file contains: debug

Memory trick:

   ConfigMap as volume = each key becomes a file

7. Very important CKAD comparison
Goal                                                YAML field

Use one key as env var                              env.valueFrom.configMapKeyRef

Use all keys as env vars                            envFrom.configMapRef
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=85)

</details>

### Page 86

<details>
<summary>Goal YAML field Use ConfigMap as files volumes.configMap + volumeMounts</summary>

~~~~text
Goal                                                YAML field

Use ConfigMap as files                              volumes.configMap + volumeMounts

8. Fast exam workflow
Use this pattern in the exam:

   kubectl create cm app-config --from-literal=APP_MODE=prod
   kubectl run nginx --image=nginx --dry-run=client -o yaml > pod.yaml
   vi pod.yaml
   kubectl apply -f pod.yaml
   kubectl exec nginx -- env | grep APP_MODE

          B h
Or with alias:

   export do="--dry-run=client -o yaml"
   kubectl run nginx --image=nginx $do > pod.yaml
          Bash

9. Common mistakes
Mistake 1 — Wrong key name
ConfigMap:

   data:
         APP_MODE: prod
          YAML

Wrong:

   key: app_mode
          YAML
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=86)

</details>

### Page 87

<details>
<summary>Correct: key: APP_MODE YAML Keys are case-sensitive. Mistake 2 — Confusi</summary>

~~~~text
Correct:

   key: APP_MODE
          YAML

Keys are case-sensitive.

Mistake 2 — Confusing env and envFrom
One key:

   env:
   - name: MODE
         valueFrom:
           configMapKeyRef:
             name: app-config
             key: APP_MODE

All keys:

   envFrom:
   - configMapRef:
           name: app-config
          YAML

Mistake 3 — Forgetting volumes section
This is incomplete:

   volumeMounts:
   - name: config-volume
         mountPath: /etc/config
          YAML

You also need:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=87)

</details>

### Page 88

<details>
<summary>volumes: - name: config-volume configMap: name: app-config YAML The name</summary>

~~~~text
   volumes:
   - name: config-volume
         configMap:
           name: app-config
          YAML
The name must match:

   volumeMounts.name = volumes.name

Mistake 4 — ConfigMap does not exist
If the Pod references a missing ConfigMap, check:

   kubectl describe pod nginx
          Bash

You may see an error like:

   configmap "app-config" not found

Fix:

   kubectl get cm
   kubectl create cm app-config --from-literal=APP_MODE=prod
          Bash

10. Verification commands
Check ConfigMap

   kubectl get cm
   kubectl get cm app-config -o yaml
   kubectl describe cm app-config
          Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=88)

</details>

### Page 89

<details>
<summary>Check env variable kubectl exec nginx -- env | grep APP_MODE Bash Check</summary>

~~~~text
Check env variable

   kubectl exec nginx -- env | grep APP_MODE
          Bash

Check mounted files

   kubectl exec nginx -- ls /etc/config
   kubectl exec nginx -- cat /etc/config/APP_MODE
          Bash

Check Pod errors

   kubectl describe pod nginx
   kubectl get events --sort-by='.lastTimestamp'
          Bash

11. Mini lab — do this 3 times
Task
Create a ConfigMap named web-config with:

   APP_COLOR=blue
   APP_MODE=prod

Create an nginx Pod named web that loads all values as environment variables.

Solution

   kubectl create configmap web-config \
         --from-literal=APP_COLOR=blue \
         --from-literal=APP_MODE=prod
          Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=89)

</details>

### Page 90

<details>
<summary>kubectl run web --image=nginx --dry-run=client -o yaml &gt; pod.yaml Bash E</summary>

~~~~text
   kubectl run web --image=nginx --dry-run=client -o yaml > pod.yaml
          Bash

Edit:

   apiVersion: v1
   kind: Pod
   metadata:
         name: web
   spec:
         containers:
         - name: web
          image: nginx
           envFrom:
          - configMapRef:
              name: web-config

Apply:

   kubectl apply -f pod.yaml
          Bash

Verify:

   kubectl exec web -- env | grep APP_COLOR
   kubectl exec web -- env | grep APP_MODE
          Bash

Expected:

   APP_COLOR=blue
   APP_MODE=prod

12. Final CKAD memory card

   ConfigMap = non-secret configuration
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=90)

</details>

### Page 91

<details>
<summary>--from-literal = key/value directly --from-file = file becomes key --fro</summary>

~~~~text
   --from-literal = key/value directly
   --from-file      = file becomes key
   --from-env-file = each line becomes key/value

   env + configMapKeyRef = one key
   envFrom + configMapRef = all keys
   volume + configMap = files

   Verify env:
   kubectl exec pod -- env | grep KEY

   Verify files:
   kubectl exec pod -- ls /path
   kubectl exec pod -- cat /path/KEY

This is the ConfigMap part you need to be fast with for CKAD.

                                         Give me that in a pdf revision file and I will print it

Thought for 2m 38s

Done — I created a print-friendly, low-color PDF for CKAD ConfigMap revision and
visually checked the rendered pages.

Download the PDF

                                                         do the same for RBAC, pdf and text

Done — both files are ready:
         Download the RBAC ADHD-friendly PDF
         Download the RBAC Markdown/Text revision file
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=91)

</details>

### Page 92

<details>
<summary>and how i open the Mardown file on windows On Windows, you have several</summary>

~~~~text
                                         and how i open the Mardown file on windows

On Windows, you have several easy ways to open a Markdown ( .md ) file.

Easiest options
1. VS Code (best for CKAD)
Install:

Visual Studio Code

Then:

   Right click .md file
   → Open with VS Code

Inside VS Code:

   Ctrl + Shift + V

This opens the Markdown preview.

Very good for:

         CKAD notes
         YAML practice
         Copy/paste commands
         GitHub-style rendering

2. Obsidian (excellent ADHD-friendly notes)
Install:

Obsidian

Then simply open the .md file.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=92)

</details>

### Page 93

<details>
<summary>Advantages: Clean reading mode Big headings Fast search Graph view Excel</summary>

~~~~text
Advantages:

         Clean reading mode
         Big headings
         Fast search
         Graph view
         Excellent for revision

3. Typora (closest to PDF feeling)
Install:

Typora

It renders Markdown instantly like a document.

Very comfortable for printing/revision.

4. GitHub directly
You can upload .md files to:

GitHub

GitHub automatically renders Markdown beautifully.

Perfect if you want:

         CKAD revision repo
         GitHub portfolio
         Notes synced online

5. Windows Notepad
You can open it directly:

   Right click
   → Open with
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=93)

</details>

### Page 94

<details>
<summary>→ Notepad But: No formatting No preview Harder to read Good only for qui</summary>

~~~~text
   → Notepad

But:

   No formatting
   No preview
   Harder to read

Good only for quick edits.

My recommendation for you
For CKAD + ADHD-friendly learning:

   VS Code = best overall
   Obsidian = best revision experience

Especially VS Code because you already work in DevOps/Kubernetes.

                                         i want a full revision for RBAC for CKAD exam

CKAD Full RBAC Revision — ADHD Friendly

1. What is RBAC?
RBAC = Role Based Access Control

Controls:

   WHO can do WHAT on WHICH resources

Example:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=94)

</details>

### Page 95

<details>
<summary>Can this user create pods? Can this ServiceAccount read secrets? Can thi</summary>

~~~~text
   Can this user create pods?
   Can this ServiceAccount read secrets?
   Can this app list deployments?

2. The 4 Core Objects
Object                              Scope          Purpose

Role                                Namespace      Permissions in ONE namespace

ClusterRole                         Cluster        Cluster-wide permissions

RoleBinding                         Namespace      Connect Role to user/SA

ClusterRoleBinding                  Cluster        Connect ClusterRole to user/SA

Memory trick:

   Role = permissions
   Binding = attachment

3. Very Important CKAD Idea
RBAC usually works with:

   ServiceAccount

Applications inside Pods use ServiceAccounts.

CKAD loves questions like:

   Create a ServiceAccount
   Give it permissions
   Use it in a Pod
   Verify access
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=95)

</details>

### Page 96

<details>
<summary>4. ServiceAccount Create ServiceAccount kubectl create sa app-user Bash</summary>

~~~~text
4. ServiceAccount
Create ServiceAccount

   kubectl create sa app-user
          Bash

Verify:

   kubectl get sa
          Bash

5. Use ServiceAccount in Pod

   apiVersion: v1
   kind: Pod
   metadata:
         name: nginx

   spec:
         serviceAccountName: app-user

         containers:
         - name: nginx
          image: nginx

Apply:

   kubectl apply -f pod.yaml
          Bash

Verify:

   kubectl get pod nginx -o jsonpath='{.spec.serviceAccountName}'
          Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=96)

</details>

### Page 97

<details>
<summary>Expected: app-user 6. Role Role = permissions INSIDE ONE namespace. Exam</summary>

~~~~text
Expected:

   app-user

6. Role
Role = permissions INSIDE ONE namespace.

Example:

   apiVersion: rbac.authorization.k8s.io/v1
   kind: Role

   metadata:
         namespace: dev
         name: pod-reader

   rules:
   - apiGroups: [""]
         resources: ["pods"]
         verbs: ["get", "list", "watch"]

Apply:

   kubectl apply -f role.yaml
          Bash

7. Understanding Role YAML
apiGroups
Core resources use:

   apiGroups: [""]
          YAML
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=97)

</details>

### Page 98

<details>
<summary>Examples: pods services configmaps secrets Apps resources: apiGroups: [&quot;</summary>

~~~~text
Examples:

   pods
   services
   configmaps
   secrets

Apps resources:

   apiGroups: ["apps"]
         YAML

Examples:

   deployments
   daemonsets
   statefulsets

8. Resources
Examples:

   resources:
   - pods
   - services
   - configmaps
         YAML

9. Verbs
Most common verbs:
Verb                     Meaning

get                      Read one object

list                     List objects
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=98)

</details>

### Page 99

<details>
<summary>Verb Meaning watch Watch changes create Create update Replace patch Part</summary>

~~~~text
Verb                                          Meaning

watch                                         Watch changes

create                                        Create

update                                        Replace

patch                                         Partial update

delete                                        Delete

Memory trick:

   get + list + watch
   = read-only

10. RoleBinding
RoleBinding connects:

   ServiceAccount ---> Role

Example:

   apiVersion: rbac.authorization.k8s.io/v1
   kind: RoleBinding

   metadata:
         name: read-pods
         namespace: dev

   subjects:
   - kind: ServiceAccount
         name: app-user
         namespace: dev

   roleRef:
         kind: Role
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=99)

</details>

### Page 100

<details>
<summary>name: pod-reader apiGroup: rbac.authorization.k8s.io Apply: kubectl appl</summary>

~~~~text
         name: pod-reader
         apiGroup: rbac.authorization.k8s.io

Apply:

   kubectl apply -f rb.yaml
          Bash

11. RBAC Flow (SUPER IMPORTANT)

   ServiceAccount
              ↓
   RoleBinding
              ↓
   Role
              ↓
   Permissions

12. Verification Command (MOST IMPORTANT)
This is THE command for RBAC verification:

   kubectl auth can-i get pods
          Bash

Test another user/serviceaccount:

   kubectl auth can-i get pods \
   --as=system:serviceaccount:dev:app-user \
   -n dev
          Bash

Expected:

   yes

If denied:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=100)

</details>

### Page 101

<details>
<summary>no CKAD tip: kubectl auth can-i = BEST RBAC debugging tool 13. ClusterRo</summary>

~~~~text
   no

CKAD tip:

   kubectl auth can-i
   = BEST RBAC debugging tool

13. ClusterRole
ClusterRole = cluster-wide permissions.

Example:

   apiVersion: rbac.authorization.k8s.io/v1
   kind: ClusterRole

   metadata:
         name: deployment-reader

   rules:
   - apiGroups: ["apps"]
         resources: ["deployments"]
         verbs: ["get", "list", "watch"]

14. ClusterRoleBinding

   apiVersion: rbac.authorization.k8s.io/v1
   kind: ClusterRoleBinding

   metadata:
         name: deployment-read-global

   subjects:
   - kind: ServiceAccount
         name: app-user
         namespace: dev
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=101)

</details>

### Page 102

<details>
<summary>roleRef: kind: ClusterRole name: deployment-reader apiGroup: rbac.author</summary>

~~~~text
   roleRef:
         kind: ClusterRole
         name: deployment-reader
         apiGroup: rbac.authorization.k8s.io

15. Difference Between Role and ClusterRole
Object                                         Scope

Role                                           One namespace

ClusterRole                                    Entire cluster

Binding                                                Scope

RoleBinding                                            Namespace

ClusterRoleBinding                                     Cluster

16. Common CKAD Scenarios

Scenario 1 — Read Pods Only
Requirements:

   Namespace: dev
   ServiceAccount: app-user
   Can only read pods

Solution:

Create namespace

   kubectl create ns dev
          Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=102)

</details>

### Page 103

<details>
<summary>Create ServiceAccount kubectl create sa app-user -n dev Bash Role rules:</summary>

~~~~text
Create ServiceAccount

   kubectl create sa app-user -n dev
          Bash

Role

   rules:
   - apiGroups: [""]
         resources: ["pods"]
         verbs: ["get", "list", "watch"]
          YAML

Verify

   kubectl auth can-i list pods \
   --as=system:serviceaccount:dev:app-user \
   -n dev
          Bash

Scenario 2 — Create Deployments

   rules:
   - apiGroups: ["apps"]
         resources: ["deployments"]
         verbs: ["create"]
          YAML
Verify:

   kubectl auth can-i create deployments \
   --as=system:serviceaccount:dev:app-user \
   -n dev
          Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=103)

</details>

### Page 104

<details>
<summary>Scenario 3 — Full Namespace Admin rules: - apiGroups: [&quot;*&quot;] resources: [</summary>

~~~~text
Scenario 3 — Full Namespace Admin

   rules:
   - apiGroups: ["*"]
         resources: ["*"]
         verbs: ["*"]
          YAML
Meaning:

   ALL resources
   ALL actions

CKAD warning:

   Works but usually over-permissioned.

17. Important apiGroups
Resource                                  apiGroup

pods                                      ""

services                                  ""

configmaps                                ""

secrets                                   ""

deployments                               apps

daemonsets                                apps

statefulsets                              apps

18. List RBAC Objects
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=104)

</details>

### Page 105

<details>
<summary>kubectl get role kubectl get rolebinding kubectl get clusterrole kubectl</summary>

~~~~text
   kubectl get role
   kubectl get rolebinding
   kubectl get clusterrole
   kubectl get clusterrolebinding
         Bash
All namespaces:

   kubectl get rolebinding -A
         Bash

19. Describe RBAC Objects

   kubectl describe role pod-reader
   kubectl describe rolebinding read-pods
         Bash

Very useful for debugging.

20. Common RBAC Mistakes

Mistake 1 — Wrong namespace
Role:

   namespace: dev
         YAML

ServiceAccount:

   namespace: prod
         YAML
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=105)

</details>

### Page 106

<details>
<summary>Result: Access denied Mistake 2 — Wrong apiGroup Wrong: apiGroups: [&quot;&quot;]</summary>

~~~~text
Result:

   Access denied

Mistake 2 — Wrong apiGroup
Wrong:

   apiGroups: [""]
   resources: ["deployments"]
         YAML

Correct:

   apiGroups: ["apps"]
   resources: ["deployments"]
         YAML

Mistake 3 — Missing verbs
Wrong:

   verbs: ["get"]
         YAML

Cannot list pods.

Correct:

   verbs: ["get", "list", "watch"]
         YAML

Mistake 4 — Wrong roleRef
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=106)

</details>

### Page 107

<details>
<summary>Wrong: kind: ClusterRole YAML Correct: kind: Role YAML Must match the ac</summary>

~~~~text
Wrong:

   kind: ClusterRole
         YAML

Correct:

   kind: Role
         YAML

Must match the actual object.

21. Fast Exam Workflow
Step 1

   kubectl create sa app-user
         Bash

Step 2
Generate YAML:

   kubectl create role pod-reader \
   --verb=get,list,watch \
   --resource=pods \
   -o yaml --dry-run=client
         Bash

Step 3
Create RoleBinding YAML.

Step 4
Apply.

Step 5
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=107)

</details>

### Page 108

<details>
<summary>Verify: kubectl auth can-i list pods \ --as=system:serviceaccount:defaul</summary>

~~~~text
Verify:

   kubectl auth can-i list pods \
   --as=system:serviceaccount:default:app-user
          Bash

22. SUPER USEFUL IMPERATIVE COMMANDS
Create Role

   kubectl create role pod-reader \
   --verb=get,list,watch \
   --resource=pods
          Bash

Create RoleBinding

   kubectl create rolebinding read-pods \
   --role=pod-reader \
   --serviceaccount=default:app-user
          Bash

Create ClusterRole

   kubectl create clusterrole deployment-reader \
   --verb=get,list,watch \
   --resource=deployments.apps
          Bash

Create ClusterRoleBinding
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=108)

</details>

### Page 109

<details>
<summary>kubectl create clusterrolebinding global-read \ --clusterrole=deployment</summary>

~~~~text
   kubectl create clusterrolebinding global-read \
   --clusterrole=deployment-reader \
   --serviceaccount=default:app-user
          Bash

23. Mini Lab (DO THIS 3 TIMES)
Goal:

   Namespace: project
   ServiceAccount: dev-user
   Can read pods only

Solution

   kubectl create ns project
          Bash

   kubectl create sa dev-user -n project
          Bash

   kubectl create role pod-reader \
   --verb=get,list,watch \
   --resource=pods \
   -n project
          Bash

   kubectl create rolebinding read-pods \
   --role=pod-reader \
   --serviceaccount=project:dev-user \
   -n project
          Bash
Verify:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=109)

</details>

### Page 110

<details>
<summary>kubectl auth can-i list pods \ --as=system:serviceaccount:project:dev-us</summary>

~~~~text
   kubectl auth can-i list pods \
   --as=system:serviceaccount:project:dev-user \
   -n project
         Bash

Expected:

   yes

24. Final CKAD Memory Card

   Role = namespace permissions
   ClusterRole = cluster permissions

   RoleBinding:
   ServiceAccount ---> Role

   kubectl auth can-i
   = BEST RBAC verification command

   get + list + watch
   = read-only

   pods/services/configmaps
   apiGroup = ""

   deployments
   apiGroup = "apps"

25. ADHD Fast Recall Block

   Role
   ↓
   RoleBinding
   ↓
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=110)

</details>

### Page 111

<details>
<summary>ServiceAccount ↓ Pod kubectl auth can-i Role = namespace ClusterRole = c</summary>

~~~~text
   ServiceAccount
   ↓
   Pod

   kubectl auth can-i

   Role = namespace
   ClusterRole = cluster

   get/list/watch = read
   create/update/delete = write

                                  concentrate on hacks and life savings on the ckad exam
                                  and the questions and the scenarios on the exam

CKAD Exam Hacks & Life Savers — ADHD Friendly
This is the stuff that actually saves points and time during the exam.

Not theory.
Not “learn Kubernetes deeply”.

This is:

   How to survive the exam fast.

1. The REAL CKAD mindset
CKAD is NOT:

   Can you memorize Kubernetes?

CKAD IS:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=111)

</details>

### Page 112

<details>
<summary>Can you create/fix/debug resources FAST? 2. The biggest CKAD secret You</summary>

~~~~text
   Can you create/fix/debug resources FAST?

2. The biggest CKAD secret
You do NOT need perfect YAML memory.

You need:

   kubectl
   --dry-run=client
   -o yaml
   kubectl explain

These 2 commands carry the entire exam.

3. THE MOST IMPORTANT ALIAS
Before exam starts:

   alias k=kubectl
         Bash

Massive time saver.

Optional:

   export do="--dry-run=client -o yaml"
         Bash

Then:

   k run nginx --image=nginx $do > pod.yaml
         Bash

Instead of:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=112)

</details>

### Page 113

<details>
<summary>kubectl run nginx --image=nginx --dry-run=client -o yaml &gt; pod.yaml Bash</summary>

~~~~text
   kubectl run nginx --image=nginx --dry-run=client -o yaml > pod.yaml
         Bash

Over 20 questions:

   Huge energy savings.

4. THE BIGGEST LIFE SAVER
NEVER WRITE YAML FROM SCRATCH
Bad:

   Open empty file
   Write entire YAML manually

You will:

   Lose time
   Forget indentation
   Miss fields
   Make syntax mistakes

Instead:

ALWAYS generate template
Pod:

   k run nginx --image=nginx $do > pod.yaml
         Bash

Deployment:

   k create deployment web --image=nginx $do > deploy.yaml
         Bash

Service:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=113)

</details>

### Page 114

<details>
<summary>k expose deployment web --port=80 $do &gt; svc.yaml Bash Then edit. This al</summary>

~~~~text
   k expose deployment web --port=80 $do > svc.yaml
         Bash

Then edit.

This alone can save:

   20–30 minutes

5. kubectl explain = cheat code
Forgot YAML structure?

DON’T GOOGLE.

Use:

   kubectl explain pod.spec.containers.resources
         Bash

Or:

   kubectl explain deployment.spec.template.spec.containers.livenessProbe
         Bash

This is MUCH faster than searching docs.

6. The CKAD exam pattern
Almost every question is:

   Create
   Fix
   Debug
   Verify

Not theory.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=114)

</details>

### Page 115

<details>
<summary>7. MOST COMMON CKAD QUESTION TYPES A. Create Pod Very common. Example: C</summary>

~~~~text
7. MOST COMMON CKAD QUESTION TYPES

A. Create Pod
Very common.

Example:

   Create a pod nginx with image nginx:1.25

Fastest:

   k run nginx --image=nginx:1.25
         Bash

B. Generate YAML and modify
Example:

   Add resource limits
   Add securityContext
   Add ConfigMap

Workflow:

   k run nginx --image=nginx $do > pod.yaml
   vi pod.yaml
   k apply -f pod.yaml
         Bash

C. Debug broken pod
VERY common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=115)

</details>

### Page 116

<details>
<summary>Most important commands: k describe pod &lt;pod&gt; k logs &lt;pod&gt; k logs &lt;pod&gt;</summary>

~~~~text
Most important commands:

   k describe pod <pod>
   k logs <pod>
   k logs <pod> --previous
         Bash

If CrashLoopBackOff:

   k logs <pod> --previous
         Bash

This is HUGE.

D. Service not working
MOST COMMON ISSUE:

   Selector mismatch

Always check:

   k get svc
   k describe svc
   k get endpoints
   k get pods --show-labels
         Bash
If endpoints show:

   <none>

Your Service is not targeting Pods correctly.

E. Ingress not working
Always check:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=116)

</details>

### Page 117

<details>
<summary>k describe ingress k get svc k get endpoints Bash Most common problems:</summary>

~~~~text
   k describe ingress
   k get svc
   k get endpoints
         Bash

Most common problems:

   Wrong host
   Wrong path
   Wrong service name
   No endpoints

F. RBAC
THE command:

   kubectl auth can-i
         Bash

Example:

   kubectl auth can-i get pods \
   --as=system:serviceaccount:dev:app-user \
   -n dev
         Bash

G. ConfigMap / Secret
Verification commands:

   k exec pod -- env
   k exec pod -- cat /path/file
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=117)

</details>

### Page 118

<details>
<summary>H. Resource limits Verify: k describe pod Bash Look for: Requests: Limit</summary>

~~~~text
H. Resource limits
Verify:

   k describe pod
          Bash

Look for:

   Requests:
   Limits:

I. NetworkPolicy
Most important hack:

   NetworkPolicies are whitelist rules.

Once selected:

   Only explicitly allowed traffic works.

Verification:

   k get netpol
   k describe netpol
          Bash

Testing:

   k run test --rm -it --image=busybox -- sh
          Bash

Then inside:

   wget service-name
          Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=118)

</details>

### Page 119

<details>
<summary>8. The BIGGEST debugging workflow When something fails: Step 1 k get pod</summary>

~~~~text
8. The BIGGEST debugging workflow
When something fails:

Step 1

   k get pods
         Bash

Check:

   STATUS
   READY
   RESTARTS

Step 2

   k describe pod <pod>
         Bash

Read:

   Events:

Events solve HALF the exam.

Step 3

   k logs <pod>
         Bash

If restarting:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=119)

</details>

### Page 120

<details>
<summary>Bash k logs &lt;pod&gt; --previous 9. The GOLDEN CKAD COMMANDS If you memorize</summary>

~~~~text
       Bash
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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=120)

</details>

### Page 121

<details>
<summary>Always: kubectl config current-context Bash Questions may switch cluster</summary>

~~~~text
Always:

   kubectl config current-context
         Bash

Questions may switch clusters.

Perfect answer in wrong context:

   ZERO points.

12. ADHD survival strategy
DO NOT try to remember everything.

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=121)

</details>

### Page 122

<details>
<summary>k run nginx --image=nginx $do &gt; pod.yaml Bash Then: vi pod.yaml Bash Ins</summary>

~~~~text
   k run nginx --image=nginx $do > pod.yaml
         Bash

Then:

   vi pod.yaml
         Bash

Inside vim:

   Shift + G

Jump to bottom instantly.

14. YAML indentation hack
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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=122)

</details>

### Page 123

<details>
<summary>16. Hardest questions usually Usually: Ingress NetworkPolicy RBAC debugg</summary>

~~~~text
16. Hardest questions usually
Usually:

      Ingress
      NetworkPolicy
      RBAC debugging
      Multi-container pods

Leave for later if needed.

17. The hidden killer
Readiness probes.

Pod can be:

      Running

BUT Service still broken.

Why?

      Pod is not Ready

Check:

      k get pods
            Bash

If:

      0/1

Check:

      k describe pod
            Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=123)

</details>

### Page 124

<details>
<summary>18. The MOST important Service debugging command k get endpoints Bash If</summary>

~~~~text
18. The MOST important Service debugging command

      k get endpoints
         Bash

If:

      <none>

Then:

      Selector mismatch
      Pods not Ready
      Wrong namespace

19. The easiest way to test networking
Create temporary pod:

      k run test --rm -it --image=busybox -- sh
         Bash

Inside:

      wget service-name
      nslookup service-name
         Bash

This is a MASSIVE exam lifesaver.

20. CKAD mental model
Think:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=124)

</details>

### Page 125

<details>
<summary>Pods run applications Services expose Pods Ingress exposes Services Netw</summary>

~~~~text
   Pods run applications
   Services expose Pods
   Ingress exposes Services
   NetworkPolicy filters traffic
   RBAC controls permissions

21. FAST verification habit
After EVERY task:

   k get
   k describe
         Bash

Do NOT trust yourself.

Verify everything.

22. Most useful imperative commands

Pod

   k run nginx --image=nginx
         Bash

Deployment

   k create deployment web --image=nginx
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=125)

</details>

### Page 126

<details>
<summary>Service k expose deployment web --port=80 Bash Scale k scale deployment</summary>

~~~~text
Service

   k expose deployment web --port=80
         Bash

Scale

   k scale deployment web --replicas=3
         Bash

Update image

   k set image deployment/web nginx=nginx:1.25
         Bash

Rollback

   k rollout undo deployment/web
         Bash

23. CKAD memory cards

   kubectl explain
   = YAML helper

   kubectl auth can-i
   = RBAC verification
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=126)

</details>

### Page 127

<details>
<summary>kubectl get endpoints = real Pod IPs behind Service describe + logs + ev</summary>

~~~~text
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

                               can i put this in a shortcut in my windows and run it on
                               the exam

No — for the CKAD exam, you should assume:

   You cannot rely on Windows shortcuts, AutoHotkey, external scripts, clipboard managers

                                                                                     

The exam runs in a controlled browser environment, and external automation can violate
exam rules.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=127)

</details>

### Page 128

<details>
<summary>What IS safe and normal is using shell aliases/functions inside the Linu</summary>

~~~~text
What IS safe and normal is using shell aliases/functions inside the Linux terminal
provided by the exam environment.

These are commonly used and expected:

   alias k=kubectl
   export do="--dry-run=client -o yaml"
         Bash

And optionally:

   alias kgp='kubectl get pods'
   alias kgs='kubectl get svc'
         Bash

Best safe strategy for CKAD
At the START of the exam:

   alias k=kubectl
   export do="--dry-run=client -o yaml"
         Bash

Then use:

   k run nginx --image=nginx $do > pod.yaml
         Bash

This is:

   Safe
   Fast
   Common
   Exam-friendly
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=128)

</details>

### Page 129

<details>
<summary>What you SHOULD practice instead Build muscle memory for: k run k create</summary>

~~~~text
What you SHOULD practice instead
Build muscle memory for:

   k run
   k create deployment
   k expose
   kubectl explain
   kubectl auth can-i

         B h
Because under stress:

   automatic terminal habits
   > remembering syntax

BIG CKAD trick
If you practice these aliases for 1–2 weeks before the exam, they become almost
unconscious.

That’s where the real speed comes from.

Not Windows automation.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=129)

</details>

### Page 130

<details>
<summary>alias k=kubectl export do=&quot;--dry-run=client -o yaml&quot;, i can do it with k</summary>

~~~~text
                                  alias k=kubectl
                                  export do="--dry-run=client -o yaml", i can do it with
                                  keybord manager :

Technically yes, your remap would type:

   alias k=kubectl
   export do="--dry-run=client -o yaml"
          Bash

when pressing the shortcut.

BUT for the actual CKAD exam, I would strongly recommend NOT relying on Windows
Keyboard Manager / PowerToys automation.

Reason:

   The exam environment is browser-controlled and proctored.
   External automation tools can be risky or inconsistent.

Also:

   Your Windows shortcuts may not work correctly inside the remote Linux terminal.

Especially with:
         browser focus issues
         clipboard restrictions
         remote terminal input handling
         different keyboard capture behavior

The safer and faster method
When the exam starts:

Paste this manually ONE TIME:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part1.pdf#page=130)

</details>
