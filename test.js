async function testForms() {
    const json = JSON.stringify({
        access_key: "bd9ab4e8-4ac2-406b-bd46-564030628320",
        name: "rrddd",
        email: "so123@gmail.com",
        message: "ijii"
    });

    try {
        const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json"
            },
            body: json
        });
        const text = await res.text();
        console.log("Status:", res.status);
        console.log("Response:", text);
    } catch (e) {
        console.error("Fetch Error:", e);
    }
}
testForms();
