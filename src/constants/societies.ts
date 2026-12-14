import aacimh from "@/assets/societies/aacimh.png";
import abramus from "@/assets/societies/abramus.png";
import acam from "@/assets/societies/acam.png";
import acdam from "@/assets/societies/acdam.png";
import acum from "@/assets/societies/acum.png";
import addaf from "@/assets/societies/addaf.png";
import aei from "@/assets/societies/aei.png";
import agadu from "@/assets/societies/agadu.png";
import akkaLaa from "@/assets/societies/akka-laa.png";
import akm from "@/assets/societies/akm.png";
import albautor from "@/assets/societies/albautor.png";
import amar from "@/assets/societies/amar.png";
import ascap from "@/assets/societies/ascap.png";
import gema from "@/assets/societies/gema.png";
import jasrac from "@/assets/societies/jasrac.png";
import prs from "@/assets/societies/prs.png";
import sacem from "@/assets/societies/sacem.png";
import type { NetworkSociety, SocietyLogo } from "@/types";

/**
 * The six nodes of the hero diagram, left column then right. Each runs on its
 * own period, so the pulses never fall into a visible rhythm.
 */
export const NETWORK_SOCIETIES: readonly NetworkSociety[] = [
  {
    name: "PRS for Music",
    x: 410,
    y: 200,
    logo: { src: prs, size: 38 },
    rail: { x1: 550, y1: 276.5, x2: 459.1, y2: 226.8 },
    duration: 2.248,
    delay: 0,
    arrive: 0.55,
  },
  {
    name: "GEMA",
    x: 410,
    y: 318,
    logo: { src: gema, size: 37 },
    rail: { x1: 550, y1: 318, x2: 466, y2: 318 },
    duration: 2.784,
    delay: 0.913,
    arrive: 0.42,
  },
  {
    name: "SACEM",
    x: 410,
    y: 436,
    logo: { src: sacem, size: 50 },
    rail: { x1: 550, y1: 359.5, x2: 459.1, y2: 409.2 },
    duration: 1.958,
    delay: 1.61,
    arrive: 0.6,
  },
  {
    name: "ASCAP",
    x: 842,
    y: 200,
    logo: { src: ascap, size: 56 },
    rail: { x1: 702, y1: 276.5, x2: 792.9, y2: 226.8 },
    duration: 2.581,
    delay: 0.392,
    arrive: 0.45,
  },
  {
    name: "JASRAC",
    x: 842,
    y: 318,
    logo: { src: jasrac, size: 56 },
    rail: { x1: 702, y1: 318, x2: 786, y2: 318 },
    duration: 2.146,
    delay: 2.088,
    arrive: 0.58,
  },
  {
    name: "More societies",
    x: 842,
    y: 436,
    label: "200+",
    rail: { x1: 702, y1: 359.5, x2: 792.9, y2: 409.2 },
    duration: 3.074,
    delay: 1.232,
    arrive: 0.4,
  },
];

/** Logos in the "we reconcile across" strip. */
export const MARQUEE_SOCIETIES: readonly SocietyLogo[] = [
  { name: "AACIMH", src: aacimh },
  { name: "ABRAMUS", src: abramus },
  { name: "ACAM", src: acam },
  { name: "ACDAM", src: acdam },
  { name: "ACUM", src: acum },
  { name: "ADDAF", src: addaf },
  { name: "AEI-GUATEMALA", src: aei },
  { name: "AGADU", src: agadu },
  { name: "AKKA-LAA", src: akkaLaa },
  { name: "AKM", src: akm },
  { name: "ALBAUTOR", src: albautor },
  { name: "AMAR", src: amar },
];
