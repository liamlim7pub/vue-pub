import hungerGame from '../assets/헝거게임.jpg'
import chiikawa from '../assets/치이카와.jpg'
import pol from '../assets/폴2.jpg'

const movieData = [
  {
    id: 0,
    title: '영화제목 1',
    releaseYear: 2023,
    genre: '액션',
    textColor: 'color: blue',
    likes: 0,
    poster: hungerGame,
  },
  {
    id: 1,
    title: '영화제목 2',
    releaseYear: 2022,
    genre: '코미디',
    textColor: 'color: green',
    likes: 0,
    poster: chiikawa,
  },
  {
    id: 2,
    title: '영화제목 3',
    releaseYear: 2021,
    genre: '드라마',
    textColor: 'color: #b00020', // 일반 텍스트 대비를 확보하도록 순수 빨강 대신 어두운 빨강을 사용한다.
    likes: 0,
    poster: pol,
  },
]

export default movieData
