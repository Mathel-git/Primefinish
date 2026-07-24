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

interface BookingConfirmationProps {
  name: string;
  service: string;
  preferredDate: string;
}

export default function BookingConfirmation({
  name,
  service,
  preferredDate,
}: BookingConfirmationProps) {
  return (
    <Html>
      <Head />

      <Preview>
        Your PrimeFinish booking has been received.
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
            Booking Received
          </Heading>

          <Text>Dear {name},</Text>

          <Text>
            Thank you for choosing <strong>PrimeFinish Services</strong>.
          </Text>

          <Text>
            We have successfully received your booking request.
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
              <strong>Preferred Date:</strong>{" "}
              {preferredDate}
            </Text>

            <Text>
              <strong>Status:</strong> Pending
            </Text>
          </Section>

          <Text>
            One of our team members will review your request
            and contact you shortly to confirm your booking.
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
              fontSize: "14px",
              color: "#666",
            }}
          >
            Thank you for trusting PrimeFinish Services.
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