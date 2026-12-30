const SHOW_AI_ASSISTANT = false; // wapas dikhana ho to true kar do

export default function AiAssistant() {
  // ...baaki code same rahega (useState, useEffect, send)

  if (!SHOW_AI_ASSISTANT) return null; // ye line main "return (" ke theek upar lagao

  return (
    <>
      {/* ...same JSX */}
    </>
  );
}