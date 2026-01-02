import Google from "./assets/google.png";
import Meta from "./assets/meta.png";
import Iphone from "./assets/iphone.png";
// import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import "./App.scss";

const App = () => {
  return (
    <>
      <div>
        <Box component="form" autoComplete="off">
          <div className="container_white">
            <div className="container_padding">
              <h2 className="container_title">Back to your digital life</h2>
              <p className="container_para">Choose one of the option to go</p>
              <div className="input_card">
                <TextField
                  className="input"
                  id="outline-basic"
                  label="Email"
                  type="Email"
                  variant="outlined"
                />
                <br />

                <TextField
                  className="input"
                  id="outline-basic"
                  label="password"
                  type="password"
                  variant="outlined"
                />
              </div>

              <div className="line">
                <p className="line_para">Or continue with</p>
              </div>

              <div className="social-card">
                <div className="social-img">
                  <img src={Google} />
                </div>

                <div className="social-img">
                  <img src={Meta} />
                </div>

                <div className="social-img">
                  <img src={Iphone} />
                </div>
              </div>
              <div className="card_button">
                <Button variant="contained">Login</Button>
              </div>
            </div>
          </div>
        </Box>
      </div>
    </>
  );
};

export default App;
