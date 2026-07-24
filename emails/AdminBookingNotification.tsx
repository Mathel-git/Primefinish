import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

interface AdminBookingNotificationProps {
  name: string;
  email: string;
  phone: string;
  service: string;
  address: string;
  preferredDate: string;
  notes?: string;
}

export default function AdminBookingNotification({
  name,
  email,
  phone,
  service,
  address,
  preferredDate,
  notes,
}: AdminBookingNotificationProps) {
  return (
    <Html>
      <Head />

      <Preview>New Booking Received</Preview>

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
            maxWidth: "650px",
          }}
        >
          <Heading
            style={{
              color: "#0F4C81",
              textAlign: "center",
            }}
          >
            New Booking Received
          </Heading>

          <Text>
            A new cleaning service booking has just been submitted.
          </Text>

          <Section
            style={{
              background: "#F8F8F8",
              padding: "20px",
              borderRadius: "8px",
            }}
          >
            <Text>
              <strong>Customer:</strong> {name}
            </Text>

            <Text>
              <strong>Email:</strong> {email}
            </Text>

            <Text>
              <strong>Phone:</strong> {phone}
            </Text>

            <Text>
              <strong>Service:</strong> {service}
            </Text>

            <Text>
              <strong>Preferred Date:</strong> {preferredDate}
            </Text>

            <Text>
              <strong>Address:</strong> {address}
            </Text>

            <Text>
              <strong>Notes:</strong>{" "}
              {notes || "No additional notes."}
            </Text>
          </Section>

          <Text
            style={{
              marginTop: "30px",
              color: "#666",
              fontSize: "14px",
            }}
          >
            Log in to the PrimeFinish Admin Dashboard to review and manage this booking.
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