import {
  Body,
  Container,
  Head,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import { ReactNode } from "react";

interface EmailLayoutProps {
  preview: string;
  children: ReactNode;
}

export default function EmailLayout({
  preview,
  children,
}: EmailLayoutProps) {
  return (
    <Html>
      <Head />

      <Preview>{preview}</Preview>

      <Body
        style={{
          backgroundColor: "#F5F7FA",
          margin: 0,
          padding: "40px 20px",
          fontFamily:
            "Arial, Helvetica, sans-serif",
        }}
      >
        <Container
          style={{
            maxWidth: "600px",
            margin: "0 auto",
            backgroundColor: "#ffffff",
            borderRadius: "10px",
            overflow: "hidden",
            border: "1px solid #E5E7EB",
          }}
        >
          {/* Header */}

          <Section
            style={{
              backgroundColor: "#0F4C81",
              padding: "25px",
              textAlign: "center",
            }}
          >
            <Text
              style={{
                color: "#ffffff",
                fontSize: "28px",
                fontWeight: "bold",
                margin: 0,
              }}
            >
              PrimeFinish Services
            </Text>

            <Text
              style={{
                color: "#E5E7EB",
                marginTop: "8px",
                fontSize: "14px",
              }}
            >
              Professional Cleaning Services
            </Text>
          </Section>

          {/* Content */}

          <Section
            style={{
              padding: "35px",
            }}
          >
            {children}
          </Section>

          {/* Footer */}

          <Section
            style={{
              backgroundColor: "#F9FAFB",
              borderTop: "1px solid #E5E7EB",
              padding: "25px",
              textAlign: "center",
            }}
          >
            <Text
              style={{
                fontSize: "13px",
                color: "#6B7280",
              }}
            >
              PrimeFinish Services
            </Text>

            <Text
              style={{
                fontSize: "13px",
                color: "#6B7280",
              }}
            >
              Email:
              primefinishservice@gmail.com
            </Text>

            <Text
              style={{
                fontSize: "13px",
                color: "#6B7280",
              }}
            >
              Nigeria
            </Text>

            <Text
              style={{
                marginTop: "15px",
                fontSize: "12px",
                color: "#9CA3AF",
              }}
            >
              © {new Date().getFullYear()} PrimeFinish Services.
              All rights reserved.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}