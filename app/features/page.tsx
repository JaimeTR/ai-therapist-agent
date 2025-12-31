"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import {
  Brain,
  Shield,
  Fingerprint,
  Activity,
  Bot,
  LineChart,
  Wifi,
  Heart,
} from "lucide-react";

const features = [
  {
    icon: <Bot className="w-10 h-10 text-primary" />,
    title: "Terapia impulsada por IA",
    description:
      "Acceso 24/7 a agentes de IA empáticos entrenados en diversos enfoques terapéuticos, que brindan apoyo personalizado para la salud mental.",
  },
  {
    icon: <Shield className="w-10 h-10 text-primary" />,
    title: "Seguridad en Blockchain",
    description:
      "Tus sesiones de terapia están aseguradas por tecnología blockchain, garantizando completa privacidad y un registro transparente.",
  },
  {
    icon: <Brain className="w-10 h-10 text-primary" />,
    title: "Análisis Inteligente",
    description:
      "El procesamiento de lenguaje natural avanzado y la detección de emociones ayudan a comprender tu estado mental y proporcionar intervenciones adecuadas.",
  },
  {
    icon: <Activity className="w-10 h-10 text-primary" />,
    title: "Detección de Crisis",
    description:
      "Monitoreo en tiempo real y protocolos de respuesta a emergencias para garantizar tu seguridad durante situaciones críticas.",
  },
  {
    icon: <Wifi className="w-10 h-10 text-primary" />,
    title: "Integración IoT",
    description:
      "Conéctate con dispositivos inteligentes para crear un entorno terapéutico ambiental que se adapte a tus necesidades.",
  },
  {
    icon: <LineChart className="w-10 h-10 text-primary" />,
    title: "Seguimiento del Progreso",
    description:
      "Análisis detallados y perspectivas sobre tu viaje de salud mental, con registros de sesiones verificados por blockchain.",
  },
  {
    icon: <Fingerprint className="w-10 h-10 text-primary" />,
    title: "Privacidad Primero",
    description:
      "La encriptación de extremo a extremo y las pruebas de conocimiento cero garantizan que tus datos permanezcan completamente confidenciales.",
  },
  {
    icon: <Heart className="w-10 h-10 text-primary" />,
    title: "Cuidado Holístico",
    description:
      "Integración con dispositivos portátiles y proveedores de salud para un monitoreo integral del bienestar mental.",
  },
];

export default function FeaturesPage() {
  return (
    <div className="container mx-auto px-4 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
          Características de la Plataforma
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Descubre cómo nuestra plataforma impulsada por IA revoluciona el
          apoyo a la salud mental con tecnología de vanguardia y una
          protección de privacidad inquebrantable.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="p-6 h-full hover:shadow-lg transition-shadow duration-300 bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-background/60">
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="text-center mt-16"
      >
        <h2 className="text-2xl font-semibold mb-4">¿Listo para empezar?</h2>
        <p className="text-muted-foreground mb-8">
          Únete a miles de usuarios que se benefician del apoyo a la salud
          mental impulsado por IA.
        </p>
        <a
          href="/dashboard"
          className="inline-flex items-center px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          Comienza tu Viaje
          <Heart className="ml-2 w-5 h-5" />
        </a>
      </motion.div>
    </div>
  );
}
