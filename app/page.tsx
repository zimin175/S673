import Link from 'next/link'

export default function Home() {
  return (
    <main>
      <div className="home-hero">
        <h1>S673 NatHack C3</h1>
        <p>Welcome to the Event Portal</p>
        <div className="home-buttons">
          <Link href="/teams">
            <button className="home-button">View Teams</button>
          </Link>
          <Link href="/individuals">
            <button className="home-button">View Participants</button>
          </Link>
        </div>
      </div>
    </main>
  )
}
