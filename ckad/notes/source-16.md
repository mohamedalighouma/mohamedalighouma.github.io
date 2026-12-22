[← Study index](README.md) · [Exercises](practice.md)

# RBAC • print edition

### Page 1

<details>
<summary>CKAD RBAC Revision — ADHD Friendly What is RBAC? RBAC = Role Based Acces</summary>

~~~~text
              CKAD RBAC Revision — ADHD Friendly

What is RBAC?

RBAC = Role Based Access Control

Role = permissions

RoleBinding = connects user/serviceaccount to Role

Core Objects

Role = namespace permissions

ClusterRole = cluster-wide permissions

RoleBinding = attach Role

ClusterRoleBinding = attach ClusterRole

Create ServiceAccount
          kubectl create sa dev-user

Verify:
          kubectl get sa

Create Role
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

Create RoleBinding
          apiVersion: rbac.authorization.k8s.io/v1
          kind: RoleBinding
          metadata:
            name: read-pods
            namespace: dev

          subjects:
          - kind: ServiceAccount
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ckad_rbac_revision_adhd_print_friendly.pdf#page=1)

</details>

### Page 2

<details>
<summary>name: dev-user namespace: dev roleRef: kind: Role name: pod-reader apiGr</summary>

~~~~text
            name: dev-user
            namespace: dev

         roleRef:
            kind: Role
            name: pod-reader

apiGroup: rbac.authorization.k8s.io

Verification
         kubectl auth can-i get pods --as=system:serviceaccount:dev:dev-user -n dev

Expected:

yes

ClusterRole
         apiVersion: rbac.authorization.k8s.io/v1
         kind: ClusterRole
         metadata:
            name: pod-reader-global

         rules:
         - apiGroups: [""]
            resources: ["pods"]
            verbs: ["get", "list", "watch"]

ClusterRoleBinding
         apiVersion: rbac.authorization.k8s.io/v1
         kind: ClusterRoleBinding
         metadata:
            name: global-read

         subjects:
         - kind: ServiceAccount
            name: dev-user
            namespace: dev

         roleRef:
            kind: ClusterRole
            name: pod-reader-global

apiGroup: rbac.authorization.k8s.io

Important Verbs

get = read one object

list = list objects

watch = watch changes

create = create

update = modify
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ckad_rbac_revision_adhd_print_friendly.pdf#page=2)

</details>

### Page 3

<details>
<summary>delete = delete Memory trick: get + list + watch = read-only Important C</summary>

~~~~text
delete = delete

Memory trick:

get + list + watch = read-only

Important Commands
        kubectl auth can-i create pods

        kubectl get role
        kubectl get rolebinding
        kubectl get clusterrole
        kubectl get clusterrolebinding

Common Mistakes

1. Wrong namespace

2. Wrong roleRef

3. Missing verbs

Final Memory Card

Role = namespace permissions

ClusterRole = cluster permissions

RoleBinding:

ServiceAccount ---> Role
        kubectl auth can-i

= BEST verification command
~~~~

[Original page and figures](https://mohamedalighouma.github.io/ckad/docs/ckad_rbac_revision_adhd_print_friendly.pdf#page=3)

</details>
