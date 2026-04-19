import * as bcrypt from 'bcrypt';

async function testPassword() {
  const password = 'Admin@123';
  const correctHash = '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi';
  
  console.log('Testing password:', password);
  console.log('Against hash:', correctHash);
  
  const isValid = await bcrypt.compare(password, correctHash);
  console.log('Result:', isValid ? 'MATCH!' : 'NO MATCH');
  
  const freshHash = await bcrypt.hash(password, 10);
  console.log('Fresh hash generated:');
  console.log(freshHash);
}

testPassword();
