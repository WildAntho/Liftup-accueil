import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="font-display text-6xl font-extrabold text-brand-600">404</p>
      <h1 className="mt-4 font-display text-3xl font-extrabold uppercase">Page introuvable</h1>
      <p className="mt-4 text-muted">Cette page n&apos;existe pas ou a été déplacée.</p>
      <ButtonLink href="/" className="mt-8">
        Retour à l&apos;accueil
      </ButtonLink>
    </Container>
  );
}
