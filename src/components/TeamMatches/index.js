// Write your code here
import {Component} from 'react'
import {Link} from 'react-router-dom'
import Loader from 'react-loader-spinner'

import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'
import PieChart from '../PieChart'
import './index.css'

const apisStatusList = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  inprogress: 'INPROGRESS',
}

class TeamMatches extends Component {
  state = {
    id: '',
    teamDetailsList: {},
    latestMatchDetails: {},
    recentMatches: [],
    isLoading: true,
    apisStatus: apisStatusList.initial,
  }

  componentDidMount() {
    this.getEachTeamDetalils()
  }

  getEachTeamDetalils = async () => {
    this.setState({apisStatus: apisStatusList.inprogress})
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
      apisStatus: apisStatusList.success,
    })
  }

  getNoOfMatchesCount = value => {
    const {latestMatchDetails, recentMatches} = this.state
    const countMatchCount = value === latestMatchDetails.matchStatus ? 1 : 0
    const result =
      recentMatches.filter(eachMatch => eachMatch.matchStatus === value)
        .length + countMatchCount
    return result
  }

  getPieChartData = () => [
    {name: 'Won', value: this.getNoOfMatchesCount('Won')},
    {name: 'Lost', value: this.getNoOfMatchesCount('Lost')},
    {name: 'Drawn', value: this.getNoOfMatchesCount('Drawn')},
  ]

  renderLoadingView = () => (
    <div testid="loader">
      <Loader type="Oval" color="#ffffff" height={50} width={50} />
    </div>
  )

  renderSuccessView = () => {
    const {teamDetailsList, latestMatchDetails, recentMatches} = this.state
    const {teamBannerUrl} = teamDetailsList
    return (
      <div className="team-container">
        <img
          src={teamBannerUrl}
          alt="team banner"
          className="team-banner-image"
        />
        <p className="latest-matches-heading">Latest Matches</p>
        <LatestMatch latestMatchDetails={latestMatchDetails} />
        <h1 className="stats-heading">Statistics</h1>
        <PieChart data={this.getPieChartData()} />
        <ul className="reactMatches-container">
          {recentMatches.map(eachMatch => (
            <MatchCard key={eachMatch.id} matchCardDetails={eachMatch} />
          ))}
        </ul>
        <Link to="/">
          <button type="button" className="back-button">
            Back
          </button>
        </Link>
      </div>
    )
  }

  renderTeamMatchesView = () => {
    const {apisStatus} = this.state
    switch (apisStatus) {
      case apisStatusList.inprogress:
        return this.renderLoadingView()
      case apisStatusList.success:
        return this.renderSuccessView()
      default:
        return null
    }
  }

  render() {
    const {id} = this.state
    return (
      <div className={`each-team-container ${id}`}>
        {this.renderTeamMatchesView()}
      </div>
    )
  }
}
export default TeamMatches
