fetch("https://trceb9as78.execute-api.ap-southeast-1.amazonaws.com/visitor")
  .then(response => response.json())
  .then(data => {
    document.getElementById("counter").innerText = data.count;
  })
  .catch(error => {
    console.error("Error fetching visitor count:", error);
  });