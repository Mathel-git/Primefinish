import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

interface ContactConfirmationProps {
  name: string;
}

export default function ContactConfirmation({
  name,
}: ContactConfirmationProps) {
  return (
    <Html>
      <Head />

      <Preview>
        We've received your message.
      </Preview>

      <Body
        style={{
          backgroundColor: "#f5f5f5",
          fontFamily: "Arial, sans-serif",
          padding: "40px 0",
        }}
      >
        <Container
          style={{
            backgroundColor: "#ffffff",
            padding: "40px",
            borderRadius: "10px",
            maxWidth: "600px",
          }}
        >
          <Heading
            style={{
              color: "#0F4C81",
              textAlign: "center",
            }}
          >
            Thank You for Contacting Us
          </Heading>

          <Text>
            Dear {name},
          </Text>

          <Text>
            Thank you for contacting <strong>PrimeFinish Services</strong>.
          </Text>

          <Text>
            We have successfully received your message.
          </Text>

          <Section
            style={{
              background: "#F8F8F8",
              padding: "20px",
              borderRadius: "8px",
              margin: "20px 0",
            }}
          >
            <Text>
              Our customer support team will review your enquiry and respond as soon as possible.
            </Text>

            <Text>
              We typically respond within <strong>24 hours</strong>.
            </Text>
          </Section>

          <Button
            href="http://localhost:3000"
            style={{
              backgroundColor: "#0F4C81",
              color: "#ffffff",
              padding: "14px 24px",
              borderRadius: "6px",
              textDecoration: "none",
            }}
          >
            Visit PrimeFinish
          </Button>

          <Text
            style={{
              marginTop: "40px",
              fontSize: "14px",
              color: "#666",
            }}
          >
            Thank you for choosing PrimeFinish Services.
          </Text>

          <Text
            style={{
              fontWeight: "bold",
              color: "#0F4C81",
            }}
          >
            PrimeFinish Services
          </Text>
        </Container>
      </Body>
    </Html>
  );
}