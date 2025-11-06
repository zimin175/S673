import Link from 'next/link';
import { getTeams } from '@/lib/airtable';

export const dynamic = 'force-dynamic';

export default async function TeamsPage() {
  let teams;
  let error = null;

  try {
    teams = await getTeams();
  } catch (err) {
    error = 'Failed to load teams. Please check your Airtable configuration.';
    console.error(err);
  }

  return (
    <main>
      <div className="container">
        <div className="header">
          <h1>Teams</h1>
          <p>All participating teams in S673 NatHack C3</p>
        </div>

        <div className="nav">
          <Link href="/">
            <button className="nav-button">← Home</button>
          </Link>
          <Link href="/individuals">
            <button className="nav-button">View Participants</button>
          </Link>
        </div>

        {error ? (
          <div className="error">{error}</div>
        ) : !teams ? (
          <div className="loading">Loading teams...</div>
        ) : teams.length === 0 ? (
          <div className="card">
            <p>No teams registered yet.</p>
          </div>
        ) : (
          <div>
            {teams.map((team) => {
              const members = [
                team.member1Name,
                team.member2Name,
                team.member3Name,
                team.member4Name,
                team.member5Name,
              ].filter(Boolean);

              return (
                <div key={team.id} className="card">
                  <h2>{team.team}</h2>

                  {team.briefDescription && (
                    <p>{team.briefDescription}</p>
                  )}

                  {team.chosenProblemStatement && (
                    <div>
                      <h3>Problem Statement</h3>
                      <p>{team.chosenProblemStatement}</p>
                    </div>
                  )}

                  {members.length > 0 && (
                    <div>
                      <h3>Team Members ({members.length})</h3>
                      <div className="members-list">
                        {members.map((member, index) => (
                          <span key={index} className="member-badge">
                            {member}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
