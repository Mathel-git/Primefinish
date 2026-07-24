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

interface BookingStatusUpdateProps {
  name: string;
  service: string;
  status: string;
  preferredDate: string;
}

export default function BookingStatusUpdate({
  name,
  service,
  status,
  preferredDate,
}: BookingStatusUpdateProps) {
  return (
    <Html>
      <Head />

      <Preview>
        Your booking status has been updated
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
            Booking Status Updated
          </Heading>

          <Text>
            Dear {name},
          </Text>

          <Text>
            Your booking with <strong>PrimeFinish Services</strong> has been updated.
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
              <strong>Service:</strong> {service}
            </Text>

            <Text>
              <strong>Preferred Date:</strong> {preferredDate}
            </Text>

            <Text>
              <strong>Current Status:</strong> {status}
            </Text>
          </Section>

          <Text>
            If you have any questions regarding your booking,
            please feel free to contact our support team.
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