"use client";

import { ArrowRightIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CallToAction() {
  return (
    <div className="relative mx-auto flex w-full max-w-3xl flex-col justify-between gap-y-6 border-y bg-[radial-gradient(35%_80%_at_25%_0%,--theme(--color-foreground/.08),transparent)] px-4 py-8 mb-16 border-white/10">
      <PlusIcon
        className="absolute top-[-12.5px] left-[-11.5px] z-1 size-6"
        strokeWidth={1}
      />
      <PlusIcon
        className="absolute top-[-12.5px] right-[-11.5px] z-1 size-6"
        strokeWidth={1}
      />
      <PlusIcon
        className="absolute bottom-[-12.5px] left-[-11.5px] z-1 size-6"
        strokeWidth={1}
      />
      <PlusIcon
        className="absolute right-[-11.5px] bottom-[-12.5px] z-1 size-6"
        strokeWidth={1}
      />

      <div className="-inset-y-6 pointer-events-none absolute left-0 w-px border-l border-white/10" />
      <div className="-inset-y-6 pointer-events-none absolute right-0 w-px border-r border-white/10" />

      <div className="space-y-1">
        <h2 className="text-center font-bold text-2xl">
          Transforma tu negocio con soluciones digitales.
        </h2>
        <p className="text-center text-muted-foreground">
          Comienza tu prueba gratuita hoy. No se requiere tarjeta de crédito.
        </p>
      </div>

      <div className="flex items-center justify-center gap-2">
        <Button variant="outline">Contactar Ventas</Button>
        <Button>
          Comenzar Ahora <ArrowRightIcon className="size-4 ml-1" />
        </Button>
      </div>
    </div>
  );
}
