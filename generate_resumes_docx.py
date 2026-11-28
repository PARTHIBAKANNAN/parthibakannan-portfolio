import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import qn, nsdecls

def set_cell_margins(cell, top=50, bottom=50, left=50, right=50):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = OxmlElement('w:tcMar')
    for margin_name, val in [('top', top), ('bottom', bottom), ('left', left), ('right', right)]:
        node = OxmlElement(f'w:{margin_name}')
        node.set(qn('w:w'), str(val))
        node.set(qn('w:type'), 'dxa')
        tcMar.append(node)
    tcPr.append(tcMar)

def add_hyperlink(paragraph, url, text, color="0056B3", underline=True):
    part = paragraph.part
    r_id = part.relate_to(url, docx.opc.constants.RELATIONSHIP_TYPE.HYPERLINK, is_external=True)
    hyperlink = parse_xml(f'<w:hyperlink {nsdecls("w", "r")} r:id="{r_id}"/>')
    u_val = "single" if underline else "none"
    new_run = parse_xml(f'<w:r {nsdecls("w")}><w:rPr><w:rStyle w:val="Hyperlink"/><w:color w:val="{color}"/><w:u w:val="{u_val}"/><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/></w:rPr><w:t>{text}</w:t></w:r>')
    hyperlink.append(new_run)
    paragraph._p.append(hyperlink)

def create_section_header(doc, title):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(5)
    p.paragraph_format.space_after = Pt(2)
    p.paragraph_format.keep_with_next = True
    
    run = p.add_run(title.upper())
    run.font.name = 'Calibri'
    run.font.size = Pt(10)
    run.font.bold = True
    run.font.color.rgb = RGBColor(15, 44, 89) # Deep Navy
    
    # Bottom border
    pBdr = parse_xml(f'<w:pBdr {nsdecls("w")}><w:bottom w:val="single" w:sz="6" w:space="1" w:color="0F2C59"/></w:pBdr>')
    p._p.get_or_add_pPr().append(pBdr)

def build_genai_resume():
    doc = docx.Document()
    
    # 0.5 in margins
    for section in doc.sections:
        section.top_margin = Inches(0.4)
        section.bottom_margin = Inches(0.4)
        section.left_margin = Inches(0.45)
        section.right_margin = Inches(0.45)
        section.page_width = Inches(8.5)
        section.page_height = Inches(11.0)
        
    # Header
    name_p = doc.add_paragraph()
    name_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    name_p.paragraph_format.space_before = Pt(0)
    name_p.paragraph_format.space_after = Pt(1)
    
    run_name = name_p.add_run("PARTHIBAKANNAN S")
    run_name.font.name = 'Calibri'
    run_name.font.size = Pt(17)
    run_name.font.bold = True
    run_name.font.color.rgb = RGBColor(15, 44, 89)
    
    title_p = doc.add_paragraph()
    title_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    title_p.paragraph_format.space_after = Pt(2)
    run_title = title_p.add_run("Gen AI & Agentic AI Engineer")
    run_title.font.name = 'Calibri'
    run_title.font.size = Pt(11)
    run_title.font.bold = True
    run_title.font.color.rgb = RGBColor(70, 70, 70)
    
    contact_p = doc.add_paragraph()
    contact_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    contact_p.paragraph_format.space_after = Pt(4)
    
    run_c1 = contact_p.add_run("Chennai, India  |  +91 91235 91335  |  ")
    run_c1.font.name = 'Calibri'
    run_c1.font.size = Pt(9)
    add_hyperlink(contact_p, "mailto:parthisivaram45@gmail.com", "parthisivaram45@gmail.com")
    run_c2 = contact_p.add_run("  |  ")
    run_c2.font.name = 'Calibri'
    run_c2.font.size = Pt(9)
    add_hyperlink(contact_p, "https://www.linkedin.com/in/parthibakannan-s", "LinkedIn")
    run_c3 = contact_p.add_run("  |  ")
    run_c3.font.name = 'Calibri'
    run_c3.font.size = Pt(9)
    add_hyperlink(contact_p, "https://github.com/PARTHIBAKANNAN", "GitHub")
    run_c4 = contact_p.add_run("  |  ")
    run_c4.font.name = 'Calibri'
    run_c4.font.size = Pt(9)
    add_hyperlink(contact_p, "https://parthibakannan-portfolio.pages.dev/", "Portfolio")
    
    # Summary
    create_section_header(doc, "Professional Summary")
    sum_p = doc.add_paragraph()
    sum_p.paragraph_format.space_before = Pt(2)
    sum_p.paragraph_format.space_after = Pt(3)
    sum_p.paragraph_format.line_spacing = 1.05
    run_sum = sum_p.add_run(
        "Gen AI & Agentic Systems Engineer with enterprise experience designing, evaluating, and shipping production-grade LLM applications, Hybrid RAG pipelines, and autonomous multi-agent workflows on Azure. Delivered scalable AI systems at Cognizant for Fortune 50 healthcare clients, indexing 1M+ documents with sub-second hybrid retrieval. Microsoft Certified Azure AI Engineer and Anthropic Certified Architect with strong foundations in Python, FastAPI, Claude/GPT architectures, Model Context Protocol (MCP), and LLMOps."
    )
    run_sum.font.name = 'Calibri'
    run_sum.font.size = Pt(9)
    
    # Technical Skills
    create_section_header(doc, "Technical Skills")
    skills = [
        ("Agentic AI & LLMs: ", "Agentic Workflows (ReAct, Multi-Agent Swarms, Planner-Executor), LangChain, LangGraph, Model Context Protocol (MCP), Tool Calling, Prompt Engineering, Structured Outputs (Pydantic)."),
        ("RAG & Search: ", "Hybrid Search (BM25 + Dense Vectors), Azure AI Search, text-embedding-3, Semantic Reranking (Cross-Encoders), Chunking Strategies, Parent-Document Retrieval, Citation Grounding."),
        ("Models & Tooling: ", "Azure OpenAI (GPT-4o), Claude (API, Anthropic Agent SDK, Claude Code), Google Gemini Flash, Vertex AI, Hugging Face, Ollama (Local LLMs), Streamlit, Chainlit."),
        ("LLMOps & Quality: ", "Ragas, DeepEval, Hallucination Reduction, Observability (Langfuse / Azure App Insights), Context Precision/Recall, Safety Guardrails."),
        ("Backend & Cloud: ", "Python (FastAPI, Flask, PyTest), C# (.NET Core / Web API), Azure (OpenAI Service, AI Search, App Service, Service Bus, Cosmos DB, Key Vault), SQL, Git, GitHub Actions, Docker.")
    ]
    for cat, items in skills:
        sp = doc.add_paragraph()
        sp.paragraph_format.space_before = Pt(0)
        sp.paragraph_format.space_after = Pt(1)
        sp.paragraph_format.left_indent = Inches(0.12)
        r1 = sp.add_run("•  " + cat)
        r1.font.name = 'Calibri'
        r1.font.size = Pt(8.8)
        r1.font.bold = True
        r2 = sp.add_run(items)
        r2.font.name = 'Calibri'
        r2.font.size = Pt(8.8)

    # Experience
    create_section_header(doc, "Professional Experience")
    
    # Cognizant
    exp1_p = doc.add_paragraph()
    exp1_p.paragraph_format.space_before = Pt(2)
    exp1_p.paragraph_format.space_after = Pt(1)
    r = exp1_p.add_run("Cognizant Technology Solutions  ")
    r.font.name = 'Calibri'
    r.font.size = Pt(9.5)
    r.font.bold = True
    r = exp1_p.add_run("|  Gen AI Developer")
    r.font.name = 'Calibri'
    r.font.size = Pt(9.5)
    r.font.italic = True
    r = exp1_p.add_run("\tChennai, India | Oct 2024 – Present")
    r.font.name = 'Calibri'
    r.font.size = Pt(8.8)
    exp1_p.paragraph_format.tab_stops.add_tab_stop(Inches(7.6), docx.enum.text.WD_TAB_ALIGNMENT.RIGHT)
    
    bullets_cog = [
        "Architected and shipped an enterprise Hybrid RAG Pipeline on Azure AI Search (BM25 + vector embeddings) across 1,000,000+ healthcare contracts, delivering sub-second semantic search with 100% cited answers.",
        "Built streaming conversational endpoints using Azure OpenAI (GPT-4o) and Server-Sent Events (SSE), reducing time-to-first-token to under 3.5 seconds for enterprise users.",
        "Engineered an asynchronous Contract Comparison Agent leveraging Azure Service Bus queues and chunk-level semantic diffing to process large legal contracts under heavy load.",
        "Integrated custom evaluation metrics and telemetry via Azure App Insights to monitor token budgets, retrieval precision, and latency across all production inference endpoints."
    ]
    for b in bullets_cog:
        bp = doc.add_paragraph()
        bp.paragraph_format.space_before = Pt(0)
        bp.paragraph_format.space_after = Pt(1)
        bp.paragraph_format.left_indent = Inches(0.15)
        r = bp.add_run("•  " + b)
        r.font.name = 'Calibri'
        r.font.size = Pt(8.8)
        
    # NEC
    exp2_p = doc.add_paragraph()
    exp2_p.paragraph_format.space_before = Pt(2)
    exp2_p.paragraph_format.space_after = Pt(1)
    r = exp2_p.add_run("NEC Corporation India  ")
    r.font.name = 'Calibri'
    r.font.size = Pt(9.5)
    r.font.bold = True
    r = exp2_p.add_run("|  Automation & Software Analyst (Apprentice)")
    r.font.name = 'Calibri'
    r.font.size = Pt(9.5)
    r.font.italic = True
    r = exp2_p.add_run("\tChennai, India | Apr 2024 – Oct 2024")
    r.font.name = 'Calibri'
    r.font.size = Pt(8.8)
    exp2_p.paragraph_format.tab_stops.add_tab_stop(Inches(7.6), docx.enum.text.WD_TAB_ALIGNMENT.RIGHT)
    
    bullets_nec = [
        "Automated regression quality workflows using Python scripts, reducing manual QA verification turnaround by 40%.",
        "Built and deployed REST API endpoints and data ingestion pipelines for enterprise client platforms (Bausch & Lomb)."
    ]
    for b in bullets_nec:
        bp = doc.add_paragraph()
        bp.paragraph_format.space_before = Pt(0)
        bp.paragraph_format.space_after = Pt(1)
        bp.paragraph_format.left_indent = Inches(0.15)
        r = bp.add_run("•  " + b)
        r.font.name = 'Calibri'
        r.font.size = Pt(8.8)

    # Key Projects
    create_section_header(doc, "Key Agentic & Gen AI Projects")
    
    # Project 1
    p1 = doc.add_paragraph()
    p1.paragraph_format.space_before = Pt(2)
    p1.paragraph_format.space_after = Pt(1)
    r = p1.add_run("SDLC Autonomous Multi-Agent Delivery System  ")
    r.font.name = 'Calibri'
    r.font.size = Pt(9.3)
    r.font.bold = True
    r = p1.add_run("| Claude Code, Python, MCP, Playwright, JIRA API  ")
    r.font.name = 'Calibri'
    r.font.size = Pt(8.5)
    r.font.italic = True
    add_hyperlink(p1, "https://github.com/PARTHIBAKANNAN", "[GitHub]")
    
    bp1 = doc.add_paragraph()
    bp1.paragraph_format.space_before = Pt(0)
    bp1.paragraph_format.space_after = Pt(1)
    bp1.paragraph_format.left_indent = Inches(0.15)
    r = bp1.add_run("•  Built a multi-agent orchestration workflow automating software delivery (Analysis, Implementation, QA) with a self-healing loop where Playwright test failures auto-feed into reasoning agents before human approval.")
    r.font.name = 'Calibri'
    r.font.size = Pt(8.8)
    
    # Project 2
    p2 = doc.add_paragraph()
    p2.paragraph_format.space_before = Pt(2)
    p2.paragraph_format.space_after = Pt(1)
    r = p2.add_run("PulseHunter AI Copilot & Quant Terminal  ")
    r.font.name = 'Calibri'
    r.font.size = Pt(9.3)
    r.font.bold = True
    r = p2.add_run("| Google Gemini Flash, FastAPI, WebSockets, React  ")
    r.font.name = 'Calibri'
    r.font.size = Pt(8.5)
    r.font.italic = True
    add_hyperlink(p2, "https://trading-dashboard-1.duckdns.org/", "[Live Demo]")
    p2.add_run(" · ")
    add_hyperlink(p2, "https://github.com/PARTHIBAKANNAN/TradeDashBoard", "[GitHub]")
    
    bp2 = doc.add_paragraph()
    bp2.paragraph_format.space_before = Pt(0)
    bp2.paragraph_format.space_after = Pt(1)
    bp2.paragraph_format.left_indent = Inches(0.15)
    r = bp2.add_run("•  Engineered a real-time market surveillance copilot tracking 212+ equities with 250ms WebSocket deltas; designed a deterministic Gemini LLM validation layer with structured JSON schemas to audit breakout traps (CONFIRM vs SKIP_TRAP).")
    r.font.name = 'Calibri'
    r.font.size = Pt(8.8)

    # Project 3
    p3 = doc.add_paragraph()
    p3.paragraph_format.space_before = Pt(2)
    p3.paragraph_format.space_after = Pt(1)
    r = p3.add_run("TheraBot: Autonomous Tool-Calling Voice Agent  ")
    r.font.name = 'Calibri'
    r.font.size = Pt(9.3)
    r.font.bold = True
    r = p3.add_run("| Google Gemini, FastAPI, MongoDB Atlas, Web Audio  ")
    r.font.name = 'Calibri'
    r.font.size = Pt(8.5)
    r.font.italic = True
    add_hyperlink(p3, "https://therabot-beryl.vercel.app/", "[Live Demo]")
    p3.add_run(" · ")
    add_hyperlink(p3, "https://github.com/PARTHIBAKANNAN/therabot", "[GitHub]")
    
    bp3 = doc.add_paragraph()
    bp3.paragraph_format.space_before = Pt(0)
    bp3.paragraph_format.space_after = Pt(1)
    bp3.paragraph_format.left_indent = Inches(0.15)
    r = bp3.add_run("•  Developed a conversational wellness companion with dynamic autonomous tool invocation ([AGENT_ACTION]), bi-directional voice (STT/TTS), and somatic state tracking.")
    r.font.name = 'Calibri'
    r.font.size = Pt(8.8)

    # Certifications
    create_section_header(doc, "Certifications")
    cert_p = doc.add_paragraph()
    cert_p.paragraph_format.space_before = Pt(2)
    cert_p.paragraph_format.space_after = Pt(2)
    r = cert_p.add_run("•  Claude Certified Architect – Foundations (Anthropic)   |   Microsoft Certified: Azure AI Engineer Associate (AI-102)\n•  Microsoft Certified: Azure AI Fundamentals (AI-900)   |   Microsoft Certified: Azure Fundamentals (AZ-900)")
    r.font.name = 'Calibri'
    r.font.size = Pt(8.8)

    # Education
    create_section_header(doc, "Education")
    edu_p = doc.add_paragraph()
    edu_p.paragraph_format.space_before = Pt(2)
    edu_p.paragraph_format.space_after = Pt(0)
    r = edu_p.add_run("•  Diploma in Programming — Indian Institute of Technology (IIT) Madras (Online)  |  2025\n•  B.Tech in Computer Science & Engineering — Dr. M.G.R. Educational and Research Institute  |  2020 – 2024")
    r.font.name = 'Calibri'
    r.font.size = Pt(8.8)

    doc.save(r"c:\Users\parth\Downloads\Projects\parthibakannan-portfolio\Parthibakannan_S_GenAI_Agentic_Resume.docx")
    print("Saved Parthibakannan_S_GenAI_Agentic_Resume.docx")


def build_fullstack_resume():
    doc = docx.Document()
    
    # 0.5 in margins
    for section in doc.sections:
        section.top_margin = Inches(0.4)
        section.bottom_margin = Inches(0.4)
        section.left_margin = Inches(0.45)
        section.right_margin = Inches(0.45)
        section.page_width = Inches(8.5)
        section.page_height = Inches(11.0)
        
    # Header
    name_p = doc.add_paragraph()
    name_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    name_p.paragraph_format.space_before = Pt(0)
    name_p.paragraph_format.space_after = Pt(1)
    
    run_name = name_p.add_run("PARTHIBAKANNAN S")
    run_name.font.name = 'Calibri'
    run_name.font.size = Pt(17)
    run_name.font.bold = True
    run_name.font.color.rgb = RGBColor(15, 44, 89)
    
    title_p = doc.add_paragraph()
    title_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    title_p.paragraph_format.space_after = Pt(2)
    run_title = title_p.add_run("Full Stack & Backend Developer (.NET · Python · Cloud)")
    run_title.font.name = 'Calibri'
    run_title.font.size = Pt(11)
    run_title.font.bold = True
    run_title.font.color.rgb = RGBColor(70, 70, 70)
    
    contact_p = doc.add_paragraph()
    contact_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    contact_p.paragraph_format.space_after = Pt(4)
    
    run_c1 = contact_p.add_run("Chennai, India  |  +91 91235 91335  |  ")
    run_c1.font.name = 'Calibri'
    run_c1.font.size = Pt(9)
    add_hyperlink(contact_p, "mailto:parthisivaram45@gmail.com", "parthisivaram45@gmail.com")
    run_c2 = contact_p.add_run("  |  ")
    run_c2.font.name = 'Calibri'
    run_c2.font.size = Pt(9)
    add_hyperlink(contact_p, "https://www.linkedin.com/in/parthibakannan-s", "LinkedIn")
    run_c3 = contact_p.add_run("  |  ")
    run_c3.font.name = 'Calibri'
    run_c3.font.size = Pt(9)
    add_hyperlink(contact_p, "https://github.com/PARTHIBAKANNAN", "GitHub")
    run_c4 = contact_p.add_run("  |  ")
    run_c4.font.name = 'Calibri'
    run_c4.font.size = Pt(9)
    add_hyperlink(contact_p, "https://parthibakannan-portfolio.pages.dev/", "Portfolio")
    
    # Summary
    create_section_header(doc, "Professional Summary")
    sum_p = doc.add_paragraph()
    sum_p.paragraph_format.space_before = Pt(2)
    sum_p.paragraph_format.space_after = Pt(3)
    sum_p.paragraph_format.line_spacing = 1.05
    run_sum = sum_p.add_run(
        "Full Stack & Backend Developer with production experience building, optimizing, and deploying high-throughput web APIs, microservices, and enterprise systems using C# (.NET Core / ASP.NET MVC), Python (FastAPI / Flask), and Azure Cloud. Proven track record at Cognizant modernizing enterprise healthcare applications for CVS Health, embedding scalable backend services, and owning automated CI/CD pipelines. Strong foundation in distributed architectures, relational/NoSQL databases, and low-latency systems."
    )
    run_sum.font.name = 'Calibri'
    run_sum.font.size = Pt(9)
    
    # Technical Skills
    create_section_header(doc, "Technical Skills")
    skills = [
        ("Backend & Frameworks: ", "C#, .NET 8 / .NET Core, ASP.NET Web API, ASP.NET MVC, Entity Framework Core, Python, FastAPI, Flask, RESTful APIs, Microservices Architecture."),
        ("Frontend & Web: ", "JavaScript (ES6+), TypeScript, React, HTML5, CSS3, WebSockets, Responsive UI Design."),
        ("Cloud & Distributed Systems: ", "Azure App Service, Azure Service Bus, Cosmos DB, Azure Key Vault, Managed Identities, Cloudflare Workers."),
        ("Databases & Data Systems: ", "SQL Server (T-SQL), PostgreSQL, Cosmos DB, Supabase, MongoDB, SQLite, Query Optimization, Indexing."),
        ("DevOps & Testing: ", "Git, GitHub Actions, TeamCity, Octopus Deploy, CI/CD, Docker, NUnit, PyTest, Snyk Security Remediation.")
    ]
    for cat, items in skills:
        sp = doc.add_paragraph()
        sp.paragraph_format.space_before = Pt(0)
        sp.paragraph_format.space_after = Pt(1)
        sp.paragraph_format.left_indent = Inches(0.12)
        r1 = sp.add_run("•  " + cat)
        r1.font.name = 'Calibri'
        r1.font.size = Pt(8.8)
        r1.font.bold = True
        r2 = sp.add_run(items)
        r2.font.name = 'Calibri'
        r2.font.size = Pt(8.8)

    # Experience
    create_section_header(doc, "Professional Experience")
    
    # Cognizant
    exp1_p = doc.add_paragraph()
    exp1_p.paragraph_format.space_before = Pt(2)
    exp1_p.paragraph_format.space_after = Pt(1)
    r = exp1_p.add_run("Cognizant Technology Solutions  ")
    r.font.name = 'Calibri'
    r.font.size = Pt(9.5)
    r.font.bold = True
    r = exp1_p.add_run("|  Software Developer (.NET & Python)")
    r.font.name = 'Calibri'
    r.font.size = Pt(9.5)
    r.font.italic = True
    r = exp1_p.add_run("\tChennai, India | Oct 2024 – Present")
    r.font.name = 'Calibri'
    r.font.size = Pt(8.8)
    exp1_p.paragraph_format.tab_stops.add_tab_stop(Inches(7.6), docx.enum.text.WD_TAB_ALIGNMENT.RIGHT)
    
    bullets_cog = [
        "Developed and deployed high-performance backend microservices in .NET and Python FastAPI supporting enterprise healthcare platforms for CVS Health.",
        "Engineered asynchronous document processing workflows with Azure Service Bus message queues, ensuring resilient handling of peak concurrent user loads.",
        "Integrated modern API endpoints into legacy ASP.NET MVC applications, ensuring backwards compatibility and zero regression in core business logic.",
        "Provisioned and managed cloud infrastructure on Azure App Service with Cosmos DB, Azure Key Vault secrets, and secure Service Principal authentication.",
        "Owned end-to-end CI/CD pipelines across TeamCity, GitHub Actions, and Octopus Deploy, establishing automated unit test suites with NUnit and remediating Snyk security vulnerabilities."
    ]
    for b in bullets_cog:
        bp = doc.add_paragraph()
        bp.paragraph_format.space_before = Pt(0)
        bp.paragraph_format.space_after = Pt(1)
        bp.paragraph_format.left_indent = Inches(0.15)
        r = bp.add_run("•  " + b)
        r.font.name = 'Calibri'
        r.font.size = Pt(8.8)
        
    # NEC
    exp2_p = doc.add_paragraph()
    exp2_p.paragraph_format.space_before = Pt(2)
    exp2_p.paragraph_format.space_after = Pt(1)
    r = exp2_p.add_run("NEC Corporation India  ")
    r.font.name = 'Calibri'
    r.font.size = Pt(9.5)
    r.font.bold = True
    r = exp2_p.add_run("|  Software Development & Automation Analyst")
    r.font.name = 'Calibri'
    r.font.size = Pt(9.5)
    r.font.italic = True
    r = exp2_p.add_run("\tChennai, India | Apr 2024 – Oct 2024")
    r.font.name = 'Calibri'
    r.font.size = Pt(8.8)
    exp2_p.paragraph_format.tab_stops.add_tab_stop(Inches(7.6), docx.enum.text.WD_TAB_ALIGNMENT.RIGHT)
    
    bullets_nec = [
        "Promoted from QA to development in 3 months; designed and shipped ASP.NET Web API endpoints and JavaScript client features for Bausch & Lomb client systems.",
        "Created automated Python ingestion and data verification pipelines, reducing manual verification overhead by 40%.",
        "Built analytical Power BI reporting dashboards connected to SQL Server backends for operational decision-making."
    ]
    for b in bullets_nec:
        bp = doc.add_paragraph()
        bp.paragraph_format.space_before = Pt(0)
        bp.paragraph_format.space_after = Pt(1)
        bp.paragraph_format.left_indent = Inches(0.15)
        r = bp.add_run("•  " + b)
        r.font.name = 'Calibri'
        r.font.size = Pt(8.8)

    # Key Projects
    create_section_header(doc, "Key Backend & Full-Stack Projects")
    
    # Project 1
    p1 = doc.add_paragraph()
    p1.paragraph_format.space_before = Pt(2)
    p1.paragraph_format.space_after = Pt(1)
    r = p1.add_run("PulseHunter & NUKEBOX Low-Latency Quantitative Engine  ")
    r.font.name = 'Calibri'
    r.font.size = Pt(9.3)
    r.font.bold = True
    r = p1.add_run("| Python, FastAPI, WebSockets, React  ")
    r.font.name = 'Calibri'
    r.font.size = Pt(8.5)
    r.font.italic = True
    add_hyperlink(p1, "https://trading-dashboard-1.duckdns.org/", "[Live Terminal]")
    p1.add_run(" · ")
    add_hyperlink(p1, "https://github.com/PARTHIBAKANNAN/TradeDashBoard", "[GitHub]")
    
    bp1 = doc.add_paragraph()
    bp1.paragraph_format.space_before = Pt(0)
    bp1.paragraph_format.space_after = Pt(1)
    bp1.paragraph_format.left_indent = Inches(0.15)
    r = bp1.add_run("•  Engineered a high-throughput financial data backend streaming real-time market ticks across 212+ instruments via binary WebSockets with sub-250ms latency; built a pure mathematical Black-Scholes Greeks engine across 44 options strategy variants.")
    r.font.name = 'Calibri'
    r.font.size = Pt(8.8)
    
    # Project 2
    p2 = doc.add_paragraph()
    p2.paragraph_format.space_before = Pt(2)
    p2.paragraph_format.space_after = Pt(1)
    r = p2.add_run("SmartRide Chennai: Urban Ride-Sharing Platform  ")
    r.font.name = 'Calibri'
    r.font.size = Pt(9.3)
    r.font.bold = True
    r = p2.add_run("| Python (Flask RESTX), PostgreSQL, Leaflet.js, React  ")
    r.font.name = 'Calibri'
    r.font.size = Pt(8.5)
    r.font.italic = True
    add_hyperlink(p2, "https://bike-ride-share.vercel.app/", "[Live App]")
    p2.add_run(" · ")
    add_hyperlink(p2, "https://github.com/PARTHIBAKANNAN/BikeRideShare", "[GitHub]")
    
    bp2 = doc.add_paragraph()
    bp2.paragraph_format.space_before = Pt(0)
    bp2.paragraph_format.space_after = Pt(1)
    bp2.paragraph_format.left_indent = Inches(0.15)
    r = bp2.add_run("•  Built a full-stack mobility service with automated road route matching using OSRM routing engine and PostgreSQL spatial queries, implementing token-based authentication and real-time corridor overlap scoring.")
    r.font.name = 'Calibri'
    r.font.size = Pt(8.8)

    # Project 3
    p3 = doc.add_paragraph()
    p3.paragraph_format.space_before = Pt(2)
    p3.paragraph_format.space_after = Pt(1)
    r = p3.add_run("CrewFix: Home Services Booking Marketplace  ")
    r.font.name = 'Calibri'
    r.font.size = Pt(9.3)
    r.font.bold = True
    r = p3.add_run("| Python, Flask, Vue.js, SQLite, Twilio API  ")
    r.font.name = 'Calibri'
    r.font.size = Pt(8.5)
    r.font.italic = True
    add_hyperlink(p3, "https://github.com/PARTHIBAKANNAN/CrewFix-HomeServiceApp", "[GitHub]")
    
    bp3 = doc.add_paragraph()
    bp3.paragraph_format.space_before = Pt(0)
    bp3.paragraph_format.space_after = Pt(1)
    bp3.paragraph_format.left_indent = Inches(0.15)
    r = bp3.add_run("•  Built a full-featured service marketplace featuring customer role-based access control (RBAC), booking lifecycle management, and SMS notification dispatch via Twilio API.")
    r.font.name = 'Calibri'
    r.font.size = Pt(8.8)

    # Certifications & Awards
    create_section_header(doc, "Certifications & Recognitions")
    cert_p = doc.add_paragraph()
    cert_p.paragraph_format.space_before = Pt(2)
    cert_p.paragraph_format.space_after = Pt(2)
    r = cert_p.add_run("•  Microsoft Certified: Azure AI Engineer Associate (AI-102)   |   Microsoft Certified: Azure Fundamentals (AZ-900)\n•  Global ADM Star Award 2025 (Cognizant)   |   5-Star Gold Badge in SQL (HackerRank Verified Skill)")
    r.font.name = 'Calibri'
    r.font.size = Pt(8.8)

    # Education
    create_section_header(doc, "Education")
    edu_p = doc.add_paragraph()
    edu_p.paragraph_format.space_before = Pt(2)
    edu_p.paragraph_format.space_after = Pt(0)
    r = edu_p.add_run("•  Diploma in Programming — Indian Institute of Technology (IIT) Madras (Online)  |  2025\n•  B.Tech in Computer Science & Engineering — Dr. M.G.R. Educational and Research Institute  |  2020 – 2024")
    r.font.name = 'Calibri'
    r.font.size = Pt(8.8)

    doc.save(r"c:\Users\parth\Downloads\Projects\parthibakannan-portfolio\Parthibakannan_S_FullStack_DotNet_Python_Resume.docx")
    print("Saved Parthibakannan_S_FullStack_DotNet_Python_Resume.docx")

if __name__ == '__main__':
    build_genai_resume()
    build_fullstack_resume()
