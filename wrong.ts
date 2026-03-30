import * as fs from 'fs';

interface Profile {
  id: string;
  name: string;
  role: string;
}

// Mock async DB call
const fetchProfile = async (id: string): Promise<any> => {
  if (id === '3') throw new Error('User not found');
  return {id, name: `User ${id}`, role: 'admin'};
};

export async function getUserProfiles(filePath: string): Promise<Record<string, any>> {
  const data = fs.readFileSync(filePath, 'utf8');
  const userIds = JSON.parse(data) as string[];

  const results: any = {};

  for (const id of userIds) {
    const profile = await fetchProfile(id);
    results[id] = profile;
  }

  return results;
}
