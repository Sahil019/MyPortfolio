import React from "react";
import { cn } from "@/lib/utils";
import { Container, ContainerProps } from "./Container";

export interface SectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
  id: string;
  children: React.ReactNode;
  containerSize?: ContainerProps["size"];
  noContainer?: boolean;
  className?: string;
  innerClassName?: string;
  hasGlowBackground?: boolean;
}

export const SectionWrapper: React.FC<SectionWrapperProps> = ({
  id,
  children,
  containerSize = "lg",
  noContainer = false,
  className,
  innerClassName,
  hasGlowBackground = false,
  ...props
}) => {
  return (
    <section
      id={id}
      className={cn(
        "relative w-full py-16 sm:py-20 md:py-28 overflow-hidden",
        hasGlowBackground && "bg-gradient-to-b from-transparent via-surface/30 to-transparent",
        className
      )}
      {...props}
    >
      {noContainer ? (
        children
      ) : (
        <Container size={containerSize} className={innerClassName}>
          {children}
        </Container>
      )}
    </section>
  );
};

export default SectionWrapper;

