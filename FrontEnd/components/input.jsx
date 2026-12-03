export default function Input({label, error, hint, className="", id, name, ...rest}){
    const inputId = id || name;
    const messageId = inputId ? `${inputId}-message` : undefined;

    return(
        <div className={className}>
            {label &&(
                <label htmlFor={inputId} className="mb-1.5 block text-[13px] font-semibold text-ink/80">
                    {label}
                </label>
                )}

         <input className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm
                outline-none transition placeholder:text-ink/30
                focus:border-moss-500 focus:ring-2 focus:ring-moss-500/20
                ${error? "border-clay":"border-line"}`}
                id={inputId}
                name={name}
                aria-invalid={Boolean(error)}
                aria-describedby={error || hint ? messageId : undefined}
                {...rest}/>
                {error?(
                    <p id={messageId} className="mt-1.5 text-[13px] text-clay">{error}</p>
                ):hint?(
                    <p id={messageId} className="mt-1.5 text-[13px] text-ink/60">{hint}</p>
                ):null}
            </div>
    )
}