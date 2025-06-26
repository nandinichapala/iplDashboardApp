// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'

import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'
import './index.css'

class TeamMatches extends Component {
  state = {
    id: '',
    teamDetailsList: {},
    latestMatchDetails: {},
    recentMatches: [],
    isLoading: true,
  }

  componentDidMount() {
    this.getEachTeamDetalils()
  }

  getEachTeamDetalils = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()

    const updatedData = {
      latestMatchDetails: data.latest_match_details,
      recentMatches: data.recent_matches,
      teamBannerUrl: data.team_banner_url,
    }
    const updatedLatestMatchDetails = {
      umpires: updatedData.latestMatchDetails.umpires,
      result: updatedData.latestMatchDetails.result,
      manOfTheMatch: updatedData.latestMatchDetails.man_of_the_match,
      id: updatedData.latestMatchDetails.id,
      date: updatedData.latestMatchDetails.date,
      venue: updatedData.latestMatchDetails.venue,
      competingTeam: updatedData.latestMatchDetails.competing_team,
      competingTeamLogo: updatedData.latestMatchDetails.competing_team_logo,
      firstInnings: updatedData.latestMatchDetails.first_innings,
      secondInnings: updatedData.latestMatchDetails.second_innings,
      matchStatus: updatedData.latestMatchDetails.match_status,
    }

    const updatedRecentMatches = updatedData.recentMatches.map(eachObj => ({
      umpires: eachObj.umpires,
      result: eachObj.result,
      manOfTheMatch: eachObj.man_of_the_match,
      id: eachObj.id,
      date: eachObj.date,
      venue: eachObj.venue,
      competingTeam: eachObj.competing_team,
      competingTeamLogo: eachObj.competing_team_logo,
      firstInnings: eachObj.first_innings,
      secondInnings: eachObj.second_innings,
      matchStatus: eachObj.match_status,
    }))

    this.setState({
      id,
      teamDetailsList: updatedData,
      latestMatchDetails: updatedLatestMatchDetails,
      recentMatches: updatedRecentMatches,
      isLoading: false,
    })
  }

  render() {
    const {
      id,
      teamDetailsList,
      latestMatchDetails,
      recentMatches,
      isLoading,
    } = this.state
    const {teamBannerUrl} = teamDetailsList
    return (
      <div className={`each-team-container ${id}`}>
        {isLoading ? (
          <div testid="loader">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          <div className="team-container">
            <img
              src={teamBannerUrl}
              alt="team banner"
              className="team-banner-image"
            />
            <p className="latest-matches-heading">Latest Matches</p>
            <LatestMatch latestMatchDetails={latestMatchDetails} />
            <ul className="reactMatches-container">
              {recentMatches.map(eachMatch => (
                <MatchCard key={eachMatch.id} matchCardDetails={eachMatch} />
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }
}
export default TeamMatches
