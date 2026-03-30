import {getUserProfiles} from './wrong';
import * as path from 'path';

const filePath = path.join(__dirname, 'users.json');

async function runTests() {
  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, name: string) {
    if (condition) {
      console.log(`  PASS: ${name}`);
      passed++;
    } else {
      console.log(`  FAIL: ${name}`);
      failed++;
    }
  }

  console.log('Running tests...\n');

  // Test 1: Function returns results (does not throw)
  let profiles: Record<string, any>;
  try {
    profiles = await getUserProfiles(filePath);
    assert(true, 'getUserProfiles does not throw when some IDs are invalid');
  } catch {
    assert(false, 'getUserProfiles does not throw when some IDs are invalid');
    console.log('\n  Stopping early — function threw an error.\n');
    process.exit(1);
  }

  // Test 2: Valid profiles are returned
  assert(profiles['1'] !== undefined, 'Profile for user "1" is returned');
  assert(profiles['2'] !== undefined, 'Profile for user "2" is returned');
  assert(profiles['4'] !== undefined, 'Profile for user "4" is returned');

  // Test 3: Invalid user "3" is excluded (not crashed)
  assert(profiles['3'] === undefined, 'Profile for invalid user "3" is excluded');

  // Test 4: Correct shape
  assert(profiles['1']?.name === 'User 1', 'Profile has correct name');
  assert(profiles['1']?.role === 'admin', 'Profile has correct role');

  // Test 5: No `any` in return type (structural check)
  const keys = Object.keys(profiles['1'] || {});
  assert(
    keys.includes('id') && keys.includes('name') && keys.includes('role'),
    'Profile object has id, name, and role fields'
  );

  console.log(`\nResults: ${passed} passed, ${failed} failed out of ${passed + failed}\n`);
  process.exit(failed > 0 ? 1 : 0);
}

runTests();
