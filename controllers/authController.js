export const loginPage = (req, res) => {
  if (req.session.user) {
    return res.redirect("/dashboard");
  }
  res.render("login", { layout: false });
};

export const loginUser = (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "admin") {
    req.session.user = "admin"; 
    return res.redirect("/dashboard");
  }

  res.render("login", { layout: false, error: "Invalid username or password" });
};

export const logoutUser = (req, res) => {
  req.session.destroy();
  res.redirect("/");
};
