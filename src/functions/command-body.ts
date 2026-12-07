// Text on later lines (signatures, tool footers, notes) is not part of the command.
// :param body: The raw comment body
// :param firstLineOnly: Whether to keep only the first line of the comment
// :returns: The trimmed comment body to parse as a command
export function commandBody(body: string, firstLineOnly: boolean): string {
  if (!firstLineOnly) {
    return body.trim()
  }
  // Select the line before trimming so a leading blank line cannot promote a later line.
  const end = body.search(/\r?\n/u)
  return (end === -1 ? body : body.slice(0, end)).trim()
}
