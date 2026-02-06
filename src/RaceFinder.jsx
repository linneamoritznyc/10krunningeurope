import { useState, useEffect, useRef } from "react";

function useBreakpoint() {
  const [width, setWidth] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1024
  );

  useEffect(() => {
    let raf;
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setWidth(window.innerWidth));
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return {
    isMobile: width < 480,
    isTablet: width >= 480 && width < 768,
    isDesktop: width >= 768,
    width,
  };
}

const RACES = [
  // FEBRUARY
  { id: "1", month: 2, name: "Seville 10K", city: "Seville", country: "Spain", date: "2026-02-15", fee: "€25", url: "https://www.zurichmaratonsevilla.es/en/", tags: ["flat", "city"] },
  { id: "2", month: 2, name: "Malta Marathon 10K", city: "Valletta", country: "Malta", date: "2026-02-22", fee: "€30", url: "https://www.maltamarathon.com/", tags: ["coastal", "scenic"] },
  { id: "3", month: 2, name: "Split 10K", city: "Split", country: "Croatia", date: "2026-02-15", fee: "€20", url: "https://splithalf.com/en/", tags: ["coastal", "historic"] },

  // MARCH
  { id: "4", month: 3, name: "Málaga 10K", city: "Málaga", country: "Spain", date: "2026-03-15", fee: "€40–50", url: "https://www.ahotu.com/calendar/running/10-km/europe", tags: ["city", "warm"] },
  { id: "5", month: 3, name: "Rome 10K (Acea Run)", city: "Rome", country: "Italy", date: "2026-03-22", fee: "€25–35", url: "https://www.maratonadiroma.it/en/", tags: ["iconic", "city"] },
  { id: "6", month: 3, name: "Limassol 10K", city: "Limassol", country: "Cyprus", date: "2026-03-22", fee: "€20", url: "https://www.limassolmarathon.com/", tags: ["coastal", "warm"] },
  { id: "7", month: 3, name: "Barcelona 10K", city: "Barcelona", country: "Spain", date: "2026-03-15", fee: "€30", url: "https://www.zurichmaratobarcelona.es/en/", tags: ["city", "iconic"] },

  // APRIL
  { id: "8", month: 4, name: "Paris 10K", city: "Paris", country: "France", date: "2026-04-12", fee: "€30–45", url: "https://www.schneiderelectricparismarathon.com/en/", tags: ["iconic", "city"] },
  { id: "9", month: 4, name: "Vienna City 10K", city: "Vienna", country: "Austria", date: "2026-04-19", fee: "€35", url: "https://www.vienna-marathon.com/", tags: ["flat", "city"] },
  { id: "10", month: 4, name: "Rotterdam 10K", city: "Rotterdam", country: "Netherlands", date: "2026-04-12", fee: "€25", url: "https://www.nnmarathonrotterdam.nl/en/", tags: ["flat", "fast"] },
  { id: "11", month: 4, name: "Hamburg 10K", city: "Hamburg", country: "Germany", date: "2026-04-26", fee: "€30", url: "https://www.haspamarathonhamburg.de/en/", tags: ["city", "flat"] },

  // MAY
  { id: "12", month: 5, name: "Leiden 10K", city: "Leiden", country: "Netherlands", date: "2026-05-10", fee: "€17", url: "https://www.leidenmarathon.nl/en/", tags: ["charming", "flat"] },
  { id: "13", month: 5, name: "Copenhagen 10K", city: "Copenhagen", country: "Denmark", date: "2026-05-10", fee: "€40", url: "https://copenhagenmarathon.dk/en/", tags: ["nordic", "city"] },
  { id: "14", month: 5, name: "Helsinki City Run 10K", city: "Helsinki", country: "Finland", date: "2026-05-16", fee: "€35", url: "https://www.helsinkicityrun.fi/en/", tags: ["nordic", "coastal"] },
  { id: "15", month: 5, name: "Vilnius 10K", city: "Vilnius", country: "Lithuania", date: "2026-05-23", fee: "€12", url: "https://www.ahotu.com/calendar/running/10-km/europe", tags: ["cheap", "city"] },
  { id: "16", month: 5, name: "UNICEF 10K Paris", city: "Paris", country: "France", date: "2026-05-10", fee: "€25", url: "https://www.finishers.com/en/activities/road-running/10k", tags: ["charity", "park"] },
  { id: "17", month: 5, name: "Riga 10K", city: "Riga", country: "Latvia", date: "2026-05-17", fee: "€20", url: "https://www.lattelecommarathon.com/en/", tags: ["city", "flat"] },
  { id: "18", month: 5, name: "Stockholm Marathon 10K", city: "Stockholm", country: "Sweden", date: "2026-05-30", fee: "~500 SEK", url: "https://www.stockholmmarathon.se/en/", tags: ["nordic", "home"] },

  // JUNE
  { id: "19", month: 6, name: "Midnight Sun Run 10K", city: "Tromsø", country: "Norway", date: "2026-06-20", fee: "€50", url: "https://www.msm.no/en/", tags: ["midnight sun", "epic"] },
  { id: "20", month: 6, name: "Prague 10K", city: "Prague", country: "Czech Republic", date: "2026-06-07", fee: "€30", url: "https://www.runczech.com/en/", tags: ["city", "scenic"] },

  // JULY
  { id: "21", month: 7, name: "Jølster 10K", city: "Jølster", country: "Norway", date: "2026-07-04", fee: "~300 NOK", url: "https://www.finishers.com/en/destinations/europe/norway", tags: ["nature", "fjord"] },

  // AUGUST
  { id: "22", month: 8, name: "Midnattsloppet Stockholm", city: "Stockholm", country: "Sweden", date: "2026-08-15", fee: "499–799 SEK", url: "https://midnattsloppet.com/en/midnattsloppet-stockholm-10-km/", tags: ["night race", "iconic", "35K runners"] },
  { id: "23", month: 8, name: "Midnattsloppet Göteborg", city: "Göteborg", country: "Sweden", date: "2026-08-22", fee: "~499 SEK", url: "https://midnattsloppet.com/en/midnattsloppet-goteborg/", tags: ["night race", "party"] },
  { id: "24", month: 8, name: "York 10K", city: "York", country: "United Kingdom", date: "2026-08-02", fee: "£25", url: "https://www.runforall.com/events/10k/york-10k/", tags: ["historic", "city"] },
  { id: "25", month: 8, name: "Tallinn 10K", city: "Tallinn", country: "Estonia", date: "2026-08-15", fee: "€20", url: "https://www.ahotu.com/calendar/running/10-km/august/europe", tags: ["baltic", "medieval"] },
  { id: "26", month: 8, name: "Fjällnora Trail 10K", city: "Uppsala", country: "Sweden", date: "2026-08-15", fee: "~100 SEK", url: "https://www.ahotu.com/calendar/running/10-km/europe", tags: ["trail", "nature"] },
  { id: "27", month: 8, name: "Midnattsloppet Malmö", city: "Malmö", country: "Sweden", date: "2026-08-29", fee: "~499 SEK", url: "https://midnattsloppet.com/en/midnattsloppet-malmo/", tags: ["night race", "party"] },

  // SEPTEMBER
  { id: "28", month: 9, name: "Berlin 10K", city: "Berlin", country: "Germany", date: "2026-09-27", fee: "€35", url: "https://www.bmw-berlin-marathon.com/en/", tags: ["world major", "flat"] },
  { id: "29", month: 9, name: "Oslo 10K", city: "Oslo", country: "Norway", date: "2026-09-12", fee: "~400 NOK", url: "https://www.oslomaraton.no/en/", tags: ["nordic", "city"] },
  { id: "30", month: 9, name: "Budapest 10K", city: "Budapest", country: "Hungary", date: "2026-09-13", fee: "€25", url: "https://www.futabudapesten.hu/en/", tags: ["scenic", "danube"] },

  // OCTOBER
  { id: "31", month: 10, name: "San Sebastián 10K", city: "San Sebastián", country: "Spain", date: "2026-10-04", fee: "€35", url: "https://www.ahotu.com/calendar/running/10-km/europe", tags: ["coastal", "basque"] },
  { id: "32", month: 10, name: "Amsterdam 10K", city: "Amsterdam", country: "Netherlands", date: "2026-10-18", fee: "€30", url: "https://www.tcsamsterdammarathon.nl/en/", tags: ["flat", "canals"] },
  { id: "33", month: 10, name: "Venice 10K", city: "Venice", country: "Italy", date: "2026-10-25", fee: "€35", url: "https://www.venicemarathon.it/en/", tags: ["iconic", "unique"] },
  { id: "34", month: 10, name: "Lisbon 10K", city: "Lisbon", country: "Portugal", date: "2026-10-11", fee: "€20", url: "https://www.maratonadelisboa.com/", tags: ["hilly", "scenic"] },

  // NOVEMBER
  { id: "35", month: 11, name: "Athens 10K", city: "Athens", country: "Greece", date: "2026-11-08", fee: "€30", url: "https://www.athensauthenticmarathon.gr/", tags: ["historic", "iconic"] },
  { id: "36", month: 11, name: "Istanbul 10K", city: "Istanbul", country: "Turkey", date: "2026-11-01", fee: "€25", url: "https://www.istanbulmarathon.org/en/", tags: ["cross-continental", "epic"] },
  { id: "37", month: 11, name: "Florence 10K", city: "Florence", country: "Italy", date: "2026-11-29", fee: "€25", url: "https://www.firenzemarathon.it/en/", tags: ["art city", "scenic"] },

  // DECEMBER
  { id: "38", month: 12, name: "Ayia Napa 10K", city: "Ayia Napa", country: "Cyprus", date: "2026-12-20", fee: "€20", url: "https://www.ahotu.com/calendar/running/10-km/europe", tags: ["warm", "winter escape"] },
];

const MONTHS = [
  "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
  "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"
];

const MONTH_FULL = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const FLAG = {
  "Spain": "🇪🇸", "Malta": "🇲🇹", "Croatia": "🇭🇷", "Italy": "🇮🇹",
  "Cyprus": "🇨🇾", "France": "🇫🇷", "Austria": "🇦🇹", "Netherlands": "🇳🇱",
  "Germany": "🇩🇪", "Denmark": "🇩🇰", "Finland": "🇫🇮", "Lithuania": "🇱🇹",
  "Latvia": "🇱🇻", "Sweden": "🇸🇪", "Norway": "🇳🇴", "Czech Republic": "🇨🇿",
  "United Kingdom": "🇬🇧", "Estonia": "🇪🇪", "Hungary": "🇭🇺",
  "Portugal": "🇵🇹", "Greece": "🇬🇷", "Turkey": "🇹🇷",
};

function formatDate(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  const day = d.getDate();
  const weekday = d.toLocaleDateString("en-US", { weekday: "short" });
  const month = d.toLocaleDateString("en-US", { month: "short" });
  return `${weekday}, ${month} ${day}`;
}

function isPast(dateStr) {
  const now = new Date();
  const race = new Date(dateStr + "T23:59:59");
  return race < now;
}

function getCurrentMonth() {
  return new Date().getMonth() + 1;
}

export default function RaceFinder() {
  const { isMobile, isTablet, isDesktop } = useBreakpoint();
  const [starred, setStarred] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("starred-races") || "[]");
    } catch { return []; }
  });
  const [showStarredOnly, setShowStarredOnly] = useState(false);
  const [activeMonth, setActiveMonth] = useState(getCurrentMonth());
  const sectionRefs = useRef({});
  const px = isMobile ? 16 : isTablet ? 20 : 24;

  useEffect(() => {
    try {
      localStorage.setItem("starred-races", JSON.stringify(starred));
    } catch { /* noop */ }
  }, [starred]);

  const toggleStar = (id) => {
    setStarred(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const scrollToMonth = (month) => {
    setActiveMonth(month);
    const el = sectionRefs.current[month];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const month = parseInt(entry.target.dataset.month);
            setActiveMonth(month);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-80px 0px 0px 0px" }
    );

    Object.values(sectionRefs.current).forEach(el => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [showStarredOnly]);

  const filteredRaces = showStarredOnly
    ? RACES.filter(r => starred.includes(r.id))
    : RACES;

  const racesByMonth = {};
  for (let m = 1; m <= 12; m++) racesByMonth[m] = [];
  filteredRaces.forEach(r => racesByMonth[r.month].push(r));

  const currentMonth = getCurrentMonth();
  const starCount = starred.length;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#FAFAFA",
      fontFamily: "'Söhne', 'Helvetica Neue', Helvetica, Arial, sans-serif",
      color: "#111",
    }}>
      {/* Header */}
      <div style={{
        padding: `${isMobile ? 28 : 40}px ${px}px 20px`,
        maxWidth: 720,
        margin: "0 auto",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <h1 style={{
              fontSize: isMobile ? 26 : 32,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              margin: 0,
              lineHeight: 1.1,
            }}>
              10K RACES
            </h1>
            <p style={{
              fontSize: isMobile ? 12 : 14,
              color: "#888",
              margin: "6px 0 0",
              letterSpacing: "0.02em",
            }}>
              Europe · 2026 · {RACES.length} races tracked
            </p>
          </div>
          <button
            onClick={() => setShowStarredOnly(!showStarredOnly)}
            style={{
              background: showStarredOnly ? "#111" : "transparent",
              color: showStarredOnly ? "#fff" : "#111",
              border: "1.5px solid #111",
              borderRadius: 20,
              padding: isMobile ? "8px 14px" : "6px 14px",
              fontSize: 13,
              fontWeight: 500,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 5,
              transition: "all 0.2s",
            }}
          >
            ★ {starCount}
          </button>
        </div>
      </div>

      {/* Month nav - sticky */}
      <div style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: "rgba(250,250,250,0.92)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid #E5E5E5",
      }}>
        <div style={{
          maxWidth: 720,
          margin: "0 auto",
          padding: `0 ${px}px`,
          overflowX: "auto",
          WebkitOverflowScrolling: "touch",
          scrollbarWidth: "none",
        }}>
          <div style={{
            display: "flex",
            gap: isMobile ? 2 : 4,
            padding: "10px 0",
            ...(isMobile ? { justifyContent: "space-between", width: "100%" } : {}),
          }}>
            {MONTHS.map((label, i) => {
              const month = i + 1;
              const hasRaces = racesByMonth[month]?.length > 0;
              const isActive = activeMonth === month;
              const isPastMonth = month < currentMonth;

              return (
                <button
                  key={month}
                  onClick={() => hasRaces && scrollToMonth(month)}
                  style={{
                    padding: isMobile ? "8px 6px" : isTablet ? "8px 10px" : "6px 12px",
                    fontSize: isMobile ? 11 : 12,
                    fontWeight: isActive ? 700 : 500,
                    letterSpacing: "0.06em",
                    background: isActive ? "#111" : "transparent",
                    color: isActive ? "#fff" : isPastMonth ? "#CCC" : hasRaces ? "#555" : "#CCC",
                    border: "none",
                    borderRadius: 16,
                    cursor: hasRaces ? "pointer" : "default",
                    whiteSpace: "nowrap",
                    transition: "all 0.2s",
                    flexShrink: isMobile ? 0 : 0,
                    flex: isMobile ? "1 1 0" : "none",
                    position: "relative",
                    minWidth: 0,
                  }}
                >
                  {label}
                  {hasRaces && !isActive && (
                    <span style={{
                      position: "absolute",
                      bottom: 2,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: 3,
                      height: 3,
                      borderRadius: "50%",
                      background: isPastMonth ? "#CCC" : "#111",
                    }} />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Race sections */}
      <div style={{ maxWidth: 720, margin: "0 auto", padding: `16px ${px}px 80px` }}>
        {Array.from({ length: 12 }, (_, i) => i + 1).map(month => {
          const races = racesByMonth[month];
          if (races.length === 0 && showStarredOnly) return null;

          return (
            <div
              key={month}
              ref={el => { sectionRefs.current[month] = el; }}
              data-month={month}
              style={{ marginBottom: 40, scrollMarginTop: 60 }}
            >
              {/* Month header */}
              <div style={{
                display: "flex",
                alignItems: "baseline",
                gap: isMobile ? 8 : 10,
                marginBottom: isMobile ? 12 : 16,
                borderBottom: "2px solid #111",
                paddingBottom: 8,
                opacity: month < currentMonth ? 0.4 : 1,
              }}>
                <span style={{
                  fontSize: isMobile ? 32 : 42,
                  fontWeight: 800,
                  letterSpacing: "-0.04em",
                  lineHeight: 1,
                  fontVariantNumeric: "tabular-nums",
                }}>
                  {String(month).padStart(2, "0")}
                </span>
                <span style={{
                  fontSize: isMobile ? 14 : 16,
                  fontWeight: 500,
                  color: "#666",
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                }}>
                  {MONTH_FULL[month - 1]}
                </span>
                <span style={{
                  fontSize: isMobile ? 11 : 12,
                  color: "#AAA",
                  marginLeft: "auto",
                }}>
                  {races.length} {races.length === 1 ? "race" : "races"}
                </span>
              </div>

              {/* Race cards */}
              {races.length === 0 ? (
                <p style={{ color: "#CCC", fontSize: 14, fontStyle: "italic", padding: "8px 0" }}>
                  No races this month
                </p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {races.map(race => {
                    const isStarred = starred.includes(race.id);
                    const past = isPast(race.date);

                    return (
                      <div
                        key={race.id}
                        style={{
                          display: "flex",
                          alignItems: "stretch",
                          background: "#fff",
                          borderRadius: 10,
                          border: isStarred ? "1.5px solid #111" : "1px solid #E8E8E8",
                          overflow: "hidden",
                          opacity: past ? 0.45 : 1,
                          transition: "all 0.2s",
                        }}
                      >
                        {/* Star button */}
                        <button
                          onClick={() => toggleStar(race.id)}
                          style={{
                            width: isMobile ? 40 : 44,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            background: isStarred ? "#111" : "transparent",
                            color: isStarred ? "#fff" : "#DDD",
                            border: "none",
                            borderRight: "1px solid #E8E8E8",
                            cursor: "pointer",
                            fontSize: isMobile ? 18 : 16,
                            flexShrink: 0,
                            transition: "all 0.15s",
                          }}
                        >
                          ★
                        </button>

                        {/* Race info */}
                        <div style={{
                          flex: 1,
                          padding: isMobile ? "12px 12px" : "14px 16px",
                          display: "flex",
                          flexDirection: isMobile ? "column" : "row",
                          justifyContent: isMobile ? "flex-start" : "space-between",
                          alignItems: isMobile ? "stretch" : "center",
                          gap: isMobile ? 10 : 12,
                          minWidth: 0,
                        }}>
                          <div style={{ minWidth: 0 }}>
                            <div style={{
                              fontSize: isMobile ? 14 : 15,
                              fontWeight: 600,
                              letterSpacing: "-0.01em",
                              ...(isMobile
                                ? { wordBreak: "break-word" }
                                : { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }
                              ),
                            }}>
                              {race.name}
                            </div>
                            <div style={{
                              fontSize: isMobile ? 12 : 13,
                              color: "#888",
                              marginTop: 3,
                              display: "flex",
                              flexWrap: "wrap",
                              alignItems: "center",
                              gap: isMobile ? 4 : 6,
                            }}>
                              <span>{FLAG[race.country] || ""}</span>
                              <span>{race.city}, {race.country}</span>
                              <span style={{ color: "#DDD" }}>·</span>
                              <span>{formatDate(race.date)}</span>
                            </div>
                            {/* Tags */}
                            <div style={{
                              display: "flex",
                              gap: 4,
                              marginTop: 6,
                              flexWrap: "wrap",
                            }}>
                              {race.tags.slice(0, 3).map(tag => (
                                <span
                                  key={tag}
                                  style={{
                                    fontSize: isMobile ? 9 : 10,
                                    letterSpacing: "0.04em",
                                    textTransform: "uppercase",
                                    background: "#F3F3F3",
                                    color: "#888",
                                    padding: "2px 7px",
                                    borderRadius: 10,
                                    fontWeight: 500,
                                  }}
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Price + link */}
                          <div style={{
                            ...(isMobile
                              ? {
                                  display: "flex",
                                  flexDirection: "row",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                  borderTop: "1px solid #F0F0F0",
                                  paddingTop: 10,
                                }
                              : {
                                  textAlign: "right",
                                  flexShrink: 0,
                                  display: "flex",
                                  flexDirection: "column",
                                  alignItems: "flex-end",
                                  gap: 6,
                                }
                            ),
                          }}>
                            <span style={{
                              fontSize: isMobile ? 15 : 14,
                              fontWeight: 700,
                              fontVariantNumeric: "tabular-nums",
                              letterSpacing: "-0.01em",
                            }}>
                              {race.fee}
                            </span>
                            <a
                              href={race.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                fontSize: isMobile ? 12 : 11,
                                fontWeight: 600,
                                color: "#111",
                                textDecoration: "none",
                                border: "1px solid #DDD",
                                borderRadius: 14,
                                padding: isMobile ? "6px 14px" : "3px 10px",
                                letterSpacing: "0.02em",
                                transition: "all 0.15s",
                              }}
                              onMouseEnter={e => {
                                e.target.style.background = "#111";
                                e.target.style.color = "#fff";
                                e.target.style.borderColor = "#111";
                              }}
                              onMouseLeave={e => {
                                e.target.style.background = "transparent";
                                e.target.style.color = "#111";
                                e.target.style.borderColor = "#DDD";
                              }}
                            >
                              REGISTER →
                            </a>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {/* Footer */}
        <div style={{
          textAlign: "center",
          padding: "32px 0 16px",
          borderTop: "1px solid #E8E8E8",
          color: "#BBB",
          fontSize: 12,
        }}>
          <p style={{ margin: "0 0 4px" }}>
            Data sourced from Ahotu, Finishers, TimeOutdoors & race websites
          </p>
          <p style={{ margin: 0 }}>
            Dates and fees may change — always verify on official race sites
          </p>
        </div>
      </div>
    </div>
  );
}
