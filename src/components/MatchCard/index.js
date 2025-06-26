// Write your code here
import './index.css'

const MatchCard = props => {
  const {matchCardDetails} = props
  const {
    competingTeam,
    competingTeamLogo,
    matchStatus,
    result,
  } = matchCardDetails
  let addColor
  if (matchStatus === 'Won') {
    addColor = 'green'
  } else {
    addColor = 'red'
  }
  return (
    <li className="match-card-container">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="match-logo-image"
      />
      <p className="title">{competingTeam}</p>
      <p className="result">{result}</p>
      <p className={addColor}>{matchStatus}</p>
    </li>
  )
}
export default MatchCard
