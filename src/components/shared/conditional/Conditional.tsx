import {
  Children,
  isValidElement,
  type FC,
  type ReactElement,
  type ReactNode,
} from 'react';

type IfProps = {
  condition: boolean;
  children: ReactNode;
};

type ElseProps = {
  children: ReactNode;
};

type ConditionalProps = {
  children: ReactNode;
};

const If: FC<IfProps> & { displayName: string } = ({ condition, children }) => {
  return condition ? <>{children}</> : null;
};
If.displayName = 'Conditional.If';

const Else: FC<ElseProps> & { displayName: string } = ({ children }) => {
  return <>{children}</>;
};
Else.displayName = 'Conditional.Else';

type ConditionalType = FC<ConditionalProps> & {
  If: typeof If;
  Else: typeof Else;
};

const Conditional: ConditionalType = ({ children }) => {
  let ifElement: ReactElement<IfProps> | null = null;
  let elseElement: ReactElement<ElseProps> | null = null;

  Children.forEach(children, (child) => {
    if (!isValidElement(child)) return;

    const displayName =
      typeof child.type === 'function' || typeof child.type === 'object'
        ? (child.type as { displayName?: string }).displayName
        : undefined;

    if (displayName === 'Conditional.If') {
      ifElement = child as ReactElement<IfProps>;
    } else if (displayName === 'Conditional.Else') {
      elseElement = child as ReactElement<ElseProps>;
    }
  });

  if (ifElement && (ifElement as ReactElement<IfProps>).props.condition) {
    return <>{(ifElement as ReactElement<IfProps>).props.children}</>;
  }

  if (elseElement) {
    return <>{(elseElement as ReactElement<ElseProps>).props.children}</>;
  }

  return null;
};

Conditional.If = If;
Conditional.Else = Else;

export { Conditional };
