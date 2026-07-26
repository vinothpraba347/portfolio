"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  ExternalLink,
} from "lucide-react";
import { PageTransition } from "@/components/layout/PageTransition";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GlassCard } from "@/components/shared/GlassCard";
import { MagneticButton } from "@/components/shared/MagneticButton";
import { resumeData } from "@/lib/ai/resume-data";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: resumeData.email,
    href: `mailto:${resumeData.email}`,
    color: "from-accent/20 to-accent/5",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Connect on LinkedIn",
    href: resumeData.linkedin,
    color: "from-accent-secondary/20 to-accent-secondary/5",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "View my code",
    href: resumeData.github,
    color: "from-accent-success/20 to-accent-success/5",
  },
];

export default function ContactPage() {
  return (
    <PageTransition>
      <section className="relative mx-auto max-w-3xl px-4 py-20 md:px-8">
        <SectionHeading
          eyebrow="Connect"
          title="Contact"
          description="Let's build something together. Reach out through any of these channels."
        />

        <div className="mt-12 grid gap-4">
          {contactLinks.map((link, i) => {
            const Icon = link.icon;
            return (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  <GlassCard className="group flex items-center gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${link.color}`}
                    >
                      <Icon size={20} className="text-accent" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold">{link.label}</p>
                      <p className="text-xs text-text-secondary">
                        {link.value}
                      </p>
                    </div>
                    <ExternalLink
                      size={14}
                      className="text-text-secondary/50 transition-all group-hover:translate-x-1 group-hover:text-accent"
                    />
                  </GlassCard>
                </a>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8"
        >
          <GlassCard hover={false}>
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="flex gap-6 text-xs text-text-secondary">
                <span className="flex items-center gap-1.5">
                  <Phone size={12} /> {resumeData.phone}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin size={12} /> {resumeData.location}
                </span>
              </div>
              <MagneticButton
                onClick={() =>
                  (window.location.href = `mailto:${resumeData.email}`)
                }
              >
                <Mail size={16} className="mr-2" />
                Send an Email
              </MagneticButton>
            </div>
          </GlassCard>
        </motion.div>
      </section>
    </PageTransition>
  );
}
