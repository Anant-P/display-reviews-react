// Write your code here
import './index.css'
import {Component} from 'react'

class ReviewsCarousel extends Component {
  state = {index: 0}

  render() {
    const {reviewsList} = this.props
    const {index} = this.state
    const currentReview = reviewsList[index]

    const prevArrow = () => {
      if (index > 0) {
        this.setState(preState => ({index: preState.index - 1}))
      }
    }

    const nextArrow = () => {
      if (index < reviewsList.length - 1) {
        this.setState(preState => ({index: preState.index + 1}))
      }
    }

    return (
      <div className="container">
        <h1>Reviews</h1>
        <div className="avtar-container">
          <img src={currentReview.imgUrl} alt={currentReview.username} />
        </div>
        <div className="arrow-container">
          <button type="button" data-testid="leftArrow" onClick={prevArrow}>
            <img
              className="arrow"
              src="https://assets.ccbp.in/frontend/react-js/left-arrow-img.png "
              alt="left arrow"
            />
          </button>
          <p className="username">{currentReview.username}</p>
          <button type="button" data-testid="rightArrow" onClick={nextArrow}>
            <img
              className="arrow"
              src="https://assets.ccbp.in/frontend/react-js/right-arrow-img.png "
              alt="right arrow"
            />
          </button>
        </div>
        <p>{currentReview.companyName}</p>
        <p>{currentReview.description}</p>
      </div>
    )
  }
}

export default ReviewsCarousel
