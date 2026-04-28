
import Addnotes from './Addnotes';
import Note from './Note';

function Home(props) {

const {showAlert}=props;
  return (
    <>
    <div>
      <div className="container my-3">

</div>
    </div>
    <Note  showAlert={showAlert}/>
    </>
  )
}

export default Home;