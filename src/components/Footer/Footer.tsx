import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import calendar from "../../assets/icons/calendar.svg";
import logoFooter from "../../assets/images/logoFooter.png";
import mail from "../../assets/icons/mail.svg";

function Footer() {
  const { t, i18n } = useTranslation();

  const isPersian = i18n.language.startsWith("fa");
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 60_000);

    return () => clearInterval(interval);
  }, []);

  const time = new Intl.DateTimeFormat(isPersian ? "fa-IR" : "en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(now);

  const dateParts = new Intl.DateTimeFormat(isPersian ? "fa-IR" : "en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    calendar: isPersian ? "persian" : "gregory",
    numberingSystem: isPersian ? "arabext" : "latn",
  }).formatToParts(now);

  const getPart = (type: string) =>
    dateParts.find((part) => part.type === type)?.value ?? "";

  const date = [
    getPart("weekday"),
    getPart("day"),
    getPart("month"),
    getPart("year"),
  ].join(" ");

  return (
    <Box
      component="footer"
      sx={(theme) => ({
        width: "100%",
        minHeight: "106px",
        background: theme.palette.footer.background,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        py: { xs: "20px", md: "16px" },
      })}
    >
      <Box
        sx={{
          width: "calc(100% - 48px)",
          maxWidth: "1392px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "24px",

          "@media (max-width: 1000px)": {
            flexDirection: "column",
            justifyContent: "center",
            gap: "16px",
          },

          "@media (max-width: 600px)": {
            width: "calc(100% - 32px)",
            gap: "18px",
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            width: "531px",
            maxWidth: "531px",
            flex: "1 1 531px",
            minWidth: 0,

            "@media (max-width: 1000px)": {
              width: "100%",
              flex: "0 1 auto",
              justifyContent: "center",
            },
            "@media (min-width: 601px) and (max-width: 1000px)": {
              justifyContent: "center",
              textAlign: "center",
              gap: "0",
              width: "450px",
            },
            "@media (max-width: 600px)": {
              flexDirection: "column",
              gap: "8px",
              textAlign: "center",
            },
          }}
        >
          <Box
            component="img"
            src={logoFooter}
            alt="Nadin Sadr Aria"
            sx={{
              width: "50px",
              height: "50px",
              objectFit: "contain",
              flexShrink: 0,

              "@media (max-width: 600px)": {
                width: "44px",
                height: "44px",
              },
            }}
          />

          <Typography
            sx={{
              flex: "1 1 auto",
              minWidth: 0,

              fontWeight: 400,
              fontSize: "12px",
              lineHeight: "24px",
              color: "text.primary",
              textAlign: "left",
              "@media (min-width: 601px) and (max-width: 1000px)": {
                textAlign: "center",
              },
              "@media (max-width: 600px)": {
                width: "100%",
                fontSize: "12px",
                lineHeight: "20px",
                textAlign: "center",
              },
            }}
          >
            {t("footer.copyright")}
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: "40px",
            flex: "0 1 auto",
            minWidth: 0,

            "@media (max-width: 1000px)": {
              width: "100%",
              justifyContent: "center",
              gap: "24px",
            },

            "@media (max-width: 600px)": {
              flexDirection: "column",
              gap: "8px",
            },
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              minWidth: 0,
            }}
          >
            <Box
              component="img"
              src={mail}
              alt="Email"
              sx={{
                width: "17px",
                height: "19px",
                objectFit: "contain",
                flexShrink: 0,
                filter: (theme) =>
                  theme.palette.mode === "dark"
                    ? "brightness(0) invert(1)"
                    : "none",
              }}
            />

            <Typography
              sx={{
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "24px",
                color: "text.primary",
                whiteSpace: "nowrap",
                "@media (min-width: 1000px) and (max-width: 1100px)": {
                  fontSize: "15px",
                },
              }}
            >
              {t("footer.contact")}
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              minWidth: 0,
            }}
          >
            <Box
              component="img"
              src={calendar}
              alt="Calendar"
              sx={{
                width: "17px",
                height: "19px",
                objectFit: "contain",
                flexShrink: 0,
                filter: (theme) =>
                  theme.palette.mode === "dark"
                    ? "brightness(0) invert(1)"
                    : "none",
              }}
            />

            <Typography
              dir="rtl"
              sx={{
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "24px",
                color: "text.primary",
                textAlign: "center",
                "@media (min-width: 1000px) and (max-width: 1100px)": {
                  fontSize: "15px",
                },
                "@media (max-width: 600px)": {
                  fontSize: "12px",
                  lineHeight: "20px",
                  whiteSpace: "normal",
                },
              }}
            >
              {time} {date}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default Footer;
