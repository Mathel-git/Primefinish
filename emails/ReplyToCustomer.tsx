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

interface ReplyToCustomerProps {
  name: string;
  subject: string;
  message: string;
}

export default function ReplyToCustomer({
  name,
  subject,
  message,
}: ReplyToCustomerProps) {
  return (
    <Html>
      <Head />

      <Preview>{subject}</Preview>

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
            PrimeFinish Services
          </Heading>

          <Text>
            Dear {name},
          </Text>

          <Text>
            Thank you for contacting us.
          </Text>

          <Section
            style={{
              background: "#F8F8F8",
              padding: "20px",
              borderRadius: "8px",
              margin: "20px 0",
            }}
          >
            <Heading
              as="h3"
              style={{
                fontSize: "18px",
                marginBottom: "10px",
              }}
            >
              {subject}
            </Heading>

            <Text>{message}</Text>
          </Section>

          <Text>
            If you need any further assistance, simply reply to this email or contact us through our website.
          </Text>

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
              color: "#666",
              fontSize: "14px",
            }}
          >
            We appreciate the opportunity to serve you.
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