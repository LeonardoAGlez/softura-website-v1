"use client";

import React, { type SVGProps } from "react";
import { GradientHeading } from "@/components/ui/gradient-heading";
import { LogoCarousel } from "@/components/ui/logo-carousel";

// Array with logos
const allLogos = [
  { name: "Grupo Red", id: 1, img: "https://gruporedusa.com/wp-content/uploads/2024/06/logo_horizontal.png"},
  { name: "UAT", id: 2, img: "https://uatx.mx/universidad/escudo_uat.png" },
  { name: "IPN", id: 3, img: "https://vectorseek.com/wp-content/uploads/2023/09/Ipn-Logo-Vector.svg-.png" },
  { name: "Omnilife", id: 4, img: "https://iconape.com/wp-content/files/kp/184495/png/omnilife-2017-logo.png" },
  { name: "Universidad del Altiplano", id: 5, img: "https://universidaddelaltiplano.com/uda/wp-content/uploads/2019/03/Logo-UDA.png" },
  { name: "Dentalia", id: 6, img: "https://erp-dentalia.com.mx/web/image/website/1/logo/Dentalia?unique=a9f2498" },
  { name: "Deloitte", id: 7, img: "https://logos-world.net/wp-content/uploads/2021/08/Deloitte-Logo-700x394.png" },
];

export function LogoCarouselSection() {
  return (
    <div className="space-y-8 py-24">
      <div className="mx-auto flex w-full max-w-screen-lg flex-col items-center">
        <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-light leading-tight tracking-tight">
              Confían en Softura Solutions
            </h2>
            <p className="text-lg text-amber-100/75 max-w-3xl mx-auto">
              Empresas e instituciones líderes en la industria
            </p>
        </div>

        <LogoCarousel columnCount={3} logos={allLogos} />
      </div>
    </div>
  );
}

export default LogoCarouselSection;
