export const LoginPage = (() => {

  function render() {
    const appContainer = document.getElementById('app');
    const container = document.getElementById('page-content');

    // Hide sidebar and topbar explicitly for login page
    const sidebar = document.getElementById('sidebar');
    const topbar = document.getElementById('topbar');
    const main = document.getElementById('main');

    if (sidebar) sidebar.style.display = 'none';
    if (topbar) topbar.style.display = 'none';

    if (main) {
      main.style.marginLeft = '0';
      main.style.paddingTop = '0';
    }

    container.innerHTML = `
      <div class="pmc-login-page">

        <!-- Background -->
        <div class="pmc-bg-gradient"></div>
        <div class="pmc-bg-grid"></div>

        <div class="pmc-orb pmc-orb-1"></div>
        <div class="pmc-orb pmc-orb-2"></div>
        <div class="pmc-orb pmc-orb-3"></div>

        <!-- Main Card -->
        <div class="pmc-login-card">

          <!-- =========================
               LEFT SIDE
          ========================== -->
          <div class="pmc-login-brand">

            <div class="pmc-brand-glow"></div>

            <div class="pmc-brand-content">

             <!-- Logo -->
<div class="pmc-logo">

  <div class="pmc-logo-icon">
    <span>PMC</span>
  </div>

  <div class="pmc-logo-text">
    <small>Inventory System</small>
  </div>

</div>
  <!-- PMC Inventory Illustration -->
<div class="pmc-robot-wrapper pmc-warehouse-wrapper">

  <img
    src="/images/pmc-warehouse.png"
    alt="PMC Inventory System"
    class="pmc-warehouse-image"
  />

</div>

              <!-- Brand Text -->
              <div class="pmc-brand-title">
                <h2>Packaging Material Calculator</h2>

                <p>
                  Just-In-Time & Inventory Management
                </p>
              </div>

              

            </div>

          </div>


          <!-- =========================
               RIGHT SIDE
          ========================== -->
          <div class="pmc-login-form-section">

            <div class="pmc-form-wrapper">

              <div class="pmc-mobile-logo">
                <div class="pmc-mobile-logo-icon">
                  PMC
                </div>
              </div>

              <h1>
                Selamat Datang
              </h1>

              <p class="pmc-subtitle">
                Masuk ke sistem PMC untuk memantau inventaris
  dan operasional secara real-time.
              </p>


              <!-- Error -->
              <div
                id="login-error"
                class="pmc-login-error"
                style="display:none;"
              >
                <span class="pmc-error-icon">!</span>
                <span id="login-error-text"></span>
              </div>


              <!-- Form -->
              <form
                id="loginForm"
                class="pmc-login-form"
                autocomplete="on"
              >

                <!-- Email -->
                <div class="pmc-field">

                  <div class="pmc-input-wrapper">

                    <span class="pmc-input-icon">
                      <svg
                        width="19"
                        height="19"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                      >
                        <rect
                          x="3"
                          y="5"
                          width="18"
                          height="14"
                          rx="2"
                        />
                        <path
                          d="m3 7 9 6 9-6"
                        />
                      </svg>
                    </span>

                    <input
                      type="email"
                      id="login-email"
                      placeholder=" "
                      required
                      autocomplete="email"
                    />

                    <label for="login-email">
                      Email
                    </label>

                  </div>

                </div>


                <!-- Password -->
                <div class="pmc-field">

                  <div class="pmc-input-wrapper">

                    <span class="pmc-input-icon">
                      <svg
                        width="19"
                        height="19"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                      >
                        <rect
                          x="4"
                          y="10"
                          width="16"
                          height="11"
                          rx="2"
                        />

                        <path
                          d="M8 10V7a4 4 0 0 1 8 0v3"
                        />
                      </svg>
                    </span>

                    <input
                      type="password"
                      id="login-password"
                      placeholder=" "
                      required
                      autocomplete="current-password"
                    />

                    <label for="login-password">
                      Password
                    </label>

                    <!-- Show Password -->
                    <button
                      type="button"
                      id="toggle-password"
                      class="pmc-password-toggle"
                      aria-label="Tampilkan password"
                      title="Tampilkan password"
                    >

                      <!-- Eye -->
                      <svg
                        id="eye-open"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                      >
                        <path
                          d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"
                        />

                        <circle
                          cx="12"
                          cy="12"
                          r="3"
                        />
                      </svg>

                      <!-- Eye Off -->
                      <svg
                        id="eye-closed"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                        style="display:none;"
                      >
                        <path
                          d="M3 3l18 18"
                        />

                        <path
                          d="M10.6 5.2A9.8 9.8 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.1 3.9"
                        />

                        <path
                          d="M6.2 6.2C3.4 8.2 2 12 2 12s3.5 7 10 7c1.8 0 3.3-.5 4.6-1.2"
                        />

                        <path
                          d="M9.9 9.9a3 3 0 0 0 4.2 4.2"
                        />
                      </svg>

                    </button>

                  </div>

                </div>


               <!-- Remember Me -->
<div class="pmc-form-info">

  <label class="pmc-remember">
    <input
      type="checkbox"
      id="remember-login"
    />

    <span class="pmc-checkmark"></span>

    <span>Ingat saya</span>
  </label>

</div>


                <!-- Submit -->
                <button
                  type="submit"
                  class="pmc-login-button"
                  id="login-submit-btn"
                >

                  <span class="pmc-button-content">

                    <span
                      class="pmc-button-icon"
                      id="login-button-icon"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                      >
                        <path
                          d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"
                        />

                        <path
                          d="m10 17 5-5-5-5"
                        />

                        <path
                          d="M15 12H3"
                        />
                      </svg>
                    </span>

                    <span id="login-button-text">
                      Masuk Sistem
                    </span>

                  </span>

                  <span
                    class="pmc-button-loader"
                    id="login-button-loader"
                    style="display:none;"
                  ></span>

                </button>

              </form>


              <!-- Footer -->
              <div class="pmc-login-footer">

                <div class="pmc-footer-line"></div>

                <p>
                  PMC System
                  <span>•</span>
                  Version 2.0
                </p>

                <small>
                  PT. Santos Jaya Abadi
                </small>

              </div>

            </div>

          </div>

        </div>

      </div>


      <style>

        /* =========================================
           LOGIN PAGE
        ========================================== */

        .pmc-login-page {
        /* =========================================================
   BACKGROUND SELURUH HALAMAN LOGIN
   ========================================================= */

html,
body,
#app,
#root {
  background: #f5f6f8 !important;
}

.pmc-login-page {
  position: fixed !important;
  inset: 0 !important;

  width: 100vw !important;
  height: 100vh !important;

  min-height: 100vh !important;

  overflow: hidden !important;

  background:
    linear-gradient(
      135deg,
      #f8fafc 0%,
      #ffffff 55%,
      #f1f5f9 100%
    ) !important;

  background-image: none !important;
}
          position: fixed;
          inset: 0;
          min-height: 100vh;
          width: 100%;
          overflow: hidden;

          display: flex;
          align-items: center;
          justify-content: center;

          font-family:
            Inter,
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            sans-serif;

          background:
            radial-gradient(
              circle at 20% 20%,
              rgba(14, 165, 233, 0.14),
              transparent 35%
            ),
            radial-gradient(
              circle at 80% 80%,
              rgba(59, 130, 246, 0.10),
              transparent 35%
            ),
            #020617;

          color: #f8fafc;

          z-index: 9999;
        }


        /* Background gradient */

        .pmc-bg-gradient {
          position: absolute;
          inset: 0;

          background:
            linear-gradient(
              135deg,
              #020617 0%,
              #07172b 45%,
              #020617 100%
            );

          z-index: -5;
        }


        /* Grid */

        .pmc-bg-grid {
          position: absolute;
          inset: 0;

          background-image:
            linear-gradient(
              rgba(56, 189, 248, 0.035) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(56, 189, 248, 0.035) 1px,
              transparent 1px
            );

          background-size: 45px 45px;

          mask-image:
            linear-gradient(
              to bottom,
              black,
              transparent
            );

          z-index: -4;
        }


        /* Floating orbs */

        .pmc-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(70px);
          pointer-events: none;
          opacity: 0.35;
          z-index: -3;
        }

        .pmc-orb-1 {
          width: 300px;
          height: 300px;
          background: #0284c7;
          top: -100px;
          left: -80px;
        }

        .pmc-orb-2 {
          width: 260px;
          height: 260px;
          background: #2563eb;
          right: -100px;
          bottom: -80px;
        }

        .pmc-orb-3 {
          width: 160px;
          height: 160px;
          background: #06b6d4;
          right: 25%;
          top: 8%;
          opacity: 0.12;
        }


        /* =========================================
           MAIN CARD
        ========================================== */

        .pmc-login-card {
  position: relative;

 width: 940px !important;
min-height: 620px !important;
max-height: 75vh !important;

          display: grid;
          grid-template-columns: 1fr 1fr;

          overflow: hidden;

          border:
            1px solid rgba(148, 163, 184, 0.15);

          border-radius: 28px;

          background:
            rgba(15, 23, 42, 0.82);

          box-shadow:
            0 30px 80px rgba(0, 0, 0, 0.55),
            inset 0 1px 0 rgba(255, 255, 255, 0.05);

          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);

          animation:
            pmc-card-enter 0.7s
            cubic-bezier(.22,1,.36,1);
        }


        @keyframes pmc-card-enter {

          from {
            opacity: 0;
            transform:
              translateY(25px)
              scale(0.97);
          }

          to {
            opacity: 1;
            transform:
              translateY(0)
              scale(1);
          }

        }


        /* =========================================
           LEFT BRAND
        ========================================== */

        .pmc-login-brand {
          position: relative;

          display: flex;
          align-items: center;
          justify-content: center;

          padding: 55px 45px;

          overflow: hidden;

          background:
            linear-gradient(
              145deg,
              rgba(14, 165, 233, 0.14),
              rgba(2, 132, 199, 0.04)
            );

          border-right:
            1px solid rgba(148, 163, 184, 0.10);
        }


        .pmc-brand-glow {
          position: absolute;

          width: 450px;
          height: 450px;

          border-radius: 50%;

          background:
            radial-gradient(
              circle,
              rgba(14, 165, 233, 0.15),
              transparent 65%
            );

          pointer-events: none;
        }


        .pmc-brand-content {
          position: relative;

          width: 100%;
          max-width: 420px;

          text-align: center;

          z-index: 2;
        }


        /* Logo */

        .pmc-logo {
          display: inline-flex;
          align-items: center;
          gap: 12px;

          margin-bottom: 10px;

          text-align: left;
        }


        .pmc-logo-icon {
          width: 46px;
          height: 46px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 13px;

          background:
            linear-gradient(
              135deg,
              #38bdf8,
              #0284c7
            );

          box-shadow:
            0 8px 25px rgba(14, 165, 233, 0.30);

          font-size: 12px;
          font-weight: 900;
          letter-spacing: 0.5px;
          color: white;
        }


        .pmc-logo-text {
          display: flex;
          flex-direction: column;
        }


        .pmc-logo-text strong {
          font-size: 17px;
          line-height: 1.1;
          letter-spacing: 0.5px;
        }


        .pmc-logo-text small {
          margin-top: 4px;

          color: #64748b;

          font-size: 10px;
          letter-spacing: 0.5px;
        }


        /* Robot */

        .pmc-robot-wrapper {
          width: 220px;
          height: 220px;

          margin:
            10px
            auto
            0;

          display: flex;
          align-items: center;
          justify-content: center;

          position: relative;
        }


        .pmc-robot-wrapper::after {
          content: "";

          position: absolute;

          width: 150px;
          height: 25px;

          bottom: 15px;
          left: 50%;

          transform: translateX(-50%);

          border-radius: 50%;

          background:
            rgba(14, 165, 233, 0.20);

          filter: blur(15px);
        }


        .pmc-robot {
          width: 100%;
          height: 100%;

          display: block;

          filter:
            drop-shadow(
              0 20px 25px
              rgba(0, 0, 0, 0.45)
            );

          animation:
            pmc-robot-float 4s
            ease-in-out
            infinite;
        }


        @keyframes pmc-robot-float {

          0%,
          100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-7px);
          }

        }

        /* =========================================
   PMC WAREHOUSE IMAGE
========================================= */

.pmc-warehouse-wrapper {
  width: 100% !important;
  height: 330px !important;

  margin: 10px auto 0 !important;

  display: flex !important;
  align-items: center !important;
  justify-content: center !important;

  position: relative !important;
  overflow: visible !important;
}

.pmc-warehouse-image {
  width: 100% !important;
  max-width: 430px !important;

  height: auto !important;
  max-height: 330px !important;

  object-fit: contain !important;
  object-position: center !important;

  display: block !important;

  filter: drop-shadow(
    0 15px 20px rgba(0, 0, 0, 0.18)
  ) !important;
}
        /* =========================================
   PMC WAREHOUSE IMAGE
========================================= */

/* =========================================
   PMC WAREHOUSE IMAGE
========================================= */

.pmc-warehouse-wrapper {
  width: 150%;
  height: 450px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.pmc-warehouse-image {
  width: 150%;
  height: 150%;
  max-width: none;
  object-fit: contain;
  object-position: center;
  display: block;
  filter: drop-shadow(0 15px 20px rgba(0, 0, 0, 0.18));
}
}

        /* Brand title */

        .pmc-brand-title h2 {
          margin: 0;

          font-size: 19px;
          font-weight: 700;

          letter-spacing: -0.2px;

          color: #f8fafc;
        }


        .pmc-brand-title p {
          margin:
            8px
            0
            0;

          color: #94a3b8;

          font-size: 12px;
          line-height: 1.5;
        }


        /* Feature */

        .pmc-feature-list {
          margin-top: 15px;

          display: flex;
          flex-direction: column;
          gap: 9px;

          text-align: left;
        }


        .pmc-feature {
          display: flex;
          align-items: center;
          gap: 9px;

          color: #94a3b8;

          font-size: 11px;
        }


        .pmc-feature-icon {
          width: 19px;
          height: 19px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 50%;

          background:
            rgba(34, 197, 94, 0.10);

          border:
            1px solid
            rgba(34, 197, 94, 0.20);

          color: #4ade80;

          font-size: 10px;
          font-weight: 700;
        }


        /* =========================================
           RIGHT FORM
        ========================================== */

        .pmc-login-form-section {
          display: flex;
          align-items: center;
          justify-content: center;

          padding: 35px 45px;
        }


        .pmc-form-wrapper {
          width: 100%;
          max-width: 360px;
        }


        .pmc-mobile-logo {
          display: none;
        }


        .pmc-welcome {
          display: flex;
          align-items: center;
          gap: 9px;

          margin-bottom: 12px;

          color: #38bdf8;

          font-size: 9px;
          font-weight: 800;

          letter-spacing: 2px;
        }


        .pmc-welcome-line {
          width: 25px;
          height: 1px;

          background: #38bdf8;
        }


        .pmc-form-wrapper h1 {
          margin: 0;

          color: #f8fafc;

          font-size: 28px;
          font-weight: 750;

          letter-spacing: -1px;
        }


        .pmc-subtitle {
          margin:
            8px
            0
            20px;

          color: #64748b;

          font-size: 12px;
          line-height: 1.7;
        }


        /* =========================================
           ERROR
        ========================================== */

        .pmc-login-error {
          display: flex;
          align-items: center;
          gap: 10px;

          margin-bottom: 18px;
          padding: 12px 14px;

          border:
            1px solid
            rgba(248, 113, 113, 0.20);

          border-radius: 11px;

          background:
            rgba(239, 68, 68, 0.08);

          color: #fca5a5;

          font-size: 11px;

          animation:
            pmc-shake 0.4s
            ease-in-out;
        }


        .pmc-error-icon {
          width: 20px;
          height: 20px;

          display: flex;
          align-items: center;
          justify-content: center;

          flex-shrink: 0;

          border-radius: 50%;

          background: rgba(239, 68, 68, 0.18);

          color: #f87171;

          font-size: 11px;
          font-weight: 800;
        }


        @keyframes pmc-shake {

          0%,
          100% {
            transform: translateX(0);
          }

          25% {
            transform: translateX(-6px);
          }

          50% {
            transform: translateX(6px);
          }

          75% {
            transform: translateX(-3px);
          }

        }


        /* =========================================
           INPUT
        ========================================== */

        .pmc-login-form {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }


        .pmc-field {
          width: 100%;
        }


        .pmc-input-wrapper {
          position: relative;
          width: 100%;
        }


        .pmc-input-wrapper input {
          width: 100%;
          height: 46px;

          box-sizing: border-box;

          padding:
            15px
            42px
            5px
            43px;

          border:
            1px solid
            rgba(100, 116, 139, 0.28);

          border-radius: 13px;

          outline: none;

          background:
            rgba(2, 6, 23, 0.42);

          color: #f8fafc;

          font-size: 13px;

          transition:
            border-color 0.25s ease,
            background 0.25s ease,
            box-shadow 0.25s ease;
        }


        .pmc-input-wrapper input:hover {
          border-color:
            rgba(148, 163, 184, 0.40);
        }


        .pmc-input-wrapper input:focus {
          border-color: #0ea5e9;

          background:
            rgba(2, 6, 23, 0.65);

          box-shadow:
            0 0 0 3px
            rgba(14, 165, 233, 0.09);
        }


        .pmc-input-wrapper label {
          position: absolute;

          left: 47px;
          top: 50%;

          transform: translateY(-50%);

          color: #64748b;

          font-size: 12px;

          pointer-events: none;

          transition:
            all 0.2s ease;
        }


        .pmc-input-wrapper input:focus + label,
        .pmc-input-wrapper input:not(:placeholder-shown) + label {
          top: 8px;

          transform: none;

          font-size: 9px;

          font-weight: 700;

          color: #38bdf8;

          letter-spacing: 0.2px;
        }


        .pmc-input-icon {
          position: absolute;

          left: 16px;
          top: 50%;

          transform: translateY(-50%);

          display: flex;

          color: #64748b;

          pointer-events: none;

          z-index: 2;

          transition:
            color 0.2s ease;
        }


        .pmc-input-wrapper:focus-within
        .pmc-input-icon {
          color: #38bdf8;
        }


        /* =========================================
           PASSWORD TOGGLE
        ========================================== */

        .pmc-password-toggle {
          position: absolute;

          right: 12px;
          top: 50%;

          transform: translateY(-50%);

          width: 34px;
          height: 34px;

          display: flex;
          align-items: center;
          justify-content: center;

          border: none;
          border-radius: 8px;

          background: transparent;

          color: #64748b;

          cursor: pointer;

          transition:
            color 0.2s ease,
            background 0.2s ease;

          z-index: 5;
        }


        .pmc-password-toggle:hover {
          color: #38bdf8;

          background:
            rgba(56, 189, 248, 0.08);
        }


        .pmc-password-toggle:active {
          transform:
            translateY(-50%)
            scale(0.94);
        }


        /* =========================================
           FORM INFO
        ========================================== */

        .pmc-form-info {
          display: flex;
          justify-content: flex-end;

          margin-top: -2px;
        }


        .pmc-security {
          display: flex;
          align-items: center;
          gap: 6px;

          color: #475569;

          font-size: 9px;
        }


        .pmc-security-dot {
          width: 5px;
          height: 5px;

          border-radius: 50%;

          background: #22c55e;

          box-shadow:
            0 0 7px
            rgba(34, 197, 94, 0.65);
        }


        /* =========================================
           LOGIN BUTTON
        ========================================== */

        .pmc-login-button {
          position: relative;

          width: 100%;
          height: 48px;

          margin-top: 5px;

          display: flex;
          align-items: center;
          justify-content: center;

          border: none;
          border-radius: 13px;

          background:
            linear-gradient(
              135deg,
              #0ea5e9,
              #0284c7
            );

          color: white;

          font-size: 12px;
          font-weight: 700;

          letter-spacing: 0.3px;

          cursor: pointer;

          overflow: hidden;

          box-shadow:
            0 10px 25px
            rgba(14, 165, 233, 0.20);

          transition:
            transform 0.2s ease,
            box-shadow 0.2s ease,
            opacity 0.2s ease;
        }


        .pmc-login-button::before {
          content: "";

          position: absolute;

          inset: 0;

          background:
            linear-gradient(
              110deg,
              transparent 30%,
              rgba(255,255,255,0.18) 50%,
              transparent 70%
            );

          transform:
            translateX(-120%);

          transition:
            transform 0.6s ease;
        }


        .pmc-login-button:hover::before {
          transform:
            translateX(120%);
        }


        .pmc-login-button:hover {
          transform: translateY(-2px);

          box-shadow:
            0 14px 32px
            rgba(14, 165, 233, 0.30);
        }


        .pmc-login-button:active {
          transform:
            translateY(0)
            scale(0.99);
        }


        .pmc-login-button:disabled {
          cursor: not-allowed;
          opacity: 0.7;
        }


        .pmc-button-content {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
        }


        .pmc-button-icon {
          display: flex;
        }


        .pmc-button-loader {
          position: absolute;

          width: 18px;
          height: 18px;

          border:
            2px solid
            rgba(255,255,255,0.35);

          border-top-color: white;

          border-radius: 50%;

          animation:
            pmc-spin 0.7s
            linear infinite;
        }


        @keyframes pmc-spin {

          to {
            transform: rotate(360deg);
          }

        }


        /* =========================================
           FOOTER
        ========================================== */

        .pmc-login-footer {
          margin-top: 32px;

          text-align: center;
        }


        .pmc-footer-line {
          width: 100%;
          height: 1px;

          margin-bottom: 15px;

          background:
            linear-gradient(
              to right,
              transparent,
              rgba(100, 116, 139, 0.18),
              transparent
            );
        }


        .pmc-login-footer p {
          margin: 0;

          color: #475569;

          font-size: 9px;

          letter-spacing: 0.3px;
        }


        .pmc-login-footer p span {
          margin: 0 5px;

          color: #0ea5e9;
        }


        .pmc-login-footer small {
          display: block;

          margin-top: 5px;

          color: #334155;

          font-size: 8px;
        }


        /* =========================================
           RESPONSIVE TABLET
        ========================================== */

        @media (max-width: 850px) {

          .pmc-login-card {
            width: min(600px, 92vw);

            grid-template-columns: 1fr;

            min-height: auto;
            max-height: 94vh;

            overflow-y: auto;
          }


          .pmc-login-brand {
            display: none;
          }


          .pmc-login-form-section {
            padding:
              35px
              45px;
          }


          .pmc-mobile-logo {
            display: flex;
            justify-content: center;

            margin-bottom: 25px;
          }


          .pmc-mobile-logo-icon {
            width: 55px;
            height: 55px;

            display: flex;
            align-items: center;
            justify-content: center;

            border-radius: 16px;

            background:
              linear-gradient(
                135deg,
                #38bdf8,
                #0284c7
              );

            font-size: 13px;
            font-weight: 900;

            box-shadow:
              0 10px 30px
              rgba(14,165,233,0.25);
          }

        }


        /* =========================================
           MOBILE
        ========================================== */

        @media (max-width: 500px) {

          .pmc-login-page {
            padding: 15px;
            align-items: center;
          }


          .pmc-login-card {
            width: 100%;

            border-radius: 22px;

            max-height: none;
          }


          .pmc-login-form-section {
            padding:
              35px
              22px;
          }


          .pmc-form-wrapper h1 {
            font-size: 27px;
          }


          .pmc-subtitle {
            font-size: 11px;

            margin-bottom: 25px;
          }


          .pmc-input-wrapper input {
            height: 54px;
          }


          .pmc-login-button {
            height: 53px;
          }


          .pmc-login-footer {
            margin-top: 25px;
          }

        }


        /* =========================================
           VERY SMALL PHONE
        ========================================== */

        @media (max-width: 360px) {

          .pmc-login-form-section {
            padding:
              30px
              17px;
          }


          .pmc-form-wrapper h1 {
            font-size: 24px;
          }

        }
/* =========================================================
   PMC LOGIN - FINAL PROFESSIONAL DESIGN
   ========================================================= */

/* FONT */
.pmc-login-page,
.pmc-login-page * {
  font-family:
    'Inter',
    'Segoe UI',
    Arial,
    sans-serif;
}

/* =========================================================
   BACKGROUND
   ========================================================= */

.pmc-login-page {
  background:
    linear-gradient(
      135deg,
      #f8fafc 0%,
      #ffffff 55%,
      #f3f4f6 100%
    ) !important;

  color: #1f2937 !important;
}

/* =========================================================
   BAYANGAN GEDUNG / PERUSAHAAN
   ========================================================= */

.pmc-login-page::before {
  content: "";

  position: absolute;

  left: -5%;
  right: -5%;
  bottom: -30px;

  height: 260px;

  opacity: .10;

  pointer-events: none;

  background:
    linear-gradient(
      90deg,
      transparent 0 5%,
      #64748b 5% 14%,
      transparent 14% 18%,
      #94a3b8 18% 30%,
      transparent 30% 35%,
      #64748b 35% 49%,
      transparent 49% 55%,
      #94a3b8 55% 68%,
      transparent 68% 73%,
      #64748b 73% 88%,
      transparent 88%
    );

  clip-path: polygon(
    0 65%,
    5% 65%,
    5% 35%,
    14% 35%,
    14% 65%,
    18% 65%,
    18% 20%,
    30% 20%,
    30% 65%,
    35% 65%,
    35% 42%,
    49% 42%,
    49% 65%,
    55% 65%,
    55% 28%,
    68% 28%,
    68% 65%,
    73% 65%,
    73% 12%,
    88% 12%,
    88% 65%,
    100% 65%,
    100% 100%,
    0 100%
  );

  z-index: 0;
}

/* Garis tanah / area perusahaan */

.pmc-login-page::after {
  content: "";

  position: absolute;

  left: 0;
  right: 0;
  bottom: 0;

  height: 80px;

  background:
    linear-gradient(
      to top,
      rgba(148,163,184,.12),
      transparent
    );

  pointer-events: none;

  z-index: 0;
}


/* =========================================================
   CARD
   ========================================================= */

.pmc-login-card {
  position: relative !important;
  z-index: 5 !important;

  background: #ffffff !important;

  border:
    1px solid #e5e7eb !important;

  box-shadow:
    0 25px 60px rgba(15,23,42,.12) !important;
}


/* =========================================================
   KIRI
   ========================================================= */

.pmc-login-brand {
  background:
    linear-gradient(
      145deg,
      #991b1b 0%,
      #b91c1c 55%,
      #dc2626 100%
    ) !important;
}


/* Logo */

.pmc-logo-icon {
  background: #ffffff !important;
  color: #b91c1c !important;

  border-radius: 10px !important;
}


/* Judul */

.pmc-brand-title h2 {
  font-weight: 700 !important;
  letter-spacing: -0.02em !important;
}

.pmc-brand-title p {
  font-weight: 400 !important;
}


/* =========================================================
   FEATURE ICON
   ========================================================= */

.pmc-feature {
  display: flex !important;

  align-items: center !important;

  gap: 12px !important;

  color: #ffffff !important;
}

.pmc-feature-icon {
  width: 40px !important;
  height: 40px !important;

  min-width: 40px !important;

  display: flex !important;

  align-items: center !important;
  justify-content: center !important;

  border-radius: 50% !important;

  background:
    rgba(255,255,255,.14) !important;

  border:
    1px solid rgba(255,255,255,.25) !important;

  color: #ffffff !important;
}

.pmc-feature-icon svg {
  width: 21px;
  height: 21px;

  stroke: currentColor;

  stroke-width: 1.7;

  stroke-linecap: round;
  stroke-linejoin: round;
}

.pmc-feature > span:last-child {
  display: flex;

  flex-direction: column;

  gap: 3px;
}

.pmc-feature strong {
  font-size: 12px;

  font-weight: 600;

  color: #ffffff;
}

.pmc-feature small {
  font-size: 10px;

  color: rgba(255,255,255,.72);

  font-weight: 400;
}


/* =========================================================
   FORM KANAN
   ========================================================= */

.pmc-login-form-section {
  background: #ffffff !important;
}

.pmc-form-wrapper h1 {
  font-size: 34px !important;

  font-weight: 700 !important;

  letter-spacing: -0.035em !important;

  color: #172033 !important;

  margin-bottom: 12px !important;
}

.pmc-subtitle {
  font-size: 13px !important;

  line-height: 1.65 !important;

  color: #64748b !important;
}


/* =========================================================
   INPUT
   ========================================================= */

.pmc-input-wrapper input {
  background: #ffffff !important;

  border:
    1px solid #dbe1e8 !important;

  color: #1f2937 !important;

  border-radius: 11px !important;
}

.pmc-input-wrapper input:focus {
  border-color: #b91c1c !important;

  box-shadow:
    0 0 0 3px rgba(185,28,28,.08) !important;
}

.pmc-input-icon {
  color: #64748b !important;
}

.pmc-password-toggle {
  color: #64748b !important;
}


/* =========================================================
   INGAT SAYA
   ========================================================= */

.pmc-form-info {
  display: flex !important;

  justify-content: flex-end !important;

  margin-top: 8px !important;

  margin-bottom: 18px !important;
}

.pmc-remember {
  display: flex;

  align-items: center;

  gap: 8px;

  cursor: pointer;

  font-size: 12px;

  color: #475569;
}

.pmc-remember input {
  position: absolute;

  opacity: 0;

  pointer-events: none;
}

.pmc-checkmark {
  width: 18px;
  height: 18px;

  border-radius: 5px;

  border: 1.5px solid #cbd5e1;

  background: #ffffff;

  position: relative;

  transition: .2s ease;
}

.pmc-remember input:checked + .pmc-checkmark {
  background: #b91c1c;

  border-color: #b91c1c;
}

.pmc-remember input:checked + .pmc-checkmark::after {
  content: "";

  position: absolute;

  left: 5px;
  top: 2px;

  width: 5px;
  height: 9px;

  border:
    solid #ffffff;

  border-width:
    0 2px 2px 0;

  transform: rotate(45deg);
}


/* =========================================================
   BUTTON
   ========================================================= */

.pmc-login-button {
  background:
    linear-gradient(
      135deg,
      #991b1b,
      #dc2626
    ) !important;

  height: 55px !important;

  border-radius: 11px !important;

  font-size: 13px !important;

  font-weight: 700 !important;

  letter-spacing: .01em !important;

  box-shadow:
    0 8px 20px rgba(185,28,28,.20) !important;
}

.pmc-login-button:hover {
  background:
    linear-gradient(
      135deg,
      #7f1d1d,
      #b91c1c
    ) !important;

  transform: translateY(-1px) !important;
}


/* =========================================================
   FOOTER
   ========================================================= */

.pmc-login-footer {
  color: #94a3b8 !important;
}

.pmc-footer-line {
  background: #e5e7eb !important;
}

.pmc-login-footer p,
.pmc-login-footer small {
  color: #94a3b8 !important;
}
  
/* =========================================================
   PMC LOGIN - FINAL MOCKUP MATCH
   Override tanpa mengubah HTML / JavaScript
   ========================================================= */

/* ===== BACKGROUND ===== */

.pmc-login-page {
  background: #f4f7fa !important;

  color: #1f2937 !important;

  overflow: hidden !important;
}

/* Background gedung dari mockup */
.pmc-bg-gradient {
  position: absolute !important;
  inset: 0 !important;

  background:
    url('/pmc-login-background.png')
    center center / cover
    no-repeat !important;

  z-index: -5 !important;
}

/* Hilangkan grid biru */
.pmc-bg-grid {
  display: none !important;
}

/* Hilangkan orb biru */
.pmc-orb {
  display: none !important;
}


/* =========================================================
   MAIN CARD
   ========================================================= */

.pmc-login-card {
  width: min(1150px, 88vw) !important;

  min-height: 500px !important;

  max-height: none !important;

  display: grid !important;

  grid-template-columns: 1fr 1fr !important;

  background: #ffffff !important;

  border: 1px solid #e5e7eb !important;

  border-radius: 18px !important;

  overflow: hidden !important;

  box-shadow:
    0 25px 70px rgba(15, 23, 42, 0.14),
    0 5px 20px rgba(15, 23, 42, 0.06) !important;

  backdrop-filter: none !important;

  -webkit-backdrop-filter: none !important;

  position: relative !important;

  z-index: 10 !important;
}


/* =========================================================
   PANEL KIRI - MERAH
   ========================================================= */

.pmc-login-brand {
  position: relative !important;

  background:
    linear-gradient(
      145deg,
      #b91c1c 0%,
      #dc2626 52%,
      #991b1b 100%
    ) !important;

  border-right: 1px solid rgba(255,255,255,.25) !important;

  overflow: hidden !important;
}


/* Dekorasi lengkung merah seperti mockup */

.pmc-login-brand::before {
  content: "";

  position: absolute;

  width: 470px;
  height: 470px;

  right: -220px;
  bottom: -230px;

  border-radius: 50%;

  background:
    rgba(127, 29, 29, .42);

  z-index: 0;
}

.pmc-login-brand::after {
  content: "";

  position: absolute;

  width: 360px;
  height: 360px;

  left: -260px;
  top: 100px;

  border-radius: 50%;

  border:
    1px solid rgba(255,255,255,.12);

  z-index: 0;
}


/* Konten tetap di atas dekorasi */

.pmc-brand-content {
  position: relative !important;

  z-index: 3 !important;
}


/* =========================================================
   LOGO KIRI
   ========================================================= */

.pmc-logo-icon {
  background: #ffffff !important;

  color: #dc2626 !important;

  box-shadow:
    0 8px 20px rgba(0,0,0,.12) !important;
}

.pmc-logo-text strong {
  color: #ffffff !important;
}

.pmc-logo-text small {
  color: rgba(255,255,255,.72) !important;
}


/* =========================================================
   BRAND TITLE
   ========================================================= */

.pmc-brand-title h2 {
  color: #ffffff !important;

  font-size: 22px !important;

  font-weight: 750 !important;

  letter-spacing: -.4px !important;
}

.pmc-brand-title p {
  color: rgba(255,255,255,.82) !important;

  font-size: 13px !important;
}


/* =========================================================
   FEATURE
   ========================================================= */

.pmc-feature {
  color: #ffffff !important;
}

.pmc-feature-icon {
  background:
    rgba(255,255,255,.13) !important;

  border:
    1px solid rgba(255,255,255,.25) !important;

  color: #ffffff !important;
}


/* =========================================================
   PANEL KANAN
   ========================================================= */

.pmc-login-form-section {
  background: #ffffff !important;

  padding: 58px 66px !important;
}


/* =========================================================
   JUDUL
   ========================================================= */

.pmc-welcome {
  display: none !important;
}

.pmc-form-wrapper h1 {
  color: #172033 !important;

  font-size: 38px !important;

  font-weight: 750 !important;

  letter-spacing: -.045em !important;

  margin-bottom: 12px !important;
}

.pmc-subtitle {
  color: #64748b !important;

  font-size: 14px !important;

  line-height: 1.7 !important;

  margin-bottom: 34px !important;
}


/* =========================================================
   INPUT
   ========================================================= */

.pmc-input-wrapper input {
  height: 62px !important;

  background: #ffffff !important;

  border:
    1px solid #dbe2ea !important;

  color: #172033 !important;

  border-radius: 12px !important;
}

.pmc-input-wrapper input:hover {
  border-color: #cbd5e1 !important;
}

.pmc-input-wrapper input:focus {
  background: #ffffff !important;

  border-color: #dc2626 !important;

  box-shadow:
    0 0 0 3px rgba(220,38,38,.08) !important;
}

.pmc-input-wrapper label {
  color: #64748b !important;
}

.pmc-input-wrapper input:focus + label,
.pmc-input-wrapper input:not(:placeholder-shown) + label {
  color: #dc2626 !important;
}

.pmc-input-icon {
  color: #64748b !important;
}

.pmc-input-wrapper:focus-within .pmc-input-icon {
  color: #dc2626 !important;
}

.pmc-password-toggle {
  color: #64748b !important;
}

.pmc-password-toggle:hover {
  color: #dc2626 !important;

  background:
    rgba(220,38,38,.06) !important;
}


/* =========================================================
   BUTTON
   ========================================================= */

.pmc-login-button {
  height: 62px !important;

  margin-top: 8px !important;

  border-radius: 12px !important;

  background:
    linear-gradient(
      135deg,
      #b91c1c,
      #dc2626
    ) !important;

  box-shadow:
    0 10px 25px rgba(185,28,28,.20) !important;

  font-size: 14px !important;

  font-weight: 700 !important;
}

.pmc-login-button:hover {
  background:
    linear-gradient(
      135deg,
      #991b1b,
      #b91c1c
    ) !important;

  box-shadow:
    0 14px 30px rgba(185,28,28,.25) !important;
}


/* =========================================================
   FOOTER
   ========================================================= */

.pmc-footer-line {
  background: #e5e7eb !important;
}

.pmc-login-footer p,
.pmc-login-footer small {
  color: #94a3b8 !important;
}


/* =========================================================
   RESPONSIVE
   ========================================================= */

@media (max-width: 900px) {

  .pmc-login-card {
    width: 94vw !important;

    min-height: 620px !important;
  }

  .pmc-login-form-section {
    padding: 45px 35px !important;
  }

}

@media (max-width: 700px) {

/* =========================================
   PMC WAREHOUSE - OVERRIDE ROBOT SIZE
========================================= */

.pmc-warehouse-wrapper {
  width: 100% !important;
  height: 300px !important;
  margin: 0 auto !important;

  display: flex !important;
  align-items: center !important;
  justify-content: center !important;

  position: relative !important;
  overflow: visible !important;
}

.pmc-warehouse-image {
  width: 100% !important;
  height: auto !important;
  max-width: 420px !important;
  max-height: 300px !important;

  object-fit: contain !important;
  object-position: center !important;

  display: block !important;

  filter: drop-shadow(
    0 15px 20px rgba(0, 0, 0, 0.18)
  ) !important;
}

/* =========================================
   PMC LOGO - FINAL
========================================= */

.pmc-logo {
  display: flex !important;
  align-items: center !important;
  gap: 14px !important;
}

.pmc-logo-icon {
  flex-shrink: 0 !important;
}

.pmc-logo-text {
  display: flex !important;
  align-items: center !important;
  height: 100% !important;
}

.pmc-logo-text small {
  display: block !important;
  margin: 0 !important;
  color: #ffffff !important;
  font-size: 15px !important;
  font-weight: 500 !important;
  line-height: 1.2 !important;
  letter-spacing: 0.01em !important;
}

  .pmc-login-card {
    grid-template-columns: 1fr !important;

    width: 94vw !important;

    min-height: auto !important;

    max-height: 94vh !important;

    overflow-y: auto !important;
  }

  .pmc-login-brand {
    min-height: 360px !important;
  }

  .pmc-login-form-section {
    padding: 40px 28px !important;
  }

  .pmc-form-wrapper h1 {
    font-size: 30px !important;
  }

}

/* =========================================================
   PERKECIL KARTU LOGIN (sesuai mockup)
   Hanya untuk layar > 900px agar mode mobile tidak berubah
   ========================================================= */
@media (min-width: 901px) {

  .pmc-login-card {
    width: min(960px, 72vw) !important;
    min-height: 500px !important;
    max-height: none !important;
    grid-template-columns: 45% 55% !important;
    border-radius: 16px !important;
  }

  /* Panel kiri */
  .pmc-login-brand {
    padding: 36px 32px !important;
  }
  .pmc-robot-wrapper {
    width: 170px !important;
    height: 170px !important;
  }
  .pmc-brand-title h2 {
    font-size: 19px !important;
  }
  .pmc-brand-title p {
    font-size: 12px !important;
  }

  /* Panel kanan */
  .pmc-login-form-section {
    padding: 36px 48px !important;
  }
  .pmc-form-wrapper h1 {
    font-size: 30px !important;
    margin-bottom: 8px !important;
  }
  .pmc-subtitle {
    font-size: 13px !important;
    margin-bottom: 24px !important;
  }
  .pmc-input-wrapper input {
    height: 54px !important;
  }
  .pmc-login-button {
    height: 54px !important;
    font-size: 13px !important;
  }
  .pmc-login-footer {
    margin-top: 20px !important;
  }
}

      </style>
    `;

    bindEvents();
    setupRobotInteractions();
  }


  /* =========================================
     EVENTS
  ========================================== */

  function bindEvents() {

    const form = document.getElementById('loginForm');

    if (!form) return;


    /* =========================
       PASSWORD TOGGLE
    ========================== */

    const passwordInput =
      document.getElementById('login-password');

    const togglePassword =
      document.getElementById('toggle-password');

    const eyeOpen =
      document.getElementById('eye-open');

    const eyeClosed =
      document.getElementById('eye-closed');


    if (
      passwordInput &&
      togglePassword
    ) {

      togglePassword.addEventListener(
        'click',
        () => {

          const isPassword =
            passwordInput.type === 'password';


          passwordInput.type =
            isPassword
              ? 'text'
              : 'password';


          if (eyeOpen) {
            eyeOpen.style.display =
              isPassword
                ? 'none'
                : 'block';
          }


          if (eyeClosed) {
            eyeClosed.style.display =
              isPassword
                ? 'block'
                : 'none';
          }


          togglePassword.setAttribute(
            'aria-label',
            isPassword
              ? 'Sembunyikan password'
              : 'Tampilkan password'
          );


          togglePassword.setAttribute(
            'title',
            isPassword
              ? 'Sembunyikan password'
              : 'Tampilkan password'
          );


          /*
           * Jika password sedang terlihat,
           * robot tidak perlu menutup mata.
           */
          const hands =
            document.getElementById('robot-hands');

          if (hands && passwordInput.matches(':focus')) {

            hands.style.transform =
              isPassword
                ? 'translateY(50px)'
                : 'translateY(-70px)';
          }

        }
      );

    }


    /* =========================
       LOGIN
    ========================== */

    form.addEventListener(
      'submit',
      async (e) => {

        e.preventDefault();


        const btn =
          document.getElementById(
            'login-submit-btn'
          );

        const buttonText =
          document.getElementById(
            'login-button-text'
          );

        const buttonIcon =
          document.getElementById(
            'login-button-icon'
          );

        const buttonLoader =
          document.getElementById(
            'login-button-loader'
          );

        const errorDiv =
          document.getElementById(
            'login-error'
          );

        const errorText =
          document.getElementById(
            'login-error-text'
          );

        const emailInput =
          document.getElementById(
            'login-email'
          );

        const passwordInput =
          document.getElementById(
            'login-password'
          );


        const email =
          emailInput.value.trim();

        const password =
          passwordInput.value;


        /* Clear error */

        errorDiv.style.display =
          'none';


        /*
         * Simple validation
         */

        if (!email || !password) {

          errorText.textContent =
            'Email dan password wajib diisi.';

          errorDiv.style.display =
            'flex';

          return;
        }


        /*
         * Loading state
         */

        btn.disabled = true;

        buttonText.textContent =
          'Sedang masuk...';

        buttonIcon.style.display =
          'none';

        buttonLoader.style.display =
          'block';


        try {

          /*
           * REAL AUTHENTICATION
           * Tetap menggunakan Better Auth
           */

          await window.Auth.login(
            email,
            password
          );


          /*
           * Login berhasil
           */

          const sidebar =
            document.getElementById(
              'sidebar'
            );

          const topbar =
            document.getElementById(
              'topbar'
            );

          const main =
            document.getElementById(
              'main'
            );


          if (sidebar) {
            sidebar.style.display = '';
          }


          if (topbar) {
            topbar.style.display = '';
          }


          if (main) {

            main.style.marginLeft =
              '';

            main.style.paddingTop =
              '';
          }


          /*
           * Navigate berdasarkan role
           */

          const defaultRoute =
            window.Auth.getDefaultRoute();


          window.location.hash =
            defaultRoute.replace(
              '#',
              ''
            );

            // Refresh otomatis agar sidebar + dashboard membaca role terbaru
setTimeout(() => {
  window.location.reload();
}, 100);


        } catch (err) {

          /*
           * Login gagal
           */

          const message =
            err?.message ||
            'Login gagal. Periksa kembali email dan password Anda.';


          errorText.textContent =
            message;


          errorDiv.style.display =
            'flex';


          /*
           * Reset button
           */

          btn.disabled =
            false;

          buttonText.textContent =
            'Masuk Sistem';

          buttonIcon.style.display =
            'flex';

          buttonLoader.style.display =
            'none';


          /*
           * Robot menunjukkan
           * ekspresi terkejut
           */

          const mouth =
            document.getElementById(
              'robot-mouth'
            );


          if (mouth) {

            mouth.setAttribute(
              'd',
              'M 90 150 Q 100 145 110 150'
            );


            setTimeout(() => {

              mouth.setAttribute(
                'd',
                'M 85 145 Q 100 155 115 145'
              );

            }, 1500);

          }

        }

      }
    );

  }


  /* =========================================
     ROBOT INTERACTION
  ========================================== */

  function setupRobotInteractions() {

    const eyes =
      document.getElementById(
        'robot-eyes'
      );

    const hands =
      document.getElementById(
        'robot-hands'
      );

    const mouth =
      document.getElementById(
        'robot-mouth'
      );

    const emailInput =
      document.getElementById(
        'login-email'
      );

    const passwordInput =
      document.getElementById(
        'login-password'
      );


    if (
      emailInput &&
      eyes &&
      hands &&
      mouth
    ) {

      /*
       * Email focus
       */

      emailInput.addEventListener(
        'focus',
        () => {

          hands.style.transform =
            'translateY(50px)';

          mouth.setAttribute(
            'd',
            'M 85 145 Q 100 155 115 145'
          );

        }
      );


      /*
       * Robot follows email typing
       */

      emailInput.addEventListener(
        'input',
        (e) => {

          const len =
            e.target.value.length;


          const boundedLen =
            Math.min(len, 25);


          const moveX =
            -12 +
            (boundedLen / 25) *
            24;


          const moveY =
            4;


          eyes.style.transform =
            `translate(${moveX}px, ${moveY}px)`;

        }
      );


      /*
       * Email blur
       */

      emailInput.addEventListener(
        'blur',
        () => {

          /*
           * Jangan mengganggu
           * ekspresi password jika
           * user berpindah ke password.
           */

          if (
            document.activeElement !==
            passwordInput
          ) {

            eyes.style.transform =
              'translate(0px, 0px)';

          }

        }
      );

    }


    if (
      passwordInput &&
      hands &&
      eyes &&
      mouth
    ) {

      /*
       * Password focus
       */

      passwordInput.addEventListener(
        'focus',
        () => {

          const toggle =
            document.getElementById(
              'toggle-password'
            );


          const isVisible =
            passwordInput.type ===
            'text';


          /*
           * Jika password masih tersembunyi,
           * robot menutup mata.
           */

          hands.style.transform =
            isVisible
              ? 'translateY(50px)'
              : 'translateY(-70px)';


          eyes.style.transform =
            'translate(0px, -5px)';


          mouth.setAttribute(
            'd',
            'M 90 150 Q 100 145 110 150'
          );

        }
      );


      /*
       * Password blur
       */

      passwordInput.addEventListener(
        'blur',
        () => {

          setTimeout(() => {

            /*
             * Jika tombol mata diklik,
             * jangan langsung reset robot.
             */

            if (
              document.activeElement ===
              document.getElementById(
                'toggle-password'
              )
            ) {
              return;
            }


            hands.style.transform =
              'translateY(50px)';

            eyes.style.transform =
              'translate(0px, 0px)';

            mouth.setAttribute(
              'd',
              'M 85 145 Q 100 155 115 145'
            );

          }, 50);

        }
      );

    }

  }


  return {
    render
  };

})();


// Assign to global if needed
window.LoginPage = LoginPage;
