import Link from 'next/link';
import { getIndividuals } from '@/lib/airtable';

export const dynamic = 'force-dynamic';

export default async function IndividualsPage() {
  let individuals;
  let error = null;

  try {
    individuals = await getIndividuals();
  } catch (err) {
    error = 'Failed to load participants. Please check your Airtable configuration.';
    console.error(err);
  }

  return (
    <main>
      <div className="container">
        <div className="header">
          <h1>Participants</h1>
          <p>All individuals participating in S673 NatHack C3</p>
        </div>

        <div className="nav">
          <Link href="/">
            <button className="nav-button">← Home</button>
          </Link>
          <Link href="/teams">
            <button className="nav-button">View Teams</button>
          </Link>
        </div>

        {error ? (
          <div className="error">{error}</div>
        ) : !individuals ? (
          <div className="loading">Loading participants...</div>
        ) : individuals.length === 0 ? (
          <div className="card">
            <p>No participants registered yet.</p>
          </div>
        ) : (
          <div className="grid">
            {individuals.map((individual) => (
              <div key={individual.id} className="card">
                <h2>{individual.name}</h2>

                {individual.team && (
                  <p>
                    <span className="label">Team:</span>
                    {individual.team}
                  </p>
                )}

                {individual.personalityTestResults && (
                  <p>
                    <span className="label">Personality:</span>
                    {individual.personalityTestResults}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
