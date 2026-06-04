async function startApp() {

  const client = await app.initialized();

  document.getElementById("apptext").innerHTML =
    "Freshdesk App Loaded Successfully";

  console.log("Freshdesk App Initialized");

  console.log(client);

}

startApp();