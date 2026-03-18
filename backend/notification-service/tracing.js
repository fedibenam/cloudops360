'use strict';

const { NodeSDK } = require('@opentelemetry/sdk-node');
const { getNodeAutoInstrumentations } = require('@opentelemetry/auto-instrumentations-node');
const { OTLPTraceExporter } = require('@opentelemetry/exporter-trace-otlp-http');
const { Resource } = require('@opentelemetry/resources');
const { SEMRESATTRS_SERVICE_NAME } = require('@opentelemetry/semantic-conventions');

const baseEndpoint =
  process.env.OTEL_EXPORTER_OTLP_ENDPOINT ||
  'http://jaeger.cloudops-dev.svc.cluster.local:4318';

const traceExporter = new OTLPTraceExporter({
  url: process.env.OTEL_EXPORTER_OTLP_TRACES_ENDPOINT || `${baseEndpoint}/v1/traces`
});

const sdk = new NodeSDK({
  resource: new Resource({
    [SEMRESATTRS_SERVICE_NAME]: process.env.OTEL_SERVICE_NAME || 'notification-service',
  }),
  traceExporter,
  instrumentations: [getNodeAutoInstrumentations()]
});

Promise.resolve(sdk.start()).catch((err) => {
  console.error('OpenTelemetry start failed:', err);
});

process.on('SIGTERM', () => {
  Promise.resolve(sdk.shutdown()).finally(() => process.exit(0));
});