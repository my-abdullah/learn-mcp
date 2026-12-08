# Tool design comparison

The deliberately poor `save` example in `src/bad-tool.ts` has no description, an ambiguous name, and accepts an unknown value. A model cannot tell what it saves, which data is required, or what the result will be.

The notes tools use one action per tool, names that say what each action does, descriptions that distinguish similar operations, constrained inputs, and typed structured outputs alongside a short text summary. Read tools are marked read-only; deletion is explicitly marked destructive. Missing notes return a recoverable error rather than an empty success.
