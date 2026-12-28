
:root {
    --green-dark: #17492f;
    --green: #287747;
    --green-light: #eaf4e9;
    --green-pale: #f4f8f2;
    --text: #26382b;
    --muted: #68766b;
    --border: #d9e6d7;
    --white: #ffffff;
    --earth: #8a6847;
    --shadow: 0 8px 25px rgba(27, 67, 39, 0.07);
}

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: Arial, Helvetica, sans-serif;
    background: var(--green-pale);
    color: var(--text);
    line-height: 1.65;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}

button,
input,
select {
    font: inherit;
}

button {
    cursor: pointer;
}

.header {
    background: var(--green-dark);
    color: white;
    padding: 17px 7%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    flex-wrap: wrap;
    box-shadow: 0 3px 12px rgba(0, 0, 0, 0.1);
}

.brand {
    display: flex;
    align-items: center;
    gap: 12px;
    color: white;
    text-decoration: none;
}

.brand-icon {
    font-size: 37px;
}

.brand h1 {
    font-size: 27px;
    letter-spacing: 0.3px;
}

.brand p {
    font-size: 12px;
    color: #d4e8d6;
}

.language-control {
    display: flex;
    align-items: center;
    gap: 10px;
}

.language-control label {
    font-size: 14px;
    font-weight: bold;
}

.language-control select {
    width: auto;
    min-width: 125px;
    padding: 9px 12px;
    border-radius: 7px;
    border: 1px solid #d6e5d5;
    background: white;
    color: var(--green-dark);
    font-weight: bold;
}

main {
    width: 90%;
    max-width: 1120px;
    margin: 38px auto;
    flex: 1;
}

h2 {
    color: var(--green-dark);
    line-height: 1.3;
    margin-bottom: 10px;
}

p {
    color: var(--muted);
}

.eyebrow {
    color: var(--green);
    font-size: 11px;
    font-weight: bold;
    letter-spacing: 1.5px;
    margin-bottom: 9px;
}

.eyebrow.light {
    color: #c9e6ce;
}

/* Buttons */

.primary-button,
.secondary-button,
.signout-button {
    border: none;
    border-radius: 7px;
    padding: 11px 17px;
    font-weight: bold;
    font-size: 14px;
    transition: background 0.2s, transform 0.2s;
}

.primary-button {
    background: var(--green);
    color: white;
}

.primary-button:hover {
    background: var(--green-dark);
    transform: translateY(-1px);
}

.secondary-button {
    background: #e6efe5;
    color: var(--green-dark);
    margin-top: 22px;
}

.secondary-button:hover {
    background: #d6e7d5;
}

.signout-button {
    background: #74503c;
    color: white;
}

.signout-button:hover {
    background: #543725;
}

.full-button {
    width: 100%;
    margin-top: 18px;
}

.link-button {
    background: none;
    border: none;
    color: var(--green);
    font-weight: bold;
    padding: 5px;
}

.link-button:hover {
    text-decoration: underline;
}

/* Forms */

.auth-card {
    width: 100%;
    max-width: 440px;
    margin: 15px auto;
    background: white;
    border: 1px solid var(--border);
    border-radius: 15px;
    padding: 32px;
    box-shadow: var(--shadow);
}

.auth-icon {
    font-size: 37px;
    margin-bottom: 12px;
}

.auth-card h2 {
    font-size: 27px;
}

.auth-card > p {
    margin-bottom: 18px;
}

label {
    display: block;
    color: var(--green-dark);
    font-weight: bold;
    font-size: 14px;
    margin: 14px 0 6px;
}

input,
.content-card select {
    display: block;
    width: 100%;
    padding: 12px;
    border: 1px solid #cbdacb;
    border-radius: 7px;
    background: #fbfdfb;
    color: var(--text);
    outline: none;
}

input:focus,
select:focus {
    border-color: var(--green);
    box-shadow: 0 0 0 3px rgba(40, 119, 71, 0.1);
}

.switch-text {
    text-align: center;
    font-size: 13px;
    margin-top: 19px;
}

.demo-note {
    text-align: center;
    font-size: 11px;
    background: #fff7e6;
    color: #79602d;
    padding: 9px;
    border-radius: 6px;
    margin-top: 18px;
}

/* Dashboard */

.hero {
    min-height: 205px;
    padding: 34px;
    border-radius: 15px;
    background: linear-gradient(120deg, #17492f, #2e7547);
    color: white;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    overflow: hidden;
}

.hero h2 {
    color: white;
    font-size: 31px;
    margin-bottom: 9px;
}

.hero p {
    color: #e1eee2;
    max-width: 580px;
}

.hero-decoration {
    font-size: 85px;
    opacity: 0.9;
}

.section-heading {
    margin: 32px 0 18px;
}

.section-heading h2 {
    font-size: 24px;
}

.feature-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
}

.feature-card {
    background: white;
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 24px;
    box-shadow: var(--shadow);
    transition: transform 0.2s, box-shadow 0.2s;
}

.feature-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 28px rgba(27, 67, 39, 0.1);
}

.feature-icon {
    font-size: 35px;
    margin-bottom: 10px;
}

.feature-card h3 {
    color: var(--green-dark);
    font-size: 19px;
    margin-bottom: 7px;
}

.feature-card p {
    font-size: 14px;
    margin-bottom: 18px;
}

.dashboard-bottom {
    margin-top: 30px;
    padding: 19px;
    border-top: 1px solid var(--border);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;
    flex-wrap: wrap;
}

/* Information pages */

.content-card {
    max-width: 760px;
    margin: 15px auto;
    padding: 32px;
    background: white;
    border: 1px solid var(--border);
    border-radius: 14px;
    box-shadow: var(--shadow);
}

.content-card h2 {
    font-size: 26px;
}

.content-card > p {
    margin-bottom: 15px;
}

.content-card > .primary-button {
    margin-top: 8px;
}

.result-box {
    background: var(--green-light);
    border-left: 4px solid var(--green);
    border-radius: 7px;
    padding: 19px;
    margin-top: 22px;
    min-height: 65px;
}

.result-box p {
    color: #34563a;
}

.result-box strong {
    color: var(--green-dark);
}

.tip-card {
    background: #fff8e9;
    padding: 17px;
    border-radius: 8px;
    margin-top: 18px;
    border-left: 4px solid #bd9450;
}

.tip-card h3 {
    color: #72552b;
    margin-bottom: 5px;
    font-size: 16px;
}

.tip-card p {
    color: #766548;
    font-size: 14px;
}

/* Weather */

.weather-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 15px;
    margin: 24px 0;
}

.weather-item {
    background: var(--green-light);
    border: 1px solid #dceadc;
    padding: 20px;
    border-radius: 9px;
}

.weather-item span {
    font-size: 28px;
}

.weather-item h3 {
    color: var(--green-dark);
    font-size: 16px;
    margin: 8px 0;
}

.weather-item p {
    font-size: 13px;
}

.notice {
    padding: 14px;
    border-radius: 7px;
    background: #fff7e6;
    color: #765b2c;
    font-size: 13px;
}

.notice strong {
    color: #60451d;
}

/* Farm Assistant */

.suggestions {
    margin-top: 20px;
}

.suggestions p {
    font-size: 13px;
    font-weight: bold;
    margin-bottom: 10px;
}

.suggestions span {
    display: inline-block;
    background: #edf4eb;
    color: var(--green-dark);
    border-radius: 20px;
    padding: 5px 12px;
    margin: 3px;
    font-size: 12px;
}

/* Footer */

.footer {
    background: var(--green-dark);
    color: white;
    text-align: center;
    padding: 23px 15px;
    margin-top: 25px;
}

.footer h3 {
    font-size: 20px;
}

.footer p {
    color: #d3e4d5;
    font-size: 13px;
}

.footer .copyright {
    font-size: 11px;
    margin-top: 9px;
    color: #a9c9ad;
}

/* Screen visibility */

[hidden] {
    display: none !important;
}

/* Mobile layout */

@media (max-width: 650px) {
    .header {
        padding: 15px 5%;
        align-items: flex-start;
        flex-direction: column;
    }

    .language-control {
        width: 100%;
        justify-content: space-between;
    }

    main {
        width: 92%;
        margin: 24px auto;
    }

    .hero {
        padding: 25px;
        min-height: 180px;
    }

    .hero h2 {
        font-size: 25px;
    }

    .hero-decoration {
        font-size: 55px;
    }

    .feature-grid,
    .weather-grid {
        grid-template-columns: 1fr;
    }

    .auth-card,
    .content-card {
        padding: 22px;
    }

    .dashboard-bottom {
        align-items: flex-start;
        flex-direction: column;
    }
}

@media (max-width: 380px) {
    .hero-decoration {
        display: none;
    }

    .brand h1 {
        font-size: 24px;
    }
}
