from openai import OpenAI

client = OpenAI()

def get_summary():
    return "Resumen"

def zod_function(tool):
    return tool

def run_llm(messages, tools=None, temperature=0.1) -> str:
    if tools is None:
        tools = []
    
    formatted_tools = [zod_function(tool) for tool in tools]
    summary = get_summary()
    
    #Leer systemPrompt.txt
    with open("systemPrompt.txt", "r") as f:
        system_content = f.read()
    
    response = client.chat.completions.create(
        model='gpt-4o-mini',
        temperature=temperature,
        messages=[
            {"role": "developer", "content": f"{system_content}. {summary}"},
            *messages
        ],
        **({
            "tools": formatted_tools,
            "tool_choice": "auto",
            "parallel_tool_calls": False
        } if formatted_tools else {})
    )

    return response.choices[0].message.content
