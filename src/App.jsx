import Weather from "./components/Weather";
import HourlyChart from "./components/HourlyChart";


function App() {
  return (
    <div
      style={{
        textAlign: "center",
        minHeight: "100vh",
        padding: "20px",
        background: "linear-gradient(to right, #74ebd5, #ACB6E5)",
      }}
    >
      <h1 style={{ color: "#fff" }}>🌦️ Weather Dashboard</h1>

      <div
        style={{
          background: "#fff",
          padding: "20px",
          margin: "20px auto",
          borderRadius: "15px",
          width: "300px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        }}
      >
        <Weather />
      </div>

      <div
        style={{
          background: "#fff",
          padding: "20px",
          margin: "20px auto",
          borderRadius: "15px",
          width: "650px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        }}
      >
        <HourlyChart />
      </div>

    
        
   
    </div>
  );
}

export default App;