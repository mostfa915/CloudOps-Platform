import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '20s', target: 1 },
    { duration: '40s', target: 5 },
    { duration: '20s', target: 5 },
    { duration: '40s', target: 10 },
    { duration: '20s', target: 10 },
    { duration: '30s', target: 10 },
    { duration: '20s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1500'],
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://backend.cloudops-dev.svc.cluster.local:8000';

export default function () {
  const response = http.get(`${BASE_URL}/health`);

  check(response, {
    'HTTP status is 200': (r) => r.status === 200,
    'Response time below 1500 ms': (r) => r.timings.duration < 1500,
  });

  sleep(1);
}
