export function ifAcyclic(refStack: Set<string>, $ref: string, fn: () => boolean): boolean {
  if (refStack.has($ref)) {
    return false;
  }
  refStack.add($ref);
  const result = fn();
  refStack.delete($ref);
  return result;
}
