// Write your code here
import {Link} from 'react-router-dom'
import './index.css'

const TeamCard = props => {
  const {eachTeamItem} = props
  const {name, teamImageUrl, id} = eachTeamItem
  return (
    <Link to={`/team-matches/${id}`} className="link-container">
      <li className="card-container">
        <img src={teamImageUrl} alt={`${name}`} className="card-image" />
        <p className="card-content">{name}</p>
      </li>
    </Link>
  )
}
export default TeamCard
