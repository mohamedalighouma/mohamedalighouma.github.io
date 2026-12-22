[← Study index](README.md) · [Exercises](practice.md)

# Full study archive

[All sections](source-00.md) · Pages 261–325

### Page 261

<details>
<summary>Bashcreate job --from=cronjob/name test kubectl 130. IF YAML KEEPS BREAK</summary>

~~~~text
       Bashcreate job --from=cronjob/name test
   kubectl

130. IF YAML KEEPS BREAKING
Instantly think:

   Generate YAML first

NEVER START EMPTY

   k run nginx --image=nginx \
   --dry-run=client -o yaml
         Bash

HUGE TIME SAVER
Avoids:

   indentation mistakes
   apiVersion mistakes
   structure mistakes

131. THE BIGGEST EXAM PATTERN
Most questions are really:

   Find mismatch

Examples:
Resource                                 Mismatch

Service                                  selector vs labels
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=1)

</details>

### Page 262

<details>
<summary>Resource Mismatch Probe path vs app Secret key vs reference RBAC namespa</summary>

~~~~text
Resource            Mismatch

Probe               path vs app

Secret              key vs reference

RBAC                namespace vs binding

Volume              volume name vs mount

NetworkPolicy       selector vs labels

132. THE FASTEST UNIVERSAL DEBUGGING METHOD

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
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=2)

</details>

### Page 263

<details>
<summary>k logs pod --previous Bash Step 4 k get svc k get endpoints Bash Step 5</summary>

~~~~text
   k logs pod --previous
         Bash

Step 4

   k get svc
   k get endpoints
         Bash

Step 5

   k get events
         Bash

Step 6

   kubectl auth can-i
         Bash

133. THE MOST IMPORTANT CKAD COMMANDS
If you master ONLY these:

   k describe
   k logs
   k logs --previous
   k get endpoints
   k get events
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=3)

</details>

### Page 264

<details>
<summary>kubectl explain Bashauth can-i kubectl you can solve MOST exam issues. 1</summary>

~~~~text
   kubectl explain
       Bashauth can-i
   kubectl

you can solve MOST exam issues.

134. THE REAL DIFFERENCE BETWEEN PASS & FAIL
Failing candidates:

   debug randomly
   panic
   rewrite YAML manually

Passing candidates:

   recognize patterns instantly

                                  Sources

                                                     Give me more

CKAD Ultimate Survival Patterns — Part 7
The “exam muscle memory” pack
This section is PURE exam efficiency.

Goal:

   Reduce thinking
   Increase reflexes

You want your brain to react automatically.

135. THE “SERVICE BROKEN” REFLEX
If service fails:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=4)

</details>

### Page 265

<details>
<summary>ALWAYS k get svc k get endpoints Bash WHY? Because: Service without endp</summary>

~~~~text
ALWAYS

   k get svc
   k get endpoints
         Bash

WHY?
Because:

   Service without endpoints = useless

MOST COMMON ROOT CAUSES
Cause                                    Frequency

Selector mismatch                        ~70%

Pods not Ready                           ~20%

Wrong namespace                          ~10%

136. THE “POD BROKEN” REFLEX
If Pod broken:

ALWAYS

   k describe pod
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=5)

</details>

### Page 266

<details>
<summary>WHY? Because Events section solves MANY questions. COMMON GOLDEN ERRORS</summary>

~~~~text
WHY?
Because Events section solves MANY questions.

COMMON GOLDEN ERRORS
Error                                           Meaning

ErrImagePull                                    Bad image

ImagePullBackOff                                Pull failed

OOMKilled                                       Memory issue

FailedScheduling                                Resource issue

FailedMount                                     Volume issue

137. THE “APP CRASHING” REFLEX

ALWAYS

   k logs pod --previous
         Bash

HUGE TRAP
People waste time with:

   k describe pod
         Bash

before checking logs.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=6)

</details>

### Page 267

<details>
<summary>Logs often solve instantly. 138. THE “NETWORK BROKEN” REFLEX STEP 1 DNS:</summary>

~~~~text
Logs often solve instantly.

138. THE “NETWORK BROKEN” REFLEX

STEP 1
DNS:

   nslookup service-name
         Bash

STEP 2
Connectivity:

   wget -qO- service-name
         Bash

STEP 3
Service backend:

   k get endpoints
         Bash

THIS FLOW SOLVES MOST NETWORK QUESTIONS

139. THE “RBAC BROKEN” REFLEX
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=7)

</details>

### Page 268

<details>
<summary>ALWAYS kubectl auth can-i Bash HUGE TIME SAVER Instead of reading YAML f</summary>

~~~~text
ALWAYS

   kubectl auth can-i
         Bash

HUGE TIME SAVER
Instead of reading YAML for 10 minutes.

EXAMPLE

   kubectl auth can-i list pods \
   --as system:serviceaccount:dev:app
         Bash

140. THE “YAML BROKEN” REFLEX

NEVER WRITE FROM SCRATCH

ALWAYS GENERATE

   k run nginx --image=nginx \
   --dry-run=client -o yaml
         Bash

WHY?
Avoids:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=8)

</details>

### Page 269

<details>
<summary>Mistake Frequency indentation VERY HIGH wrong apiVersion HIGH wrong stru</summary>

~~~~text
Mistake                               Frequency

indentation                           VERY HIGH

wrong apiVersion                      HIGH

wrong structure                       HIGH

141. THE “PROBE BROKEN” REFLEX

CHECK

   k describe pod
         Bash

LOOK FOR

   Readiness probe failed
   Liveness probe failed

HUGE RULE
Probe                       Purpose

readiness                   traffic

liveness                    restart

startup                     startup protection
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=9)

</details>

### Page 270

<details>
<summary>142. THE “PVC BROKEN” REFLEX ALWAYS k get pvc Bash IF Pending then Pod p</summary>

~~~~text
142. THE “PVC BROKEN” REFLEX

ALWAYS

   k get pvc
         Bash

IF

   Pending

then Pod probably also Pending.

MOST COMMON ROOT CAUSES
Cause                             Frequency

No StorageClass                   ~50%

Wrong access mode                 ~30%

No matching PV                    ~20%

143. THE “CONFIGMAP BROKEN” REFLEX

CHECK ENV

   k exec pod -- env
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=10)

</details>

### Page 271

<details>
<summary>CHECK FILES k exec pod -- ls /path Bash HUGE TRAP Mixing: env: YAML and:</summary>

~~~~text
CHECK FILES

   k exec pod -- ls /path
         Bash

HUGE TRAP
Mixing:

   env:
         YAML

and:

   envFrom:
         YAML

144. THE “SECRET BROKEN” REFLEX

CHECK SECRET

   k get secret -o yaml
         Bash

HUGE TRAP
Wrong key name.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=11)

</details>

### Page 272

<details>
<summary>VERIFY k exec pod -- env Bash or: k exec pod -- cat /mount/file Bash 145</summary>

~~~~text
VERIFY

   k exec pod -- env
         Bash

or:

   k exec pod -- cat /mount/file
         Bash

145. THE “INGRESS BROKEN” REFLEX

STEP 1

   k describe ingress
         Bash

STEP 2

   k get svc
         Bash

STEP 3

   k get endpoints
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=12)

</details>

### Page 273

<details>
<summary>HUGE LESSON Most Ingress failures are actually: Service failures 146. TH</summary>

~~~~text
HUGE LESSON
Most Ingress failures are actually:

   Service failures

146. THE “NETWORKPOLICY BROKEN” REFLEX

STEP 1

   k describe netpol
         Bash

STEP 2

   k get pods --show-labels
         Bash

STEP 3
DNS test:

   nslookup kubernetes.default
         Bash

BIGGEST HIDDEN ISSUE
DNS blocked.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=13)

</details>

### Page 274

<details>
<summary>147. THE “WRONG NAMESPACE” REFLEX ALWAYS CHECK kubectl config view --min</summary>

~~~~text
147. THE “WRONG NAMESPACE” REFLEX

ALWAYS CHECK

   kubectl config view --minify
         Bash

HUGE EXAM KILLER
Working in wrong namespace/context.

148. THE “RESOURCE ISSUE” REFLEX

CHECK

   k describe pod
         Bash

LOOK FOR

   Insufficient cpu
   Insufficient memory
   OOMKilled

HUGE RULE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=14)

</details>

### Page 275

<details>
<summary>Symptom Meaning Pending requests too high OOMKilled limit too low 149. T</summary>

~~~~text
Symptom                                  Meaning

Pending                                  requests too high

OOMKilled                                limit too low

149. THE “INITCONTAINER STUCK” REFLEX

CHECK

   k describe pod
         Bash

LOOK FOR

   Init:

HUGE RULE
Main container waits for init success.

150. THE “EMPTYDIR” REFLEX

RULE

   EmptyDir dies with Pod
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=15)

</details>

### Page 276

<details>
<summary>HUGE EXAM TRAP Expecting persistence. 151. THE “SERVICEACCOUNT” REFLEX C</summary>

~~~~text
HUGE EXAM TRAP
Expecting persistence.

151. THE “SERVICEACCOUNT” REFLEX

CHECK

   k describe pod
         Bash

LOOK FOR

   Service Account:

HUGE TRAP
Wrong namespace ServiceAccount.

152. THE “HELM ISSUE” REFLEX

CHECK

   helm list -A
   helm status release
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=16)

</details>

### Page 277

<details>
<summary>HUGE TRAP Wrong namespace. 153. THE “CRONJOB ISSUE” REFLEX NEVER WAIT TE</summary>

~~~~text
HUGE TRAP
Wrong namespace.

153. THE “CRONJOB ISSUE” REFLEX

NEVER WAIT

TEST IMMEDIATELY

   kubectl create job --from=cronjob/name test
         Bash

154. THE “LABELS ARE EVERYTHING” RULE
Kubernetes is mostly:

   selectors matching labels

CHECK LABELS

   k get pods --show-labels
         Bash

AFFECTS
Resource                                         Uses labels

Services                                         YES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=17)

</details>

### Page 278

<details>
<summary>Resource Uses labels Deployments YES NetworkPolicies YES Ingress indirec</summary>

~~~~text
Resource                                      Uses labels

Deployments                                   YES

NetworkPolicies                               YES

Ingress indirectly                            YES

155. THE BIGGEST YAML TIME SAVER

USE

   kubectl explain
         Bash

EXAMPLES

   kubectl explain pod.spec.containers
   kubectl explain deployment.spec.strategy
   kubectl explain pod.spec.volumes
         Bash

MUCH FASTER THAN SEARCHING DOCS

156. THE BIGGEST CKAD EXAM SECRET
The exam rewards:

   pattern recognition speed
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=18)

</details>

### Page 279

<details>
<summary>NOT memorizing theory. The fastest candidates instantly think: Symptom I</summary>

~~~~text
NOT memorizing theory.

The fastest candidates instantly think:

Symptom                                    Instant thought

CrashLoopBackOff                           logs --previous

Empty endpoints                            selector mismatch

Forbidden                                  RBAC/quota

Running not Ready                          readiness probe

Pending                                    PVC/resources

Connection refused                         targetPort mismatch

Ingress 404                                wrong host/path

NetworkPolicy fail                         DNS blocked

That reflex speed is the REAL advantage.

                                 Sources

                                                                      Give me more

CKAD Ultimate Survival Patterns — Part 8
The “EXAM QUESTIONS THAT KEEP COMING BACK”
These are the patterns that appear AGAIN and AGAIN in CKAD labs, mocks, and real exam-
style environments.

The goal:

   When you see the question,
   you already know the answer path.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=19)

</details>

### Page 280

<details>
<summary>157. “FIX THE BROKEN SERVICE” VERY common. WHAT THEY USUALLY BREAK Probl</summary>

~~~~text
157. “FIX THE BROKEN SERVICE”
VERY common.

WHAT THEY USUALLY BREAK
Problem                         Frequency

Wrong selector                  ~50%

Wrong targetPort                ~30%

Pods not Ready                  ~20%

FASTEST DEBUG FLOW

   k get svc
   k get endpoints
   k describe svc
   k get pods --show-labels
         Bash

HUGE LESSON

   Endpoints tell the truth

158. “FIX THE CRASHING POD”
One of the MOST common tasks.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=20)

</details>

### Page 281

<details>
<summary>FASTEST COMMAND k logs pod --previous Bash MOST COMMON ROOT CAUSES Cause</summary>

~~~~text
FASTEST COMMAND

   k logs pod --previous
         Bash

MOST COMMON ROOT CAUSES
Cause                                   Frequency

Wrong command                           HIGH

Missing env var                         HIGH

Probe failure                           MEDIUM

OOMKilled                               MEDIUM

HUGE EXAM TRAP
People spend 10 minutes reading YAML.

Logs would solve in 20 seconds.

159. “CONFIGURE A READINESS PROBE”
EXTREMELY common.

BIG RULE
Readiness controls:

   traffic
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=21)

</details>

### Page 282

<details>
<summary>COMMON EXAM TRAPS Trap Frequency Wrong path HIGH Wrong port HIGH Delay t</summary>

~~~~text
COMMON EXAM TRAPS
Trap                                     Frequency

Wrong path                               HIGH

Wrong port                               HIGH

Delay too short                          MEDIUM

DEBUG

   k describe pod
         Bash

LOOK FOR

   Readiness probe failed

160. “FIX THE NETWORKPOLICY”
VERY common advanced-looking question.

REALITY
Usually only:

   selector mismatch

or:

   DNS blocked
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=22)

</details>

### Page 283

<details>
<summary>DEBUG FLOW k describe netpol k get pods --show-labels k exec pod -- nslo</summary>

~~~~text
DEBUG FLOW

   k describe netpol
   k get pods --show-labels
   k exec pod -- nslookup kubernetes.default
         Bash

HUGE TRAP
People forget DNS needs port 53.

161. “CREATE A CONFIGMAP AND USE IT”
VERY common.

USUAL TRAPS
Trap                                           Frequency

Wrong key                                      HIGH

env vs envFrom                                 HIGH

Wrong mountPath                                MEDIUM

VERIFY

   k exec pod -- env
         Bash

or:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=23)

</details>

### Page 284

<details>
<summary>k exec pod -- ls /config Bash 162. “CREATE A SECRET AND CONSUME IT” ALMO</summary>

~~~~text
   k exec pod -- ls /config
         Bash

162. “CREATE A SECRET AND CONSUME IT”
ALMOST ALWAYS appears somewhere.

BIGGEST TRAP
Wrong secret key.

VERIFY SECRET

   k get secret -o yaml
         Bash

VERIFY POD

   k exec pod -- env
         Bash

163. “FIX THE INGRESS”
Very common.

MOST COMMON ROOT CAUSES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=24)

</details>

### Page 285

<details>
<summary>Cause Frequency Wrong host/path ~50% Backend service broken ~40% Ingress</summary>

~~~~text
Cause                                Frequency

Wrong host/path                      ~50%

Backend service broken               ~40%

Ingress typo                         ~10%

DEBUG FLOW

   k describe ingress
   k get svc
   k get endpoints
         Bash

HUGE RULE
Most Ingress issues are actually:

   Service issues

164. “FIX THE RBAC”
VERY common.

GOLDEN COMMAND

   kubectl auth can-i
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=25)

</details>

### Page 286

<details>
<summary>COMMON ROOT CAUSES Cause Frequency Wrong namespace HIGH Wrong RoleBindin</summary>

~~~~text
COMMON ROOT CAUSES
Cause                                    Frequency

Wrong namespace                          HIGH

Wrong RoleBinding                        HIGH

Wrong ServiceAccount                     MEDIUM

FAST CHECK

   kubectl auth can-i get pods \
   --as system:serviceaccount:dev:app
         Bash

165. “FIX THE RESOURCE LIMITS”
VERY common.

SYMPTOMS

   OOMKilled
   Pending
   Exceeded quota

DEBUG

   k describe pod
   k describe quota
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=26)

</details>

### Page 287

<details>
<summary>HUGE RULE Symptom Cause OOMKilled limit too low Pending request too high</summary>

~~~~text
HUGE RULE
Symptom              Cause

OOMKilled            limit too low

Pending              request too high

166. “FIX THE PVC”
VERY common.

BIGGEST ISSUE

   PVC Pending

CHECK

   k get pvc
   k describe pvc
         Bash

ROOT CAUSES
Cause                        Frequency

No StorageClass              HIGH

Wrong access mode            MEDIUM

No PV available              MEDIUM
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=27)

</details>

### Page 288

<details>
<summary>167. “FIX THE MULTI-CONTAINER POD” Very common. MOST COMMON ISSUES Cause</summary>

~~~~text
167. “FIX THE MULTI-CONTAINER POD”
Very common.

MOST COMMON ISSUES
Cause                           Frequency

Wrong logs container            HIGH

Shared volume missing           HIGH

Wrong mountPath                 MEDIUM

DEBUG

   k logs pod -c container
   k describe pod
         Bash

168. “FIX THE INITCONTAINER”
VERY common.

SYMPTOM

   Init:0/1

DEBUG
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=28)

</details>

### Page 289

<details>
<summary>k describe Bash pod HUGE RULE Main container NEVER starts until Init suc</summary>

~~~~text
   k describe
       Bash pod

HUGE RULE
Main container NEVER starts until Init succeeds.

169. “FIX THE CRONJOB”

HUGE TIME SAVER
DO NOT WAIT FOR SCHEDULE.

TEST DIRECTLY

   kubectl create job --from=cronjob/name test
         Bash

170. “FIX THE DEPLOYMENT”
VERY common.

DEBUG FLOW

   k get deployment
   k get rs
   k get pods
   k describe deployment
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=29)

</details>

### Page 290

<details>
<summary>MOST COMMON ISSUES Cause Frequency Bad image HIGH Probe failure HIGH Sel</summary>

~~~~text
MOST COMMON ISSUES
Cause                            Frequency

Bad image                        HIGH

Probe failure                    HIGH

Selector mismatch                MEDIUM

171. “FIX THE SERVICEACCOUNT”
Common.

CHECK

   k describe pod
         Bash

LOOK FOR

   Service Account:

HUGE TRAP
Wrong namespace.

172. “FIX THE YAML”
Appears indirectly everywhere.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=30)

</details>

### Page 291

<details>
<summary>BIGGEST TIME SAVER NEVER write from scratch. GENERATE FIRST k run nginx</summary>

~~~~text
BIGGEST TIME SAVER
NEVER write from scratch.

GENERATE FIRST

   k run nginx --image=nginx \
   --dry-run=client -o yaml
         Bash

HUGE BENEFIT
Avoids:

   indentation
   apiVersion
   schema mistakes

173. “DEBUG THIS APPLICATION”
This is basically:

   CKAD in one sentence

UNIVERSAL DEBUG FLOW

   k get pods
   k describe pod
   k logs pod
   k logs pod --previous
   k get svc
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=31)

</details>

### Page 292

<details>
<summary>k get endpoints Bash k get events 174. THE BIGGEST EXAM MINDSET SHIFT We</summary>

~~~~text
   k get endpoints
         Bash
   k get events

174. THE BIGGEST EXAM MINDSET SHIFT
Weak candidates think:

   “I need to memorize Kubernetes”

Strong candidates think:

   “I need to recognize failure patterns fast”

175. THE REAL CKAD SUPERPOWER
NOT YAML memorization.

NOT theory.

NOT advanced architecture.

The REAL superpower:

   Fast troubleshooting reflexes

That is what saves:

   time
   stress
   points

                                   Sources

                                                        Give me more
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=32)

</details>

### Page 293

<details>
<summary>CKAD Ultimate Survival Patterns — Part 9 The “tiny details that destroy</summary>

~~~~text
CKAD Ultimate Survival Patterns — Part 9
The “tiny details that destroy scores”
These are the ultra-small mistakes that repeatedly fail otherwise-correct solutions.

Most people KNOW Kubernetes.

They fail because of:

   small mismatches
   small typos
   small assumptions

176. SERVICE SELECTOR ≠ POD LABELS
THE #1 service issue.

EXAMPLE
Service:

   selector:
         app: web
          YAML

Pod:

   labels:
         app: nginx
          YAML

RESULT

   No endpoints
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=33)

</details>

### Page 294

<details>
<summary>FAST CHECK k get pods --show-labels k describe svc Bash 177. WRONG targe</summary>

~~~~text
FAST CHECK

   k get pods --show-labels
   k describe svc
         Bash

177. WRONG targetPort
VERY common.

EXAMPLE
Service:

   targetPort: 8080
         YAML

Container:

   containerPort: 80
         YAML

RESULT

   Connection refused

FAST CHECK
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=34)

</details>

### Page 295

<details>
<summary>k describe svc Bash k describe pod 178. WRONG CONTAINER NAME Common in m</summary>

~~~~text
   k describe svc
         Bash
   k describe pod

178. WRONG CONTAINER NAME
Common in multi-container Pods.

EXAMPLE

   k logs pod -c nginx
         Bash

But real name:

   web

FIX

   k describe pod
         Bash

179. WRONG SECRET KEY
VERY common.

EXAMPLE
Secret:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=35)

</details>

### Page 296

<details>
<summary>data: YAML password: Pod: secretKeyRef: key: passwd YAML RESULT env vari</summary>

~~~~text
   data:
          YAML
         password:

Pod:

   secretKeyRef:
         key: passwd
          YAML

RESULT

   env variable empty

or Pod failure.

FAST CHECK

   k get secret -o yaml
          Bash

180. WRONG CONFIGMAP KEY
Exactly same pattern.

CHECK

   k get cm -o yaml
          Bash

HUGE RULE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=36)

</details>

### Page 297

<details>
<summary>Keys MUST match EXACTLY. 181. WRONG NAMESPACE One of the BIGGEST exam ki</summary>

~~~~text
Keys MUST match EXACTLY.

181. WRONG NAMESPACE
One of the BIGGEST exam killers.

EXAMPLE
Secret created:

   default

Pod runs in:

   production

RESULT

   secret not found

FAST CHECK

   k get secret -A
         Bash

182. READINESS PROBE WRONG PATH
VERY common.

EXAMPLE
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=37)

</details>

### Page 298

<details>
<summary>Probe: path: /health YAML App: /healthz RESULT 0/1 Ready forever CHECK k</summary>

~~~~text
Probe:

   path: /health
         YAML

App:

   /healthz

RESULT

   0/1 Ready forever

CHECK

   k describe pod
         Bash

183. LIVENESS PROBE TOO AGGRESSIVE
VERY common hidden issue.

EXAMPLE

   initialDelaySeconds: 0
         YAML

Slow app startup.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=38)

</details>

### Page 299

<details>
<summary>RESULT Infinite restarts. FIX Increase: initialDelaySeconds YAML or use:</summary>

~~~~text
RESULT
Infinite restarts.

FIX
Increase:

   initialDelaySeconds
         YAML

or use:

   startupProbe
         YAML

184. FORGETTING “--previous”
EXTREMELY common.

WRONG

   k logs pod
         Bash

RIGHT

   k logs pod --previous
         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=39)

</details>

### Page 300

<details>
<summary>HUGE RULE CrashLoopBackOff debugging starts with: previous logs 185. POD</summary>

~~~~text
HUGE RULE
CrashLoopBackOff debugging starts with:

   previous logs

185. POD RUNNING BUT NOT READY
Very important.

HUGE RULE

   Running ≠ healthy

CHECK

   k get pods
         Bash

IMPORTANT
Status                                    Meaning

Running                                   process alive

Ready                                     receives traffic

186. NETWORKPOLICY SELECTOR MATCHES NOTHING
Very common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=40)

</details>

### Page 301

<details>
<summary>EXAMPLE Policy: podSelector: matchLabels: role: db YAML Pods: app=databa</summary>

~~~~text
EXAMPLE
Policy:

   podSelector:
         matchLabels:
           role: db
          YAML

Pods:

   app=database
          YAML

RESULT
Policy useless.

CHECK

   k get pods --show-labels
          Bash

187. DNS BLOCKED BY NETWORKPOLICY
Classic hidden trap.

SYMPTOMS

   Service unreachable

BUT:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=41)

</details>

### Page 302

<details>
<summary>Service itself healthy REAL ISSUE DNS blocked. TEST nslookup kubernetes.</summary>

~~~~text
   Service itself healthy

REAL ISSUE
DNS blocked.

TEST

   nslookup kubernetes.default
         Bash

FIX
Allow:

   port 53 TCP/UDP

188. PVC EXISTS BUT POD STILL PENDING

MOST COMMON CAUSES
Cause                             Frequency

PVC Pending                       HIGH

Wrong claimName                   HIGH

Access mode mismatch              MEDIUM
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=42)

</details>

### Page 303

<details>
<summary>CHECK k get pvc k describe pvc Bash 189. EMPTYDIR EXPECTED TO PERSIST VE</summary>

~~~~text
CHECK

   k get pvc
   k describe pvc
         Bash

189. EMPTYDIR EXPECTED TO PERSIST
VERY common conceptual trap.

HUGE RULE

   EmptyDir deleted with Pod

IF YOU NEED PERSISTENCE
Use:

   PVC

190. WRONG RoleBinding NAMESPACE
VERY common RBAC issue.

HUGE RULE
RoleBinding namespace matters.

CHECK
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=43)

</details>

### Page 304

<details>
<summary>k describe rolebinding Bash VERIFY kubectl auth can-i Bash 191. MISSING</summary>

~~~~text
   k describe rolebinding
         Bash

VERIFY

   kubectl auth can-i
         Bash

191. MISSING imagePullSecrets

SYMPTOMS

   ImagePullBackOff

CHECK

   k describe pod
         Bash

LOOK FOR

   unauthorized

FIX
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=44)

</details>

### Page 305

<details>
<summary>imagePullSecrets: YAML 192. HPA DOESN’T SCALE BIGGEST REASON Missing CPU</summary>

~~~~text
   imagePullSecrets:
         YAML

192. HPA DOESN’T SCALE

BIGGEST REASON
Missing CPU requests.

HUGE RULE
HPA needs metrics.

CHECK

   k top pods
         Bash

193. WRONG SERVICE TYPE
Very common.

HUGE RULE
Type                      Access

ClusterIP                 internal

NodePort                  external nodeIP
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=45)

</details>

### Page 306

<details>
<summary>Type Access LoadBalancer cloud external CLASSIC TRAP Trying external acc</summary>

~~~~text
Type                             Access

LoadBalancer                     cloud external

CLASSIC TRAP
Trying external access on:

   ClusterIP

194. INGRESS 404
Usually:

   wrong host/path

TEST

   curl -H "Host: example.com"
         Bash

HUGE TRAP
Forgetting Host header.

195. YAML INDENTATION DESTROYS EVERYTHING
One missing space:

   broken YAML
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=46)

</details>

### Page 307

<details>
<summary>HUGE RULE 2 spaces no tabs BEST LIFE SAVER Generate YAML first. 196. EVE</summary>

~~~~text
HUGE RULE

   2 spaces
   no tabs

BEST LIFE SAVER
Generate YAML first.

196. EVENTS SECTION = GOLD
Most people ignore it.

Huge mistake.

ALWAYS CHECK

   k describe pod
         Bash

LOOK AT

   Events:

IT OFTEN GIVES EXACT ROOT CAUSE

197. THE BIGGEST CKAD TIME SAVER
DO NOT DEBUG RANDOMLY.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=47)

</details>

### Page 308

<details>
<summary>Follow: same systematic flow every time 198. THE UNIVERSAL CKAD DEBUGGIN</summary>

~~~~text
Follow:

   same systematic flow every time

198. THE UNIVERSAL CKAD DEBUGGING FLOW

POD

   k get pods
   k describe pod
   k logs
   k logs --previous
         Bash

SERVICE

   k get svc
   k get endpoints
         Bash

NETWORK

   nslookup
   wget
         Bash

RBAC
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=48)

</details>

### Page 309

<details>
<summary>Bashauth can-i kubectl 199. THE REAL EXAM DIFFERENCE The exam is NOT tes</summary>

~~~~text
       Bashauth can-i
   kubectl

199. THE REAL EXAM DIFFERENCE
The exam is NOT testing:

   advanced architecture knowledge

It is mostly testing:

   how quickly you recognize Kubernetes failure patterns

200. THE FINAL BIG LESSON
Strong CKAD candidates develop:

   debugging instincts

Examples:
Symptom                                            Instant reflex

CrashLoopBackOff                                   logs --previous

No endpoints                                       selector mismatch

Pending                                            PVC/resources

Running not Ready                                  readiness probe

Forbidden                                          RBAC/quota

Ingress 404                                        wrong host/path

Service unreachable                                endpoints

NetworkPolicy fail                                 DNS blocked

That reflex speed is what creates:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=49)

</details>

### Page 310

<details>
<summary>confidence speed passing score Sources Give me more CKAD Ultimate Surviv</summary>

~~~~text
   confidence
   speed
   passing score

                                 Sources

                                                   Give me more

CKAD Ultimate Survival Patterns — Part 10
The “real exam behavior” pack
This section is about:

   How the exam tries to trick your brain

The CKAD is often less about Kubernetes…

and more about:

   stress management
   pattern recognition
   time discipline

201. THE EXAM LOVES “ALMOST CORRECT”
Very important.

Most broken manifests are:

   95% correct

The issue is usually:

   one tiny mismatch

Examples:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=50)

</details>

### Page 311

<details>
<summary>Tiny mistake Result wrong label no endpoints wrong namespace resource no</summary>

~~~~text
Tiny mistake                         Result

wrong label                          no endpoints

wrong namespace                      resource not found

wrong key                            env missing

wrong path                           probe fails

wrong targetPort                     connection refused

202. THE EXAM RARELY REQUIRES LONG YAML
Huge misconception.

REALITY
Most tasks are solved faster with:

   imperative commands
         Bash

plus:

   small YAML edits
         Bash

HUGE TIME SAVER
Generate first:

   k run nginx --image=nginx \

         Bash
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=51)

</details>

### Page 312

<details>
<summary>as --dry-run=client -o yaml Then edit only what matters. 203. THE EXAM L</summary>

~~~~text
           as
   --dry-run=client -o yaml

Then edit only what matters.

203. THE EXAM LOVES DEBUGGING QUESTIONS
Very important.

Many questions are actually:

   Find the mismatch

NOT:

   Build complex architecture

MOST COMMON DEBUG QUESTIONS
Topic                           Frequency

Services                        VERY HIGH

Probes                          VERY HIGH

ConfigMaps/Secrets              VERY HIGH

RBAC                            HIGH

NetworkPolicy                   HIGH

PVC                             HIGH

204. THE EXAM LOVES LABELS
Kubernetes is basically:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=52)

</details>

### Page 313

<details>
<summary>label matching SERVICES Selector → Pod labels. DEPLOYMENTS Selector → te</summary>

~~~~text
   label matching

SERVICES
Selector → Pod labels.

DEPLOYMENTS
Selector → template labels.

NETWORKPOLICIES
Selector → Pod labels.

HUGE REFLEX

   k get pods --show-labels
         Bash

Use constantly.

205. THE EXAM LOVES “NO ENDPOINTS”
One of the most repeated patterns.

HUGE RULE

   Service without endpoints = broken app routing
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=53)

</details>

### Page 314

<details>
<summary>FASTEST COMMAND k get endpoints Bash ROOT CAUSES Cause Frequency selecto</summary>

~~~~text
FASTEST COMMAND

   k get endpoints
         Bash

ROOT CAUSES
Cause                        Frequency

selector mismatch            ~70%

Pods not Ready               ~20%

wrong namespace              ~10%

206. THE EXAM LOVES PROBES
VERY important topic.

READINESS
Controls:

   traffic

LIVENESS
Controls:

   restart
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=54)

</details>

### Page 315

<details>
<summary>STARTUP Protects slow startup apps. HUGE TRAP Using liveness for startup</summary>

~~~~text
STARTUP
Protects slow startup apps.

HUGE TRAP
Using liveness for startup timing.

RESULT
Infinite restart loops.

207. THE EXAM LOVES “RUNNING BUT BROKEN”

HUGE RULE

   Running ≠ healthy

CHECK

   k get pods
         Bash

IMPORTANT

   READY

is more important than:
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=55)

</details>

### Page 316

<details>
<summary>STATUS 208. THE EXAM LOVES RBAC CONFUSION Very common. GOLDEN COMMAND ku</summary>

~~~~text
   STATUS

208. THE EXAM LOVES RBAC CONFUSION
Very common.

GOLDEN COMMAND

   kubectl auth can-i
         Bash

HUGE RULE
Don’t “guess” RBAC.

VERIFY it.

EXAMPLE

   kubectl auth can-i get pods \
   --as system:serviceaccount:dev:app
         Bash

209. THE EXAM LOVES DNS TRAPS
Especially with NetworkPolicies.

TEST
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=56)

</details>

### Page 317

<details>
<summary>nslookup kubernetes.default Bash HUGE TRAP Blocking DNS accidentally. RE</summary>

~~~~text
   nslookup kubernetes.default
         Bash

HUGE TRAP
Blocking DNS accidentally.

RESULT
Everything “looks” broken.

210. THE EXAM LOVES WRONG NAMESPACES
Massive time killer.

ALWAYS CHECK

   kubectl config view --minify
         Bash

HUGE LESSON
Correct YAML in wrong namespace:

   still gets zero points

211. THE EXAM LOVES IMAGE TYPOS
Very common.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=57)

</details>

### Page 318

<details>
<summary>CHECK k describe pod Bash LOOK FOR ErrImagePull ImagePullBackOff HUGE TR</summary>

~~~~text
CHECK

   k describe pod
         Bash

LOOK FOR

   ErrImagePull
   ImagePullBackOff

HUGE TRAP
Tiny typo:

   nginxx

212. THE EXAM LOVES RESOURCE LIMIT ISSUES
Very common.

TWO HUGE PATTERNS
Symptom                 Meaning

Pending                 requests too high

OOMKilled               limits too low

CHECK
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=58)

</details>

### Page 319

<details>
<summary>k describe pod Bash 213. THE EXAM LOVES PVC QUESTIONS Very common. BIGGE</summary>

~~~~text
   k describe pod
         Bash

213. THE EXAM LOVES PVC QUESTIONS
Very common.

BIGGEST TRAP

   PVC Pending

CHECK

   k get pvc
   k describe pvc
         Bash

HUGE LESSON
Pod waits for PVC.

214. THE EXAM LOVES MULTI-CONTAINER CONFUSION
Very common.

HUGE TRAP
Wrong logs container.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=59)

</details>

### Page 320

<details>
<summary>FIX k logs pod -c container Bash HUGE RULE Always inspect containers: k</summary>

~~~~text
FIX

   k logs pod -c container
         Bash

HUGE RULE
Always inspect containers:

   k describe pod
         Bash

215. THE EXAM LOVES “FORBIDDEN”

INSTANT REFLEX
Think:

   RBAC
   Quota
   Admission control

CHECK

   kubectl auth can-i
   k describe quota
         Bash

216. THE EXAM LOVES EVENTS
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=60)

</details>

### Page 321

<details>
<summary>Many candidates ignore Events. Huge mistake. EVENTS OFTEN SHOW: Error Me</summary>

~~~~text
Many candidates ignore Events.

Huge mistake.

EVENTS OFTEN SHOW:
Error                            Meaning

FailedMount                      volume issue

FailedScheduling                 resources

Pull failed                      image issue

Probe failed                     health issue

ALWAYS CHECK

   k describe pod
         Bash

217. THE EXAM LOVES “SMALL YAML FIXES”
Very important mindset.

REALITY
Most tasks require editing:

   5–15 lines

NOT writing 200 lines.
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=61)

</details>

### Page 322

<details>
<summary>HUGE TIME SAVER Focus ONLY on changed sections. 218. THE EXAM LOVES TIME</summary>

~~~~text
HUGE TIME SAVER
Focus ONLY on changed sections.

218. THE EXAM LOVES TIME PRESSURE
The real enemy:

   time

NOT Kubernetes.

HUGE RULE
If stuck > 8 minutes:

   move on

219. THE REAL CKAD META-GAME
The exam repeatedly tests:

   same failure patterns

again and again.

FAST CANDIDATES RECOGNIZE:
Symptom                           Reflex

CrashLoopBackOff                  logs --previous

No endpoints                      selector mismatch

Pending                           PVC/resources
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=62)

</details>

### Page 323

<details>
<summary>Symptom Reflex Running not Ready readiness Connection refused targetPort</summary>

~~~~text
Symptom                                    Reflex

Running not Ready                          readiness

Connection refused                         targetPort

Forbidden                                  RBAC/quota

Ingress 404                                host/path

Service unreachable                        endpoints

220. THE BIGGEST CKAD SUPERPOWER
NOT memorization.

NOT theory.

NOT perfect YAML.

The REAL superpower is:

   Fast systematic troubleshooting

That is what saves:

   time
   mental energy
   exam points

                                 Sources

                                                        Give me more

CKAD Ultimate Survival Patterns — Part 11
The “fastest path to the fix” pack
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=63)

</details>

### Page 324

<details>
<summary>This section is about: Shortest path from symptom → root cause The exam</summary>

~~~~text
This section is about:

   Shortest path from symptom → root cause

The exam rewards:

   speed of diagnosis

more than deep complexity.

221. IF POD STATUS = Pending
DO NOT PANIC.

FIRST COMMAND

   k describe pod
         Bash

LOOK AT EVENTS
Usually one of these:

Event                                        Meaning

FailedScheduling                             resources/taints

PVC Pending                                  storage issue

nodeSelector mismatch                        wrong node labels

MOST COMMON ROOT CAUSES
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=64)

</details>

### Page 325

<details>
<summary>Cause Frequency CPU/memory requests too high ~40% PVC issue ~35% Taints</summary>

~~~~text
Cause                                 Frequency

CPU/memory requests too high          ~40%

PVC issue                             ~35%

Taints                                ~15%

NodeSelector                          ~10%

222. IF POD STATUS = Error

FIRST COMMAND

   k logs pod --previous
         Bash

HUGE RULE
Logs FIRST.

Not YAML.

COMMON ROOT CAUSES
Cause                          Frequency

bad command                    HIGH

missing env var                HIGH

app crash                      MEDIUM
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/part3.pdf#page=65)

</details>
