// SAP EWM Study App - Comprehensive Data with Avatar and 3D Floor Content
const studyData = {
    modules: [
        {
            id: 1,
            title: "Module 1: Warehouse Structure and Organizational Data",
            level: "beginner",
            time: "12 minutes",
            objective: "Understand the physical and logical layout of a warehouse using SAP EWM's hierarchical structure.",
            summary: "SAP EWM defines the physical and logical layout of a warehouse using a hierarchical structure. This includes Warehouse Numbers, Storage Types, Storage Sections, Storage Bins, and Activity Areas.",
            simpleTerms: "Think of it like organizing a massive library: the warehouse number is the library building, storage types are different floors, storage sections are specific rooms, and storage bins are individual shelves where books (products) are stored.",
            realWorldExample: "Like a multi-story parking garage: the warehouse number is the entire garage, storage types are different levels (ground floor, level 2, etc.), storage sections are zones (A, B, C), and storage bins are individual parking spaces with exact coordinates (A-23).",
            keyTakeaways: [
                "Warehouse Number: The highest level representing the entire physical warehouse complex (4 characters in EWM vs 3 in ERP).",
                "Storage Types: Subdivisions characterized by spatial or organizational features (e.g., high-rack storage, bulk area).",
                "Storage Sections: Optional subdivisions grouping bins with similar attributes (e.g., 'fast-moving', 'heavy parts').",
                "Storage Bins: The smallest spatial unit with unique coordinates representing exact locations.",
                "Activity Areas: Logical groupings of bins to optimize activities like picking, putaway, or physical inventory."
            ],
            quickFacts: [
                "The hierarchical structure goes: Warehouse Number → Storage Type → Storage Section → Storage Bin",
                "Activity Areas are logical, not physical - they help organize work efficiently",
                "Storage bin coordinates provide exact location tracking, unlike general plant-level tracking in IM"
            ],
            avatarVoiceGuide: {
                intro: "Welcome to your first lesson in SAP Extended Warehouse Management! I'm your EWM mentor, and today we're going to explore the very foundation of how a warehouse is organized in SAP.",
                script: [
                    {
                        section: "Understanding the Hierarchy",
                        content: "Think of your warehouse like a well-organized address system. Just as your home address starts with a country, then a city, then a street, and finally your house number, SAP EWM organizes your warehouse in a similar hierarchical way. At the very top, we have the Warehouse Number – a simple 4-character code that represents your entire physical warehouse complex. This is your 'country' in our address analogy."
                    },
                    {
                        section: "Storage Types Explained",
                        content: "Now, within your warehouse number, you have Storage Types. These are like different 'cities' within your warehouse country. A Storage Type could be your High-Rack area where you store pallets stacked high, or your Bulk Storage zone for large items that need floor space, or perhaps your Picking Area where workers gather items for orders. Each Storage Type has its own characteristics and rules."
                    },
                    {
                        section: "The Power of Storage Bins",
                        content: "Finally, we arrive at the most precise level – the Storage Bin. This is your exact 'house number.' When a product sits in bin 'HR-01-03-02', everyone in your warehouse knows exactly where to find it. This precision is what makes EWM so powerful compared to basic inventory management, which only knows 'how much' you have, not 'exactly where' it is."
                    },
                    {
                        section: "Encouragement",
                        content: "Excellent work understanding this foundation! Remember, every advanced EWM concept we'll learn builds upon this hierarchical structure. You're already thinking like a warehouse architect. Let's continue building your expertise!"
                    }
                ]
            },
            warehouseFloor3D: {
                title: "3D Warehouse Structure Visualization",
                frames: [
                    {
                        frameNumber: 1,
                        duration: "3 seconds",
                        scene: "The avatar stands at the entrance of a massive 3D warehouse. The camera pulls back to show the entire building exterior with 'WH01' (Warehouse Number) displayed prominently above the main doors.",
                        avatarAction: "Avatar gestures broadly toward the building.",
                        dialogue: "This entire complex is represented by our Warehouse Number: WH01."
                    },
                    {
                        frameNumber: 2,
                        duration: "4 seconds",
                        scene: "Camera flies through the entrance doors. The interior splits into visually distinct colored zones: Blue zone labeled 'HIGH-RACK', Green zone labeled 'BULK', Yellow zone labeled 'PICKING'.",
                        avatarAction: "Avatar walks forward, pointing to each colored zone.",
                        dialogue: "Inside, we have different Storage Types – each designed for specific storage needs."
                    },
                    {
                        frameNumber: 3,
                        duration: "4 seconds",
                        scene: "Camera zooms into the High-Rack zone. Tall shelving units appear with clear row numbers. Individual bin locations glow with labels like 'HR-01-03-02'.",
                        avatarAction: "Avatar walks down an aisle, touching a glowing bin location.",
                        dialogue: "Each Storage Bin has unique coordinates. HR-01-03-02 means High-Rack, Row 1, Level 3, Position 2."
                    },
                    {
                        frameNumber: 4,
                        duration: "3 seconds",
                        scene: "A translucent overlay appears showing Activity Areas as colored boundaries crossing multiple storage types.",
                        avatarAction: "Avatar traces the boundary lines in the air.",
                        dialogue: "Activity Areas are logical groupings that help us organize work efficiently across physical zones."
                    }
                ]
            }
        },
        {
            id: 2,
            title: "Module 2: Master Data Management",
            level: "beginner",
            time: "10 minutes",
            objective: "Understand master data as the foundation for all EWM processes and how it's distributed from ERP systems.",
            summary: "Master data serves as the foundation for all EWM processes and is typically distributed from an ERP system like SAP S/4HANA. Key master data includes Product Master, Packaging Specifications, and Handling Units.",
            simpleTerms: "Master data is like the instruction manual and product catalog for your warehouse - it tells you what products you have, how to pack them, and how to handle them.",
            realWorldExample: "Like a restaurant's recipe database: the Product Master is the list of all dishes, Packaging Specifications are the plating instructions, and Handling Units are the actual plated meals ready to serve.",
            keyTakeaways: [
                "Product Master: Contains global product data; Warehouse Product extension includes warehouse-specific settings.",
                "Packaging Specifications: Defines how products should be packed at various levels (e.g., items per pallet).",
                "Handling Units (HUs): Physical units with packaging materials and goods, each with a unique identifier.",
                "Master data is typically created in ERP and distributed to EWM.",
                "Embedded EWM shares data directly; decentralized systems use IDocs or Data Replication Framework (DRF)."
            ],
            quickFacts: [
                "Warehouse Product extends global product data with putaway and removal indicators",
                "Each Handling Unit has a unique number for tracking throughout the warehouse",
                "In embedded S/4HANA EWM, master data is shared, not replicated"
            ],
            avatarVoiceGuide: {
                intro: "Welcome back! Now that you understand warehouse structure, let's explore the data that makes everything work – Master Data. This is the DNA of your warehouse operations!",
                script: [
                    {
                        section: "The Product Master Journey",
                        content: "Every product in your warehouse has a story, and that story is told through the Product Master. In SAP, this data typically originates in your ERP system – think of it as the corporate headquarters that defines what products exist. But when that product enters the warehouse world, it needs additional instructions. That's where the Warehouse Product extension comes in, adding rules like 'store this in cold storage' or 'pick this by the case.'"
                    },
                    {
                        section: "Understanding Handling Units",
                        content: "Now here's where it gets interesting – the Handling Unit, or HU. Imagine you receive a pallet of 500 items. That pallet, with its wrapping and labels, becomes a Handling Unit with a unique ID. It's like giving that pallet its own passport number. No matter where it moves in your warehouse, that HU number travels with it, allowing complete traceability."
                    },
                    {
                        section: "Data Distribution Deep Dive",
                        content: "How does this data get from ERP to EWM? In embedded S/4HANA environments, it's beautifully simple – the data is shared directly, living in the same system. In decentralized setups, we use tools like IDocs or the Data Replication Framework to send this information. Think of it as either living in the same house versus having a reliable postal service between two addresses."
                    },
                    {
                        section: "Encouragement",
                        content: "You're building a solid foundation! Understanding master data is crucial because every warehouse movement, every task, every optimization depends on accurate master data. You're now ready to see how this data drives actual warehouse processes!"
                    }
                ]
            },
            warehouseFloor3D: {
                title: "3D Master Data Visualization",
                frames: [
                    {
                        frameNumber: 1,
                        duration: "3 seconds",
                        scene: "Split-screen view: Left side shows SAP ERP interface with Product Master data. Right side shows the 3D warehouse. A data stream animation flows from ERP to warehouse.",
                        avatarAction: "Avatar stands between the two views, gesturing to the data flow.",
                        dialogue: "Watch how Product Master data flows from our ERP system into the warehouse environment."
                    },
                    {
                        frameNumber: 2,
                        duration: "4 seconds",
                        scene: "A pallet materializes on a receiving dock. The avatar attaches a virtual barcode label. The label expands to show HU details: ID number, contents, weight, dimensions.",
                        avatarAction: "Avatar scans the pallet with RF device, HU information displays in AR overlay.",
                        dialogue: "This pallet becomes a Handling Unit – HU-2024-00001. It has its own identity now."
                    },
                    {
                        frameNumber: 3,
                        duration: "4 seconds",
                        scene: "The HU floats upward, and a ghostly 'packaging tree' appears: Pallet → Cases → Inner Packs → Individual Items. Numbers show quantities at each level.",
                        avatarAction: "Avatar points to each packaging level as it highlights.",
                        dialogue: "Packaging Specifications tell us this pallet contains 50 cases, each with 10 inner packs, totaling 500 items."
                    },
                    {
                        frameNumber: 4,
                        duration: "3 seconds",
                        scene: "The Warehouse Product info appears as a floating holographic card next to the HU, showing putaway strategy, picking method, and storage conditions.",
                        avatarAction: "Avatar swipes through the holographic info cards.",
                        dialogue: "The Warehouse Product extension adds warehouse-specific rules: temperature storage, removal strategy, and more."
                    }
                ]
            }
        },
        {
            id: 3,
            title: "Module 3: Core Warehouse Processes",
            level: "intermediate",
            time: "15 minutes",
            objective: "Master the primary movement of goods into, through, and out of the warehouse.",
            summary: "Core warehouse processes manage the movement of goods through three main flows: Inbound (goods receipt and putaway), Outbound (picking and shipping), and Internal movements. These processes use Warehouse Tasks and Orders to execute physical work.",
            simpleTerms: "Inbound is receiving packages at your door, Outbound is shipping gifts to friends, and Internal is reorganizing your closet. Warehouse Tasks are the to-do list items, and Warehouse Orders group related tasks together.",
            realWorldExample: "Like an airport: Inbound is planes arriving and luggage going to baggage claim, Outbound is passengers checking in and boarding, Internal is moving planes between gates. Tasks are individual jobs (unload plane, scan bag), Orders group tasks for one crew.",
            keyTakeaways: [
                "Inbound Process: Manages goods receipt from Inbound Delivery Notification to final Putaway into storage bins.",
                "Outbound Process: Handles removal of goods via Outbound Delivery Order for picking and shipping.",
                "Warehouse Tasks (WT): Documents used to execute physical movements (picking/putaway).",
                "Warehouse Orders (WO): Group tasks into executable work packages for employees.",
                "Synchronous Goods Receipt: Simplified process in embedded EWM posting goods directly in S/4HANA."
            ],
            quickFacts: [
                "Inbound Delivery Notification triggers the inbound process",
                "Outbound Delivery Order is the primary warehouse request for outbound",
                "Warehouse Tasks can be created with or without reference documents",
                "Warehouse Orders optimize work by grouping related tasks"
            ],
            studyTips: [
                "Remember the flow: Inbound Delivery → Warehouse Request → Warehouse Task → Putaway",
                "Outbound is the reverse: Outbound Delivery → Pick Task → Goods Issue"
            ],
            avatarVoiceGuide: {
                intro: "Now we're getting to the heart of warehouse operations! Let me walk you through the document flows that make goods move in SAP EWM. This is where theory meets reality!",
                script: [
                    {
                        section: "The Inbound Document Flow",
                        content: "Let me explain something crucial about how documents flow. It starts in your ERP system with a Purchase Order. When the supplier confirms shipment, an Inbound Delivery Notification is created. Now, watch carefully – this notification doesn't just copy to EWM. It replicates as an Inbound Delivery in EWM, becoming what we call a 'Warehouse Request.' It's the same shipment information, but now it speaks the language of the warehouse!"
                    },
                    {
                        section: "Warehouse Tasks and Orders Relationship",
                        content: "Here's where it gets exciting! From that Warehouse Request, EWM generates Warehouse Tasks. Think of a task as a single instruction: 'Move this pallet from Door 5 to Bin HR-01-03.' But workers don't execute tasks one by one – that would be inefficient! Instead, EWM groups related tasks into Warehouse Orders. One Order might contain 5 tasks, all for the same worker, optimized in the best sequence. The Task is the individual movement; the Order is the smart work package!"
                    },
                    {
                        section: "The Outbound Mirror",
                        content: "Outbound works similarly but in reverse. A Sales Order triggers an Outbound Delivery Order. This becomes another Warehouse Request, but now for picking instead of putaway. Tasks are created to pick each item, grouped into Orders, and the worker follows the optimized path. At the end, we confirm Goods Issue, and inventory leaves the building – both physically and in the system!"
                    },
                    {
                        section: "Encouragement",
                        content: "You're now thinking in document flows! This understanding of how Inbound Deliveries become Warehouse Requests, how Requests spawn Tasks, and how Tasks group into Orders – this is core EWM knowledge that many users never fully grasp. You're ahead of the curve!"
                    }
                ]
            },
            warehouseFloor3D: {
                title: "3D Inbound/Outbound Process Flow",
                frames: [
                    {
                        frameNumber: 1,
                        duration: "4 seconds",
                        scene: "A truck backs into the receiving dock. Document icons appear: 'Purchase Order' transforms into 'Inbound Delivery Notification' with an animated arrow showing data replication to EWM.",
                        avatarAction: "Avatar stands at the dock with a clipboard, watching the document transformation above.",
                        dialogue: "The Inbound Delivery Notification replicates from ERP to become our Inbound Delivery in EWM – now it's a Warehouse Request!"
                    },
                    {
                        frameNumber: 2,
                        duration: "5 seconds",
                        scene: "The Warehouse Request document splits into multiple glowing task icons. Each task shows source and destination: 'Door 5 → Bin HR-01-03'. Tasks then merge into a single Warehouse Order envelope.",
                        avatarAction: "Avatar catches the tasks and bundles them together with a gesture.",
                        dialogue: "Multiple Warehouse Tasks are generated, then intelligently grouped into one Warehouse Order for the worker."
                    },
                    {
                        frameNumber: 3,
                        duration: "4 seconds",
                        scene: "Worker avatar appears, receives the Warehouse Order on RF device. Path highlights on warehouse floor showing optimized route through multiple putaway locations.",
                        avatarAction: "Worker avatar follows the glowing path, confirming each task on the RF device.",
                        dialogue: "The Warehouse Order contains all tasks in optimized sequence. Each confirmation updates inventory in real-time."
                    },
                    {
                        frameNumber: 4,
                        duration: "4 seconds",
                        scene: "Scene transitions to outbound: Shelves glow as a pick wave activates. Worker follows pick path, items collected into shipping area. 'Goods Issue' confirmation creates green checkmark explosion.",
                        avatarAction: "Avatar oversees the outbound flow from a monitoring station.",
                        dialogue: "Outbound mirrors inbound: Outbound Delivery creates pick tasks, goods are collected, and Goods Issue confirms departure."
                    }
                ]
            }
        },
        {
            id: 4,
            title: "Module 4: Advanced Process and Layout Control",
            level: "advanced",
            time: "12 minutes",
            objective: "Apply storage control to manage complex movements requiring multiple steps and physical routing.",
            summary: "EWM uses storage control to manage complex movements. Process-Oriented Storage Control (POSC) executes movements based on required steps, while Layout-Oriented Storage Control (LOSC) manages movements based on physical layout and routing.",
            simpleTerms: "POSC is your checklist of what to do (unload, count, inspect, store). LOSC is your map of how to get there (go through the ID checkpoint, use conveyor belt 3, arrive at bin Z).",
            realWorldExample: "Like airport security: POSC is the process (check ID, scan bags, walk through detector, collect belongings). LOSC is the physical path (queue line 2, scanner station B, exit through gate 5).",
            keyTakeaways: [
                "Process-Oriented Storage Control (POSC): Executes movements based on required steps like unloading, counting, deconsolidation, quality inspection.",
                "Layout-Oriented Storage Control (LOSC): Manages movements based on physical layout, such as ID points before automated areas.",
                "POSC always happens first, then LOSC adjusts the route as needed.",
                "Both work together to ensure goods follow correct processes and physical paths.",
                "Essential for automated warehouses with conveyors, sorters, and high-rack systems."
            ],
            quickFacts: [
                "POSC = Process steps (what to do), LOSC = Layout routing (how to get there)",
                "LOSC is critical for warehouses with Material Flow Systems (MFS)",
                "ID points in LOSC ensure pallets are scanned before entering automated zones",
                "Complex movements may require multiple POSC and LOSC steps"
            ],
            studyTips: [
                "Think: POSC is the recipe, LOSC is navigating the kitchen",
                "POSC ensures compliance with business rules; LOSC ensures physical feasibility"
            ],
            avatarVoiceGuide: {
                intro: "Welcome to advanced territory! You've mastered the basics, now let's understand how EWM handles complex movements with Process and Layout control. This is where EWM's intelligence really shines!",
                script: [
                    {
                        section: "The POSC Philosophy",
                        content: "Process-Oriented Storage Control answers the question: 'What steps must this product go through?' Imagine a pharmaceutical shipment arrives. It can't go straight to storage – it needs to be counted, inspected for quality, perhaps temperature-checked, and then finally stored. POSC defines this sequence: Step 1 - Unload at receiving door, Step 2 - Move to counting station, Step 3 - Send to quality inspection, Step 4 - Putaway to temperature-controlled bin. Each step creates a separate task!"
                    },
                    {
                        section: "The LOSC Reality",
                        content: "Now, Layout-Oriented Storage Control adds physical reality to the equation. Your warehouse has conveyors, ID points, and automated zones that pallets must navigate. LOSC says: 'You want to reach that high-rack bin? First, you must pass through Identification Point 3 because the automated stacker crane needs to scan your barcode before accepting you.' The final destination is the same, but LOSC defines the physical waypoints!"
                    },
                    {
                        section: "POSC and LOSC Working Together",
                        content: "Here's the elegant part: POSC always executes first, determining the process steps. Then LOSC overlays the physical routing for each step. You might have a POSC step 'Move to Deconsolidation' – LOSC then determines that this movement must pass through ID Point 2 because it crosses into an automated zone. They're partners, not competitors!"
                    },
                    {
                        section: "Encouragement",
                        content: "This is sophisticated warehouse logic! Many EWM consultants struggle with POSC and LOSC. You now understand both the 'what' (process steps) and the 'how' (physical paths). This knowledge is invaluable for designing efficient warehouse flows!"
                    }
                ]
            },
            warehouseFloor3D: {
                title: "3D POSC and LOSC Flow Visualization",
                frames: [
                    {
                        frameNumber: 1,
                        duration: "4 seconds",
                        scene: "A pallet arrives at the receiving dock. Above it, a POSC 'checklist' materializes showing 4 sequential steps: Door → Counting → Deconsolidation → Putaway Bin. Each step glows as we move through.",
                        avatarAction: "Avatar stands beside the pallet, pointing to each POSC step on the checklist.",
                        dialogue: "POSC defines our process steps: this shipment needs counting and deconsolidation before storage."
                    },
                    {
                        frameNumber: 2,
                        duration: "5 seconds",
                        scene: "Pallet moves on conveyor from Door. It reaches Counting Station where virtual counters appear. Worker scans items, counts update in real-time. Checkmark appears on POSC Step 1.",
                        avatarAction: "Avatar guides the pallet to the counting station, demonstrating the count process.",
                        dialogue: "Step 1 complete: Counting confirms quantity matches the delivery document."
                    },
                    {
                        frameNumber: 3,
                        duration: "5 seconds",
                        scene: "Pallet continues to Deconsolidation area. The mixed pallet splits into separate pallets for different product types. Step 2 and 3 checkmarks appear. Path to high-rack shows a blocked direct route.",
                        avatarAction: "Avatar separates products into new pallets at the deconsolidation station.",
                        dialogue: "After deconsolidation, we're ready for putaway – but look, LOSC determines we can't go directly to the bin."
                    },
                    {
                        frameNumber: 4,
                        duration: "5 seconds",
                        scene: "The avatar leads the pallet to an illuminated 'ID POINT' gate. A laser scanner reads the barcode. Virtual message: 'LOSC: Non-direct path required.' The pallet then proceeds to the automated high-rack.",
                        avatarAction: "Avatar stops at the ID Point, explaining while the pallet is scanned.",
                        dialogue: "This Identification Point is required by LOSC – the automated stacker needs to register the pallet before entry. Physical layout dictates the path!"
                    }
                ]
            }
        },
        {
            id: 5,
            title: "Module 5: Warehouse Optimization and Operations",
            level: "intermediate",
            time: "14 minutes",
            objective: "Improve warehouse efficiency and ensure inventory accuracy through optimization techniques.",
            summary: "Warehouse optimization includes Wave Management (grouping tasks for efficiency), Replenishment (ensuring picking areas have stock), and Physical Inventory (counting to align system with actual stock).",
            simpleTerms: "Wave Management is like batch-cooking meals, Replenishment is restocking your fridge before it's empty, and Physical Inventory is counting your pantry to make sure your shopping list matches reality.",
            realWorldExample: "Like a grocery store: Wave Management groups all dairy restocking together, Replenishment moves products from the back room to shelves before they run out, Physical Inventory is the nightly count to verify what's actually on shelves.",
            keyTakeaways: [
                "Wave Management: Groups warehouse request items to create tasks simultaneously, optimizing picking paths and resources.",
                "Replenishment: Ensures picking areas have enough stock by moving goods from reserve storage.",
                "Replenishment Methods: Planned (scheduled), Automatic (triggered by min/max levels), Order-Related (based on demand).",
                "Physical Inventory: Manages counting to align system stock with physical stock.",
                "Counting Procedures: Annual Counting, Cycle Counting, Ad-Hoc counts."
            ],
            quickFacts: [
                "Wave Management can reduce travel time by 30-50% through optimized picking routes",
                "Automatic replenishment prevents stockouts in picking areas",
                "Cycle Counting allows continuous inventory verification without shutting down operations",
                "Physical Inventory differences trigger adjustment documents"
            ],
            studyTips: [
                "Wave Management = Work smarter by grouping similar tasks",
                "Replenishment = Proactive stock movement to prevent delays"
            ],
            avatarVoiceGuide: {
                intro: "Efficiency is the name of the game! Let's explore how EWM optimizes every movement and keeps inventory accurate. These features separate good warehouses from great ones!",
                script: [
                    {
                        section: "Wave Management Power",
                        content: "Imagine you have 100 orders to pick. Would you send workers running around 100 times, crossing the same aisles repeatedly? That's chaos! Wave Management groups these orders intelligently. It might create a 'wave' that combines all items from the same zone, or groups orders shipping on the same truck. The worker makes one optimized trip through the warehouse instead of 100 random journeys. Studies show Wave Management can reduce travel time by 30-50%!"
                    },
                    {
                        section: "Replenishment Strategies",
                        content: "Your picking area bins have limited capacity. What happens when they run out mid-shift? Orders wait, productivity drops, customers get angry. Replenishment prevents this! Planned replenishment runs on schedule – every morning, check and refill low bins. Automatic replenishment triggers when stock hits minimum levels. Order-Related replenishment looks ahead at pending orders and pre-positions stock. All three keep the picking area flowing!"
                    },
                    {
                        section: "Physical Inventory Truth",
                        content: "Here's an uncomfortable truth: system stock and actual stock drift apart over time. Damages, theft, scanning errors – it happens. Physical Inventory is your reality check. Annual counts achieve full accuracy once a year. Cycle Counting spreads counts throughout the year – maybe 1% of bins daily – so you never need a full shutdown. Ad-hoc counts target suspicious bins immediately. The result? System numbers you can trust!"
                    },
                    {
                        section: "Encouragement",
                        content: "You now understand the optimization trifecta: Wave for efficiency, Replenishment for availability, Physical Inventory for accuracy. These aren't just features – they're the difference between a warehouse that struggles and one that excels!"
                    }
                ]
            },
            warehouseFloor3D: {
                title: "3D Wave and Replenishment Visualization",
                frames: [
                    {
                        frameNumber: 1,
                        duration: "4 seconds",
                        scene: "Bird's eye view of warehouse floor. Multiple order documents float above. They group together with animated ribbons into 'Wave 1' cluster. Pick path illuminates showing optimized route.",
                        avatarAction: "Avatar at control station triggers wave release, watching orders cluster.",
                        dialogue: "Wave Management groups 50 orders into one optimized pick wave – reducing 50 trips to a single efficient journey."
                    },
                    {
                        frameNumber: 2,
                        duration: "4 seconds",
                        scene: "Picking bin shows low stock warning (red glow). Behind the scenes, reserve storage area highlights. A replenishment task arrow appears from reserve to pick bin.",
                        avatarAction: "Avatar notices the low stock warning on their RF device.",
                        dialogue: "Automatic replenishment detects this bin is below minimum. A task is created to refill from reserve storage."
                    },
                    {
                        frameNumber: 3,
                        duration: "4 seconds",
                        scene: "Worker avatar brings stock from reserve, fills the picking bin. The red glow turns green. Pick count indicator shows healthy stock level for today's orders.",
                        avatarAction: "Forklift avatar delivers cases to the picking bin, scans confirmation.",
                        dialogue: "Replenishment complete! The picking bin can now support all pending orders without delay."
                    },
                    {
                        frameNumber: 4,
                        duration: "4 seconds",
                        scene: "Night scene. Warehouse quieter. Counter avatar moves through bins with RF device. Each scanned bin shows system count vs physical count comparison. Adjustments log automatically.",
                        avatarAction: "Avatar walks methodically, counting bins and recording differences.",
                        dialogue: "Physical Inventory cycle count: we check 2% of bins nightly, maintaining accuracy without disrupting daily operations."
                    }
                ]
            }
        },
        {
            id: 6,
            title: "Module 6: Resource and Mobile Technology",
            level: "intermediate",
            time: "11 minutes",
            objective: "Optimize workforce and integrate hardware for real-time warehouse execution.",
            summary: "EWM optimizes the workforce through Resource Management and integrates mobile technology via the RF Framework. The Material Flow System (MFS) enables communication with automated warehouse equipment.",
            simpleTerms: "Resources are workers and equipment, the RF Framework is their handheld scanner/device, and MFS is the system that talks to robots and conveyors.",
            realWorldExample: "Like a restaurant: Resources are chefs and servers, RF Framework is the tablet system for taking orders, and MFS is the automated kitchen equipment that communicates with the ordering system.",
            keyTakeaways: [
                "RF Framework: Supports mobile data entry via handheld devices for immediate task confirmation.",
                "Resource Management: Manages and distributes work to users or equipment via Queues.",
                "Queues: Prioritize tasks based on Latest Starting Date and other criteria.",
                "Material Flow System (MFS): Enables EWM to communicate with PLCs for automated equipment.",
                "Automated equipment includes conveyors, stacker cranes, and sorters."
            ],
            quickFacts: [
                "RF devices provide real-time confirmations at the point of execution",
                "Resources can be people, forklifts, or automated equipment",
                "MFS uses telegrams to communicate with warehouse automation",
                "Queue management ensures high-priority tasks are completed first"
            ],
            studyTips: [
                "RF Framework = Real-time mobile execution",
                "MFS = Bridge between EWM software and physical automation"
            ],
            avatarVoiceGuide: {
                intro: "Let's explore the technology that brings EWM to life on the warehouse floor! From handheld devices to automated conveyors, this is where software meets hardware!",
                script: [
                    {
                        section: "The RF Experience",
                        content: "The Radio Frequency device – or RF gun – is the warehouse worker's best friend. It's a rugged handheld scanner that connects wirelessly to EWM in real-time. When a worker scans a bin, the RF device instantly confirms location. When they scan a product, it confirms the pick. No paper, no delays, no data entry back at a desk. Every scan is an immediate system update. This real-time connection is what makes modern warehouses so accurate and fast!"
                    },
                    {
                        section: "Resource Management Intelligence",
                        content: "Think of Resource Management as your warehouse air traffic controller. Each worker and each forklift is a 'resource.' They log into queues based on their capabilities and location. EWM examines all pending tasks, considers deadlines, and pushes the right task to the right resource. John is near the receiving dock and has forklift certification? He gets the pallet putaway. Maria is in the picking zone with a light cart? She gets the small item picks. Smart distribution keeps everyone productive!"
                    },
                    {
                        section: "The MFS Bridge",
                        content: "Material Flow Systems are where EWM truly becomes futuristic. Conveyors, automated stacker cranes, sortation systems – these machines speak their own language through Programmable Logic Controllers, or PLCs. MFS is EWM's translator. It sends telegrams to the PLC: 'Move HU-12345 from conveyor segment 7 to rack position H-3-2.' The PLC executes, confirms back, and EWM knows exactly where that pallet is. Human and machine, perfectly synchronized!"
                    },
                    {
                        section: "Encouragement",
                        content: "You've now seen the full technology stack! RF for human workers, Resource Management for intelligent task distribution, and MFS for automation. Together, they create a warehouse where nothing is guesswork – every movement is tracked, optimized, and confirmed. This is modern logistics excellence!"
                    }
                ]
            },
            warehouseFloor3D: {
                title: "3D RF Execution and Monitor Update",
                frames: [
                    {
                        frameNumber: 1,
                        duration: "4 seconds",
                        scene: "Worker avatar holds up RF device. Screen shows task: 'Pick 5 units from Bin P-04-02'. Path guidance appears on warehouse floor leading to the bin location.",
                        avatarAction: "Avatar checks RF screen, then follows the illuminated path to the bin.",
                        dialogue: "The RF device guides me to my assigned task location with turn-by-turn directions."
                    },
                    {
                        frameNumber: 2,
                        duration: "5 seconds",
                        scene: "Worker arrives at bin. RF device prompts: 'Scan Bin'. Laser scans bin barcode. Prompt changes: 'Scan HU'. Worker scans the Handling Unit. Confirmation beep sounds. Virtual checkmark appears.",
                        avatarAction: "Avatar points RF device at bin barcode, then at product barcode, receiving confirmations.",
                        dialogue: "I scan the bin to confirm location, then scan the Handling Unit. Real-time validation ensures I'm picking the right product from the right place."
                    },
                    {
                        frameNumber: 3,
                        duration: "4 seconds",
                        scene: "Split screen: Left shows RF confirmation. Right shows the Warehouse Management Monitor updating in real-time – task status changes from 'Open' to 'Confirmed', stock quantities adjust.",
                        avatarAction: "Avatar watches as the confirmation ripples through to the central monitor.",
                        dialogue: "The moment I confirm, the Warehouse Management Monitor updates instantly. Managers see real-time status without waiting for paperwork."
                    },
                    {
                        frameNumber: 4,
                        duration: "4 seconds",
                        scene: "Automated zone: Conveyor belt moves pallets. PLC controller panel shows telegram exchange with EWM. Virtual 'handshake' animation between EWM and automation hardware.",
                        avatarAction: "Avatar observes from monitoring station as pallets move automatically.",
                        dialogue: "Our Material Flow System sends telegrams to the automation controllers – every pallet movement is coordinated between EWM software and physical machinery."
                    }
                ]
            }
        },
        {
            id: 7,
            title: "Module 7: Specialized Logistics Functions",
            level: "advanced",
            time: "13 minutes",
            objective: "Understand specialized functions for value-added services, quality management, and granular tracking.",
            summary: "Specialized functions include Value-Added Services (VAS) for additional work like labeling and assembly, Quality Inspection integration, and Batch/Serial Number Management for granular product tracking.",
            simpleTerms: "VAS is custom work (gift wrapping, custom labels), Quality Inspection is checking products meet standards, and Batch/Serial tracking is like tracking individual cars by VIN number instead of just 'cars'.",
            realWorldExample: "Like a custom phone shop: VAS is engraving names on phones, Quality Inspection is testing each phone works, and Serial Number Management is tracking each phone's unique IMEI number.",
            keyTakeaways: [
                "Value-Added Services (VAS): Manages additional work like labeling, assembly, or specialized packing via VAS Orders.",
                "Quality Inspection: Integrates with Quality Inspection Engine (QIE) or S/4HANA QM to check products during inbound.",
                "Batch Management: Tracks groups of products produced together (e.g., food with expiration dates).",
                "Serial Number Management: Tracks individual items with unique identifiers (e.g., electronics, pharmaceuticals).",
                "These functions provide compliance, traceability, and customization capabilities."
            ],
            quickFacts: [
                "VAS Orders can be created manually or automatically based on rules",
                "Quality Inspection can block stock until inspection is complete",
                "Batch numbers enable tracking by production date, expiration, or lot",
                "Serial numbers provide item-level traceability for recalls or warranties"
            ],
            studyTips: [
                "VAS = Customization and extra services beyond basic storage",
                "Batch = Group tracking, Serial = Individual item tracking"
            ],
            avatarVoiceGuide: {
                intro: "Now for the specialized capabilities that handle complex requirements! Value-Added Services, Quality Inspection, and tracking at the batch or serial level. These are the features that solve real business challenges!",
                script: [
                    {
                        section: "Value-Added Services Magic",
                        content: "Sometimes, products need more than just storage. A customer wants their logo on the packaging. A retailer needs price tags attached. A promotion requires bundling products into gift sets. This is VAS territory! EWM creates VAS Orders that specify exactly what work needs to be done. The product moves to a VAS workstation, the value-added work is performed and logged, and the enhanced product continues its journey. It's customization built into your logistics flow!"
                    },
                    {
                        section: "Quality Inspection Integration",
                        content: "For regulated industries, Quality Inspection isn't optional – it's mandatory. When goods arrive, they might need lab testing, visual inspection, or documentation verification. EWM integrates with the Quality Inspection Engine or S/4HANA Quality Management. Suspect goods are placed in inspection stock – they exist in your warehouse, but they're blocked from use until inspection passes. Only after approval can they move to available stock. Compliance built in!"
                    },
                    {
                        section: "Tracking: Batch and Serial",
                        content: "Batch tracking groups products by production run. That carton of milk came from Batch #20240115 – if there's a recall, you know exactly which products are affected. Serial tracking goes further: each individual item has unique identification. That laptop isn't just 'Model XYZ' – it's 'XYZ-S/N-5478291.' For warranties, maintenance history, or regulatory compliance, serial tracking provides item-level traceability that batch cannot. Choose based on your business needs!"
                    },
                    {
                        section: "Encouragement",
                        content: "These specialized functions solve problems that basic warehousing cannot. VAS adds customer value, Quality Inspection ensures compliance, and batch/serial tracking enables precision recalls and traceability. You now understand how EWM handles complexity with elegance!"
                    }
                ]
            },
            warehouseFloor3D: {
                title: "3D VAS and Tracking Visualization",
                frames: [
                    {
                        frameNumber: 1,
                        duration: "4 seconds",
                        scene: "VAS workstation area. Products arrive plain. Worker applies customer-specific labels, adds promotional inserts. VAS Order document updates as each step completes. Output: enhanced product with new SKU.",
                        avatarAction: "Avatar at workstation applies label, scans completed work.",
                        dialogue: "This VAS workstation transforms basic products into customer-ready packages – labels, kitting, and specialized packing on demand."
                    },
                    {
                        frameNumber: 2,
                        duration: "4 seconds",
                        scene: "Quality Inspection area. Products in 'inspection stock' zone (amber colored). Inspector checks items, scans approvals. Status changes: amber zone shrinks, approved items move to green 'available stock' zone.",
                        avatarAction: "Avatar inspects product, enters approval on tablet, watches status change.",
                        dialogue: "Quality Inspection keeps products in blocked stock until approved. Only then do they become available for orders."
                    },
                    {
                        frameNumber: 3,
                        duration: "4 seconds",
                        scene: "Food products with batch numbers visible. Expiration date appears as floating text. Calendar animation shows FIFO principle – oldest batch glows, indicating it should ship first.",
                        avatarAction: "Avatar points to batch numbers, demonstrating expiration sequence.",
                        dialogue: "Batch tracking enables FIFO enforcement – we always ship the oldest batch first to prevent expiration waste."
                    },
                    {
                        frameNumber: 4,
                        duration: "4 seconds",
                        scene: "High-value electronics with serial numbers visible. Each item has unique ID glowing. One item highlights with 'Recall Alert' – its full history trace appears: manufacturing date, every location it visited, current position.",
                        avatarAction: "Avatar traces the complete journey of one serialized product.",
                        dialogue: "Serial tracking provides complete lifecycle visibility – from manufacturing to current location, every movement logged for traceability."
                    }
                ]
            }
        },
        {
            id: 8,
            title: "Module 8: Analytics and Monitoring",
            level: "intermediate",
            time: "10 minutes",
            objective: "Monitor warehouse operations and analyze performance using EWM's analytics tools.",
            summary: "EWM provides monitoring and analytics through the Warehouse Management Monitor (control tower for operations) and Warehouse Cockpit (performance metrics and KPIs visualization).",
            simpleTerms: "The Warehouse Management Monitor is your mission control dashboard showing everything happening right now. The Warehouse Cockpit is your analytics dashboard showing trends and performance over time.",
            realWorldExample: "Like an airport control tower: The Management Monitor shows all current flights, delays, and issues in real-time. The Cockpit shows monthly statistics like on-time percentage, passenger volume trends, and efficiency metrics.",
            keyTakeaways: [
                "Warehouse Management Monitor: Central control tower for supervising documents, stock, resources, and alerts.",
                "Warehouse Cockpit: Uses measurement services to display key figures and performance indicators graphically.",
                "Real-time visibility into warehouse operations and bottlenecks.",
                "KPIs include throughput, accuracy rates, resource utilization, and cycle times.",
                "Enables proactive management and continuous improvement."
            ],
            quickFacts: [
                "Management Monitor provides real-time operational visibility",
                "Warehouse Cockpit displays historical trends and analytics",
                "Alerts notify managers of exceptions and issues requiring attention",
                "Performance metrics help identify optimization opportunities"
            ],
            studyTips: [
                "Monitor = Real-time operations, Cockpit = Historical analytics",
                "Use both together for complete warehouse visibility"
            ],
            avatarVoiceGuide: {
                intro: "Our final module brings it all together with visibility and control! Let's explore how warehouse managers keep their finger on the pulse of operations using EWM's monitoring and analytics capabilities.",
                script: [
                    {
                        section: "The Warehouse Management Monitor",
                        content: "Think of the Management Monitor as your warehouse control tower. From one screen, you see document status for all inbound and outbound deliveries. You see task and order completion rates. You see resource utilization – who's working on what. Most importantly, you see alerts: that delivery that's running late, that bin with suspicious stock levels, that queue that's backing up. Real-time visibility means you catch problems before they become crises!"
                    },
                    {
                        section: "Warehouse Cockpit Analytics",
                        content: "While the Monitor shows what's happening now, the Warehouse Cockpit shows trends over time. How has our picking accuracy changed this month? Are our cycle times improving or worsening? Which zones have the most activity? The Cockpit uses measurement services to calculate KPIs and present them graphically. Charts, gauges, trend lines – all giving you the insights to make data-driven decisions about staffing, layout optimization, and process improvements."
                    },
                    {
                        section: "Proactive Management",
                        content: "The beauty of combining Monitor and Cockpit is proactive management. The Monitor alerts you to a slowdown in Zone 3 right now. The Cockpit shows you that Zone 3 has been underperforming for two weeks and correlates it with a staffing change. Together, they give you both the 'what' and the 'why.' That's how you continuously improve – not by guessing, but by knowing!"
                    },
                    {
                        section: "Congratulations",
                        content: "Congratulations! You've completed all 8 modules of this SAP EWM journey. From warehouse structure to master data, from document flows to storage control, from optimization to analytics – you now have a comprehensive understanding of Extended Warehouse Management. This knowledge will serve you well as you work with EWM in real-world implementations. Well done!"
                    }
                ]
            },
            warehouseFloor3D: {
                title: "3D Monitor and Cockpit Visualization",
                frames: [
                    {
                        frameNumber: 1,
                        duration: "4 seconds",
                        scene: "Elevated control room overlooking the warehouse floor. Multiple screens show the Warehouse Management Monitor. Real-time updates ping across the screens as activities occur below.",
                        avatarAction: "Avatar stands at control station, gesturing to the multi-screen setup.",
                        dialogue: "The Warehouse Management Monitor is our control tower – real-time visibility into every document, task, resource, and alert."
                    },
                    {
                        frameNumber: 2,
                        duration: "4 seconds",
                        scene: "Monitor screen zoom: Shows document status tree (inbound deliveries, outbound orders), task completion meters, resource status icons. An alert pops up in red: 'Outbound ORD-5678: Behind Schedule'.",
                        avatarAction: "Avatar clicks on the alert, drill-down details appear.",
                        dialogue: "Alerts notify us immediately of exceptions. This outbound order is behind schedule – let's investigate and reassign resources."
                    },
                    {
                        frameNumber: 3,
                        duration: "4 seconds",
                        scene: "Screen transitions to Warehouse Cockpit. Graphical charts appear: bar chart of throughput by zone, trend line of picking accuracy over time, pie chart of resource utilization. KPI gauges show green/yellow/red status.",
                        avatarAction: "Avatar analyzes the charts, pointing to key trends.",
                        dialogue: "The Warehouse Cockpit shows historical trends and KPIs – our picking accuracy has improved 3% this month, but Zone 2 throughput is declining."
                    },
                    {
                        frameNumber: 4,
                        duration: "4 seconds",
                        scene: "Final panoramic view: The avatar overlooks the warehouse from the control room. Below, workers move efficiently. Screens show healthy metrics. The warehouse operates like a well-oiled machine.",
                        avatarAction: "Avatar gives a satisfied nod, then turns to face the camera.",
                        dialogue: "With Monitor and Cockpit working together, we don't just run the warehouse – we continuously optimize it. Congratulations on completing your EWM journey!"
                    }
                ]
            }
        }
    ],

    flashcards: [
        { question: "What is the difference between a Warehouse Number in EWM vs ERP?", answer: "EWM warehouse numbers are 4 characters; ERP warehouse numbers are 3 characters." },
        { question: "What is a Storage Bin in SAP EWM?", answer: "The smallest spatial unit where products are stored, with unique coordinates representing exact locations." },
        { question: "What is a Handling Unit (HU)?", answer: "A physical unit consisting of packaging materials and the goods inside, identified by a unique number." },
        { question: "What is the difference between POSC and LOSC?", answer: "POSC (Process-Oriented Storage Control) defines what steps to do. LOSC (Layout-Oriented Storage Control) defines the physical path to get there." },
        { question: "Which happens first: POSC or LOSC?", answer: "POSC always happens first, then LOSC adjusts the route as needed." },
        { question: "What is Wave Management?", answer: "Grouping warehouse request items together to create tasks simultaneously, optimizing picking paths and resource usage." },
        { question: "What are the three types of Replenishment?", answer: "Planned (scheduled), Automatic (triggered by min/max levels), and Order-Related (based on demand)." },
        { question: "What is the RF Framework?", answer: "Radio Frequency Framework - supports mobile data entry via handheld devices for immediate task confirmation at the point of execution." },
        { question: "What is the Material Flow System (MFS)?", answer: "Enables EWM to communicate directly with PLCs (programmable logic controllers) for automated warehouse equipment like conveyors and stacker cranes." },
        { question: "What is the difference between Batch and Serial Number Management?", answer: "Batch tracks groups of products produced together (e.g., by lot or expiration date). Serial Number tracks individual items with unique identifiers." },
        { question: "What is the Warehouse Management Monitor?", answer: "A central control tower for managers to supervise documents, stock, resources, and alerts in real-time." },
        { question: "What is the difference between Management Monitor and Warehouse Cockpit?", answer: "Management Monitor shows real-time operations. Warehouse Cockpit displays historical trends, KPIs, and performance analytics graphically." },
        { question: "What is a Warehouse Task (WT)?", answer: "The document used to execute physical movements like picking or putaway." },
        { question: "What is a Warehouse Order (WO)?", answer: "A group of Warehouse Tasks assigned to a specific worker or resource as an executable work package." },
        { question: "What triggers the Inbound Process?", answer: "An Inbound Delivery Notification, which becomes a Warehouse Request in EWM." },
        { question: "What is Synchronous Goods Receipt?", answer: "A simplified process in embedded EWM where goods are posted directly in S/4HANA without an inbound delivery document." }
    ],

    quizQuestions: [
        { question: "How many characters is an EWM warehouse number?", options: ["2 characters", "3 characters", "4 characters", "5 characters"], correctAnswer: 2 },
        { question: "What is the smallest spatial unit in the warehouse hierarchy?", options: ["Warehouse Number", "Storage Type", "Storage Section", "Storage Bin"], correctAnswer: 3 },
        { question: "In embedded S/4HANA EWM, how is master data handled?", options: ["Replicated via IDocs", "Shared directly with ERP", "Manually entered twice", "Distributed via DRF"], correctAnswer: 1 },
        { question: "Which storage control happens first?", options: ["LOSC", "POSC", "Both simultaneously", "Depends on the process"], correctAnswer: 1 },
        { question: "What is the primary purpose of Wave Management?", options: ["To manage water flow", "To group tasks for optimized picking paths", "To control temperature", "To schedule employee shifts"], correctAnswer: 1 },
        { question: "What does RF stand for in RF Framework?", options: ["Rapid Fulfillment", "Radio Frequency", "Resource Framework", "Receiving Framework"], correctAnswer: 1 },
        { question: "What is the Material Flow System (MFS) used for?", options: ["Managing employee workflow", "Communicating with automated warehouse equipment", "Tracking material costs", "Planning material requirements"], correctAnswer: 1 },
        { question: "Which tracking method provides item-level traceability?", options: ["Batch Management", "Serial Number Management", "Warehouse Product", "Handling Units"], correctAnswer: 1 },
        { question: "What is a Value-Added Service (VAS)?", options: ["Additional work like labeling or assembly", "Premium storage locations", "Faster shipping options", "Quality inspection services"], correctAnswer: 0 },
        { question: "What is the Warehouse Management Monitor?", options: ["A performance analytics dashboard", "A real-time control tower for operations", "An employee monitoring system", "A cost tracking tool"], correctAnswer: 1 },
        { question: "What document triggers the outbound process?", options: ["Purchase Order", "Inbound Delivery", "Outbound Delivery Order", "Warehouse Task"], correctAnswer: 2 },
        { question: "What are Activity Areas used for?", options: ["Physical storage locations", "Logical groupings to optimize warehouse activities", "Employee work zones", "Quality inspection areas"], correctAnswer: 1 }
    ],

    analogy: {
        title: "SAP EWM as a High-Tech Airport",
        description: "Think of SAP EWM as a high-tech airport. The Warehouse Structure is the airport layout (terminals, gates, and hangars). Master Data is the passenger manifest and luggage specs. The Inbound/Outbound Processes are the arrivals and departures of planes. Storage Control acts like security and baggage handling, ensuring every suitcase (Handling Unit) goes through the correct checkpoints (POSC) or follows the specific paths of the airport's conveyor belts (LOSC). Resource Management is the air traffic controller, deciding which ground crew (Resource) handles which task to keep everything moving without delay."
    }
};
