/* ==========================================================================
   CurrentIQ UPSC - Master Application Engine
   Features: Router, Theme Handler, Live Scraper Pipeline, AI Chat, Flashcards,
             Interactive UPSC MCQs & Mains Frameworks, and PDF Exporter
   ========================================================================== */

// 1. UPSC CORE ARTICLES DATABASE
const INITIAL_DATABASE = [
    {
        id: "art-1",
        title: "National Green Hydrogen Mission: Setting India's Clean Energy Vector",
        source: "Ministry of New and Renewable Energy (MNRE)",
        pibUrl: "https://pib.gov.in/PressReleasePage.aspx?PRID=1888575",
        date: "May 29, 2026",
        subject: "environment",
        timeframe: "yearly",
        timestamp: 1779870000,
        readTime: "45 Seconds",
        relevanceScore: 9.2,
        priority: "high",
        relevanceReason: "Direct overlap with GS III Renewable Energy, Climate Change mitigation commitments (NDCs), and multiple historical UPSC themes regarding clean technology pathways.",
        summary: {
            what: "The Union Government has announced specialized guidelines for the implementation of the National Green Hydrogen Mission to position India as a global exporter.",
            why: "Aims to achieve a green hydrogen production capacity of 5 MMT (Million Metric Tonnes) per annum by 2030, reducing fossil fuel import dependence and decarbonizing heavy industry.",
            facts: [
                "Target production of 5 MMT of green hydrogen per annum by 2030.",
                "Associated renewable energy capacity addition of about 125 GW by 2030.",
                "Over ₹8 Lakh Crore in total investments, creating 6 lakh clean energy jobs.",
                "Reduces fossil fuel imports by over ₹1 Lakh Crore and abates 50 MMT of annual greenhouse gas emissions."
            ]
        },
        staticLink: {
            topic: "Energy Security & Climate Commitments",
            concepts: ["Intended Nationally Determined Contributions (INDCs)", "Electrolysis Mechanics", "SNG (Synthetic Natural Gas)", "Paris Agreement Targets"]
        },
        pyq: {
            theme: "Renewable Energy Policies & Climate Goals",
            pyqMatch: "UPSC Civil Services Prelims 2022 (Renewable Energy targets) & Mains 2021 (Green Grid Initiative).",
            similarity: "92% Similarity"
        },
        prelims: {
            question: "Consider the following statements regarding the National Green Hydrogen Mission:",
            statements: [
                "1. It targets a minimum green hydrogen production capacity of 5 Million Metric Tonnes (MMT) per annum by 2030.",
                "2. The mission aims to add about 125 GW of associated renewable energy capacity by 2030.",
                "3. It is fully implemented and coordinated by NITI Aayog."
            ],
            options: {
                A: "1 and 2 only",
                B: "2 and 3 only",
                C: "1 and 3 only",
                D: "1, 2 and 3"
            },
            correctOption: "A",
            explanation: "Statements 1 and 2 are correct. The mission targets 5 MMT per annum green hydrogen production and 125 GW of associated renewable energy additions by 2030. Statement 3 is incorrect because the mission is spearheaded by the Ministry of New and Renewable Energy (MNRE), not NITI Aayog, though NITI Aayog provides policy inputs."
        },
        mains: {
            question: "Discuss the strategic significance of the National Green Hydrogen Mission in securing India's energy transition. What are the key technological and infrastructural challenges in its large-scale deployment? (250 words, 15 Marks)",
            keywords: ["Energy Sovereignty", "Decarbonization", "Electrolyzer Efficiency", "Storage & Transportation Grid", "SIGHT Program"],
            framework: {
                intro: "Define Green Hydrogen (produced via electrolysis using renewable power) and introduce the National Green Hydrogen Mission as a dual vector for energy security and net-zero commitments.",
                body: "• Strategic Significance: Reduces fossil import bills (worth ₹1L Cr savings), decarbonizes hard-to-abate sectors (steel, cement, refineries), and aligns with Paris Agreement INDCs.\n• Key Challenges: High cost of water electrolyzers, intensive fresh water requirements (9 liters per kg of H2), absence of dedicated pipeline grids, storage hazards, and high initial capital costs.",
                conclusion: "Emphasize the role of the Strategic Interventions for Green Hydrogen Transition (SIGHT) incentive program and cross-sector partnerships in scaling production to make India a global clean energy hub."
            }
        }
    },
    {
        id: "art-2",
        title: "India Launches Deep Ocean Mission to Explore Polymetallic Nodules",
        source: "Ministry of Earth Sciences (MoES)",
        pibUrl: "https://pib.gov.in/PressReleasePage.aspx?PRID=1727520",
        date: "May 28, 2026",
        subject: "geography",
        timeframe: "yearly",
        timestamp: 1779783600,
        readTime: "55 Seconds",
        relevanceScore: 8.8,
        priority: "high",
        relevanceReason: "Crucial for GS I (Oceanography & Physical Geography) and GS III (Mineral Resources, Deep sea mining policies, and blue economy structures).",
        summary: {
            what: "The Ministry of Earth Sciences has officially launched oceanographic cruises and deep-sea mineral survey platforms under the flagship 'Deep Ocean Mission'.",
            why: "Aims to explore the Central Indian Ocean Basin (CIOB) for polymetallic nodules containing critical strategic minerals like cobalt, nickel, copper, and manganese.",
            facts: [
                "India has been allocated 75,000 sq km in the CIOB by the International Seabed Authority (ISA) for exploratory mining.",
                "Development of 'MATSYA 6000' - a manned deep submergence vehicle capable of carrying 3 humans to a depth of 6,000 meters.",
                "Primary focus is deep-sea mining, ocean climate advisory services, and marine biodiversity exploration.",
                "Supports India's 'Blue Economy' policy target to double contribution to GDP."
            ]
        },
        staticLink: {
            topic: "Oceanography & Maritime Jurisdiction",
            concepts: ["Continental Shelf & Exclusive Economic Zone (EEZ)", "UN Convention on the Law of the Sea (UNCLOS)", "Polymetallic Nodules Formation", "Abyssal Plains Geomorphology"]
        },
        pyq: {
            theme: "Marine Mineral Exploration & International Treaties",
            pyqMatch: "UPSC Mains 2022 (Blue Economy possibilities) & Prelims 2021 (EEZ mineral rights).",
            similarity: "88% Similarity"
        },
        prelims: {
            question: "With reference to the Deep Ocean Mission and polymetallic nodules, consider the following statements:",
            statements: [
                "1. India has exploratory mining rights for polymetallic nodules in the Central Indian Ocean Basin allocated by the International Seabed Authority.",
                "2. 'MATSYA 6000' is an indigenous unmanned robotic glider designed for mapping abyssal trenches.",
                "3. Polymetallic nodules are primarily rich in cobalt, nickel, manganese, and copper."
            ],
            options: {
                A: "1 only",
                B: "1 and 3 only",
                C: "2 and 3 only",
                D: "1, 2 and 3"
            },
            correctOption: "B",
            explanation: "Statements 1 and 3 are correct. India has ISA allocation rights for 75,000 sq km in the CIOB, and these nodules contain cobalt, nickel, manganese, and copper. Statement 2 is incorrect because 'MATSYA 6000' is a *manned* deep submergence vehicle designed to carry 3 humans, not an unmanned robotic glider."
        },
        mains: {
            question: "Assess the geopolitical and economic implications of deep-sea mining in the Central Indian Ocean for India. How does it align with the UNCLOS framework? (250 words, 15 Marks)",
            keywords: ["Blue Economy", "Strategic Autonomy", "International Seabed Authority (ISA)", "Matsya 6000", "Environmental Impact Assessment"],
            framework: {
                intro: "Define the Deep Ocean Mission and the resources in question (polymetallic nodules in abyssal plains). Mention India's pioneering status in ocean exploration.",
                body: "• Economic Implications: Reductions in import reliance for critical minerals (battery tech, electric vehicles, aerospace). Cobalt and Nickel are crucial for tech manufacturing.\n• Geopolitical Implications: Asserts India's maritime presence in the Indian Ocean Region (IOR) counterbalancing regional competitors.\n• UNCLOS Alignment: Explain ISA's role in governing international seabeds as the 'Common Heritage of Mankind'. Discuss compliance with ecological protections.",
                conclusion: "Highlight that deep sea mining must balance mineral security with marine ecological safety, making environmental impact reports mandatory before commercial extraction."
            }
        }
    },
    {
        id: "art-3",
        title: "RBI Framework for Central Bank Digital Currency (CBDC) - e-Rupee",
        source: "Reserve Bank of India (RBI)",
        pibUrl: "https://pib.gov.in/PressReleasePage.aspx?PRID=1880155",
        date: "May 27, 2026",
        subject: "economy",
        timeframe: "monthly",
        timestamp: 1779697200,
        readTime: "60 Seconds",
        relevanceScore: 7.8,
        priority: "medium",
        relevanceReason: "Important for GS III (Indian Economy, Banking, Digital Infrastructure, and Cyber Security policies).",
        summary: {
            what: "The Reserve Bank of India has expanded the wholesale and retail pilots of the e-Rupee, introducing offline transaction capabilities.",
            why: "Aims to lower physical cash management costs, enhance payment efficiency, and mitigate risks associated with private cryptocurrencies.",
            facts: [
                "e-Rupee represents a sovereign digital currency equivalent to physical legal tender.",
                "Features token-based architecture for retail and ledger-based architecture for wholesale.",
                "Can be held in digital wallets offered by participating banks.",
                "New expansion focuses on offline voice-based payments in remote rural sectors."
            ]
        },
        staticLink: {
            topic: "Monetary Policy & Digital Currency",
            concepts: ["Fiat Currency vs Legal Tender", "High-Powered Money (M0)", "Distributed Ledger Technology (DLT)", "Financial Inclusion"]
        },
        pyq: {
            theme: "Digital Banking & Crypto Regulations",
            pyqMatch: "UPSC Prelims 2020 & 2022 (Block chain technology applications and cryptocurrency definitions).",
            similarity: "80% Similarity"
        },
        prelims: {
            question: "Which of the following statements is/are correct regarding the Central Bank Digital Currency (CBDC) or e-Rupee launched by the RBI?",
            statements: [
                "1. It is a digital form of fiat currency and is exchangeable one-to-one with physical cash.",
                "2. It operates as a liability on the balance sheet of commercial banks.",
                "3. It can be transacted without needing a commercial bank account in retail pilots."
            ],
            options: {
                A: "1 only",
                B: "1 and 2 only",
                C: "1 and 3 only",
                D: "1, 2 and 3"
            },
            correctOption: "C",
            explanation: "Statements 1 and 3 are correct. CBDC is a digital fiat currency and can be held directly in wallets, transacting without necessarily using commercial bank account lines. Statement 2 is incorrect because CBDC is a direct liability on the *Reserve Bank of India (Central Bank)*, not commercial banks, acting exactly like physical cash."
        },
        mains: {
            question: "How can Central Bank Digital Currency (CBDC) reshape the payments landscape in India? Evaluate its impact on monetary policy transmission and financial privacy. (150 words, 10 Marks)",
            keywords: ["Sovereign Digital Currency", "Financial Inclusion", "Anonymity vs Traceability", "M0 Money Supply", "Disintermediation"],
            framework: {
                intro: "Define e-Rupee (RBI's sovereign digital cash equivalent) and state its retail and wholesale targets.",
                body: "• Reshaping Payments: Lowers cash printing/handling costs, speeds up cross-border remittances, and introduces secure offline micro-payments.\n• Monetary Policy: Direct tracking of velocity of money, improving transmission, but poses risks of bank disintermediation if retail deposits shift to direct central bank wallets.\n• Financial Privacy: Balance between user anonymity (like cash) and structural audit trails to prevent tax evasion and terror financing.",
                conclusion: "Conclude that CBDC represents a major step towards secure cash-lite economics, provided robust digital protection frameworks are enforced."
            }
        }
    },
    {
        id: "art-4",
        title: "Supreme Court Clarification on Forest Conservation Amendment Act",
        source: "Supreme Court of India",
        pibUrl: "https://pib.gov.in/PressReleasePage.aspx?PRID=1943031",
        date: "May 25, 2026",
        subject: "polity",
        timeframe: "daily",
        timestamp: 1779524400,
        readTime: "50 Seconds",
        relevanceScore: 9.0,
        priority: "high",
        relevanceReason: "High priority for GS II (Judiciary, Constitutional interpretation, and Environment Protection Laws).",
        summary: {
            what: "The Supreme Court issued interim directions clarifying that the broad dictionary definition of 'forest' as per the landmark 1996 T.N. Godavarman case must remain active.",
            why: "Prevents potential de-reservation of vast tracts of unclassed or deemed forest lands that fell outside official records prior to the recent 2023 Amendment Act.",
            facts: [
                "The 2023 Amendment attempted to restrict forest act applicability only to lands officially recorded as forests in govt files.",
                "Supreme Court ruled that state governments must compile comprehensive local lists of 'deemed forests' within a strict timeline.",
                "Maintains environment check balances on developmental activities occurring near protected ecosystems.",
                "Reinforces the concept of environmental rule of law and intergenerational equity."
            ]
        },
        staticLink: {
            topic: "Judicial Review & Environmental Laws",
            concepts: ["Article 21 (Right to Clean Environment)", "Doctrine of Public Trust", "T.N. Godavarman Case (1996)", "Deemed Forest Definitions"]
        },
        pyq: {
            theme: "Forest Rights & Environment Protection Acts",
            pyqMatch: "UPSC Mains 2019 (Forest Rights Act implementation) & Prelims 2023 (Environment Protection Act authorities).",
            similarity: "90% Similarity"
        },
        prelims: {
            question: "Consider the following statements regarding the Forest Conservation Act and judicial definitions in India:",
            statements: [
                "1. The Supreme Court in the T.N. Godavarman case (1996) expanded the definition of forests to include all lands conforming to the dictionary meaning, irrespective of ownership.",
                "2. 'Forest' is currently placed under the Concurrent List of the Seventh Schedule of the Indian Constitution.",
                "3. Deemed forests are those lands that have been officially notified by the Central Government under the Indian Forest Act, 1927."
            ],
            options: {
                A: "1 and 2 only",
                B: "2 and 3 only",
                C: "1 and 3 only",
                D: "1, 2 and 3"
            },
            correctOption: "A",
            explanation: "Statements 1 and 2 are correct. The Godavarman case established dictionary definitions, and Forests were shifted from State to Concurrent List via the 42nd Amendment in 1976. Statement 3 is incorrect because 'deemed forests' are areas that appear to be forests but are *not* officially recorded or notified as such in government files."
        },
        mains: {
            question: "Analyze the conflict between environmental conservation goals and developmental needs in the context of recent amendments to the Forest Conservation Act. How has the judiciary intervened to maintain balance? (250 words, 15 Marks)",
            keywords: ["Godavarman Case", "Intergenerational Equity", "Concurrent List", "Deemed Forests", "Public Trust Doctrine"],
            framework: {
                intro: "Briefly outline the purpose of the Forest Conservation Act (1980) and define the core amendment conflict (restricting act scope to recorded forests vs protecting ecological balance).",
                body: "• Developmental Needs: Easing infrastructure development (border roads, railways, transmission lines), boosting ease of doing business in non-forest lands.\n• Conservation Conflict: Fear of massive eco-fragmentation, loss of protection for 'deemed forests' and indigenous community habitations.\n• Judicial Intervention: Interim stay on narrow definitions, directives to states to submit deemed forest inventories, and reaffirmation of Article 21's environmental mandate.",
                conclusion: "Conclude that developmental sovereignty must integrate sustainable impact frameworks, relying on public consultation and judicial vigilance to prevent ecological regressions."
            }
        }
    },
    {
        id: "art-5",
        title: "Expansion of Primary Agricultural Credit Societies (PACS) Network",
        source: "Ministry of Cooperation",
        pibUrl: "https://pib.gov.in/PressReleasePage.aspx?PRID=1899573",
        date: "May 24, 2026",
        subject: "agriculture",
        timeframe: "monthly",
        timestamp: 1779438000,
        readTime: "40 Seconds",
        relevanceScore: 6.8,
        priority: "medium",
        relevanceReason: "Relevant for GS III (Agriculture Infrastructure, Rural banking, and Cooperative federalism).",
        summary: {
            what: "The Union Cabinet has approved a plan to set up 2 lakh new multi-purpose Primary Agricultural Credit Societies (PACS) over the next five years.",
            why: "Aims to strengthen the cooperative sector, improve access to institutional credit for small farmers, and integrate PACS as digital service hubs.",
            facts: [
                "PACS are the lowest tier of the three-tier Short-Term Cooperative Credit Structure (STCCS) in India.",
                "New PACS will be multi-purpose, allowed to venture into dairy, fishery, and storage warehousing.",
                "Integration with a unified national database to enable seamless direct benefit transfers (DBT) to farmers.",
                "Aims to cover every single Panchayat with at least one active PACS."
            ]
        },
        staticLink: {
            topic: "Cooperative Movements & Rural Credit",
            concepts: ["Three-tier Credit Structure", "97th Constitutional Amendment Act", "NABARD Re-refinancing Models", "Priority Sector Lending (PSL)"]
        },
        pyq: {
            theme: "Cooperative Banks & Rural Economics",
            pyqMatch: "UPSC Prelims 2020 (PACS functions) & Mains 2021 (Cooperative societies impact).",
            similarity: "85% Similarity"
        },
        prelims: {
            question: "Regarding Primary Agricultural Credit Societies (PACS) in India, which of the following statements is/are correct?",
            statements: [
                "1. PACS represent the grassroot-level tier of the Short-Term Cooperative Credit Structure in India.",
                "2. They are directly regulated and governed under the banking licensing norms of the Reserve Bank of India.",
                "3. They can provide credit and also establish agricultural warehousing and input distribution centers."
            ],
            options: {
                A: "1 only",
                B: "1 and 3 only",
                C: "2 and 3 only",
                D: "1, 2 and 3"
            },
            correctOption: "B",
            explanation: "Statements 1 and 3 are correct. PACS are the grassroot tier, and under new guidelines, they operate as multi-purpose centers including storage and input supply. Statement 2 is incorrect because PACS are cooperative societies registered under State laws and are *not* directly regulated or licensed by the RBI as commercial banks are, though they receive refinancing support through NABARD and cooperative channels."
        },
        mains: {
            question: "Evaluate the role of Primary Agricultural Credit Societies (PACS) in bolstering agricultural infrastructure and credit access in rural India. (150 words, 10 Marks)",
            keywords: ["Short-term Cooperative Credit", "NABARD", "Financial Inclusion", "Multi-purpose Cooperatives", "Storage Infrastructure"],
            framework: {
                intro: "Identify PACS as the grassroot level of cooperative credit, serving small and marginal farmers directly.",
                body: "• Bolstering Credit: Direct, local-level institutional credit with minimal bureaucratic delays, protecting farmers from informal money lenders.\n• Infrastructure Support: Transformation into multi-purpose hubs (fertilizer distribution, custom hiring centers, warehousing, dairy collection) bridging the cold-chain gap.\n• Digitalization Impact: Enhanced accountability, reduced leakages via direct transfers, and integration with credit registries.",
                conclusion: "Highlight that capacity building, operational autonomy, and computerization are critical to preventing political capture and ensuring PACS viability."
            }
        }
    }
];

// EXTRA DYNAMIC ARTICLES (INJECTED BY SCRAPER)
const DYNAMIC_PIB_ARTICLES = [
    {
        id: "art-dyn-1",
        title: "Cabinet Approves Strategic IPEF Agreement on Supply Chain Resilience",
        source: "Ministry of Commerce and Industry",
        pibUrl: "https://pib.gov.in/PressReleasePage.aspx?PRID=2008401",
        date: "May 30, 2026",
        subject: "ir",
        timeframe: "daily",
        timestamp: 1779957000,
        readTime: "50 Seconds",
        relevanceScore: 9.1,
        priority: "high",
        relevanceReason: "High relevance for GS II (International Relations, Bilateral & Multilateral Agreements, and global trade corridors).",
        summary: {
            what: "The Union Cabinet has ratified the landmark Supply Chain Agreement under the Indo-Pacific Economic Framework for Prosperity (IPEF).",
            why: "Aims to diversify supply chains, reduce dependence on single-source manufacturing hubs (like China), and establish early warning systems for critical sector supply blockages.",
            facts: [
                "IPEF comprises 14 partner countries representing over 40% of global GDP.",
                "Establishment of three new bodies: IPEF Supply Chain Council, Crisis Response Network, and Labor Rights Advisory Board.",
                "Focuses on securing critical minerals, semiconductor lines, pharmaceuticals, and green technology inputs.",
                "India maintains a strategic balance, participating actively in the supply chain pillar while opting out of trade pillars initially."
            ]
        },
        staticLink: {
            topic: "Global Trade Alliances & Supply Chains",
            concepts: ["IPEF Four Pillars", "Supply Chain Diversification", "Friend-shoring vs Near-shoring", "Strategic Resource Security"]
        },
        pyq: {
            theme: "Indo-Pacific Groupings & Geo-economics",
            pyqMatch: "UPSC Mains 2023 (IPEF vs G20 trade dynamics) & Prelims 2022 (Quad supply chains).",
            similarity: "91% Similarity"
        },
        prelims: {
            question: "Consider the following statements regarding the Indo-Pacific Economic Framework (IPEF):",
            statements: [
                "1. It is a comprehensive free trade agreement establishing common tariff reductions across all member states.",
                "2. The framework is structured around four pillars, and India has joined the Supply Chain Resilience agreement.",
                "3. It represents a significant portion of global economic output, accounting for over 40% of global GDP."
            ],
            options: {
                A: "1 and 2 only",
                B: "2 and 3 only",
                C: "1 and 3 only",
                D: "1, 2 and 3"
            },
            correctOption: "B",
            explanation: "Statements 2 and 3 are correct. IPEF features four pillars (Trade, Supply Chains, Clean Economy, Fair Economy) and represents 40% of GDP. Statement 1 is incorrect because IPEF is *not* a traditional Free Trade Agreement; it does not involve market access tariff negotiations, focusing instead on standards, supply chain networks, and clean economies."
        },
        mains: {
            question: "Examine the strategic value of India's participation in the Indo-Pacific Economic Framework (IPEF). How does it help in counterbalancing supply chain concentration in East Asia? (250 words, 15 Marks)",
            keywords: ["IPEF", "Supply Chain Resilience", "Friend-shoring", "Strategic Trade Corridors", "Indo-Pacific Strategy"],
            framework: {
                intro: "Introduce IPEF as a US-led regional economic initiative of 14 nations, framing India's participation as a bid for secure supply channels.",
                body: "• Strategic Value: Access to early warning systems for critical components (semiconductors, raw materials), technological collaboration, and clean energy finance.\n• Counterbalancing Concentration: Establishes alternative manufacturing supply corridors ('friend-shoring'), reducing vulnerabilities from unilateral supply blockades or trade embargoes in East Asia.\n• India's Stance: Explain why India participates in resilient pillars (Pillars II, III, IV) while maintaining strategic space on digital trade restrictions.",
                conclusion: "Conclude that IPEF provides a multilateral, geo-economic shield, helping India secure inputs for its industrial expansion and domestic manufacturing goals."
            }
        }
    },
    {
        id: "art-dyn-2",
        title: "Digital Personal Data Protection (DPDP) Act Enforcement Guidelines",
        source: "Ministry of Electronics and Information Technology (MeitY)",
        pibUrl: "https://pib.gov.in/PressReleasePage.aspx?PRID=1947703",
        date: "May 30, 2026",
        subject: "polity",
        timeframe: "daily",
        timestamp: 1779958000,
        readTime: "60 Seconds",
        relevanceScore: 9.3,
        priority: "high",
        relevanceReason: "Very High importance for GS II (Fundamental Rights, Information Security governance, and Regulatory Commissions).",
        summary: {
            what: "MeitY has released the operational guidelines and rules for the establishment of the Data Protection Board (DPB) of India under the DPDP Act.",
            why: "Creates a robust legal pathway to address grievances, fine data fiduciaries for breaches, and enforce citizen's rights to personal data privacy.",
            facts: [
                "Establishes citizens as 'Data Principals' and companies processing data as 'Data Fiduciaries'.",
                "Fines of up to ₹250 Crore for failing to prevent massive personal data breaches or secure user data.",
                "Mandates explicit, specific, and unconditional consent architectures before processing personal data.",
                "Protects children's digital safety by prohibiting tracking, behavioral monitoring, or targeted advertisements."
            ]
        },
        staticLink: {
            topic: "Fundamental Rights & Privacy Rights",
            concepts: ["Article 21 & K.S. Puttaswamy Judgment", "Data Sovereignty & Localization", "Data Fiduciary vs Data Principal", "Regulatory Commissions Mandate"]
        },
        pyq: {
            theme: "Privacy Rights & Regulatory Frameworks",
            pyqMatch: "UPSC Prelims 2021 (Right to Privacy as part of Article 21) & Mains 2022 (Data protection challenges).",
            similarity: "94% Similarity"
        },
        prelims: {
            question: "With reference to the Digital Personal Data Protection (DPDP) Act, consider the following statements:",
            statements: [
                "1. It designates the individual whose personal data is being processed as a 'Data Principal'.",
                "2. The Data Protection Board of India is an autonomous statutory body empowered to resolve data protection disputes and levy financial penalties.",
                "3. It completely prohibits any cross-border data transfer to maintain absolute sovereign localization."
            ],
            options: {
                A: "1 only",
                B: "1 and 2 only",
                C: "2 and 3 only",
                D: "1, 2 and 3"
            },
            correctOption: "B",
            explanation: "Statements 1 and 2 are correct. The citizen is the Data Principal, and the DPB is a statutory body empowered to resolve grievances and levy penalties. Statement 3 is incorrect because the Act permits cross-border transfers of data unless specifically restricted or blacklisted by the government, rather than completely prohibiting all cross-border flows."
        },
        mains: {
            question: "Evaluate the key provisions of the Digital Personal Data Protection (DPDP) Act. To what extent does it balance the fundamental Right to Privacy with the growth of India's digital economy? (250 words, 15 Marks)",
            keywords: ["Puttaswamy Case", "Article 21", "Data Principal & Fiduciary", "Consent Architecture", "Regulatory Compliance"],
            framework: {
                intro: "Define the DPDP Act as India's primary legislative framework for data privacy, originating from the landmark K.S. Puttaswamy v. Union of India (2017) judgment.",
                body: "• Privacy Protections: Strict consent mandates, active rights of correction/erasure, financial accountability for breaches (up to ₹250Cr), and special rules for child safety.\n• Economic Growth Balance: Flexible cross-border data transfers, exclusion of complex criminal liabilities (focusing on civil financial penalties instead), and exemptions for startups and research.\n• Challenges: Centralized powers in DPB nominations, state exemptions that might raise surveillance concerns, and high compliance burdens for smaller digital platforms.",
                conclusion: "Highlight that the successful implementation of the DPDP Act relies on the independent functioning of the Data Protection Board to protect citizen privacy without strangling startup innovation."
            }
        }
    }
];

// FLASHCARDS DATABASE
const FLASHCARDS = [
    {
        subject: "GS III - ENVIRONMENT",
        prompt: "What is the core target of India's National Green Hydrogen Mission by 2030?",
        answer: "• Production target: **5 Million Metric Tonnes (MMT)** of green hydrogen per annum by 2030.<br>• Energy additions: ~**125 GW** of associated renewable power capacity.<br>• Expected impact: Over ₹8 Lakh Crore in total investments, creation of 6 lakh clean tech jobs, and reduction of ₹1 Lakh Crore in fossil fuel imports."
    },
    {
        subject: "GS I - GEOGRAPHY & MINERALS",
        prompt: "What are Polymetallic Nodules (PMNs) and where has India secured exploration rights?",
        answer: "• Definition: Potato-shaped rock formations sitting on abyssal plains rich in high-value strategic minerals.<br>• Elements: Copper, Nickel, Cobalt, Manganese, and Iron.<br>• India's Rights: Secured exploration rights over **75,000 sq km** in the **Central Indian Ocean Basin (CIOB)**, allocated by the International Seabed Authority (ISA)."
    },
    {
        subject: "GS III - MONETARY POLICY",
        prompt: "How does the Central Bank Digital Currency (CBDC) differ from a commercial bank deposit?",
        answer: "• Direct Liability: CBDC (e-Rupee) is a direct sovereign liability of the **Reserve Bank of India (Central Bank)**. A commercial deposit is a liability of that specific bank.<br>• Security: CBDC is risk-free legal tender backed by state gold/assets. Deposits carry credit risk (covered by DICGC insurance only up to ₹5 Lakhs)."
    },
    {
        subject: "GS II - POLITY & FORESTS",
        prompt: "What is the significance of the 1996 T.N. Godavarman Supreme Court judgment?",
        answer: "• Extended Protection: Shifted forest protection scope from just 'formally recorded forests' to any land conforming to the **dictionary meaning of forests**, irrespective of ownership.<br>• Deemed Forests: Created the concept of deemed forests (areas looking like forest ecosystems but not registered in govt logs) which remain protected."
    },
    {
        subject: "GS III - AGRICULTURE BANKING",
        prompt: "What is the three-tier Cooperative Credit Structure in India? Where do PACS fit?",
        answer: "• Structure: 1. State Cooperative Banks (Apex State Level)<br>2. District Central Cooperative Banks (District Level)<br>3. Primary Agricultural Credit Societies (PACS - Grassroot Panchayat Level).<br>• PACS: Act as the direct touchpoint providing short-term crop loans and input supplies to small/marginal farmers."
    }
];

// 2. MASTER CONTROLLER CLASS
class UPSCApp {
    constructor() {
        this.articles = [];
        this.bookmarks = [];
        this.solvedQuizzes = {};
        
        this.currentFlashcardIndex = 0;
        this.flashcardState = new Array(FLASHCARDS.length).fill(null); // 'gotit' or 'review'
        
        this.activeView = "dashboard";
        this.theme = localStorage.getItem("upsc_theme") || "dark";
        
        this.activeTimeframeFilter = "daily";
        this.activeSortOrder = "newest";
        
        this.init();
    }
    
    async loadAllData() {
        try {
            // Load all articles
            const articlesResponse = await fetch('/api/articles');
            this.articles = await articlesResponse.json();

            // Load bookmarked IDs
            const bookmarksResponse = await fetch('/api/bookmarks');
            this.bookmarks = await bookmarksResponse.json();

            // Load solved quizzes
            const solvedResponse = await fetch('/api/solved-quizzes');
            this.solvedQuizzes = await solvedResponse.json();
        } catch (error) {
            console.error("Failed to load data from API server:", error);
        }
    }
    
    async init() {
        this.setupTheme();
        this.setupCountdown();
        this.setupNavigation();
        this.setupTerminalSimulator();
        this.setupChatAssistant();
        this.setupFlashcards();
        this.setupExportCentre();
        this.setupFiltering();
        
        await this.loadAllData();
        
        this.renderDashboard();
        this.renderFeed();
        this.renderSubjectHub();

        // Simulated Auto-Cron updates (runs automatically if not triggered manually after 10s)
        this.setupAutoScraper();
    }
    
    setupAutoScraper() {
        this.autoScrapeTimeout = setTimeout(() => {
            // Only trigger if not already triggered manually
            const triggerBtn = document.getElementById("btn-trigger-scraper");
            if (triggerBtn && !triggerBtn.hasAttribute("disabled") && !this.manualScrapeTriggered) {
                const term = document.getElementById("terminal-output");
                const time = new Date().toTimeString().split(" ")[0];
                
                term.innerHTML += `
                    <div class="terminal-log-row">
                        <span class="terminal-time">[${time}]</span>
                        <span class="terminal-info" style="color:#a7f3d0;"><i class="fa-solid fa-clock-rotate-left"></i> [AUTO-CRON] Launching scheduled background hourly crawl of government portals...</span>
                    </div>
                `;
                term.scrollTop = term.scrollHeight;
                
                // Trigger the scraper process
                triggerBtn.click();
            }
        }, 10000); // Trigger automatically after 10 seconds of inactivity
    }
    
    // THEME MANAGEMENT
    setupTheme() {
        const toggleBtn = document.getElementById("theme-toggle");
        
        const applyTheme = (themeName) => {
            document.documentElement.setAttribute("data-theme", themeName);
            if (themeName === "light") {
                toggleBtn.innerHTML = '<i class="fa-solid fa-sun" style="color: #f59e0b;"></i>';
            } else {
                toggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
            }
            localStorage.setItem("upsc_theme", themeName);
            this.theme = themeName;
        };
        
        applyTheme(this.theme);
        
        toggleBtn.addEventListener("click", () => {
            const nextTheme = this.theme === "dark" ? "light" : "dark";
            applyTheme(nextTheme);
        });
    }
    
    // COUNTDOWN TIMER
    setupCountdown() {
        const timerText = document.getElementById("countdown");
        // Target Date: May 31, 2026 (Mock Prelims date)
        const targetDate = new Date("2026-05-31T09:30:00").getTime();
        
        const updateTimer = () => {
            const now = new Date().getTime();
            const distance = targetDate - now;
            
            if (distance < 0) {
                timerText.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> UPSC Prelims 2026 is LIVE!';
                return;
            }
            
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            
            timerText.innerHTML = `<i class="fa-solid fa-hourglass-half" style="color:hsl(var(--primary));"></i> UPSC Prelims Countdown: <strong>${days}d ${hours}h ${minutes}m</strong>`;
        };
        
        updateTimer();
        setInterval(updateTimer, 60000);
    }
    
    // NAVIGATION ROUTER
    setupNavigation() {
        const menuItems = document.querySelectorAll(".sidebar-menu .menu-item");
        const views = document.querySelectorAll(".content-view");
        
        menuItems.forEach(item => {
            item.addEventListener("click", (e) => {
                e.preventDefault();
                const target = item.getAttribute("data-target");
                
                // Toggle active menu item
                menuItems.forEach(mi => mi.classList.remove("active"));
                item.classList.add("active");
                
                // Toggle active view panel
                views.forEach(v => v.classList.remove("active"));
                const targetView = document.getElementById(`view-${target}`);
                if (targetView) {
                    targetView.classList.add("active");
                }
                
                this.activeView = target;
                
                // Specific view loads
                if (target === "dashboard") {
                    this.renderDashboard();
                } else if (target === "feed") {
                    this.renderFeed();
                } else if (target === "subjects") {
                    this.renderSubjectHub();
                }
                
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });
        
        // Wire top-right header priority pills to filter feed
        const wireHeaderPill = (pillId, priority) => {
            const pill = document.getElementById(pillId);
            if (pill) {
                pill.addEventListener("click", () => {
                    // Route to Feed
                    const feedMenu = document.querySelector('[data-target="feed"]');
                    if (feedMenu) feedMenu.click();
                    
                    // Reset subject pills to show all so filter works
                    const allSubjectPill = document.querySelector('.subject-pill[data-subject="all"]');
                    if (allSubjectPill) {
                        document.querySelectorAll('.subject-pill').forEach(p => p.classList.remove('active'));
                        allSubjectPill.classList.add('active');
                    }

                    // Reset timeframe tab styles since priority search spans all timeframes
                    document.querySelectorAll('.timeframe-btn').forEach(btn => btn.classList.remove('active'));
                    
                    // Filter by Priority
                    const searchInput = document.getElementById("feed-search");
                    if (searchInput) {
                        searchInput.value = `priority:${priority}`;
                        this.renderFeed();
                    }
                });
            }
        };
        wireHeaderPill("pill-high-count", "high");
        wireHeaderPill("pill-med-count", "medium");
        wireHeaderPill("pill-low-count", "low");
    }
    
    // DYNAMIC STAT COUNTS & DASHBOARD RENDER
    renderDashboard() {
        const highCount = this.articles.filter(a => a.priority === "high").length;
        const medCount = this.articles.filter(a => a.priority === "medium").length;
        const lowCount = this.articles.filter(a => a.priority === "low").length;
        
        // (Dashboard priority widgets removed from DOM)
        
        // Set Header Pills Counts
        document.getElementById("pill-high-count").innerHTML = `<i class="fa-solid fa-fire"></i> High: ${highCount}`;
        document.getElementById("pill-med-count").innerHTML = `<i class="fa-solid fa-thumbtack"></i> Med: ${medCount}`;
        document.getElementById("pill-low-count").innerHTML = `<i class="fa-solid fa-book-open-reader"></i> Low: ${lowCount}`;
        
        // Update Gauges progress (Mocked syllabus status based on read articles / bookmarks)
        const polityVal = 75;
        const economyVal = 60;
        const envVal = 92;
        const irVal = 50;
        
        const setGauge = (idText, idFill, value) => {
            document.getElementById(idText).textContent = `${value}%`;
            const fillCirc = document.getElementById(idFill);
            const dashArray = 125.6; // 2 * pi * r (r=20)
            const offset = dashArray - (value / 100) * dashArray;
            fillCirc.setAttribute("stroke-dashoffset", offset);
        };
        
        setGauge("gauge-polity-text", "gauge-polity-fill", polityVal);
        setGauge("gauge-economy-text", "gauge-economy-fill", economyVal);
        setGauge("gauge-environment-text", "gauge-environment-fill", envVal);
        setGauge("gauge-ir-text", "gauge-ir-fill", irVal);
        
        // Highlight feed: top 2 highest score articles
        const sorted = [...this.articles].sort((a,b) => b.relevanceScore - a.relevanceScore).slice(0, 2);
        const highlightsContainer = document.getElementById("dashboard-highlights-feed");
        highlightsContainer.innerHTML = "";
        
        sorted.forEach(art => {
            highlightsContainer.appendChild(this.buildArticleCard(art));
        });
    }
    
    // MAIN ARTICLES FEED BUILDER & RENDER
    renderFeed() {
        const feedContainer = document.getElementById("main-articles-feed");
        feedContainer.innerHTML = "";
        
        const filter = document.querySelector(".subject-pill.active").getAttribute("data-subject");
        const searchQuery = document.getElementById("feed-search").value.toLowerCase().trim();
        
        let list = [...this.articles];
        
        // 1. Timeframe Filtering (Skip for bookmarks or when priority filter is active)
        if (filter !== "bookmarks" && !searchQuery.startsWith("priority:")) {
            list = list.filter(a => a.timeframe === this.activeTimeframeFilter);
        }
        
        // 2. Subject/Filter Pill Filtering
        if (filter === "bookmarks") {
            list = list.filter(a => this.bookmarks.includes(a.id));
        } else if (filter !== "all") {
            list = list.filter(a => a.subject === filter);
        }
        
        // 3. Search Query Filtering (Includes priority mapping like priority:high)
        if (searchQuery) {
            if (searchQuery.startsWith("priority:")) {
                const prio = searchQuery.replace("priority:", "");
                list = list.filter(a => a.priority === prio);
            } else {
                list = list.filter(a => 
                    a.title.toLowerCase().includes(searchQuery) ||
                    a.source.toLowerCase().includes(searchQuery) ||
                    a.subject.toLowerCase().includes(searchQuery) ||
                    a.relevanceReason.toLowerCase().includes(searchQuery)
                );
            }
        }
        
        // 4. Sorting logic
        if (this.activeSortOrder === "newest") {
            list.sort((a, b) => b.timestamp - a.timestamp);
        } else if (this.activeSortOrder === "importance") {
            list.sort((a, b) => b.relevanceScore - a.relevanceScore);
        }
        
        if (list.length === 0) {
            feedContainer.innerHTML = `
                <div class="glass-card" style="text-align: center; padding: 48px; color: var(--text-secondary);">
                    <i class="fa-solid fa-box-open" style="font-size: 48px; color: var(--text-muted); margin-bottom: 16px; display:block;"></i>
                    <h3>No articles match your filters.</h3>
                    <p style="margin-top:8px;">Try adjusting your timeframe, keywords, subject filters, or trigger the PIB Scraper.</p>
                </div>
            `;
            return;
        }
        
        list.forEach(art => {
            feedContainer.appendChild(this.buildArticleCard(art));
        });
    }
    
    // SUBJECT HUB VIEW RENDER
    renderSubjectHub() {
        const activeSubjectText = document.getElementById("subject-feed-title");
        const container = document.getElementById("subject-hub-feed");
        container.innerHTML = "";
        
        // By default, show polity in Subject Hub, or dynamic select
        const selectedSub = this.activeSubjectHubFilter || "polity";
        activeSubjectText.innerHTML = `<i class="fa-solid fa-filter"></i> Curated GS Syllabus: ${selectedSub.toUpperCase()}`;
        
        const list = this.articles.filter(a => a.subject === selectedSub);
        
        if (list.length === 0) {
            container.innerHTML = `
                <div class="glass-card" style="text-align: center; padding: 48px; color: var(--text-secondary);">
                    <i class="fa-solid fa-box-open" style="font-size: 32px; color: var(--text-muted); margin-bottom: 12px; display:block;"></i>
                    <h4>No articles found for ${selectedSub.toUpperCase()}.</h4>
                    <p style="margin-top:6px;">Hit "Trigger Scraper" to see if new articles load for this GS syllabus subject.</p>
                </div>
            `;
            return;
        }
        
        list.forEach(art => {
            container.appendChild(this.buildArticleCard(art));
        });
    }
    
    selectSubjectFilter(subjName) {
        this.activeSubjectHubFilter = subjName;
        this.renderSubjectHub();
        // Scroll down to subject list
        const feedTitle = document.getElementById("subject-feed-title");
        if (feedTitle) {
            feedTitle.scrollIntoView({ behavior: "smooth" });
        }
    }
    
    // DOM ARTICLE CARD GENERATION
    buildArticleCard(art) {
        const card = document.createElement("article");
        card.className = `glass-card article-card relevance-${art.priority}`;
        card.id = `card-${art.id}`;
        
        const isBookmarked = this.bookmarks.includes(art.id);
        const solvedState = this.solvedQuizzes[art.id] || null; // { chosen: 'A', correct: true }
        
        card.innerHTML = `
            <!-- Top Meta Details -->
            <div class="article-meta-row">
                <span class="article-subject-badge">${art.subject}</span>
                <span class="article-relevance-pill ${art.priority}-tier">
                    <i class="fa-solid fa-circle-nodes"></i> UPSC Score: ${art.relevanceScore}/10
                </span>
                <a href="${art.pibUrl}" target="_blank" class="article-source" title="Open official government release page">
                    <i class="fa-solid fa-building"></i> ${art.source} <i class="fa-solid fa-up-right-from-square" style="font-size: 10px; color: var(--text-muted); margin-left: 2px;"></i>
                </a>
                <span class="article-readtime"><i class="fa-solid fa-clock"></i> ${art.readTime} Read</span>
            </div>
            
            <!-- Card Main Header -->
            <div class="article-main-header">
                <h3 class="article-title">${art.title}</h3>
                <div class="article-header-actions">
                    <button class="action-btn-circle ${isBookmarked ? 'active' : ''}" data-action="bookmark" title="Save this article for offline revision">
                        <i class="fa-solid fa-star"></i>
                    </button>
                </div>
            </div>
            
            <p style="color:var(--text-secondary); font-size:13px; line-height:1.5; margin-bottom:18px;">
                <strong>Relevance Reason:</strong> ${art.relevanceReason}
            </p>
            
            <!-- Internal Tab Selector -->
            <div class="card-tabs">
                <button class="card-tab active" data-tab="summary">60s Summary</button>
                <button class="card-tab" data-tab="mapping">Syllabus & PYQ</button>
                <button class="card-tab" data-tab="quiz">AI Questions</button>
            </div>
            
            <!-- TAB 1: 60s Summary -->
            <div class="card-tab-content active" id="tab-summary-${art.id}">
                <div class="summary-block">
                    <div>
                        <h4 class="summary-section-title">What Happened?</h4>
                        <p>${art.summary.what}</p>
                    </div>
                    <div>
                        <h4 class="summary-section-title">Why in News?</h4>
                        <p>${art.summary.why}</p>
                    </div>
                    <div>
                        <h4 class="summary-section-title">Key takeaways for UPSC</h4>
                        <ul class="summary-facts-list">
                            ${art.summary.facts.map(fact => `<li>${fact}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
            
            <!-- TAB 2: Syllabus Mapping & PYQs -->
            <div class="card-tab-content" id="tab-mapping-${art.id}">
                <div class="mapping-block">
                    <div class="static-link-card">
                        <h4 class="summary-section-title"><i class="fa-solid fa-book"></i> Static Syllabus Linkage</h4>
                        <p style="margin-top:6px; font-weight:600; font-size:13px;">${art.staticLink.topic}</p>
                        <div class="syllabus-pills">
                            ${art.staticLink.concepts.map(c => `<span class="syllabus-pill">${c}</span>`).join('')}
                        </div>
                    </div>
                    
                    <div class="pyqs-card">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                            <h4 class="summary-section-title" style="color:hsl(var(--amber)); margin-bottom:0;">
                                <i class="fa-solid fa-award"></i> Related PYQs
                            </h4>
                            <span class="syllabus-pill" style="background:rgba(245, 158, 11, 0.2); color:hsl(var(--amber)); border:none;">
                                ${art.pyq.similarity}
                            </span>
                        </div>
                        <p style="font-size:13px; font-weight:600;">Theme: ${art.pyq.theme}</p>
                        <div class="pyq-item">
                            <span class="pyq-year">Past Papers</span>
                            <span style="font-size:12px; color:var(--text-secondary);">${art.pyq.pyqMatch}</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- TAB 3: MCQ Quiz & Mains Framework -->
            <div class="card-tab-content" id="tab-quiz-${art.id}">
                <div class="ai-questions-block">
                    <!-- MCQ Section -->
                    <div class="mcq-simulator-card" id="mcq-container-${art.id}">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                            <span class="flashcard-subject" style="color:hsl(var(--primary));"><i class="fa-solid fa-circle-question"></i> Prelims MCQ Simulator</span>
                            <span class="syllabus-pill" style="font-size:10px;">1 Mark</span>
                        </div>
                        <p class="mcq-question">${art.prelims.question}</p>
                        <ul class="mcq-statements">
                            ${art.prelims.statements.map(stmt => `<li>${stmt}</li>`).join('')}
                        </ul>
                        
                        <div class="mcq-options-grid">
                            ${Object.entries(art.prelims.options).map(([optKey, optVal]) => {
                                let btnClass = "";
                                if (solvedState) {
                                    if (optKey === art.prelims.correctOption) btnClass = "correct";
                                    else if (optKey === solvedState.chosen) btnClass = "wrong";
                                }
                                return `
                                    <button class="mcq-option-btn ${btnClass}" data-option="${optKey}" ${solvedState ? 'disabled' : ''}>
                                        <strong>${optKey}.</strong> ${optVal}
                                    </button>
                                `;
                            }).join('')}
                        </div>
                        
                        <div class="mcq-explanation" id="mcq-expl-${art.id}" style="${solvedState ? 'display:block;' : 'display:none;'}">
                            <strong style="color:hsl(var(--emerald));"><i class="fa-solid fa-circle-check"></i> Correct Answer: ${art.prelims.correctOption}</strong>
                            <p style="margin-top:6px; color:var(--text-secondary);">${art.prelims.explanation}</p>
                        </div>
                    </div>
                    
                    <!-- Mains Section -->
                    <div class="mains-question-card">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                            <span class="flashcard-subject" style="color:hsl(var(--gold));"><i class="fa-solid fa-pen-nib"></i> Mains Practice Framework</span>
                            <span class="syllabus-pill" style="font-size:10px; background:rgba(245, 158, 11, 0.15); color:hsl(var(--gold)); border:none;">15 Marks</span>
                        </div>
                        <p class="mains-question"><strong>Q.</strong> ${art.mains.question}</p>
                        
                        <div style="margin-bottom:12px;">
                            <span style="font-size:11px; font-weight:800; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.05em;">Key Keywords:</span>
                            <div class="syllabus-pills" style="margin-top:4px;">
                                ${art.mains.keywords.map(k => `<span class="syllabus-pill" style="border-color:rgba(245, 158, 11, 0.2); color:hsl(var(--gold));">${k}</span>`).join('')}
                            </div>
                        </div>
                        
                        <button class="framework-toggle-btn" data-action="toggle-framework">Show Model Structure</button>
                        
                        <div class="mains-framework-content" id="mains-fw-${art.id}">
                            <p style="margin-bottom:8px;"><strong>Introduction:</strong><br><span style="color:var(--text-secondary);">${art.mains.framework.intro}</span></p>
                            <p style="margin-bottom:8px;"><strong>Body Structure:</strong><br><span style="color:var(--text-secondary); white-space:pre-wrap;">${art.mains.framework.body}</span></p>
                            <p><strong>Conclusion:</strong><br><span style="color:var(--text-secondary);">${art.mains.framework.conclusion}</span></p>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // EVENT LISTENER WIRE-UPS INSIDE CARD
        
        // 1. Tab switching
        const tabs = card.querySelectorAll(".card-tab");
        tabs.forEach(tab => {
            tab.addEventListener("click", () => {
                tabs.forEach(t => t.classList.remove("active"));
                tab.classList.add("active");
                
                const tabTarget = tab.getAttribute("data-tab");
                const contentBlocks = card.querySelectorAll(".card-tab-content");
                contentBlocks.forEach(cb => cb.classList.remove("active"));
                
                if (tabTarget === "summary") card.querySelector(`#tab-summary-${art.id}`).classList.add("active");
                if (tabTarget === "mapping") card.querySelector(`#tab-mapping-${art.id}`).classList.add("active");
                if (tabTarget === "quiz") card.querySelector(`#tab-quiz-${art.id}`).classList.add("active");
            });
        });
        
        // 2. Bookmark toggle
        const bookmarkBtn = card.querySelector('[data-action="bookmark"]');
        bookmarkBtn.addEventListener("click", async () => {
            try {
                const response = await fetch('/api/bookmarks/toggle', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ articleId: art.id })
                });
                const data = await response.json();
                
                const index = this.bookmarks.indexOf(art.id);
                if (data.bookmarked) {
                    if (index === -1) this.bookmarks.push(art.id);
                    bookmarkBtn.classList.add("active");
                } else {
                    if (index > -1) this.bookmarks.splice(index, 1);
                    bookmarkBtn.classList.remove("active");
                }
                
                // Re-render bookmark stat or lists if active view needs it
                if (this.activeView === "feed") {
                    const activeFilter = document.querySelector(".subject-pill.active").getAttribute("data-subject");
                    if (activeFilter === "bookmarks") this.renderFeed();
                }
                this.renderDashboard();
            } catch (error) {
                console.error("Error toggling bookmark:", error);
            }
        });
        
        // 3. MCQ Option click selection
        const optionBtns = card.querySelectorAll(".mcq-option-btn");
        const explPanel = card.querySelector(`#mcq-expl-${art.id}`);
        
        optionBtns.forEach(btn => {
            btn.addEventListener("click", async () => {
                const chosenVal = btn.getAttribute("data-option");
                const isCorrect = chosenVal === art.prelims.correctOption;
                
                try {
                    await fetch('/api/solved-quizzes', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            articleId: art.id,
                            chosen: chosenVal,
                            isCorrect: isCorrect
                        })
                    });
                    
                    this.solvedQuizzes[art.id] = { chosen: chosenVal, correct: isCorrect };
                } catch (error) {
                    console.error("Error saving solved quiz:", error);
                }
                
                // Apply correct/wrong visual classes
                optionBtns.forEach(ob => {
                    ob.setAttribute("disabled", "true");
                    const obKey = ob.getAttribute("data-option");
                    if (obKey === art.prelims.correctOption) {
                        ob.classList.add("correct");
                    } else if (obKey === chosenVal) {
                        ob.classList.add("wrong");
                    }
                });
                
                // Slide open explanation
                explPanel.style.display = "block";
                
                // Add log output in scraper console representing study activity
                const termOutput = document.getElementById("terminal-output");
                if (termOutput) {
                    const time = new Date().toTimeString().split(" ")[0];
                    termOutput.innerHTML += `
                        <div class="terminal-log-row">
                            <span class="terminal-time">[${time}]</span>
                            <span class="terminal-info">[QUIZ] Question solved for ${art.id.toUpperCase()}. Result: ${isCorrect ? 'SUCCESS' : 'FAILED'}.</span>
                        </div>
                    `;
                    termOutput.scrollTop = termOutput.scrollHeight;
                }
            });
        });
        
        // 4. Mains Framework toggle
        const fwBtn = card.querySelector('[data-action="toggle-framework"]');
        const fwContent = card.querySelector(`#mains-fw-${art.id}`);
        fwBtn.addEventListener("click", () => {
            if (fwContent.style.display === "block") {
                fwContent.style.display = "none";
                fwBtn.textContent = "Show Model Structure";
            } else {
                fwContent.style.display = "block";
                fwBtn.textContent = "Hide Model Structure";
            }
        });
        
        return card;
    }
    
    // FEED SEARCH & FILTER MECHANICS
    setupFiltering() {
        const searchInput = document.getElementById("feed-search");
        const pills = document.querySelectorAll(".subject-pill");
        
        // Debounce text search input
        let delay;
        searchInput.addEventListener("input", () => {
            clearTimeout(delay);
            delay = setTimeout(() => {
                this.renderFeed();
            }, 300);
        });
        
        // Pill filters clicking
        pills.forEach(pill => {
            pill.addEventListener("click", () => {
                pills.forEach(p => p.classList.remove("active"));
                pill.classList.add("active");
                this.renderFeed();
            });
        });

        // Timeframe Selector click handlers
        const timeframeBtns = document.querySelectorAll(".timeframe-btn");
        timeframeBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                timeframeBtns.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                this.activeTimeframeFilter = btn.getAttribute("data-timeframe");
                this.renderFeed();
            });
        });

        // Sorting selector dropdown change handler
        const sortSelect = document.getElementById("feed-sort");
        if (sortSelect) {
            sortSelect.addEventListener("change", () => {
                this.activeSortOrder = sortSelect.value;
                this.renderFeed();
            });
        }
    }
    
    // GOVT RSS PIPELINE SIMULATOR TERMINAL
    setupTerminalSimulator() {
        const triggerBtn = document.getElementById("btn-trigger-scraper");
        const term = document.getElementById("terminal-output");
        
        let scrapeStage = 0; // Tracks if they triggered it already
        
        const printLog = (msg, type = "info") => {
            const time = new Date().toTimeString().split(" ")[0];
            let cls = "";
            if (type === "success") cls = "terminal-success";
            if (type === "warn") cls = "terminal-warn";
            
            term.innerHTML += `
                <div class="terminal-log-row">
                    <span class="terminal-time">[${time}]</span>
                    <span class="${cls}">${msg}</span>
                </div>
            `;
            term.scrollTop = term.scrollHeight;
        };
        
        triggerBtn.addEventListener("click", () => {
            this.manualScrapeTriggered = true; // Track manual trigger
            triggerBtn.setAttribute("disabled", "true");
            triggerBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Scraping...';
            
            if (scrapeStage === 0) {
                // Initial scrape triggers injection of the 2 dynamic articles (IPEF & DPDP)
                printLog("INITIATING PIPELINE: Reading govt RSS endpoints...", "info");
                
                setTimeout(() => {
                    printLog("FETCHED: 14 press notifications extracted from PIB RSS.", "info");
                }, 800);
                
                setTimeout(() => {
                    printLog("FILTERING: Querying AI parser for UPSC syllabus relevance...", "info");
                }, 1600);
                
                setTimeout(() => {
                    printLog("RELEVANCE CHECK: 2 releases rated highly critical (Score >= 9.0). Skipping 12 minor events.", "warn");
                }, 2400);
                
                setTimeout(() => {
                    printLog("AI PROCESSING: Synthesizing summaries, PYQ matches, and Prelims quizzes via Gemini...", "info");
                }, 3200);
                
                setTimeout(async () => {
                    try {
                        // POST both dynamic articles to the API
                        await fetch('/api/articles', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(DYNAMIC_PIB_ARTICLES[0])
                        });
                        await fetch('/api/articles', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(DYNAMIC_PIB_ARTICLES[1])
                        });
                        
                        // Reload all articles from database
                        const articlesResponse = await fetch('/api/articles');
                        this.articles = await articlesResponse.json();
                        
                        printLog("SUCCESS: Database expanded. Injected IPEF Supply Chain & DPDP Act updates!", "success");
                        
                        // Re-render UI views dynamically
                        this.renderDashboard();
                        this.renderFeed();
                        this.renderSubjectHub();
                        
                        triggerBtn.removeAttribute("disabled");
                        triggerBtn.innerHTML = '<i class="fa-solid fa-cloud-arrow-down"></i> Trigger Scraper';
                        scrapeStage = 1;
                    } catch (error) {
                        console.error("Error during scraper import:", error);
                        printLog("ERROR: Failed to save scraped articles to database.", "error");
                        triggerBtn.removeAttribute("disabled");
                        triggerBtn.innerHTML = '<i class="fa-solid fa-cloud-arrow-down"></i> Trigger Scraper';
                    }
                }, 4000);
                
            } else {
                // Secondary trigger when already scraped
                printLog("CONNECTING: Check PIB RSS endpoints...", "info");
                setTimeout(() => {
                    printLog("SCAN COMPLETE: No fresh releases matching UPSC high-yield themes since last crawl.", "warn");
                    triggerBtn.removeAttribute("disabled");
                    triggerBtn.innerHTML = '<i class="fa-solid fa-cloud-arrow-down"></i> Trigger Scraper';
                }, 1000);
            }
        });
    }
    
    // AI REVISION ASSISTANT CHAT SYSTEM
    setupChatAssistant() {
        const chatLogs = document.getElementById("chat-logs");
        const chatInput = document.getElementById("chat-user-input");
        const sendBtn = document.getElementById("btn-chat-send");
        const quickBtns = document.querySelectorAll(".quick-prompt-btn");
        
        const appendMsg = (sender, htmlContent) => {
            const time = new Date().toTimeString().split(" ")[0];
            const isUser = sender === "user";
            
            const bubble = document.createElement("div");
            bubble.className = `chat-bubble ${isUser ? 'user' : 'assistant'}`;
            bubble.innerHTML = `
                <strong>${isUser ? 'You' : 'CurrentIQ AI Assistant'}:</strong><br>
                ${htmlContent}
            `;
            chatLogs.appendChild(bubble);
            chatLogs.scrollTop = chatLogs.scrollHeight;
        };
        
        const showTyping = () => {
            const typingBubble = document.createElement("div");
            typingBubble.className = "chat-bubble assistant";
            typingBubble.id = "ai-typing-dots";
            typingBubble.innerHTML = `
                <strong>CurrentIQ AI Assistant:</strong><br>
                <div class="typing-dots">
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                </div>
            `;
            chatLogs.appendChild(typingBubble);
            chatLogs.scrollTop = chatLogs.scrollHeight;
        };
        
        const removeTyping = () => {
            const dots = document.getElementById("ai-typing-dots");
            if (dots) dots.remove();
        };
        
        const handleQuery = (queryText) => {
            if (!queryText.trim()) return;
            
            appendMsg("user", queryText);
            chatInput.value = "";
            
            showTyping();
            
            // Generate structured, exam-oriented responses based on keywords
            let answer = "";
            const lower = queryText.toLowerCase();
            
            setTimeout(() => {
                removeTyping();
                
                if (lower.includes("green hydrogen") || lower.includes("hydrogen")) {
                    answer = `
                        <strong>GS III: Infrastructure, Energy & Decarbonization</strong><br><br>
                        The **National Green Hydrogen Mission** is critical because hydrogen represents a universal energy vector capable of replacing fossil fuels in industrial pathways:<br>
                        • <strong>Strategic Targets:</strong> 5 MMT production capacity per annum by 2030, supported by 125 GW of dedicated renewable grids.<br>
                        • <strong>The SIGHT Scheme:</strong> Injects fiscal incentives for local electrolyzer manufacturing and green hydrogen production channels.<br>
                        • <strong>Critical Obstacles:</strong> High energy conversion losses during water splitting (electrolysis), intensive sweet-water consumption metrics (9L of clean water/1kg of hydrogen), and hydrogen embrittlement hazards in logistics pipelines.
                    `;
                } else if (lower.includes("deep ocean") || lower.includes("eez") || lower.includes("unclos")) {
                    answer = `
                        <strong>GS I: Oceanography | GS III: Strategic Mineral Reserves</strong><br><br>
                        The **Deep Ocean Mission (DOM)** maps directly to India's maritime geopolitics and resources sovereignty:<br>
                        • <strong>Polymetallic Nodules (PMNs):</strong> Aggregations sitting at abyssal plains (4,000 to 6,000 meters depth) in the Central Indian Ocean Basin. They represent vital repositories for Cobalt, Nickel, and Manganese required for batteries and defense hardware.<br>
                        • <strong>UNCLOS Linkage:</strong> Under the UN Convention on the Law of the Sea, deep sea mining in international waters is regulated by the **International Seabed Authority (ISA)**. India possesses exclusive exploration allocations for 75,000 sq km.<br>
                        • <strong>MATSYA 6000:</strong> High-yield manned deep-submergence exploration module capable of descending 6,000 meters.
                    `;
                } else if (lower.includes("msp") || lower.includes("pacs") || lower.includes("agriculture")) {
                    answer = `
                        <strong>GS III: Agriculture Infrastructure, Credit & Pricing</strong><br><br>
                        Let's break down rural agricultural economic pillars:<br>
                        • <strong>Minimum Support Price (MSP):</strong> The pricing floor backed by the Commission for Agricultural Costs and Prices (CACP), calculated based on A2+FL (Actual Paid costs + Family Labor value) and aiming for 1.5x of complete input production costs. Applies to 22 mandated crops and fair price sugar.<br>
                        • <strong>PACS Expansion:</strong> Primary Agricultural Credit Societies form the fundamental banking tier for smallholder farmers. The expansion targets setting up 2 lakh multipurpose societies to handle storage grids, fisheries, and fertilizer distribution directly at Panchayat lines.
                    `;
                } else if (lower.includes("forest") || lower.includes("godavarman")) {
                    answer = `
                        <strong>GS II: Environmental Governance & Judiciary</strong><br><br>
                        The recent **Forest Conservation Amendment Act** adjustments and Supreme Court rulings center around protection scopes:<br>
                        • <strong>T.N. Godavarman Case (1996):</strong> Established that any land fitting the broad dictionary description of 'forest' receives immediate legal protection under the FCA (1980), preventing states from deregulating unrecorded forests.<br>
                        • <strong>Recent Conflict:</strong> The latest amendments sought to limit protection to lands officially registered as forest in government logs. The Supreme Court intervened by ordering state bodies to compile strict local registries of deemed forests, maintaining historical Godavarman protections intact.
                    `;
                } else if (lower.includes("high priority") || lower.includes("today")) {
                    const highArts = this.articles.filter(a => a.priority === "high");
                    answer = `
                        <strong>Today's High Priority UPSC Study Items:</strong><br><br>
                        Here are the highly aligned articles for GS Prelims & Mains:<br>
                        ${highArts.map((a, i) => `${i+1}. <strong>${a.title}</strong> (${a.source}) - Relevance Score: <strong>${a.relevanceScore}/10</strong>`).join('<br>')}
                    `;
                } else {
                    answer = `
                        <strong>Exam-Oriented Syllabus Analysis:</strong><br><br>
                        I've analyzed your query regarding *"${queryText}"*. In terms of the UPSC CSE syllabus, this relates to core civil governance and policy frameworks.<br><br>
                        To prepare this theme:<br>
                        • <strong>GS Paper Link:</strong> Identify primary GS pillars (Polity/GS II, Economy/GS III, or History/GS I).<br>
                        • <strong>Static Foundation:</strong> Cross-reference with standard reference textbooks (e.g. Laxmikanth for Polity, Ramesh Singh for Economy).<br>
                        • <strong>Current Affairs Linkage:</strong> Focus on administrative announcements, cabinet briefings, or Supreme Court judgments. Check the related PYQ themes to understand question wording patterns.
                    `;
                }
                
                appendMsg("assistant", answer);
            }, 1000);
        };
        
        sendBtn.addEventListener("click", () => {
            handleQuery(chatInput.value);
        });
        
        chatInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                handleQuery(chatInput.value);
            }
        });
        
        // Wire quick prompts shortcuts
        quickBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                handleQuery(btn.getAttribute("data-query"));
            });
        });
    }
    
    // REVISION FLASHCARDS CAROUSEL ENGINE
    setupFlashcards() {
        const box = document.getElementById("flashcard-box");
        const frontSub = document.getElementById("flash-front-subject");
        const frontPrompt = document.getElementById("flash-front-prompt");
        
        const backSub = document.getElementById("flash-back-subject");
        const backAnswer = document.getElementById("flash-back-answer");
        
        const progressFill = document.getElementById("flash-progress-fill");
        const counterText = document.getElementById("flash-counter");
        
        const btnGotIt = document.getElementById("btn-flash-gotit");
        const btnReview = document.getElementById("btn-flash-review");
        
        // Click to flip card
        box.addEventListener("click", () => {
            box.classList.toggle("flipped");
        });
        
        const renderCard = () => {
            const card = FLASHCARDS[this.currentFlashcardIndex];
            
            // Undo flip class before rendering new contents
            box.classList.remove("flipped");
            
            setTimeout(() => {
                frontSub.textContent = card.subject;
                frontPrompt.textContent = card.prompt;
                
                backSub.textContent = `${card.subject} KEY ANSWER`;
                backAnswer.innerHTML = card.answer;
                
                // Update Progress metrics
                const progressPct = ((this.currentFlashcardIndex + 1) / FLASHCARDS.length) * 100;
                progressFill.style.width = `${progressPct}%`;
                counterText.textContent = `Card ${this.currentFlashcardIndex + 1} of ${FLASHCARDS.length}`;
            }, 150);
        };
        
        renderCard();
        
        //got it button
        btnGotIt.addEventListener("click", (e) => {
            e.stopPropagation();
            this.flashcardState[this.currentFlashcardIndex] = "gotit";
            
            // Increment or loop
            this.currentFlashcardIndex = (this.currentFlashcardIndex + 1) % FLASHCARDS.length;
            renderCard();
        });
        
        //needs review button
        btnReview.addEventListener("click", (e) => {
            e.stopPropagation();
            this.flashcardState[this.currentFlashcardIndex] = "review";
            
            this.currentFlashcardIndex = (this.currentFlashcardIndex + 1) % FLASHCARDS.length;
            renderCard();
        });
    }
    
    // PDF COMPILING & EXPORT CENTRE
    setupExportCentre() {
        const btnBookmarks = document.getElementById("btn-compile-bookmarks");
        const btnHigh = document.getElementById("btn-compile-high");
        const btnFlashcards = document.getElementById("btn-compile-flashcards");
        const btnPrint = document.getElementById("btn-trigger-print");
        
        const previewContent = document.getElementById("print-body-content");
        
        const compileBookmarkedPDF = () => {
            const bookmarkedArticles = this.articles.filter(a => this.bookmarks.includes(a.id));
            
            if (bookmarkedArticles.length === 0) {
                previewContent.innerHTML = `
                    <div style="color: #64748b; padding: 24px; text-align:center;">
                        <strong>No Bookmarked Articles Found.</strong><br>
                        Go to the Daily Feed, click the star icon on key articles, and compile your pack.
                    </div>
                `;
                return;
            }
            
            let html = "";
            bookmarkedArticles.forEach(art => {
                html += `
                    <div class="pdf-article-item">
                        <div class="pdf-article-title">${art.title}</div>
                        <p style="font-size:12px; margin-bottom:8px;"><strong>GS Subject:</strong> ${art.subject.toUpperCase()} | <strong>Source:</strong> ${art.source} | <strong>Relevance Rating:</strong> ${art.relevanceScore}/10</p>
                        <p style="margin-bottom:6px;"><strong>60s Summary:</strong> ${art.summary.what}</p>
                        <p style="margin-bottom:6px;"><strong>Core Takeaways:</strong></p>
                        <ul style="padding-left:16px; margin-bottom:10px;">
                            ${art.summary.facts.map(f => `<li>${f}</li>`).join('')}
                        </ul>
                        <p><strong>GS Syllabus Concept Link:</strong> ${art.staticLink.topic} (${art.staticLink.concepts.join(', ')})</p>
                    </div>
                `;
            });
            
            previewContent.innerHTML = html;
        };
        
        btnBookmarks.addEventListener("click", () => {
            compileBookmarkedPDF();
        });
        
        btnHigh.addEventListener("click", () => {
            const highArticles = this.articles.filter(a => a.priority === "high");
            
            let html = "";
            highArticles.forEach(art => {
                html += `
                    <div class="pdf-article-item">
                        <div class="pdf-article-title">[HIGH RELEVANCE] ${art.title}</div>
                        <p style="font-size:12px; margin-bottom:8px;"><strong>Subject:</strong> ${art.subject.toUpperCase()} | <strong>Relevance Score:</strong> ${art.relevanceScore}/10</p>
                        <p style="margin-bottom:6px;"><strong>What Happened:</strong> ${art.summary.what}</p>
                        <p style="margin-bottom:6px;"><strong>Key Facts:</strong></p>
                        <ul style="padding-left:16px;">
                            ${art.summary.facts.map(f => `<li>${f}</li>`).join('')}
                        </ul>
                    </div>
                `;
            });
            previewContent.innerHTML = html;
        });
        
        btnFlashcards.addEventListener("click", () => {
            let html = "";
            FLASHCARDS.forEach((card, idx) => {
                html += `
                    <div class="pdf-article-item" style="background:#f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding:12px; margin-bottom:12px;">
                        <p style="font-size:10px; color:#475569; font-weight:800;">REVISION CARD ${idx + 1} - ${card.subject}</p>
                        <p style="font-size:13px; font-weight:700; color:#0f172a; margin: 4px 0 8px 0;">Q: ${card.prompt}</p>
                        <p style="font-size:12px; color:#334155;">A: ${card.answer}</p>
                    </div>
                `;
            });
            previewContent.innerHTML = html;
        });
        
        btnPrint.addEventListener("click", () => {
            window.print();
        });
        
        // Initial compilation load default
        compileBookmarkedPDF();
    }
}

// 3. INITIALIZE APP ON LOAD
let app;
window.addEventListener("DOMContentLoaded", () => {
    app = new UPSCApp();
    // Expose app globally for onclick integrations
    window.app = app;
});
