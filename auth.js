(() => {
  const $ = (id) => document.getElementById(id);
  const form = $("authForm");
  const loginTab = $("loginTab");
  const signupTab = $("signupTab");
  const confirmRow = $("confirmRow");
  const resetButton = $("resetButton");
  const message = $("message");
  const submitButton = $("submitButton");
  const resendButton = document.createElement("button");
  resendButton.type = "button";
  resendButton.className = "text-button";
  resendButton.textContent = "Resend confirmation email";
  resendButton.hidden = true;
  resetButton.insertAdjacentElement("afterend", resendButton);

  let mode = "login";
  let client = null;

  function showMessage(text, type = "success") {
    message.textContent = text;
    message.className = "message " + type;
  }
  function clearMessage() {
    message.textContent = "";
    message.className = "message";
  }
  function setMode(next) {
    mode = next;
    const signup = mode === "signup";
    loginTab.classList.toggle("active", !signup);
    signupTab.classList.toggle("active", signup);
    $("heading").innerHTML = signup ? "Create your <em>Aether ID.</em>" : "Welcome <em>back.</em>";
    $("intro").textContent = signup ? "Create an account to get started with Aether Cloud." : "Sign in to access your Aether Cloud account.";
    submitButton.innerHTML = signup ? "Create account <span>→</span>" : "Sign in <span>→</span>";
    $("password").autocomplete = signup ? "new-password" : "current-password";
    confirmRow.hidden = !signup;
    resetButton.hidden = signup;
    resendButton.hidden = !signup;
    clearMessage();
  }
  function setBusy(busy) {
    submitButton.disabled = busy;
    submitButton.textContent = busy ? "Please wait…" : (mode === "signup" ? "Create account" : "Sign in");
  }
  function showAccount(user) {
    if (!user) {
      $("accountBox").hidden = true;
      return;
    }
    $("accountEmail").textContent = user.email || "Signed-in user";
    $("accountBox").hidden = false;
  }

  loginTab.addEventListener("click", () => setMode("login"));
  signupTab.addEventListener("click", () => setMode("signup"));

  const url = window.AETHER_SUPABASE_URL;
  const key = window.AETHER_SUPABASE_ANON_KEY;
  const configured = url && key &&
    !url.includes("PASTE_") && !key.includes("PASTE_") &&
    window.supabase && window.supabase.createClient;

  if (configured) {
    client = window.supabase.createClient(url, key);
    client.auth.getSession().then(({data, error}) => {
      if (error) showMessage(error.message, "error");
      showAccount(data?.session?.user || null);
    });
    client.auth.onAuthStateChange((_event, session) => showAccount(session?.user || null));
  } else {
    showMessage("Setup needed: add your Supabase Project URL and anon/public key in supabase-config.js. The form will work after setup.", "error");
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearMessage();
    if (!client) {
      showMessage("Supabase is not configured yet. Complete the setup in README.md first.", "error");
      return;
    }
    const email = $("email").value.trim();
    const password = $("password").value;
    setBusy(true);
    try {
      if (mode === "signup") {
        if (password !== $("confirmPassword").value) {
          showMessage("The passwords do not match.", "error");
          return;
        }
        const {data, error} = await client.auth.signUp({
          email, password,
          options: { emailRedirectTo: window.location.origin + window.location.pathname }
        });
        if (error) throw error;
        if (data.session) showMessage("Account created and signed in successfully.");
        else showMessage("Account created. Check your email for the verification link before signing in.");
      } else {
        const {error} = await client.auth.signInWithPassword({email, password});
        if (error) throw error;
        showMessage("You are signed in to Aether Cloud.");
      }
    } catch (error) {
      showMessage(error.message || "Something went wrong. Please try again.", "error");
    } finally {
      setBusy(false);
    }
  });

  resendButton.addEventListener("click", async () => {
    clearMessage();
    if (!client) return showMessage("Configure Supabase first using README.md.", "error");
    const email = $("email").value.trim();
    if (!email) return showMessage("Enter the email address you used to register first.", "error");
    try {
      resendButton.disabled = true;
      const { error } = await client.auth.resend({
        type: "signup",
        email,
        options: { emailRedirectTo: window.location.origin + window.location.pathname }
      });
      if (error) throw error;
      showMessage("A new confirmation email has been requested. Check your inbox and Spam folder.");
    } catch (error) {
      showMessage(error.message || "Could not resend the confirmation email. Please wait a little and try again.", "error");
    } finally {
      resendButton.disabled = false;
    }
  });

  resetButton.addEventListener("click", async () => {
    clearMessage();
    if (!client) return showMessage("Configure Supabase first using README.md.", "error");
    const email = $("email").value.trim();
    if (!email) return showMessage("Enter your email address first.", "error");
    try {
      const {error} = await client.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin + window.location.pathname
      });
      if (error) throw error;
      showMessage("If the email is registered, a password reset link will be sent.");
    } catch (error) {
      showMessage(error.message || "Could not send reset email.", "error");
    }
  });

  $("signoutButton").addEventListener("click", async () => {
    if (!client) return;
    const {error} = await client.auth.signOut();
    if (error) showMessage(error.message, "error");
    else {
      showAccount(null);
      showMessage("You have signed out.");
    }
  });
})();
