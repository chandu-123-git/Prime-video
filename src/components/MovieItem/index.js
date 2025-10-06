import Popup from 'reactjs-popup'
import ReactPlayer from 'react-player'
import {IoMdClose} from 'react-icons/io'

import './index.css'

const MovieItem = ({movieDetails}) => {
  const {thumbnailUrl, videoUrl} = movieDetails

  return (
    <Popup
      modal
      trigger={<img src={thumbnailUrl} alt="thumbnail" />}
      className="popup-content"
    >
      {close => (
        <div>
          <button
            data-testid="closeButton"
            type="button"
            className="close-button"
            onClick={() => close()}
          >
            <IoMdClose />
          </button>
          <ReactPlayer url={videoUrl} controls />
        </div>
      )}
    </Popup>
  )
}

export default MovieItem
