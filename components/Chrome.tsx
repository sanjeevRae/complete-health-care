export default function ChromeTop() {
  return (
    <>
      <a className="App_skipLink" href="#main-content">
        Skip to main content
      </a>
      <header className="Header">
        <div className="Header_wrapper">
          <a className="HeaderLogo" href="/">
            <svg viewBox="0 0 99 36">
              <use href="#s-logo" />
            </svg>
            <span>
              Atera Spa
            </span>
          </a>
          <button className="ButtonMenu" id="button-menu" aria-expanded="false" aria-controls="menu">
            <div className="ButtonMenu_icon" aria-hidden="true">
              <div className="ButtonMenu_open">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <div className="ButtonMenu_close">
                <span></span>
                <span></span>
              </div>
            </div>
            <div className="ButtonMenu_text">
              <span className="ButtonMenu_label">
                Menu
              </span>
            </div>
          </button>
          <ul className="HeaderCta">
            <li className="HeaderCta_item">
              <a className="HeaderCta_button" href="https://atera.giftpro.co.uk/" target="_blank" rel="noreferrer noopener">
                <span>
                  Gift voucher
                </span>
              </a>
            </li>
            <li className="HeaderCta_item">
              <a className="HeaderCta_button" href="https://aterabathhouseandspa.try.be" target="_blank" rel="noreferrer noopener">
                <span>
                  Book now
                </span>
              </a>
            </li>
          </ul>
        </div>
        <div className="Menu" id="menu" aria-labelledby="button-menu" aria-hidden="true" data-lenis-prevent="">
          <div className="Menu_background" aria-hidden="true"></div>
          <div className="Menu_wrapper">
            <nav className="Navigation">
              <ul className="Navigation_list">
                <li className="Navigation_item">
                  <a className="Navigation_link" href="/">
                    Home
                  </a>
                </li>
                <li className="Navigation_item">
                  <a className="Navigation_link" href="/bathhouse/">
                    Bathhouse
                  </a>
                </li>
                <li className="Navigation_item">
                  <a className="Navigation_link" href="/fitness/">
                    Fitness
                  </a>
                </li>
                <li className="Navigation_item">
                  <a className="Navigation_link" href="/treatments-rituals/">
                    Treatments & Rituals
                  </a>
                </li>
                <li className="Navigation_item">
                  <a className="Navigation_link" href="/spa-days/">
                    Spa Days
                  </a>
                </li>
                <li className="Navigation_item">
                  <a className="Navigation_link" href="/memberships/">
                    Memberships
                  </a>
                </li>
                <li className="Navigation_item">
                  <a className="Navigation_link" href="/atera-cafe/">
                    Atera Café
                  </a>
                </li>
              </ul>
            </nav>
            <div className="MenuCta">
              <ul className="MenuCta_list">
                <li className="MenuCta_item">
                  <a className="ButtonPrimary" href="https://atera.giftpro.co.uk/" target="_blank" rel="noreferrer noopener">
                    <div className="ButtonPrimary_wrapper">
                      <div className="ButtonPrimary_label">
                        <span>
                          Gift voucher
                        </span>
                      </div>
                      <div className="ButtonPrimary_border" aria-hidden="true"></div>
                    </div>
                  </a>
                </li>
                <li className="MenuCta_item">
                  <a className="ButtonPrimary" href="https://aterabathhouseandspa.try.be" target="_blank" rel="noreferrer noopener">
                    <div className="ButtonPrimary_wrapper">
                      <div className="ButtonPrimary_label">
                        <span>
                          Book now
                        </span>
                      </div>
                      <div className="ButtonPrimary_border" aria-hidden="true"></div>
                    </div>
                  </a>
                </li>
              </ul>
            </div>
            <div className="MenuInformation">
              <div className="MenuInformation_wrapper">
                <div className="MenuInformation_block">
                  <address className="MenuInformation_address">
                    <a className="MenuInformation_text" href="https://maps.app.goo.gl/k21mhGiY2JjBhA2c7" target="_blank" rel="noreferrer noopener">
                      89 Oswald Street, Glasgow
                    </a>
                    <a className="MenuInformation_text" href="mailto:contact@atera.spa">
                      contact@atera.spa
                    </a>
                    <a className="MenuInformation_text" href="tel:+441412252222">
                      +44 141 225 2222
                    </a>
                  </address>
                </div>
                <div className="MenuInformation_block">
                  <p className="MenuInformation_text MenuInformation_text-uppercase">
                    Open daily: 7 AM - 9 PM (Mon - Fri) / 8 AM - 8 PM (Sat & Sun)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export function ChromeBottom() {
  return (
    <>
      <footer className="Footer">
        <section className="FooterTop" data-layout-theme="dark">
          <canvas className="FooterTop_canvas" aria-hidden="true"></canvas>
          <div className="FooterTop_wrapper">
            <h2 className="FooterTop_title">
              Begin your journey to renewal
            </h2>
            <a className="ButtonPrimary FooterTop_button" href="https://aterabathhouseandspa.try.be" target="_blank" rel="noreferrer noopener">
              <div className="ButtonPrimary_wrapper">
                <div className="ButtonPrimary_label">
                  <span>
                    Visit now
                  </span>
                </div>
                <div className="ButtonPrimary_border" aria-hidden="true"></div>
              </div>
            </a>
          </div>
        </section>
        <section className="FooterBottom" data-layout-theme="dark">
          <div className="FooterBottom_wrapper">
            <div className="FooterBottom_logo">
              <canvas className="FooterBottom_canvas"></canvas>
            </div>
            <div className="FooterBottom_content">
              <div className="FooterInformation">
                <div className="FooterInformation_block">
                  <address className="FooterInformation_address">
                    <a className="FooterInformation_text" href="https://maps.app.goo.gl/k21mhGiY2JjBhA2c7" target="_blank" rel="noreferrer noopener">
                      89 Oswald Street, Glasgow G1 4PA, United-Kingdom
                    </a>
                    <a className="FooterInformation_text" href="mailto:contact@atera.spa">
                      contact@atera.spa
                    </a>
                    <a className="FooterInformation_text" href="tel:+441412252222">
                      +44 141 225 2222
                    </a>
                  </address>
                  <ul className="FooterSocial">
                    <li className="FooterSocial_item">
                      <a className="FooterSocial_link" href="https://instagram.com/atera.spa" target="_blank" rel="noreferrer noopener">
                        <svg viewBox="0 0 18 18">
                          <use href="#s-icon-instagram" />
                        </svg>
                        <span>
                          Instagram
                        </span>
                      </a>
                    </li>
                    <li className="FooterSocial_item">
                      <a className="FooterSocial_link" href="https://www.linkedin.com/company/atera-spa" target="_blank" rel="noreferrer noopener">
                        <svg viewBox="0 0 24 24">
                          <use href="#s-icon-linkedin" />
                        </svg>
                        <span>
                          LinkedIn
                        </span>
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="FooterInformation_block">
                  <p className="FooterInformation_text FooterInformation_text-uppercase">
                    Opening hours
                  </p>
                  <p className="FooterInformation_text">
                    Monday to Friday: 7 AM - 9 PM
                    <br />
                    Saturday & Sunday: 8 AM - 8 PM
                    <br />
                    Atera Café: 9 AM - 7 PM
                  </p>
                </div>
              </div>
              <ul className="FooterLegal">
                <li className="FooterLegal_item">
                  <a className="FooterLegal_link" href="/faq/">
                    FAQ
                  </a>
                </li>
                <li className="FooterLegal_item">
                  <a className="FooterLegal_link" href="/privacy-policy/">
                    Privacy policy
                  </a>
                </li>
                <li className="FooterLegal_item">
                  <a className="FooterLegal_link" href="/cookies-policy/">
                    Cookies policy
                  </a>
                </li>
                <li className="FooterLegal_item">
                  <a className="FooterLegal_link" href="#cookies">
                    Manage Cookies
                  </a>
                </li>
              </ul>
            </div>
            <p className="FooterBottom_copyright">
              © 2026 Atera All rights reserved. Design by
              <a href="https://aesir-agency.com/" target="_blank" rel="noreferrer noopener">
                Aesir
              </a>
              . Development by
              <a href="https://theoplawinski.com/" target="_blank" rel="noreferrer noopener">
                Theo Plawinski
              </a>
              .
            </p>
          </div>
        </section>
      </footer>
      <div className="CookiesBanner CookiesBanner-loading">
        <div className="CookiesBanner_wrapper">
          <div className="CookiesBanner_message">
            <p>
              By clicking “Accept,” you consent to the use of cookies to enhance your experience on our website. For more information, please see our
              <a href="/privacy-policy/">
                Privacy Policy
              </a>
              and
              <a href="/cookies-policy/">
                Cookie Policy
              </a>
              .
            </p>
          </div>
          <ul className="CookiesBanner_buttons">
            <li>
              <button className="CookiesBanner_button CookiesBanner_button-decline">
                Decline
              </button>
            </li>
            <li>
              <button className="CookiesBanner_button CookiesBanner_button-accept">
                Accept
              </button>
            </li>
          </ul>
        </div>
      </div>
      <div className="Loader">
        <div className="Loader_background Loader_background-primary"></div>
        <div className="Loader_progress">
          <div></div>
        </div>
      </div>
      <div className="Sprite" hidden>
        <svg xmlns="http://www.w3.org/2000/svg">
          <symbol id="s-logo" viewBox="0 0 99 36" fill="none">
            <path d="M13.1769 12.9564C12.1726 11.8457 10.7752 11.2896 8.98186 11.2896C7.40453 11.2896 6.15819 11.73 5.24415 12.6062C4.33012 13.4844 3.87277 14.6754 3.87277 16.1819C3.87277 16.7547 3.97975 17.437 4.19506 18.225L0.161143 18.8165C0.0541602 18.3146 0 17.796 0 17.2579C0 15.7896 0.411883 14.4188 1.23699 13.1456C2.06142 11.8737 3.2175 10.8532 4.70523 10.0812C6.19296 9.31128 7.88662 8.92564 9.78891 8.92564C12.7644 8.92564 15.1307 9.75907 16.8885 11.4259C18.6444 13.0928 19.525 15.3418 19.525 18.1722V34.1384H14.6854V29.0309H14.6312C14.0582 30.8234 13.106 32.265 11.7815 33.3591C10.4549 34.4512 8.84144 34.9979 6.94183 34.9979C5.04222 34.9979 3.37396 34.4158 2.04738 33.2502C0.720796 32.0852 0.0575032 30.5721 0.0575032 28.7067C0.0575032 26.5927 0.737512 24.9967 2.10154 23.922C3.46356 22.8467 5.29229 22.04 7.58774 21.5019L14.6874 19.674V17.7391C14.6874 15.6599 14.1852 14.0666 13.1809 12.9538L13.1789 12.9558L13.1769 12.9564ZM6.07728 30.9116C6.86628 31.6294 7.87058 31.9863 9.09018 31.9863C10.5966 31.9863 11.9045 31.3948 13.0158 30.2132C14.1271 29.0315 14.6834 27.346 14.6834 25.1605V21.7198L9.46729 23.1173C7.99628 23.5123 6.86628 24.0671 6.07996 24.7842C5.29096 25.5013 4.8978 26.558 4.8978 27.9568C4.8978 29.212 5.29096 30.1971 6.07996 30.9143L6.07795 30.9123L6.07728 30.9116Z" fill="currentColor" />
            <path d="M27.5406 32.9809C26.1425 31.6362 25.4418 29.9433 25.4418 27.8995V11.8264L20.6543 11.9333V9.72914L25.4418 9.83607V2.58049L30.0133 0H30.2827V9.83808L38.3512 9.67701V11.936L30.2827 11.8291V28.1715C30.2827 29.4267 30.6766 30.4399 31.4649 31.2092C32.2539 31.9811 33.2034 32.3647 34.3146 32.3647C35.0675 32.3647 35.6934 32.213 36.1975 31.9076C36.6997 31.6042 37.0387 31.2185 37.2185 30.752L38.4027 31.3963C37.9721 32.4002 37.2727 33.2503 36.3059 33.9494C35.337 34.6478 34.1361 34.998 32.7025 34.998C30.6585 34.998 28.9381 34.3257 27.5386 32.983V32.9809H27.5406Z" fill="currentColor" />
            <path d="M43.9496 33.305C42.0854 32.1754 40.6144 30.6436 39.5392 28.7087C38.464 26.7739 37.9258 24.6051 37.9258 22.2044C37.9258 19.8037 38.4808 17.6442 39.5934 15.6191C40.7047 13.5947 42.2205 11.9726 44.1388 10.7536C46.0558 9.53651 48.1801 8.92564 50.5109 8.92564C52.8418 8.92564 54.7067 9.41822 56.3194 10.4034C57.9329 11.3905 59.1618 12.6978 60.003 14.3272C60.8441 15.9587 61.2848 17.7418 61.3202 19.676H42.28V20.1071C42.28 22.4015 42.728 24.3732 43.6253 26.0213C44.5213 27.6695 45.7054 28.9166 47.1764 29.7574C48.6454 30.6002 50.2415 31.0219 51.9632 31.0219C54.0434 31.0219 55.7558 30.4224 57.0991 29.22C58.4444 28.019 59.3664 26.5774 59.8679 24.8918L61.0521 25.4292C60.8007 27.0773 60.2183 28.6279 59.3036 30.0795C58.3896 31.5312 57.1599 32.7148 55.62 33.6291C54.0781 34.5427 52.2849 34.9999 50.2408 34.9999C47.9099 34.9999 45.8111 34.4358 43.9489 33.307V33.305H43.9496ZM56.8035 17.6349C56.5167 15.8798 55.7732 14.4007 54.5716 13.1997C53.3701 11.9994 51.7834 11.3979 49.8122 11.3979C47.9835 11.3979 46.4149 11.9539 45.1057 13.0647C43.7958 14.1755 42.9453 15.7 42.5514 17.6342H56.8042H56.8029L56.8035 17.6349Z" fill="currentColor" />
            <path d="M64.532 10.3212L69.1576 9.46166H69.3188V14.8385H69.4258C69.8189 12.9752 70.636 11.5235 71.8723 10.4842C73.1093 9.44495 74.5348 8.92564 76.1483 8.92564C76.7928 8.92564 77.4749 9.01587 78.1923 9.19566L77.4936 13.4958C76.7755 13.1021 75.8969 12.9036 74.8571 12.9036C73.9973 12.9036 73.1354 13.1449 72.2755 13.6301C71.4156 14.1154 70.7075 14.8492 70.1506 15.8344C69.5943 16.8215 69.3168 18.0125 69.3168 19.41V34.1397H64.5293V10.3205H64.5313L64.532 10.3212Z" fill="currentColor" />
            <path d="M92.1815 12.9564C91.1772 11.8457 89.7791 11.2896 87.9864 11.2896C86.4091 11.2896 85.1628 11.73 84.2481 12.6062C83.334 13.4844 82.8767 14.6754 82.8767 16.1819C82.8767 16.7547 82.9837 17.437 83.199 18.225L79.165 18.8165C79.0581 18.3146 79.0039 17.796 79.0039 17.2579C79.0039 15.7896 79.4158 14.4188 80.2402 13.1456C81.0647 11.8737 82.2207 10.8532 83.7085 10.0812C85.1962 9.31128 86.8899 8.92564 88.7921 8.92564C91.7676 8.92564 94.1339 9.75907 95.8918 11.4259C97.6476 13.0928 98.5282 15.3418 98.5282 18.1722V34.1384H93.6886V29.0309H93.6344C93.0607 30.8234 92.1093 32.265 90.7847 33.3591C89.4581 34.4512 87.8447 34.9979 85.9451 34.9979C84.0455 34.9979 82.3779 34.4158 81.0513 33.2502C79.7247 32.0852 79.0614 30.5721 79.0614 28.7067C79.0614 26.5927 79.7414 24.9967 81.1054 23.922C82.4675 22.8467 84.2962 22.04 86.5916 21.5019L93.6913 19.674V17.7391C93.6913 15.6599 93.1891 14.0666 92.1848 12.9538L92.1828 12.9558L92.1815 12.9564ZM85.0818 30.9116C85.8708 31.6294 86.8751 31.9863 88.0948 31.9863C89.6012 31.9863 90.9091 31.3948 92.0203 30.2132C93.1316 29.0315 93.6879 27.346 93.6879 25.1605V21.7198L88.4719 23.1173C87.0015 23.5123 85.8715 24.0671 85.0845 24.7842C84.2955 25.5013 83.9024 26.558 83.9024 27.9568C83.9024 29.212 84.2962 30.1971 85.0845 30.9143L85.0825 30.9123L85.0818 30.9116Z" fill="currentColor" />
          </symbol>
          <symbol id="s-icon-instagram" viewBox="0 0 18 18" fill="none">
            <path d="M15 0H3C2.20435 0 1.44129 0.316071 0.87868 0.87868C0.316071 1.44129 0 2.20435 0 3L0 15C0 15.7957 0.316071 16.5587 0.87868 17.1213C1.44129 17.6839 2.20435 18 3 18H15C15.7956 18 16.5587 17.6839 17.1213 17.1213C17.6839 16.5587 18 15.7957 18 15V3C18 2.20435 17.6839 1.44129 17.1213 0.87868C16.5587 0.316071 15.7956 0 15 0ZM16.5 15C16.5 15.3978 16.342 15.7794 16.0607 16.0607C15.7794 16.342 15.3978 16.5 15 16.5H3C2.60218 16.5 2.22064 16.342 1.93934 16.0607C1.65804 15.7794 1.5 15.3978 1.5 15V3C1.5 2.60218 1.65804 2.22064 1.93934 1.93934C2.22064 1.65804 2.60218 1.5 3 1.5H15C15.3978 1.5 15.7794 1.65804 16.0607 1.93934C16.342 2.22064 16.5 2.60218 16.5 3V15Z" fill="currentColor" />
            <path d="M8.99985 4.4209C8.09422 4.4209 7.20892 4.68945 6.45592 5.19259C5.70292 5.69573 5.11602 6.41086 4.76945 7.24756C4.42288 8.08425 4.3322 9.00492 4.50888 9.89315C4.68556 10.7814 5.12167 11.5973 5.76204 12.2376C6.40242 12.878 7.21831 13.3141 8.10654 13.4908C8.99477 13.6675 9.91544 13.5768 10.7521 13.2302C11.5888 12.8837 12.304 12.2968 12.8071 11.5438C13.3102 10.7908 13.5788 9.90547 13.5788 8.99984C13.5788 7.78543 13.0964 6.62076 12.2377 5.76204C11.3789 4.90332 10.2143 4.4209 8.99985 4.4209ZM8.99985 12.0525C8.39609 12.0525 7.8059 11.8734 7.3039 11.538C6.80189 11.2026 6.41063 10.7258 6.17958 10.168C5.94854 9.61024 5.88808 8.99646 6.00587 8.40431C6.12366 7.81215 6.41439 7.26823 6.84131 6.84131C7.26823 6.41439 7.81216 6.12366 8.40431 6.00587C8.99646 5.88808 9.61024 5.94853 10.168 6.17958C10.7258 6.41063 11.2026 6.80189 11.538 7.30389C11.8734 7.8059 12.0525 8.39609 12.0525 8.99984C12.0525 9.80945 11.7309 10.5859 11.1584 11.1584C10.5859 11.7309 9.80945 12.0525 8.99985 12.0525Z" fill="currentColor" />
            <path d="M13.895 5.36824C14.5926 5.36824 15.1582 4.8734 15.1582 4.26298C15.1582 3.65256 14.5926 3.15771 13.895 3.15771C13.1974 3.15771 12.6318 3.65256 12.6318 4.26298C12.6318 4.8734 13.1974 5.36824 13.895 5.36824Z" fill="currentColor" />
          </symbol>
          <symbol id="s-icon-linkedin" viewBox="0 0 24 24" fill="none">
            <path d="M6.94048 4.99993C6.94011 5.81424 6.44608 6.54702 5.69134 6.85273C4.9366 7.15845 4.07187 6.97605 3.5049 6.39155C2.93793 5.80704 2.78195 4.93715 3.1105 4.19207C3.43906 3.44699 4.18654 2.9755 5.00048 2.99993C6.08155 3.03238 6.94097 3.91837 6.94048 4.99993ZM7.00048 8.47993H3.00048V20.9999H7.00048V8.47993ZM13.3205 8.47993H9.34048V20.9999H13.2805V14.4299C13.2805 10.7699 18.0505 10.4299 18.0505 14.4299V20.9999H22.0005V13.0699C22.0005 6.89993 14.9405 7.12993 13.2805 10.1599L13.3205 8.47993Z" fill="currentColor" />
          </symbol>
        </svg>
      </div>
    </>
  );
}
