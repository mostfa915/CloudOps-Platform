resource "kubernetes_namespace_v1" "cloudops_iac" {
  metadata {
    name = var.namespace

    labels = {
      app         = "cloudops-platform"
      managed-by  = "terraform"
      environment = "development"
    }
  }
}

resource "kubernetes_resource_quota_v1" "cloudops_quota" {
  metadata {
    name      = "cloudops-iac-quota"
    namespace = kubernetes_namespace_v1.cloudops_iac.metadata[0].name
  }

  spec {
    hard = {
      "requests.cpu"    = "2"
      "requests.memory" = "2Gi"
      "limits.cpu"      = "4"
      "limits.memory"   = "4Gi"
      "pods"            = "20"
    }
  }
}

resource "kubernetes_limit_range_v1" "cloudops_limits" {
  metadata {
    name      = "cloudops-iac-limits"
    namespace = kubernetes_namespace_v1.cloudops_iac.metadata[0].name
  }

  spec {
    limit {
      type = "Container"

      default = {
        cpu    = "500m"
        memory = "512Mi"
      }

      default_request = {
        cpu    = "100m"
        memory = "128Mi"
      }
    }
  }
}
