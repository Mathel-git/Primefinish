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

interface AdminContactNotificationProps {
  name: string;
  email: string;
  phone?: string;
  service?: string;
  message: string;
}

export default function AdminContactNotification({
  name,
  email,
  phone,
  service,
  message,
}: AdminContactNotificationProps) {
  return (
    <Html>
      <Head />

      <Preview>New Contact Form Submission</Preview>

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
            New Contact Message
          </Heading>

          <Text>
            A visitor has submitted a message through the PrimeFinish website.
          </Text>

          <Section
            style={{
              backgroundColor: "#F8F8F8",
              padding: "20px",
              borderRadius: "8px",
            }}
          >
            <Text>
              <strong>Name:</strong> {name}
            </Text>

            <Text>
              <strong>Email:</strong> {email}
            </Text>

            <Text>
              <strong>Phone:</strong> {phone || "Not provided"}
            </Text>

            <Text>
              <strong>Service:</strong> {service || "Not specified"}
            </Text>

            <Text>
              <strong>Message:</strong>
            </Text>

            <Text>{message}</Text>
          </Section>

          <Text
            style={{
              marginTop: "30px",
              color: "#666",
              fontSize: "14px",
            }}
          >
            Log in to the PrimeFinish Admin Dashboard to reply to this enquiry.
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