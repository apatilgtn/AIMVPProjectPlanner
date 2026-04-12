#!/bin/bash
export DATABASE_URL=postgres://postgres:postgres@localhost:5432/postgres
export NODE_ENV=development
bun run dev > server_output.txt 2>&1 &
SERVER_PID=$!
echo $SERVER_PID > .test-server-pid

# Give vite/esbuild more time to boot up and compile
echo "Waiting for server to start..."
for i in {1..20}; do
  if grep -q "serving on port 5000" server_output.txt 2>/dev/null; then
    echo "Server started."
    break
  fi
  if [ $i -eq 20 ]; then
    echo "Server failed to start."
    kill $SERVER_PID 2>/dev/null || true
    exit 1
  fi
  sleep 1
done

# Extra sleep for Vite to finish
sleep 5

bun test tests/e2e.test.ts
TEST_EXIT_CODE=$?

kill -9 $SERVER_PID 2>/dev/null || true
rm .test-server-pid
