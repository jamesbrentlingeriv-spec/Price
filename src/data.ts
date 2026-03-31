export interface PriceItem {
  name: string;
  price: string;
  note?: string;
  description?: string;
}

export interface Category {
  id: string;
  title: string;
  description: string;
  items: PriceItem[];
}

export const LENS_DATA: Category[] = [
  {
    id: "plastic-cr39",
    title: "PLASTIC CR-39 CLEAR",
    description: "Standard plastic material. Good optical quality, lightweight, but less impact-resistant than polycarbonate or Trivex.",
    items: [
      { name: "PLANO", price: "$35.00", description: "Non-prescription lenses used for fashion or protection." },
      { name: "SINGLE VISION", price: "$50.00", description: "Standard lenses that correct vision for a single distance (either near or far)." },
      { name: "EYEZEN(+0-+4)", price: "$125.00", description: "Enhanced single vision lenses with a small 'boost' for near vision, reducing digital eye strain." },
      { name: "LENTICULAR SV", price: "$175.00", description: "Specialized single vision lenses for extremely high prescriptions to reduce weight and thickness." },
      { name: "FT-28", price: "$140.00", description: "The most popular flat-top bifocal, featuring a 28mm wide segment for reading." },
      { name: "LENTICULAR FT-28", price: "$235.00", description: "High-power bifocal lens with a lenticular design for reduced edge thickness." },
      { name: "FT-35", price: "$145.00", description: "A wider flat-top bifocal (35mm) providing a larger field of view for reading." },
      { name: "FT-45", price: "$150.00", description: "The widest standard flat-top bifocal (45mm) for maximum reading area." },
      { name: "OCC FT-28", price: "$285.00", description: "Occupational flat-top bifocal designed for specific work distances." },
      { name: "ROUND SEG 22", price: "$150.00", description: "Bifocal with a 22mm round segment, often chosen for aesthetic reasons or specific visual needs." },
      { name: "BLENDED BIFOCAL", price: "$145.00", description: "A bifocal lens where the reading segment is blended into the distance area for a seamless look." },
      { name: "FT-7X28", price: "$165.00", description: "A trifocal lens with a 7mm intermediate segment and a 28mm wide reading area." },
      { name: "LENTICULAR 7X28", price: "$390.00", description: "High-power trifocal lens with a lenticular design." },
      { name: "FRANKLIN SEG", price: "$500.00", description: "A traditional executive-style bifocal where the reading area spans the entire width of the lens." },
      { name: "ESSILOR NATURAL", price: "$295.00", description: "A reliable, entry-level progressive lens offering clear vision at all distances." },
      { name: "ESSILOR OVATION", price: "$350.00", description: "A balanced progressive lens designed for easy adaptation and wide fields of view." },
      { name: "VARILUX COMFORT", price: "$365.00", description: "The industry standard for progressive lenses, designed for natural vision and quick adaptation." },
      { name: "VARILUX PHYSIO", price: "$390.00", description: "Uses Wavefront technology to provide sharper vision and better contrast, especially in low light." },
      { name: "VARILUX X", price: "$530.00", description: "The most advanced Varilux lens, optimized for vision within arm's length (digital devices, reading)." },
      { name: "SHAMIR AUTO III", price: "$465.00", description: "A high-end digital progressive lens tailored to the wearer's specific frame and visual habits." },
      { name: "VSP UNITY V3", price: "$325.00", description: "A high-quality digital progressive lens offering a smooth transition between distances." },
      { name: "VSP UNITY ELITE", price: "$425.00", description: "Premium digital progressive lens with the widest possible viewing zones and minimal distortion." },
      { name: "YOUNGER IMAGE", price: "$255.00", description: "A value-oriented progressive lens with a proven design for general use." },
      { name: "YOUNGER ADAGE", price: "$255.00", description: "A short-corridor progressive lens designed specifically for smaller, fashionable frames." }
    ]
  },
  {
    id: "polycarbonate",
    title: "POLYCARBONATE CLEAR",
    description: "Impact-resistant and lightweight. Ideal for children, sports, and safety eyewear. Built-in UV protection.",
    items: [
      { name: "SINGLE VISION", price: "$115.00", description: "Durable, impact-resistant single vision lenses." },
      { name: "EYEZEN(+0-+4)", price: "$180.00", description: "Digital-optimized single vision in tough polycarbonate material." },
      { name: "FT-28", price: "$185.00", description: "Standard 28mm bifocal in impact-resistant material." },
      { name: "FT-35", price: "$240.00", description: "Wide 35mm bifocal in impact-resistant material." },
      { name: "OCC FT-28", price: "$345.00", description: "Occupational bifocal in polycarbonate." },
      { name: "FT-7X28", price: "$205.00", description: "Trifocal lens in impact-resistant polycarbonate." },
      { name: "ESSILOR NATURAL", price: "$335.00", description: "Entry-level progressive in durable polycarbonate." },
      { name: "ESSILOR OVATION", price: "$390.00", description: "Balanced progressive lens in impact-resistant material." },
      { name: "VARILUX COMFORT", price: "$405.00", description: "Premium progressive vision with the safety of polycarbonate." },
      { name: "VARILUX PHYSIO", price: "$430.00", description: "High-resolution progressive vision in a tough, lightweight lens." },
      { name: "VARILUX X", price: "$570.00", description: "Top-tier progressive technology in the safest lens material." },
      { name: "SHAMIR AUTO III", price: "$505.00", description: "Customized digital progressive in polycarbonate." },
      { name: "VSP UNITY V3", price: "$365.00", description: "Digital progressive lens in impact-resistant material." },
      { name: "VSP UNITE ELITE", price: "$410.00", description: "Premium digital progressive in polycarbonate." },
      { name: "YOUNGER IMAGE", price: "$295.00", description: "Standard progressive lens in polycarbonate." },
      { name: "YOUNGER ADAGE", price: "$295.00", description: "Short-corridor progressive for small frames in polycarbonate." }
    ]
  },
  {
    id: "glass-clear",
    title: "GLASS CLEAR",
    description: "Superior scratch resistance and optical clarity, but heavier and more fragile than plastic materials.",
    items: [
      { name: "SINGLE VISION", price: "$175.00", description: "Traditional glass lenses for maximum clarity and scratch resistance." },
      { name: "FT-28", price: "$285.00", description: "Standard 28mm bifocal in glass material." },
      { name: "FT-7X28", price: "$345.00", description: "Trifocal lens in glass material." },
      { name: "FREEFOCUS HD", price: "$500.00", description: "High-definition digital progressive lens in glass." },
      { name: "X-RAY GLASS SV", price: "$400.00", description: "Lead-infused glass for radiation protection in medical environments." },
      { name: "X-RAY GLASS FT-28", price: "$450.00", description: "Lead-infused bifocal for radiation protection." },
      { name: "X-RAY GLASS PROG", price: "$575.00", description: "Lead-infused progressive for radiation protection." }
    ]
  },
  {
    id: "trivex",
    title: "TRIVEX CLEAR",
    description: "Combines the impact resistance of polycarbonate with superior optical clarity and lighter weight. Excellent for rimless frames.",
    items: [
      { name: "SINGLE VISION", price: "$150.00", description: "High-clarity, impact-resistant single vision lenses." },
      { name: "EYEZEN(+0-+4)", price: "$195.00", description: "Digital-optimized single vision in premium Trivex material." },
      { name: "FT-28", price: "$205.00", description: "Standard 28mm bifocal in Trivex." },
      { name: "FT-7X28", price: "$245.00", description: "Trifocal lens in Trivex material." },
      { name: "YOUNGER IMAGE", price: "$315.00", description: "Standard progressive lens in Trivex." },
      { name: "ESSILOR OVATION", price: "$315.00", description: "Balanced progressive lens in Trivex." },
      { name: "VARILUX COMFORT", price: "$415.00", description: "Premium progressive vision in high-clarity Trivex." },
      { name: "VARILUIX X", price: "$630.00", description: "Top-tier progressive technology in the best all-around material." },
      { name: "FREEFOCUS HD", price: "$305.00", description: "High-definition digital progressive in Trivex." },
      { name: "UNITY ELITE", price: "$395.00", description: "Premium digital progressive in Trivex." }
    ]
  },
  {
    id: "high-index",
    title: "HIGH INDEX CLEAR",
    description: "Thinner and lighter lenses for higher prescriptions. (Note: Add A/R coating recommended).",
    items: [
      { name: "SINGLE VISION 1.67", price: "$365.00", description: "Significantly thinner lens for moderate to high prescriptions." },
      { name: "SINGLE VISION 1.74", price: "$400.00", description: "The thinnest and lightest plastic lens available for very high prescriptions." },
      { name: "EYEZEN 1.67(+0-+4)", price: "$415.00", description: "Digital-optimized single vision in thin 1.67 material." },
      { name: "FT-28 1.67", price: "$420.00", description: "Standard 28mm bifocal in thin 1.67 material." },
      { name: "FT-35 1.67", price: "$450.00", description: "Wide 35mm bifocal in thin 1.67 material." },
      { name: "RD-22 1.67", price: "$550.00", description: "Round 22mm segment bifocal in thin 1.67 material." },
      { name: "FRANKLIN SEG 1.67", price: "$1050.00", description: "Executive bifocal in thin 1.67 material." },
      { name: "NATURAL DIGI 1.67", price: "$500.00", description: "Digital progressive in thin 1.67 material." },
      { name: "OVATION DIGI 1.67", price: "$500.00", description: "Balanced digital progressive in thin 1.67 material." },
      { name: "VARILUX PHYS 1.67", price: "$625.00", description: "High-resolution progressive in thin 1.67 material." },
      { name: "VARILUX X 1.67", price: "$825.00", description: "Top-tier progressive technology in thin 1.67 material." },
      { name: "SHAM AUTO III 1.67", price: "$625.00", description: "Customized digital progressive in thin 1.67 material." },
      { name: "VSP UNITY V3 1.67", price: "$525.00", description: "Digital progressive lens in thin 1.67 material." },
      { name: "VSP UNITY ELITE 1.67", price: "$695.00", description: "Premium digital progressive in thin 1.67 material." },
      { name: "YOUNGER IMAGE", price: "$520.00", description: "Standard progressive lens in high-index material." }
    ]
  },
  {
    id: "office-progressives",
    title: "OFFICE PROGRESSIVES",
    description: "Lenses optimized for near and intermediate vision, perfect for computer work and office environments. (Plastic pricing; Poly is $40 more).",
    items: [
      { name: "FREEFOCUS PC13/20", price: "$205.00", description: "Digital office lens designed for computer and desk work." },
      { name: "SHAMIR WORKSPACE", price: "$245.00", description: "Premium office lens providing clear vision for the desk and the immediate room area." },
      { name: "ZEISS OFFICELENS (BOOK, DESK, ROOM)", price: "$225.00", description: "Specialized lenses with three depth options depending on the primary workspace needs." }
    ]
  },
  {
    id: "transitions-plastic",
    title: "TRANSITIONS PLASTIC",
    description: "Photochromic lenses that darken in sunlight and clear indoors, in standard CR-39 material.",
    items: [
      { name: "SINGLE VISION", price: "$235.00", description: "Standard photochromic single vision lenses." },
      { name: "FT-28", price: "$250.00", description: "Standard 28mm bifocal with photochromic technology." },
      { name: "RD-22", price: "$360.00", description: "Round 22mm segment bifocal with photochromic technology." },
      { name: "FT-7X28", price: "$275.00", description: "Trifocal lens with photochromic technology." },
      { name: "NATURAL DIGITAL", price: "$415.00", description: "Digital progressive lens with photochromic technology." },
      { name: "VARILUX COMFORT", price: "$475.00", description: "Premium progressive lens with photochromic technology." },
      { name: "VARILUX PHYSIO", price: "$510.00", description: "High-resolution progressive with photochromic technology." },
      { name: "VARILUX X", price: "$640.00", description: "Top-tier progressive technology with photochromic technology." },
      { name: "SHAMIR AUTO III", price: "$575.00", description: "Customized digital progressive with photochromic technology." },
      { name: "VSP UNITY V3", price: "$435.00", description: "Digital progressive lens with photochromic technology." },
      { name: "VSP UNITY ELITE", price: "$535.00", description: "Premium digital progressive with photochromic technology." },
      { name: "YOUNGER IMAGE", price: "$365.00", description: "Standard progressive lens with photochromic technology." }
    ]
  },
  {
    id: "transitions-poly",
    title: "TRANSITIONS POLY",
    description: "Photochromic lenses in impact-resistant polycarbonate material.",
    items: [
      { name: "SINGLE VISION", price: "$275.00", description: "Durable, impact-resistant photochromic single vision lenses." },
      { name: "FT-28", price: "$290.00", description: "Standard 28mm bifocal in photochromic polycarbonate." },
      { name: "RD-22", price: "$395.00", description: "Round 22mm segment bifocal in photochromic polycarbonate." },
      { name: "FT-7X28", price: "$315.00", description: "Trifocal lens in photochromic polycarbonate." },
      { name: "NATURAL DIGITAL", price: "$455.00", description: "Digital progressive in photochromic polycarbonate." },
      { name: "VARILUX COMFORT", price: "$505.00", description: "Premium progressive in photochromic polycarbonate." },
      { name: "VARILUX PHYSIO", price: "$550.00", description: "High-resolution progressive in photochromic polycarbonate." },
      { name: "VARILUX X", price: "$690.00", description: "Top-tier progressive in photochromic polycarbonate." },
      { name: "SHAMIR AUTO III", price: "$615.00", description: "Customized digital progressive in photochromic polycarbonate." },
      { name: "VSP UNITY V3", price: "$475.00", description: "Digital progressive lens in photochromic polycarbonate." },
      { name: "VSP UNITY ELITE", price: "$575.00", description: "Premium digital progressive in photochromic polycarbonate." },
      { name: "YOUNGER IMAGE", price: "$405.00", description: "Standard progressive lens in photochromic polycarbonate." }
    ]
  },
  {
    id: "transitions-trivex",
    title: "TRANSITIONS TRIVEX",
    description: "Photochromic lenses in high-clarity, impact-resistant Trivex material.",
    items: [
      { name: "SINGLE VISION", price: "$275.00", description: "High-clarity, impact-resistant photochromic single vision lenses." },
      { name: "FT-28", price: "$300.00", description: "Standard 28mm bifocal in photochromic Trivex." },
      { name: "FT-7X28", price: "$350.00", description: "Trifocal lens in photochromic Trivex." },
      { name: "YOUNGER IMAGE", price: "$455.00", description: "Standard progressive lens in photochromic Trivex." },
      { name: "OVATION DIGITAL", price: "$570.00", description: "Balanced digital progressive in photochromic Trivex." },
      { name: "VARILUX COMFORT", price: "$650.00", description: "Premium progressive in photochromic Trivex." },
      { name: "VARILUX X", price: "$790.00", description: "Top-tier progressive in photochromic Trivex." },
      { name: "FREEFOCUS HD", price: "$405.00", description: "High-definition digital progressive in photochromic Trivex." },
      { name: "VSP UNITY V3", price: "$590.00", description: "Digital progressive lens in photochromic Trivex." }
    ]
  },
  {
    id: "transitions-high-index",
    title: "TRANSITIONS HIGH INDEX",
    description: "Photochromic lenses in thin high-index material. (Note: Add A/R recommended).",
    items: [
      { name: "SINGLE VISION 1.67", price: "$465.00", description: "Thin, lightweight photochromic single vision lenses." },
      { name: "SINGLE VISION 1.74", price: "$650.00", description: "The thinnest photochromic plastic lens available." },
      { name: "FT-28 1.67(V DYNA)", price: "$470.00", description: "Standard 28mm bifocal in thin photochromic 1.67 material." },
      { name: "RD-22 1.67", price: "$600.00", description: "Round 22mm segment bifocal in thin photochromic 1.67 material." },
      { name: "NATURAL DIGI 1.67", price: "$650.00", description: "Digital progressive in thin photochromic 1.67 material." },
      { name: "VARI COMFORT 1.67", price: "$720.00", description: "Premium progressive in thin photochromic 1.67 material." },
      { name: "VARI PHYSIO 1.67", price: "$750.00", description: "High-resolution progressive in thin photochromic 1.67 material." },
      { name: "VARILUX X 1.67", price: "$900.00", description: "Top-tier progressive in thin photochromic 1.67 material." },
      { name: "SHAMIR AUTO III", price: "$720.00", description: "Customized digital progressive in thin photochromic 1.67 material." },
      { name: "VSP UNITY V3 1.67", price: "$650.00", description: "Digital progressive lens in thin photochromic 1.67 material." },
      { name: "VSP UNITY ELITE", price: "$800.00", description: "Premium digital progressive in thin photochromic 1.67 material." }
    ]
  },
  {
    id: "transitions-xtra-polar",
    title: "TRANSITIONS XTRA POLAR",
    description: "Advanced photochromic lenses that also polarize when darkened. (Polycarbonate only).",
    items: [
      { name: "SINGLE VISION", price: "$375.00", description: "The only photochromic lens that also polarizes as it darkens." },
      { name: "OVATION DIGI", price: "$575.00", description: "Digital progressive with Xtra Polar technology." },
      { name: "VARI COMFORT DRX", price: "$650.00", description: "Premium progressive with Xtra Polar technology." },
      { name: "YOUNGER IMAGE", price: "$525.00", description: "Standard progressive with Xtra Polar technology." }
    ]
  },
  {
    id: "glass-pgx-pbx",
    title: "GLASS PGX/PBX",
    description: "Photochromic glass lenses (PhotoGray/PhotoBrown).",
    items: [
      { name: "SINGLE VISION", price: "$300.00", description: "Traditional glass single vision with photochromic technology." },
      { name: "FT-28", price: "$410.00", description: "Standard 28mm bifocal in photochromic glass." },
      { name: "FT-7X28", price: "$475.00", description: "Trifocal lens in photochromic glass." },
      { name: "FREEFOCUS HD", price: "$590.00", description: "High-definition digital progressive in photochromic glass." }
    ]
  },
  {
    id: "drivewear",
    title: "DRIVEWEAR",
    description: "Polarized photochromic lenses designed specifically for driving, changing color and tint based on light conditions.",
    items: [
      { name: "SINGLE VISION", price: "$360.00", description: "The ultimate driving lens, adapting to both visible and UV light." },
      { name: "YOUNGER IMAGE", price: "$500.00", description: "Progressive driving lens with Drivewear technology." }
    ]
  },
  {
    id: "polarized-plastic",
    title: "POLARIZED PLASTIC",
    description: "Standard plastic polarized lenses for superior glare reduction in sunny conditions.",
    items: [
      { name: "SINGLE VISION", price: "$175.00", description: "Standard polarized single vision for glare reduction." },
      { name: "KBCO SV", price: "$250.00", description: "Premium KBCO polarized single vision lenses." },
      { name: "FT-28", price: "$255.00", description: "Standard 28mm polarized bifocal." },
      { name: "KBCO FT-28", price: "$300.00", description: "Premium KBCO polarized bifocal." },
      { name: "FT-7X28", price: "$270.00", description: "Polarized trifocal lens." },
      { name: "KBCO FT-7X28", price: "$350.00", description: "Premium KBCO polarized trifocal." },
      { name: "ESSILOR NATURAL", price: "$450.00", description: "Entry-level polarized progressive lens." },
      { name: "IRX PRO(KBCO)", price: "$475.00", description: "High-performance polarized progressive from KBCO." },
      { name: "YOUNGER IMAGE", price: "$400.00", description: "Standard polarized progressive lens." }
    ]
  },
  {
    id: "polarized-poly",
    title: "POLARIZED POLY",
    description: "Impact-resistant polycarbonate polarized lenses.",
    items: [
      { name: "SINGLE VISION", price: "$220.00", description: "Durable, impact-resistant polarized single vision." },
      { name: "FT-28", price: "$300.00", description: "Standard 28mm polarized bifocal in polycarbonate." },
      { name: "FT-7X28", price: "$315.00", description: "Polarized trifocal in impact-resistant polycarbonate." },
      { name: "ESSILOR NATURAL", price: "$515.00", description: "Entry-level polarized progressive in polycarbonate." },
      { name: "IRX PRO(KBCO)", price: "$535.00", description: "High-performance polarized progressive in polycarbonate." },
      { name: "YOUNGER IMAGE", price: "$495.00", description: "Standard polarized progressive in polycarbonate." }
    ]
  },
  {
    id: "avalux",
    title: "AVALUX",
    description: "Premium specialized lens technology.",
    items: [
      { name: "SINGLE VISION POLY", price: "$850.00", description: "Specialized high-performance single vision lens." },
      { name: "PROGRESSIVE POLY", price: "$975.00", description: "Specialized high-performance progressive lens." }
    ]
  },
  {
    id: "ray-ban-sv",
    title: "RAY-BAN SINGLE VISION",
    description: "Authentic Ray-Ban prescription lenses. (Includes A/R coating).",
    items: [
      { name: "PLASTIC", price: "$150.00", description: "Authentic Ray-Ban single vision in plastic material." },
      { name: "PLASTIC W/ BLUE", price: "$180.00", description: "Ray-Ban single vision with blue light filter." },
      { name: "PLASTIC TRANSTION", price: "$260.00", description: "Ray-Ban single vision with photochromic technology." },
      { name: "POLY", price: "$190.00", description: "Authentic Ray-Ban single vision in polycarbonate." },
      { name: "POLY W/ BLUE", price: "$220.00", description: "Ray-Ban single vision in polycarbonate with blue filter." },
      { name: "POLY TRANSTITION", price: "$300.00", description: "Ray-Ban single vision in polycarbonate with photochromic technology." },
      { name: "1.67 HIGH INDEX", price: "$375.00", description: "Authentic Ray-Ban single vision in thin 1.67 material." },
      { name: "1.67 W/ BLUE", price: "$405.00", description: "Ray-Ban single vision in 1.67 with blue filter." },
      { name: "1.67 TRANSITION", price: "$485.00", description: "Ray-Ban single vision in 1.67 with photochromic technology." }
    ]
  },
  {
    id: "ray-ban-progressive",
    title: "RAY-BAN PROGRESSIVE",
    description: "Authentic Ray-Ban progressive lenses for all-distance vision.",
    items: [
      { name: "PLASTIC", price: "$340.00", description: "Authentic Ray-Ban progressive in plastic material." },
      { name: "PLASTIC W/ BLUE", price: "$370.00", description: "Ray-Ban progressive with blue light filter." },
      { name: "PLASTIC TRANSITION", price: "$450.00", description: "Ray-Ban progressive with photochromic technology." },
      { name: "POLY", price: "$380.00", description: "Authentic Ray-Ban progressive in polycarbonate." },
      { name: "POLY W/ BLUE", price: "$410.00", description: "Ray-Ban progressive in polycarbonate with blue filter." },
      { name: "POLY TRANSITION", price: "$490.00", description: "Ray-Ban progressive in polycarbonate with photochromic technology." },
      { name: "1.67 HIGH INDEX", price: "$500.00", description: "Authentic Ray-Ban progressive in thin 1.67 material." },
      { name: "1.67 W/ BLUE", price: "$530.00", description: "Ray-Ban progressive in 1.67 with blue filter." },
      { name: "1.67 TRANSITION", price: "$610.00", description: "Ray-Ban progressive in 1.67 with photochromic technology." }
    ]
  },
  {
    id: "ray-ban-sun-poly",
    title: "RAY-BAN SUN POLY",
    description: "Authentic Ray-Ban sun lenses in polycarbonate.",
    items: [
      { name: "NON-POLAR", price: "$350.00", description: "Authentic Ray-Ban sun lenses without polarization." },
      { name: "POLAR", price: "$390.00", description: "Authentic Ray-Ban polarized sun lenses." },
      { name: "POLAR BSAR", price: "$440.00", description: "Ray-Ban polarized sun lenses with backside anti-reflective coating." },
      { name: "POLAR GRAD BSAR", price: "$450.00", description: "Ray-Ban polarized gradient sun lenses with backside A/R." },
      { name: "POLAR MIRROR BSAR", price: "$475.00", description: "Ray-Ban polarized mirrored sun lenses with backside A/R." }
    ]
  },
  {
    id: "tints-coatings",
    title: "TINTS AND COATINGS",
    description: "Enhancements for your lenses including colors, UV protection, and anti-reflective coatings.",
    items: [
      { name: "TINT", price: "$20.00", description: "Solid or gradient color added to the lens." },
      { name: "SPECIALTY TINT", price: "$70.00", description: "Custom or specialized colors for specific visual needs." },
      { name: "SCRATCH COAT", price: "$20.00", description: "A hard coating applied to protect the lens surface from scratches." },
      { name: "U/V COAT", price: "$20.00", description: "A coating that blocks 100% of harmful UVA and UVB rays." },
      { name: "HOUSE A/R", price: "$85.00", description: "Standard anti-reflective coating to reduce glare and reflections." },
      { name: "HOUSE A/R STRIP", price: "$25.00", description: "Service to remove old or damaged anti-reflective coating." },
      { name: "CRIZAL ROCK", price: "$215.00", description: "Premium anti-reflective coating that is highly scratch-resistant and easy to clean." },
      { name: "UNITY A/R", price: "$185.00", description: "High-quality anti-reflective coating from Unity." },
      { name: "MIRROR COAT", price: "$160.00", description: "A reflective coating applied to the front of sun lenses." },
      { name: "BLUE LIGHT", price: "$40.00", description: "A filter designed to reduce exposure to high-energy blue light from digital screens." }
    ]
  },
  {
    id: "overpower-oversize",
    title: "OVERPOWER/OVERSIZE",
    description: "Additional charges for high prescriptions, large frames, or special prism requirements.",
    items: [
      { name: "SV OVER 4.00 SPH", price: "$10/EA", description: "Extra charge for single vision sphere power over 4.00." },
      { name: "SV OVER 8.00 SPH", price: "$20/EA", description: "Extra charge for single vision sphere power over 8.00." },
      { name: "BF ADD OVER 3.00", price: "$15/EA", description: "Extra charge for bifocal reading power over 3.00." },
      { name: "BF ADD OVER 4.00", price: "$30/EA", description: "Extra charge for bifocal reading power over 4.00." },
      { name: "CYL IN ADDTN", price: "$20/PR", description: "Extra charge for high cylinder (astigmatism) correction." },
      { name: "PRISM UP TO 4D", price: "$10/EA", description: "Charge for adding prism to correct eye alignment up to 4 diopters." },
      { name: "PRISM > 4D", price: "$20/EA", description: "Charge for adding prism over 4 diopters." },
      { name: "EYESIZE OVER 58MM", price: "$20.00", description: "Extra charge for frames with a lens width greater than 58mm." },
      { name: "SEMI RIM GROOVE", price: "$20.00", description: "Service for mounting lenses in semi-rimless frames." }
    ]
  },
  {
    id: "miscellaneous",
    title: "MISCELLANEOUS",
    description: "Specialized lab services and frame modifications.",
    items: [
      { name: "OAKLEY IN-LINE", price: "$80.00", description: "Specialized mounting for Oakley frames." },
      { name: "EDGE DOWN", price: "$35.00", description: "Service to reduce the edge thickness of a lens." },
      { name: "SLAB OFF", price: "$185.00", description: "Specialized grinding to correct vertical imbalance between eyes." },
      { name: "TAKE PD FOR NP", price: "$25.00", description: "Service to measure pupillary distance for outside prescriptions." },
      { name: "DRILL MOUNT", price: "$40.00", description: "Service for mounting lenses in rimless (drill-mount) frames." },
      { name: "PRESS ON PRISM", price: "$75/EA", description: "Temporary Fresnel prism applied to the lens surface." },
      { name: "ROLL", price: "$30.00", description: "Service to round off sharp lens edges." },
      { name: "POLISH", price: "$30.00", description: "Service to clear the frosted edges of high-power lenses." },
      { name: "ROLL AND POLISH", price: "$45.00", description: "Combined service to round and clear lens edges." },
      { name: "SAFETY SEND OFF", price: "$30.00", description: "Processing fee for safety eyewear sent to specialized labs." },
      { name: "SIDE SHIELDS", price: "$30.00", description: "Removable or permanent shields for eye protection." }
    ]
  }
];
