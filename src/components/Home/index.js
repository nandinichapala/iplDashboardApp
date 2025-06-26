// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'

import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import TeamCard from '../TeamCard'
import './index.css'

class Home extends Component {
  state = {allTeamsList: [], isLoading: true}

  componentDidMount() {
    this.getAllteamsList()
  }

  getAllteamsList = async () => {
    const response = await fetch('https://apis.ccbp.in/ipl')
    const data = await response.json()
    const {teams} = data
    const updatedData = teams.map(eachTeam => ({
      id: eachTeam.id,
      name: eachTeam.name,
      teamImageUrl: eachTeam.team_image_url,
    }))
    this.setState({allTeamsList: updatedData, isLoading: false})
  }

  render() {
    const {allTeamsList, isLoading} = this.state

    return (
      <div className="home-bg">
        <div className="logo-title-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
            alt="ipl logo"
            className="ipl-logo-image"
          />
          <h1 className="ipl-heading">IPL Dashboard</h1>
        </div>
        {isLoading ? (
          <div testid="loader">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          <ul className="teamCard-container">
            {allTeamsList.map(eachTeam => (
              <TeamCard key={eachTeam.id} eachTeamItem={eachTeam} />
            ))}
          </ul>
        )}
      </div>
    )
  }
}
export default Home
