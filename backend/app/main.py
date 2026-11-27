import os
from fastapi import FastAPI
from opentelemetry import trace
from opentelemetry.exporter.otlp.proto.grpc.trace_exporter import OTLPSpanExporter
from opentelemetry.sdk.resources import Resource
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import BatchSpanProcessor
from opentelemetry.instrumentation.fastapi import FastAPIInstrumentor

from app.api.auth import router as auth_router
from app.api.routes import router

app = FastAPI(
    title="CloudOps Platform API",
    description="API de gestion et de supervision d'une plateforme CloudOps",
    version="1.0.0",
)

app.include_router(router)
app.include_router(auth_router)


# OpenTelemetry distributed tracing
tracer_provider = TracerProvider(
    resource=Resource.create({"service.name": "cloudops-backend"})
)
otlp_exporter = OTLPSpanExporter(
    endpoint=os.getenv(
        "OTEL_EXPORTER_OTLP_ENDPOINT",
        "http://otel-collector.monitoring.svc.cluster.local:4317",
    ),
    insecure=True,
)
tracer_provider.add_span_processor(BatchSpanProcessor(otlp_exporter))
trace.set_tracer_provider(tracer_provider)
FastAPIInstrumentor.instrument_app(app)
