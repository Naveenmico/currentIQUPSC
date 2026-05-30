const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

// Establish Database connection inside /database
const dbDir = __dirname;
if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
}
const dbPath = path.join(dbDir, 'currentiq.db');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('[DB ERROR] Failed to connect to SQLite:', err.message);
    } else {
        console.log('[DB CONNECT] Connected to SQLite database at:', dbPath);
        initializeDatabase();
    }
});

// INITIAL UPSC SEED ARTICLES
const SEED_DATABASE = [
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

// Initialize database tables
function initializeDatabase() {
    db.serialize(() => {
        // Table 1: Articles
        db.run(`
            CREATE TABLE IF NOT EXISTS articles (
                id TEXT PRIMARY KEY,
                title TEXT NOT NULL,
                source TEXT NOT NULL,
                pibUrl TEXT NOT NULL,
                date TEXT NOT NULL,
                subject TEXT NOT NULL,
                readTime TEXT NOT NULL,
                relevanceScore REAL NOT NULL,
                priority TEXT NOT NULL,
                relevanceReason TEXT NOT NULL,
                summary TEXT NOT NULL,
                staticLink TEXT NOT NULL,
                pyq TEXT NOT NULL,
                prelims TEXT NOT NULL,
                mains TEXT NOT NULL,
                timeframe TEXT NOT NULL,
                timestamp INTEGER NOT NULL
            )
        `, (err) => {
            if (err) console.error('[SCHEMA ERROR] articles table failed:', err.message);
            else seedDatabaseIfNeeded();
        });

        // Table 2: Bookmarks
        db.run(`
            CREATE TABLE IF NOT EXISTS bookmarks (
                article_id TEXT PRIMARY KEY
            )
        `, (err) => {
            if (err) console.error('[SCHEMA ERROR] bookmarks table failed:', err.message);
        });

        // Table 3: Solved Quizzes
        db.run(`
            CREATE TABLE IF NOT EXISTS solved_quizzes (
                article_id TEXT PRIMARY KEY,
                chosen TEXT NOT NULL,
                is_correct INTEGER NOT NULL
            )
        `, (err) => {
            if (err) console.error('[SCHEMA ERROR] solved_quizzes table failed:', err.message);
        });
    });
}

// Seed initial dataset
function seedDatabaseIfNeeded() {
    db.get('SELECT COUNT(*) as count FROM articles', [], (err, row) => {
        if (err) {
            console.error('[SEED ERROR] Failed to check article counts:', err.message);
            return;
        }

        if (row.count === 0) {
            console.log('[SEED] SQLite is empty. Seeding initial 5 UPSC articles...');
            
            const insertStmt = db.prepare(`
                INSERT INTO articles (
                    id, title, source, pibUrl, date, subject, readTime, 
                    relevanceScore, priority, relevanceReason, summary, 
                    staticLink, pyq, prelims, mains, timeframe, timestamp
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `);

            SEED_DATABASE.forEach(art => {
                insertStmt.run(
                    art.id,
                    art.title,
                    art.source,
                    art.pibUrl,
                    art.date,
                    art.subject,
                    art.readTime,
                    art.relevanceScore,
                    art.priority,
                    art.relevanceReason,
                    JSON.stringify(art.summary),
                    JSON.stringify(art.staticLink),
                    JSON.stringify(art.pyq),
                    JSON.stringify(art.prelims),
                    JSON.stringify(art.mains),
                    art.timeframe,
                    art.timestamp
                );
            });

            insertStmt.finalize((err) => {
                if (err) console.error('[SEED ERROR] Finalize failed:', err.message);
                else console.log('[SEED SUCCESS] Initial 5 articles seeded into SQLite.');
            });
        }
    });
}

module.exports = db;
