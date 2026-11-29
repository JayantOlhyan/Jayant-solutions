/**
 * First-visit intro: the J mark builds itself, then two curtains lift.
 * Pure CSS animation (see .studio-pre in globals.css), so it can never block
 * the page if JavaScript fails. The inline script skips it on repeat visits
 * in the same session.
 *
 * Sequence: frame draws (0–.75s) → J rises inside the frame (.35s) →
 * flame bubble pops from its tail (.85s) → wordmark (1s) → paper curtain
 * lifts at 1.8s with a flame curtain trailing just behind.
 */
export default function Preloader() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html:
            "try{if(sessionStorage.getItem('js-intro')){document.documentElement.classList.add('no-intro')}else{sessionStorage.setItem('js-intro','1')}}catch(e){document.documentElement.classList.add('no-intro')}",
        }}
      />
      <div className="studio-pre" aria-hidden="true">
        <div className="pre-flame" />
        <div className="pre-panel">
          <div className="pre-stack">
            <svg className="pre-mark" viewBox="120 110 1010 1010" fill="none">
              <defs>
                <clipPath id="pre-inner">
                  <rect x="197" y="186" width="856" height="864" rx="122" />
                </clipPath>
              </defs>
              <rect
                className="pre-frame"
                x="170"
                y="158"
                width="910"
                height="920"
                rx="150"
                stroke="currentColor"
                strokeWidth="55"
                pathLength={1}
              />
              <g clipPath="url(#pre-inner)">
                <path
                  className="pre-j"
                  fill="currentColor"
                  d="M613 304Q613 298 619 298L837 298Q843 298 843 304L843 740C843 870 750 970 630 970C560 970 495 935 455 872L545 800C570 835 595 842 625 842C680 842 713 800 713 740L713 432Q713 425 706 425L619 425Q613 425 613 419Z"
                />
              </g>
              <path
                className="pre-bubble"
                fill="#F37021"
                d="M354 642Q354 636 360 636L533 636Q539 636 539 642L539 770C505 785 470 808 440 833L402 778L360 778Q354 778 354 772Z"
              />
            </svg>
            <div className="pre-word">
              <span>JAYANT SYSTEMS</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
