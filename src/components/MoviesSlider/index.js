import Slider from 'react-slick'
import MovieItem from '../MovieItem'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const MoviesSlider = ({moviesList}) => {
  const settings = {
    slidesToShow: 4,
    slidesToScroll: 1,
    dots: false,
  }

  return (
    <Slider {...settings}>
      {moviesList.map(movie => (
        <MovieItem key={movie.id} movieDetails={movie} />
      ))}
    </Slider>
  )
}

export default MoviesSlider
