output "namespace" {
  description = "Namespace gere par Terraform"
  value       = kubernetes_namespace_v1.cloudops_iac.metadata[0].name
}

output "resource_quota" {
  value = kubernetes_resource_quota_v1.cloudops_quota.metadata[0].name
}

output "limit_range" {
  value = kubernetes_limit_range_v1.cloudops_limits.metadata[0].name
}
