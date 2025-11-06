import Airtable from 'airtable';

// Initialize Airtable
const base = new Airtable({ apiKey: process.env.AIRTABLE_API_KEY }).base(
  process.env.AIRTABLE_BASE_ID || ''
);

export interface TeamRecord {
  id: string;
  team: string;
  briefDescription: string;
  chosenProblemStatement: string;
  member1Name: string;
  member2Name: string;
  member3Name: string;
  member4Name: string;
  member5Name: string;
}

export interface IndividualRecord {
  id: string;
  name: string;
  personalityTestResults: string;
  team: string;
}

export async function getTeams(): Promise<TeamRecord[]> {
  const tableName = process.env.AIRTABLE_TEAM_TABLE_NAME || 'NatHack Team Registrations';

  try {
    const records = await base(tableName).select({}).all();

    return records.map((record) => ({
      id: record.id,
      team: record.get('Team') as string || '',
      briefDescription: record.get('Brief Description') as string || '',
      chosenProblemStatement: record.get('Chosen Problem Statement') as string || '',
      member1Name: record.get('Member 1 Name') as string || '',
      member2Name: record.get('Member 2 Name') as string || '',
      member3Name: record.get('Member 3 Name') as string || '',
      member4Name: record.get('Member 4 Name') as string || '',
      member5Name: record.get('Member 5 Name') as string || '',
    }));
  } catch (error) {
    console.error('Error fetching teams:', error);
    throw error;
  }
}

export async function getIndividuals(): Promise<IndividualRecord[]> {
  const tableName = process.env.AIRTABLE_INDIVIDUAL_TABLE_NAME || 'Individual Data';

  try {
    const records = await base(tableName).select({}).all();

    return records.map((record) => ({
      id: record.id,
      name: record.get('Name') as string || '',
      personalityTestResults: record.get('Personality Test Results') as string || '',
      team: record.get('Team') as string || '',
    }));
  } catch (error) {
    console.error('Error fetching individuals:', error);
    throw error;
  }
}
