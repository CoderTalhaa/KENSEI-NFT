import React from "react";
import CardNav, { CardNavItem } from "./ui/CardNav";

export const Navbar = () => {
  const items: CardNavItem[] = [
    {
      label: "LORE",
      bgColor: "#1a1a1a",
      textColor: "#fff",
      links: [
        { label: "The Awakening", href: "#about", ariaLabel: "About Lore" },
        {
          label: "The Factions",
          href: "#features",
          ariaLabel: "About Factions",
        },
      ],
    },
    {
      label: "ARSENAL",
      bgColor: "#450a0a",
      textColor: "#fff",
      links: [
        {
          label: "NFT Collection",
          href: "#collection",
          ariaLabel: "View Collection",
        },
        { label: "Rarity Tiers", href: "#rarity", ariaLabel: "View Rarity" },
      ],
    },
    {
      label: "MISSION",
      bgColor: "#000000",
      textColor: "#fff",
      links: [
        { label: "Roadmap", href: "#roadmap", ariaLabel: "View Roadmap" },
        { label: "Mint Portal", href: "#mint", ariaLabel: "Go to Mint" },
        { label: "Community", href: "#community", ariaLabel: "Join Community" },
      ],
    },
  ];

  return (
    <CardNav
      logo="" // Logo is handled inside CardNav.tsx for now
      logoAlt="Digital Kensei Logo"
      items={items}
      baseColor="#0a0a0a"
      menuColor="#ffffff"
      buttonBgColor="#dc2626"
      buttonTextColor="#ffffff"
      ease="power3.out"
      className="fixed"
    />
  );
};
