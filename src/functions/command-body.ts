// Text on later lines (signatures, tool footers, notes) is not part of the command.
// :param body: The raw comment body
// :param firstLineOnly: Whether to keep only the first line of the comment
// :returns: The trimmed comment body to parse as a command
export function commandBody(body: string, firstLineOnly: boolean): string {
  const trimmed = body.trim()
  if (!firstLineOnly) {
    return trimmed
  }
  const end = trimmed.search(/\r?\n/u)
  return end === -1 ? trimmed : trimmed.slice(0, end).trim()
}
