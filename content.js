/* ============================================================================
   ST ANNE'S TEACHING & LEARNING PLAYBOOK  —  CONTENT FILE
   ----------------------------------------------------------------------------
   This is the single source of truth for everything in the playbook.
   You can edit it directly here, OR use "Edit this playbook" in the footer of the
   site, which lets you change text in the page and download a fresh copy of this
   file. After publishing a change, run:  node tools/build-history.js

   HOW IT IS ORGANISED
   • meta ............ school name, motto, intro
   • ethos ........... the "Why this matters" prologue (Catholic context)
   • research ........ the educational research that underpins the playbook
   • preconditions ... Chapter 1 — the conditions that must be in place
   • phases .......... the three teaching phases (I Do / We Do / You Do)
   • coaching ........ instructional coaching: the half-term rhythm, agreement and guidance
   • strategies ...... every teaching strategy, using one shared template

   EACH STRATEGY USES THE SAME TEMPLATE so the playbook stays consistent:
     id, title, phase, icon, summary
     purpose ......... one short paragraph (the "why")
     useWhen ......... "You could use this when…"   (list)
     steps ........... numbered teacher steps        (list)
     routines ........ visible routines for children (list)
     excellent ....... what excellent execution looks like (list)
     errors .......... common errors that weaken impact    (list)
     inclusion ....... adaptations to support every child   (list)
     leaders ......... (optional) how leaders know it is working (list)
     research ........ ids from the research list, shown as evidence chips
   ============================================================================ */

window.PB = {

  meta: {
    school: "St Anne's Catholic Primary School",
    motto: "Achieving excellence in all our God-given talents",
    title: "Teaching & Learning Playbook",
    intro: "A shared, research-informed picture of what great teaching looks like at St Anne's. Built around the gradual release of responsibility — I Do, We Do, You Do — it gives every adult a common language and a clear standard to plan, coach and reflect against.",
    updated: "November 2026",
    version: "3.0",
    contact: "w.gopaul@st-annes.bham.sch.uk",
    /* shown under every strategy's inclusion list, so that general adaptations are not mistaken
       for guidance written for a named need */
    inclusionNote: "These are general adaptations for any child who needs support. They are not specific to a named need such as autism, dyslexia or ADHD.",
    /* shown above step 1 of every strategy; leave empty ("") to hide it */
    firstStepLabel: "Start here",
    /* shown under "What excellent execution looks like" on every strategy; "" hides it */
    coachingStepLabel: "In coaching, the teacher picks one of these as the next step.",
    heroPhoto: "photos/hero-maths-lesson.jpg",
    heroPhotoAlt: "Children at St Anne's working at their desks during a maths lesson",
  },

  /* ---------------------------------------------------------------- PROLOGUE */
  ethos: {
    title: "Why this matters",
    kicker: "Prologue",
    lead: "This playbook gives every teacher at St Anne's a shared language for effective instruction, alongside our school ethos and Catholic faith. Codifying these practices brings consistency to teaching and learning across the school, builds a core set of techniques for every stage and subject, and means great teaching endures year on year rather than resting on any one individual.",
    context: "In our Catholic context, great teaching means:",
    photo: "photos/ethos-pupils-smiling.jpg",
    photoAlt: "Two St Anne's pupils smiling together",
    photo2: "photos/ethos-playground.jpg",
    photo2Alt: "A St Anne's pupil smiling in the playground",
    photo3: "photos/ethos-reading.jpg",
    photo3Alt: "A St Anne's pupil absorbed in reading a novel",
    points: [
      "Embedding Gospel values such as respect, compassion, forgiveness and service.",
      "Encouraging a sense of community and moral responsibility.",
      "Modelling dignity and care for each individual.",
    ],
  },

  /* ------------------------------------------------------- RESEARCH EVIDENCE */
  researchIntro: "The approaches in this playbook are drawn from educational research, cognitive science and established theories of learning. Individual strategies may lean on particular researchers, but together they reflect a shared understanding of how children learn most effectively, and what teachers can do about it in the classroom.",
  research: [
    { id: "rosenshine", name: "Rosenshine's Principles of Instruction", who: "Barak Rosenshine",
      text: "Sets out how explicit teaching works in practice: modelling, guided practice, questioning, checking for understanding and regular review. Many of the approaches in this playbook follow these principles." },
    { id: "clt", name: "Cognitive Load Theory", who: "John Sweller",
      text: "Working memory is limited, so new learning needs to be presented in manageable steps. Modelling, worked examples, retrieval practice and responsive teaching all help reduce unnecessary cognitive load." },
    { id: "vygotsky", name: "Social Constructivism", who: "Lev Vygotsky",
      text: "Learning develops through interaction with others. The Zone of Proximal Development underpins approaches involving discussion, questioning, scaffolding, feedback and guided practice." },
    { id: "piaget", name: "Cognitive Development Theory", who: "Jean Piaget",
      text: "Emphasises the active role children play in constructing knowledge. Questioning, discussion, problem-solving and reflection help children build increasingly sophisticated mental models." },
    { id: "tlac", name: "Teach Like a Champion", who: "Doug Lemov",
      text: "Many classroom routines here are influenced by Lemov's techniques for questioning, participation, attention, classroom presence and high expectations." },
    { id: "formative", name: "Formative assessment", who: "Black & Wiliam",
      text: "Learning improves when teachers continually gather evidence of understanding and adapt teaching accordingly. Responsive teaching, questioning, mini-whiteboards, feedback and retrieval all draw on this evidence base." },
    { id: "retrieval", name: "Retrieval practice and the science of memory", who: "Ebbinghaus, Roediger & Karpicke",
      text: "Actively retrieving information strengthens memory and improves long-term retention. Retrieval practice and low-stakes quizzing are grounded in this body of evidence." },
    { id: "metacognition", name: "Metacognition and self-regulation", who: "EEF",
      text: "Helping children understand, monitor and regulate their own learning has a strong impact. Modelling, self-assessment, feedback and guided reflection support these skills." },
    { id: "dialogic", name: "Dialogic Teaching", who: "Robin Alexander",
      text: "Purposeful classroom talk develops understanding. Think–Pair–Share, Agree, Challenge, Build, targeted questioning and active listening reflect this approach." },
    { id: "feedback", name: "Feedback research", who: "Hattie & Timperley",
      text: "Feedback has significant impact when it helps children understand where they are, where they need to go and how to improve. Whole-class feedback, peer assessment and intensive interactions are informed by this." },
    { id: "behaviour", name: "Behaviour and classroom climate", who: "Jacob Kounin",
      text: "Shows how teacher presence, proactive behaviour management, clear routines and positive reinforcement create classrooms where children can concentrate and learn." },
  ],
  researchGalleryTitle: "Research, alive in our classrooms",
  researchGalleryLead: "Theory only matters when it shapes what children actually experience. These everyday moments at St Anne's show the evidence base in action.",
  researchGallery: [
    { src: "photos/gallery-roleplay-kitchen.jpg", alt: "Two St Anne's pupils sharing a role-play kitchen, one carefully pouring for the other",
      caption: "Learning through talk", note: "Social constructivism · dialogic teaching" },
    { src: "photos/gallery-snack-table.jpg", alt: "A St Anne's pupil concentrating at a role-play snack table",
      caption: "Active, focused engagement", note: "Cognitive load · attention" },
    { src: "photos/gallery-trikes-outdoors.jpg", alt: "St Anne's pupils riding trikes and playing together outdoors",
      caption: "Confident, independent practice", note: "Gradual release · You Do" },
    { src: "photos/gallery-re-books.jpg", alt: "St Anne's pupils writing thoughtfully in their RE books, rosary beads beside them",
      caption: "Purposeful independent practice", note: "Metacognition · self-regulation" },
    { src: "photos/gallery-glockenspiels.jpg", alt: "A music teacher listens as a small group of St Anne's pupils practise on glockenspiels",
      caption: "Guided practice with an expert", note: "Scaffolding · zone of proximal development" },
    { src: "photos/gallery-netball.jpg", alt: "A St Anne's pupil leaps to shoot at the netball hoop on the playground", pos: "50% 18%",
      caption: "Aiming high, trying again", note: "Deliberate practice · resilience" },
  ],

  /* ------------------------------------------------- PROFESSIONAL DIALOGUE
     Reflection prompts for staff discussion in each section, adapted from the
     EEF's 'Professional Development Conversation Cycle' (2023). */
  dialogue: {
    sourceTitle: "Professional Development Conversation Cycle",
    sourceOrg: "Education Endowment Foundation, 2023",
    sourceUrl: "https://educationendowmentfoundation.org.uk/news/eef-blog-professional-development-conversation-cycle",
    sourceNote: "Prompts adapted from the EEF's Professional Development Conversation Cycle — the companion tool to 'A Guide to Effective Professional Development in the Early Years' (Education Endowment Foundation, 2023).",
    intro: "Talking about teaching is how this playbook takes hold. Our reflection prompts follow the EEF's five-stage Professional Development Conversation Cycle. Use them in staff meetings, phase teams and coaching pairs, and keep returning to one question: what difference is this making to learning in my classroom?",
    cycle: [
      { title: "Prepare, Reflect and Plan", points: ["Agree a focus for the conversation", "Reflect on your own knowledge, skills and practice", "Set goals within an agreed action plan"] },
      { title: "Build Knowledge and Motivate", points: ["Select credible sources of evidence", "Identify the 'best bets' from the evidence", "Consider their relevance to our children"] },
      { title: "Identify ways to develop practice", points: ["Review current approaches, practices and goals", "Identify an expert colleague to model and support", "Rehearse the practice and offer feedback"] },
      { title: "Plan opportunities to embed and review", points: ["Provide prompts and cues to support practice", "Scaffold peer support and self-monitoring", "Encourage productive repetition of practice"] },
      { title: "Review goals", points: ["Review goal setting and the action plan", "Celebrate achievements", "Share success with others"] },
    ],
    sections: {
      "ethos": { stage: 1,
        lead: "Begin from purpose. Reflect alone or with a coaching partner before agreeing a focus.",
        questions: [
          "What would you like your teaching to be known for this year — and how does that serve our mission for every child?",
          "Which parts of your practice do you feel confident in, and where do you feel less sure?",
          "What are your short-term and long-term goals — and who will you share them with?",
        ]},
      "found": { stage: 1,
        lead: "Use these prompts in phase teams to reflect honestly on the conditions for learning in your own classroom.",
        questions: [
          "Which preconditions are most secure in your classroom — and what evidence tells you children feel them?",
          "If you strengthened one precondition next half term, which would make the biggest difference to learning?",
          "What would a visitor see and hear in your room that shows these conditions are in place?",
        ]},
      "research": { stage: 2,
        lead: "Explore the evidence together — then test it against your own classroom and children.",
        questions: [
          "What do you think the impact will be for children if you use this approach in your classroom?",
          "How relevant is this evidence to our setting and our children?",
          "Which of these influences are the 'best bets' for your class right now — and why?",
        ]},
      "i-do": { stage: 3,
        lead: "Talk together about teacher-led instruction — and how you know it is landing with your children.",
        questions: [
          "When you model, how do you know children are understanding rather than just watching?",
          "Whose modelling or questioning would you like to observe — and what will you look for?",
          "Which I Do strategy have you rehearsed recently, and what did feedback reveal about its impact on learning?",
        ]},
      "we-do": { stage: 4,
        lead: "Talk together about guided practice — and what would help these routines embed in your room.",
        questions: [
          "What evidence from guided practice tells you children are ready for more independence?",
          "Which prompts or cues — checklists, visuals, sentence stems — would help these routines embed in your classroom?",
          "Would peer support, or video of your own practice, help you self-monitor how the talk strategies are landing?",
        ]},
      "you-do": { stage: 5,
        lead: "Review together: celebrate what has worked, be honest about barriers, and share success with others.",
        questions: [
          "What has improved in children's independent work since you introduced these strategies — and what is the evidence?",
          "What have been the barriers to independence for some children, and what solutions could you try?",
          "What achievement are you proud of — and how will you share it with colleagues?",
        ]},
    },
  },

  /* ------------------------------------------------------- THIS TERM'S FOCUS
     1–2 strategies the whole school is working on. Edit the ids here, or use
     Edit mode on the home page to add/remove focus strategies. */
  termFocus: {
    term: "Autumn 2 · 2026–27",
    note: "Our whole-school focus this half term: one strategy, worked on in coaching pairs. Try it in your classroom, note the impact on learning, and bring your reflections to your coaching conversation and phase meetings.",
    strategies: ["modelling"],
  },

  /* ------------------------------------------------------ CLASSROOM MEDIA
     Short video clips + a five-picture reel for the research page.
     Videos: drop .mp4 files into assets/videos/ in the deployed folder, then
     paste each clip's path in Edit mode (or set src here). Keep clips ~10s.
     Reel: drop five pictures straight onto the frame in Edit mode. */
  researchMedia: {
    videosTitle: "Ten seconds of practice",
    videosLead: "Short clips filmed in our own classrooms. One strategy, ten seconds, no commentary needed.",
    videos: [
      { src: "", poster: "", title: "Cold calling in action", note: "I Do \u00b7 questioning" },
      { src: "", poster: "", title: "Mini-whiteboards: every child answers", note: "We Do \u00b7 checking understanding" },
      { src: "", poster: "", title: "Feedback that moves writing on", note: "You Do \u00b7 responding" },
    ],
    reelTitle: "Five pictures, one lesson",
    reelLead: "A picture reel that walks through the arc of a lesson at St Anne's, from expert modelling to confident independence. It plays on its own, or tap either side to move through it.",
    reel: [
      { src: "", caption: "The hook: attention and purpose" },
      { src: "", caption: "I Do: expert modelling" },
      { src: "", caption: "We Do: guided practice" },
      { src: "", caption: "You Do: independent application" },
      { src: "", caption: "Feedback: learning secured" },
    ],
  },

  /* --------------------------------------------------------- PRECONDITIONS  */
  preconditions: {
    chapter: "Chapter 1",
    title: "Preconditions of learning",
    lead: "Before any strategy can work, the conditions for learning must be in place. These are the foundations every lesson is built on.",
    groups: [
      { id: "planning", title: "Planning and objectives", items: [
        "Clear, specific learning objectives shared with pupils to define exactly what knowledge or skills children should acquire by the end of a lesson.",
        "Success criteria with clear steps so teachers and children can assess whether the desired outcome has been achieved.",
        "Careful sequencing of curriculum content to build knowledge progressively and avoid cognitive overload.",
        "Use of formative assessment from previous learning to adapt teaching and highlight the specific needs of individuals and groups.",
        "Planning anticipates common misconceptions and addresses them explicitly.",
        "Opportunities embedded for retrieval practice and spaced learning to strengthen memory.",
      ]},
      { id: "expectations", title: "Expectations, relationships and Catholic ethos", items: [
        "Consistently high expectations for all pupils.",
        "A calm, predictable and safe classroom established through clear routines and behaviour expectations.",
        "Strong teacher–child relationships built on trust, respect and consistency.",
        "Inclusive practice that ensures all pupils feel valued.",
        "Positive behaviour strategies focused on reinforcement.",
      ]},
      { id: "environment", title: "Environment and seating", items: [
        "Classroom organised to minimise distractions and support focus.",
        "Seating arrangements chosen deliberately to support engagement and behaviour.",
        "Purposeful displays aligned with current learning (working walls, vocabulary displays).",
        "Accessibility for pupils with SEND (e.g. proximity seating, reduced distractions).",
        "Use of visual timetables.",
        "Consistent, structured routines to maximise learning time.",
      ]},
      { id: "resources", title: "Resources", items: [
        "High-quality, purposeful resources directly aligned to lesson objectives.",
        "Avoidance of overly complex or decorative materials that increase cognitive load.",
        "Scaffolds (sentence stems, worked examples) prepared to be used strategically and proactively.",
        "Technology used only where it improves learning, not as a substitute for teaching.",
        "Pre-prepared materials to avoid losing instructional time during lessons.",
        "Resources designed to support independence and self-regulation.",
      ]},
      { id: "stafftime", title: "Intended use of staff time", items: [
        "Maximising time on task with minimal transition loss.",
        "Teachers focused on high-impact activities: instruction, questioning and feedback.",
        "Teaching assistants deployed in line with EEF guidance — supporting independence, not creating dependency.",
        "TAs delivering targeted interventions, not general classroom substitution.",
        "Time allocated for responsive teaching and targeted support for disadvantaged pupils.",
        "Minimising administrative burden during lessons to keep attention on learning.",
      ]},
    ],
  },

  /* --------------------------------------------------------------- PHASES   */
  phases: [
    { id: "i-do",  label: "I Do",  chapter: "Chapter 2", name: "Explicit Instruction",
      tagline: "The teacher models expertise and makes thinking visible.",
      lead: "New learning begins with the teacher. Through clear explanation and modelling, expert thinking is made visible and the standard is set before children practise." },
    { id: "we-do", label: "We Do", chapter: "Chapter 3", name: "Active Practice",
      tagline: "Children rehearse new learning with the teacher's guidance.",
      lead: "Active Practice occurs immediately after new learning is introduced. Children rehearse new knowledge or skills with teacher guidance — every child thinking, writing, speaking or responding so understanding can be checked and misconceptions addressed quickly. High participation, high thinking." },
    { id: "you-do", label: "You Do", chapter: "Chapter 4", name: "Independent Practice",
      tagline: "Children apply learning independently as the teacher responds.",
      lead: "Children take ownership of their learning, applying it independently. The teacher responds — checking understanding, giving precise feedback and securing learning for the long term." },
  ],

  /* ------------------------------------------------------------ STRATEGIES  */
  strategies: [

    /* ===== CHAPTER 2 — I DO ============================================== */
    {
      id: "modelling", phase: "i-do", icon: "modelling",
      title: "Modelling — written and verbal",
      summary: "Show children what success looks like and make expert thinking visible.",
      photo: "photos/strategy-modelling.jpg", photoAlt: "A St Anne's pupil forming letters carefully, modelling high presentation standards",
      research: ["rosenshine", "clt", "metacognition"],
      purpose: "Modelling sits at the heart of effective teaching. It gives children a clear example of what success looks like while making the thinking, decisions and processes behind it visible. Through carefully planned modelling, teachers demonstrate high standards, reveal expert thinking and set clear expectations for quality — enabling children to move confidently into guided and independent practice.",
      useWhen: [
        "Introducing a new skill, process or concept.",
        "Demonstrating the standard expected in independent work.",
        "Teaching subject-specific knowledge or vocabulary.",
        "Developing foundational skills such as handwriting, spelling and presentation.",
        "Showing children how to think through a problem or task.",
        "Addressing common misconceptions before independent practice.",
      ],
      steps: [
        "Identify the knowledge, skill or process that requires modelling.",
        "Present a clear example using an appropriate medium — visualiser, interactive whiteboard, flipchart or practical demonstration.",
        "Demonstrate the task step by step while making your thinking explicit.",
        "Verbalise decisions, choices and strategies through a think-aloud.",
        "Draw attention to key features, vocabulary, presentation and expectations.",
        "Check understanding through questioning and active listening routines.",
        "Revisit and refine parts of the model where misconceptions emerge.",
        "Transition children into guided or independent practice.",
      ],
      routines: [
        "Children track the model and teacher explanation.",
        "Children listen to the thinking process being explained.",
        "Children respond to questions throughout the modelling.",
        "Children identify features of successful work.",
        "Children use the model to support their own learning.",
      ],
      excellent: [
        "The model demonstrates the standard expected from children.",
        "The teacher makes thinking visible through clear think-alouds.",
        "Subject-specific vocabulary is explicitly modelled.",
        "High expectations for presentation, handwriting, spelling and accuracy are evident.",
        "Children remain actively engaged throughout the modelling process.",
        "The teacher checks understanding before releasing children to practise independently.",
      ],
      errors: [
        "Explaining what to do without demonstrating it.",
        "Using examples that do not reflect the expected standard.",
        "Moving through the model too quickly.",
        "Failing to check understanding during the demonstration.",
        "Allowing children to become passive observers.",
        "Children copy from the model without understanding, or without purpose.",
      ],
      inclusion: [
        "Position children to ensure clear visibility of the model.",
        "Provide visual supports, prompts or worked examples.",
        "Break complex processes into smaller steps.",
        "Repeat or revisit key sections of the model.",
        "Pre-teach vocabulary and concepts where appropriate.",
      ],
    },

    {
      id: "cold-calling", phase: "i-do", icon: "cold-calling",
      title: "Cold Calling — within a no-hands-up culture",
      summary: "Within a no-hands-up culture, keep every child thinking and ready to answer.",
      research: ["tlac", "formative"],
      purpose: "Cold Calling keeps all children engaged during questioning. By selecting children to respond rather than relying on hands up, teachers gain a more accurate picture of understanding, distribute participation across the class and build children's confidence.",
      useWhen: [
        "Checking understanding of newly taught content.",
        "Reviewing previous learning.",
        "Discussing responses following partner talk or writing tasks.",
        "Ensuring participation from a wide range of children.",
        "Encouraging thinking from all children.",
      ],
      steps: [
        "Pose a clear question to the whole class.",
        "Provide thinking time so all children can consider their response (3–5 seconds).",
        "Select a child to answer without taking volunteers.",
        "Listen carefully to the response.",
        "Build on the response through follow-up questions or invite another child to extend the answer.",
        "Clarify or correct misconceptions where necessary.",
      ],
      routines: [
        "Children think about every question, even if not called upon.",
        "Children expect that they may be asked to answer at any time.",
        "Children listen carefully to the responses of others.",
        "Children attempt answers even if they are unsure.",
        "Children know the teacher will use resources such as name sticks, random name generators and seating plans.",
      ],
      excellent: [
        "The teacher asks the question before naming the child.",
        "Thinking time is consistently provided.",
        "The teacher provides suitable sentence starters.",
        "Children across the class are selected to respond.",
        "Follow-up questions deepen understanding rather than moving on quickly.",
        "If a child is unable to answer, offer support or return to them after additional thinking time. If really needed, gently move on.",
      ],
      errors: [
        "Naming the child before asking the question.",
        "Calling only on confident children.",
        "Allowing children to opt out of answering without a follow-up.",
        "Moving on without addressing misconceptions.",
      ],
      inclusion: [
        "Support from a peer or adult.",
        "Use of resources such as name sticks, random name generators and seating plans.",
        "Be mindful of SEND, EAL and anxious pupils, and adapt as needed.",
      ],
    },

    {
      id: "targeted-questioning", phase: "i-do", icon: "targeted-questioning",
      title: "Targeted questioning",
      summary: "Direct questions deliberately to assess, support or extend individual children.",
      research: ["rosenshine", "dialogic", "formative"],
      purpose: "Targeted questioning lets teachers direct questions to specific children to assess understanding, provide support or extend thinking. It keeps questioning purposeful and responsive to a child's needs and builds confidence to participate.",
      useWhen: [
        "Checking understanding from individual children.",
        "Supporting children who may need additional scaffolding.",
        "Extending the thinking of children who demonstrate secure understanding.",
        "Addressing misconceptions identified during teaching.",
        "Assessing understanding at different points in the lesson.",
      ],
      steps: [
        "Pose a clear question to the whole class.",
        "Provide thinking time so all children can consider their response.",
        "Direct the question to a specific child based on the purpose of the question.",
        "Listen carefully to the response.",
        "Follow up with further questions or clarification where necessary.",
        "Involve additional children to build on or challenge the response.",
      ],
      routines: [
        "Children expect that questions may be directed to them.",
        "Children listen carefully to the responses of others.",
        "Children respond respectfully to the ideas of classmates.",
      ],
      excellent: [
        "Teachers deliberately select children to gather accurate information about understanding.",
        "Questions are directed to children of all abilities.",
        "Teachers adjust instruction based on the responses they hear.",
        "Children build on each other's answers during discussion.",
      ],
      errors: [
        "Directing questions only to confident children.",
        "Asking the same children repeatedly.",
        "Using targeted questioning as a form of pressure rather than support.",
        "Ignoring child responses that reveal misconceptions.",
      ],
      inclusion: [
        "Support from a peer or adult.",
        "Ask the child the question, give thinking time, and come back to them for an answer.",
        "Pre-warn a child who finds being called on difficult — agree the question or a signal beforehand so they can prepare a response.",
      ],
    },

    {
      id: "active-listening", phase: "i-do", icon: "active-listening",
      title: "Active listening",
      summary: "Keep children cognitively engaged throughout teacher input — never passive.",
      research: ["tlac", "dialogic"],
      purpose: "Active Listening keeps children cognitively engaged during instruction, modelling, reading and explanation. Rather than listening passively, children think, respond, record, rehearse or demonstrate understanding throughout the input — so teachers can maintain attention, check understanding and keep all children involved.",
      useWhen: [
        "Modelling a new skill or process.",
        "Explaining new knowledge or concepts.",
        "Reading a text aloud.",
        "Delivering whole-class instruction.",
        "Revisiting prior learning.",
        "Checking understanding during teacher input.",
      ],
      steps: [
        "Explain the expectation that all children will actively engage throughout the teaching input.",
        "Select an appropriate active listening routine linked to the learning and age of the children.",
        "Build regular opportunities for children to think, respond, record or rehearse during instruction.",
        "Check participation through questioning, discussion or visible responses.",
        "Adapt the strategy used if engagement begins to decline.",
        "Address misconceptions immediately when they emerge.",
        "Return children to active listening following each interaction.",
      ],
      routines: [
        "Children track the speaker.",
        "Children respond when questioned.",
        "Children record notes, key vocabulary or important information when directed.",
        "Children participate in partner discussion when instructed.",
        "Children follow text with their eyes when reading is shared.",
        "Children are prepared to answer questions at any point.",
        "Children demonstrate attention through their responses and actions.",
      ],
      excellent: [
        "Children remain engaged throughout teacher input.",
        "The teacher regularly checks participation from all children.",
        "Active listening routines are purposeful and linked to learning.",
        "Children know they may be asked to contribute at any time.",
        "Teachers gather regular evidence of understanding during instruction.",
        "Attention is maintained without frequent reminders.",
      ],
      errors: [
        "Expecting children to listen passively for extended periods.",
        "Relying on volunteers to demonstrate engagement.",
        "Using the same routine repeatedly until it loses impact.",
        "Failing to check whether children are actually thinking.",
        "Allowing some children to remain disengaged during instruction.",
        "Using activities that distract from rather than support learning.",
      ],
      inclusion: [
        "Support from a peer or adult.",
        "Visual prompts and key vocabulary.",
        "Note-taking frameworks or guided recording sheets.",
        "Additional processing time before responses are required.",
        "Alternative methods of participation, including non-verbal responses.",
      ],
    },

    {
      id: "breaking-the-plane", phase: "i-do", icon: "breaking-the-plane",
      title: "Breaking the Plane",
      summary: "Move beyond the front of the room so every part of the class is a shared learning space.",
      research: ["tlac", "behaviour"],
      purpose: "Breaking the Plane involves teachers deliberately moving beyond the front of the classroom and into the learning space occupied by children. Regular movement around the classroom increases engagement, strengthens behaviour management, improves monitoring of learning and reinforces the message that every part of the classroom is a learning space shared by both teacher and children.",
      useWhen: [
        "Delivering whole-class instruction.",
        "Modelling new learning.",
        "Questioning children.",
        "Reading aloud to the class.",
        "Monitoring independent or guided practice.",
        "Reinforcing expectations and routines.",
      ],
      steps: [
        "Move beyond the front of the classroom early in the lesson.",
        "Establish movement around the classroom as a normal part of teaching.",
        "Position yourself strategically to maintain visibility of all children.",
        "Circulate regularly whilst explaining, modelling or questioning.",
        "Observe learning, engagement and behaviour as you move.",
        "Use proximity to reinforce expectations and provide support.",
        "Deliver feedback, praise or redirection discreetly where appropriate.",
        "Continue moving purposefully throughout the lesson.",
      ],
      routines: [
        "Children remain engaged regardless of the teacher's location.",
        "Children expect the teacher to move throughout the classroom.",
        "Children continue working when the teacher is nearby.",
        "Children respond promptly to feedback and guidance.",
      ],
      excellent: [
        "The teacher breaks the plane early and frequently.",
        "Movement is purposeful and linked to improving learning.",
        "The teacher gathers information about understanding whilst teaching.",
        "Behaviour is managed proactively through presence and proximity.",
        "Feedback, praise and corrections are delivered discreetly.",
        "Children remain attentive because teacher movement is normal and predictable.",
      ],
      errors: [
        "Remaining at the front of the classroom for extended periods.",
        "Only moving into the classroom when behaviour deteriorates.",
        "Circulating without observing learning or engagement.",
        "Moving in ways that distract from instruction.",
        "Spending too much time in one area of the classroom.",
        "Using proximity only as a behaviour management tool.",
      ],
      inclusion: [
        "Position yourself near children who require additional support or reassurance.",
        "Monitor understanding through regular proximity and interaction.",
        "Provide discreet prompts and feedback.",
        "Ensure movement allows access to all children, including those seated in different areas of the classroom.",
        "Use proximity to reduce anxiety and increase participation where appropriate.",
      ],
    },

    /* ===== CHAPTER 3 — WE DO ============================================= */
    {
      id: "think-pair-share", phase: "we-do", icon: "think-pair-share",
      title: "Think–Pair–Share",
      summary: "Every child processes a question before sharing, lifting participation and quality.",
      photo: "photos/strategy-think-pair-share.jpg", photoAlt: "St Anne's pupils talking and working together in a role-play activity",
      research: ["vygotsky", "dialogic"],
      purpose: "Think–Pair–Share lets all children process a question before sharing ideas. It increases participation, improves the quality of responses and provides structured talk that helps children clarify their thinking.",
      useWhen: [
        "Introducing or consolidating knowledge.",
        "Asking a question that requires reasoning rather than recall.",
        "When you want every child to rehearse their thinking before whole-class discussion.",
      ],
      steps: [
        "Pose a clear, focused question to the class.",
        "Provide silent thinking time (typically 5–10 seconds).",
        "Instruct children to turn to a partner and share their response.",
        "Set a clear time limit (e.g. \u201CPartner A speaks for 20 seconds, then Partner B\u201D).",
        "Circulate and listen for misconceptions or strong explanations.",
        "Bring the class back together and select children to share responses.",
        "Clarify, build on, or correct responses where needed.",
      ],
      routines: [
        "Children think silently before speaking.",
        "Children turn quickly to their designated partner.",
        "Both partners contribute to the discussion.",
        "Children return attention to the teacher immediately when instructed.",
        "Children share a response when asked.",
        "Children listen to the responses of others.",
      ],
      excellent: [
        "All children engage in discussion quickly and purposefully.",
        "Conversations remain focused on the question.",
        "The teacher actively circulates and listens to child thinking.",
        "Additional adults support discussion.",
        "Whole-class responses build on the partner discussions.",
      ],
      errors: [
        "No thinking time before discussion.",
        "Children drifting into off-task conversation.",
        "Only a few pairs contributing to the whole-class share.",
        "Questions that are too vague or too simple.",
        "Needs of individual children not considered.",
      ],
      inclusion: [
        "Support from a peer or adult.",
        "Note making and mini-whiteboards.",
        "Use of resources such as talking tins, sand timers, sentence stems, picture cues and scaffolding.",
      ],
    },

    {
      id: "mini-whiteboards", phase: "we-do", icon: "mini-whiteboards",
      title: "Mini-whiteboards",
      summary: "Gather rapid responses from every child and surface misconceptions instantly.",
      research: ["formative", "clt"],
      purpose: "Mini-whiteboards let teachers gather rapid feedback from the entire class. They make child thinking visible and enable teachers to identify misconceptions immediately.",
      useWhen: [
        "Checking understanding of a key point.",
        "Practising a new concept or skill.",
        "Asking short questions where quick responses are useful.",
      ],
      steps: [
        "Pose a clear question or prompt.",
        "Give brief thinking time.",
        "Ask children to write their response on their whiteboard.",
        "Provide sufficient time for all children to respond.",
        "Ask children to hold their board when ready.",
        "Instruct children \u201C3, 2, 1 \u2014 Show me\u201D to lift boards simultaneously.",
        "Scan responses across the room to assess understanding.",
        "Address misconceptions or ask follow-up questions.",
      ],
      routines: [
        "Children write responses quickly, clearly and of a reasonable size.",
        "Boards remain down until instructed to \u201C3, 2, 1 \u2014 Show me\u201D.",
        "All boards are held up at the same time.",
        "Children erase boards when instructed and prepare for the next question.",
      ],
      excellent: [
        "All children respond to every question.",
        "Responses are visible and easy to read.",
        "The teacher scans the whole room quickly.",
        "Misconceptions are addressed immediately.",
      ],
      errors: [
        "Whiteboards not cleaned between responses.",
        "Children showing boards at different times.",
        "Teachers only looking at a few boards.",
        "Questions that are too complex for quick responses.",
        "Allowing some children not to participate.",
        "Not using responses to inform teaching.",
      ],
      inclusion: [
        "Support from a peer or adult.",
        "Use adapted boards if necessary.",
        "Access relevant resources, e.g. number line, base 10.",
      ],
    },

    {
      id: "agree-challenge-build", phase: "we-do", icon: "agree-challenge-build",
      title: "Agree, Challenge, Build",
      summary: "A structure for responding to others that lifts the quality of classroom talk.",
      research: ["dialogic", "vygotsky"],
      purpose: "Agree, Challenge, Build gives children a structured way to respond to the ideas of others during discussion. It helps children listen carefully, think critically about responses and develop higher-quality dialogue.",
      useWhen: [
        "Discussing answers during whole-class questioning.",
        "Extending responses following child contributions.",
        "Encouraging children to listen and respond to each other's thinking.",
        "Developing reasoning and explanation during discussion.",
      ],
      steps: [
        "Introduce the response structure: agree, challenge or build.",
        "Model examples of each type of response.",
        "After a child gives an answer, invite another child to respond using one of the three options.",
        "Prompt children to explain their thinking when agreeing or challenging.",
        "Encourage children to build on previous ideas to deepen discussion.",
        "Clarify misconceptions and summarise key points where necessary.",
      ],
      routines: [
        "Children listen carefully to the responses of others.",
        "Children respond using the structure: agree, challenge or build.",
        "Children explain their reasoning when responding.",
        "Children show respect when challenging ideas.",
      ],
      excellent: [
        "Children respond thoughtfully to the ideas of others.",
        "Discussion develops through multiple connected responses.",
        "Children justify agreement or disagreement with clear reasoning.",
        "The teacher facilitates discussion while maintaining focus on the learning.",
      ],
      errors: [
        "Children responding without explaining their thinking.",
        "Discussion becoming unfocused or conversational.",
        "Allowing children to simply repeat answers rather than engage with them.",
        "Not modelling how to challenge respectfully.",
      ],
      inclusion: [
        "Provide additional thinking time.",
        "Use visual prompts and sentence stems.",
        "Model how to agree, challenge, or build on an idea.",
        "Pair children with supportive peers for discussion.",
        "Adapt questions and levels of challenge to meet individual needs.",
      ],
    },

    {
      id: "movement-based-engagement", phase: "we-do", icon: "movement",
      title: "Movement-based engagement",
      summary: "Brief physical responses that lift participation and re-energise attention.",
      photo: "photos/strategy-movement.jpg", photoAlt: "Two St Anne's pupils responding actively using number mats on the floor",
      research: ["tlac", "behaviour"],
      purpose: "Movement-based engagement introduces brief physical responses that support participation and thinking. Movement can help maintain attention, increase participation and let teachers quickly gather responses from the whole class.",
      useWhen: [
        "Checking understanding quickly across the class.",
        "Asking children to show agreement or disagreement.",
        "Encouraging participation from all children.",
        "Re-energising attention during extended teaching.",
      ],
      steps: [
        "Pose a clear question or statement to the class.",
        "Provide children with a movement response (e.g. stand, gesture, move position).",
        "Give children thinking time before responding.",
        "Ask children to respond simultaneously using the agreed movement.",
        "Scan the room to gather information about child understanding.",
        "Follow up with questioning or clarification as needed.",
      ],
      routines: [
        "Children think before responding.",
        "Children respond at the same time as others.",
        "Movement responses are quick and purposeful.",
        "Children return to learning quickly after responding.",
      ],
      excellent: [
        "All children participate in the response.",
        "Movement responses are brief and focused.",
        "Teachers use responses to guide follow-up questions.",
        "Movement supports thinking rather than distracting from learning.",
      ],
      errors: [
        "Activities becoming overly energetic or unfocused.",
        "Movement taking too long and interrupting the flow of the lesson.",
        "Not linking the response clearly to the learning objective.",
        "Allowing some children not to participate.",
      ],
      leaders: [
        "All children respond to prompts using the movement routine.",
        "Responses happen quickly and simultaneously.",
        "Movement supports participation without disrupting learning.",
        "Teachers use child responses to guide instruction.",
      ],
      inclusion: [
        "Allow some children extra thinking time before asking for a response.",
        "Offer multiple ways to respond — stand, raise a hand, thumbs-up/down, point to a response card, or answer on a mini-whiteboard.",
        "Plan movement that every child can join in with, with a seated or small-space alternative ready for children with mobility or sensory needs.",
      ],
    },

    {
      id: "peer-self-assessment", phase: "we-do", icon: "peer-self-assessment",
      title: "Peer and self-assessment",
      summary: "Children evaluate work against clear criteria and identify how to improve.",
      photo: "photos/strategy-peer-self-assessment.jpg", photoAlt: "Two St Anne's pupils writing independently in their books, reviewing their work",
      research: ["metacognition", "formative", "feedback"],
      purpose: "Peer and self-assessment helps children reflect on their learning and evaluate their work against clear expectations. It encourages children to think critically about quality and identify areas for improvement.",
      useWhen: [
        "Reviewing completed work.",
        "Reflecting on written responses or tasks.",
        "Helping children understand success criteria.",
      ],
      steps: [
        "Provide clear success criteria or examples of high-quality work.",
        "Model how to evaluate work using the criteria.",
        "Ask children to review their own work or a partner's work.",
        "Encourage children to identify strengths and areas for improvement.",
        "Allow time for children to improve their work based on the feedback.",
      ],
      routines: [
        "Children review work carefully using the criteria provided.",
        "Children give constructive feedback to peers.",
        "Children reflect on how to improve their work.",
      ],
      excellent: [
        "Children engage thoughtfully in reviewing work.",
        "Feedback is specific and linked to the success criteria.",
        "Children use feedback to improve their work.",
      ],
      errors: [
        "Children giving vague feedback such as \u201Cgood work\u201D.",
        "Lack of clear success criteria.",
        "Not allowing time for children to improve their work.",
      ],
      leaders: [
        "Children are improving in learning, engagement and independence — not simply completing a task.",
        "Children are able to review their work.",
        "Children are able to give feedback to the teacher and their peers.",
      ],
      inclusion: [
        "Support from a peer or adult.",
        "Simplified or pictorial success criteria so the child can check against them independently.",
        "Model the checking process first with a worked example before children assess their own or a partner's work.",
      ],
    },

    /* ===== CHAPTER 4 — YOU DO ============================================ */
    {
      id: "intensive-interactions", phase: "you-do", icon: "intensive-interactions",
      title: "Intensive interactions",
      summary: "Focused one-to-one dialogue that diagnoses thinking and accelerates progress.",
      photo: "photos/strategy-intensive-interactions.jpg", photoAlt: "An adult supporting a St Anne's pupil one-to-one during independent work",
      research: ["feedback", "vygotsky"],
      purpose: "Intensive Interactions provide focused one-to-one dialogue between teacher and child to deepen understanding, address misconceptions and move learning forward. Through targeted questioning, feedback and discussion, teachers gain insight into a child's thinking and provide immediate support that accelerates progress.",
      useWhen: [
        "Addressing misconceptions identified during a lesson.",
        "Providing feedback on independent work.",
        "Extending a child's thinking through deeper questioning.",
        "Checking understanding during guided practice.",
      ],
      steps: [
        "Identify a child who would benefit from focused interaction.",
        "Position yourself alongside the child and establish attention.",
        "Ask targeted questions to uncover the child's thinking.",
        "Listen carefully and diagnose strengths, misconceptions or gaps in understanding.",
        "Provide precise feedback linked to the learning objective.",
        "Guide the child through further thinking, explanation or practice.",
        "Check understanding by asking the child to explain or demonstrate their learning independently.",
        "Return later to review whether learning has been secured.",
      ],
      routines: [
        "Children explain their thinking when questioned.",
        "Children respond to feedback and act upon it.",
        "Children ask questions when unsure.",
        "Children improve their work following discussion.",
        "Children articulate understanding using subject-specific vocabulary.",
      ],
      excellent: [
        "Interactions focus on learning rather than task completion.",
        "The teacher uncovers what the child genuinely understands.",
        "Feedback is specific, actionable and linked to the learning objective.",
        "The child does most of the thinking and talking.",
        "Misconceptions are identified and addressed immediately.",
        "The interaction results in improved understanding or improved work.",
      ],
      errors: [
        "Giving answers rather than guiding thinking.",
        "Dominating the conversation.",
        "Focusing on task completion rather than understanding.",
        "Providing vague feedback without clear next steps.",
        "Spending too long with one child while neglecting the wider class.",
        "Failing to check whether the child can apply the learning independently afterwards.",
      ],
      inclusion: [
        "Additional processing time.",
        "Use of visuals, manipulatives or worked examples.",
        "Sentence stems and vocabulary prompts.",
        "Breaking learning into smaller steps.",
        "Adapting questioning to match the child's level of understanding.",
      ],
    },

    {
      id: "proximity-precise-praise", phase: "you-do", icon: "praise",
      title: "Proximity and precise praise",
      summary: "Reinforce the exact behaviours you want with presence and specific praise.",
      research: ["behaviour", "tlac"],
      purpose: "Proximity and Precise Praise strengthen positive behaviour by recognising and reinforcing the specific behaviours teachers want to see. They help maintain focus, build positive relationships and create a calm learning environment.",
      useWhen: [
        "Reinforcing classroom expectations.",
        "Redirecting low-level disruption.",
        "Increasing engagement and participation.",
        "Supporting positive learning behaviours.",
        "Establishing classroom routines.",
      ],
      steps: [
        "Circulate purposefully around the classroom.",
        "Position yourself near children who may need support or redirection.",
        "Notice positive behaviours linked to expectations.",
        "Deliver specific praise that identifies the behaviour being recognised.",
        "Reinforce examples that other children can emulate.",
        "Continue monitoring behaviour and engagement.",
        "Maintain consistency throughout the lesson.",
      ],
      routines: [
        "Children remain focused on learning.",
        "Children respond positively to teacher presence.",
        "Children recognise expected behaviours.",
        "Children demonstrate positive learning habits.",
      ],
      excellent: [
        "Praise is specific and linked to behaviour.",
        "Teacher movement is calm and purposeful.",
        "Positive behaviours increase across the classroom.",
        "Redirection occurs with minimal disruption.",
        "Relationships remain positive and respectful.",
      ],
      errors: [
        "Using vague praise such as \u201Cgood job\u201D.",
        "Remaining stationary for long periods.",
        "Praising only the same children.",
        "Overusing praise so it loses impact.",
        "Giving attention primarily to negative behaviours.",
      ],
      inclusion: [
        "Personalised recognition of success.",
        "Proximity that reassures rather than pressures.",
        "Consistent reinforcement of agreed targets.",
        "Awareness of individual sensory or emotional needs.",
      ],
    },

    {
      id: "low-stakes-quizzes", phase: "you-do", icon: "low-stakes-quiz",
      title: "Low-stakes quizzes",
      summary: "Regular, pressure-free retrieval that strengthens memory and confidence.",
      photo: "photos/strategy-low-stakes-quizzes.jpg", photoAlt: "St Anne's pupils using tablets to revisit and retrieve their learning",
      research: ["retrieval", "formative"],
      purpose: "Low-Stakes Quizzes give children regular opportunities to check what they know without the pressure of formal assessment. They strengthen memory, increase confidence and provide valuable information about learning.",
      useWhen: [
        "Revisiting previously taught content.",
        "Assessing retention over time.",
        "Preparing children for future learning.",
        "Identifying gaps in knowledge.",
        "Beginning or ending a lesson.",
      ],
      steps: [
        "Create a short quiz focused on key knowledge.",
        "Explain that the purpose is to support learning rather than award grades.",
        "Ask children to complete the quiz independently.",
        "Review responses with the class.",
        "Clarify misconceptions and reinforce correct answers.",
        "Record patterns of understanding where necessary.",
        "Revisit areas requiring further teaching.",
      ],
      routines: [
        "Children attempt every question.",
        "Children complete quizzes independently.",
        "Children review and improve answers during feedback.",
        "Children understand that mistakes support learning.",
      ],
      excellent: [
        "Quizzes focus on important curriculum knowledge.",
        "Children participate confidently.",
        "Feedback is immediate and purposeful.",
        "Misconceptions are identified and addressed.",
        "Knowledge retention improves over time.",
      ],
      errors: [
        "Using quizzes primarily for grading.",
        "Including too much content.",
        "Providing delayed or limited feedback.",
        "Creating anxiety around outcomes.",
        "Failing to revisit misconceptions.",
      ],
      inclusion: [
        "Support from a peer or adult.",
        "Adapted question formats.",
        "Additional processing time.",
        "Use of visual supports and scaffolds.",
      ],
    },

    {
      id: "whole-class-feedback", phase: "you-do", icon: "whole-class-feedback",
      title: "Whole-class feedback",
      summary: "Address common strengths and misconceptions efficiently, with time to act.",
      photo: "photos/strategy-whole-class-feedback.jpg", photoAlt: "A St Anne's pupil concentrating as he acts on feedback in his book",
      research: ["feedback", "formative"],
      purpose: "Whole-Class Feedback lets teachers address strengths, misconceptions and next steps efficiently across the class. It reduces workload while keeping feedback timely, actionable and focused on improving learning.",
      useWhen: [
        "Reviewing completed independent work.",
        "Identifying common misconceptions.",
        "Addressing whole-class strengths and weaknesses.",
        "Preparing children for further practice.",
        "Providing feedback efficiently.",
      ],
      steps: [
        "Review children's work and identify common patterns.",
        "Record strengths, misconceptions and next steps.",
        "Select examples that illustrate key teaching points.",
        "Share feedback with the class.",
        "Model improvements where necessary.",
        "Provide time for children to respond and improve their work.",
        "Check that improvements have been made successfully.",
      ],
      routines: [
        "Children listen carefully to feedback.",
        "Children identify improvements they need to make.",
        "Children edit or improve work when instructed.",
        "Children learn from examples shared with the class.",
      ],
      excellent: [
        "Feedback focuses on common learning needs.",
        "Children act on feedback immediately.",
        "Improvements are visible in children's work.",
        "Teachers prioritise the most important misconceptions.",
        "Feedback leads directly to improved outcomes.",
      ],
      errors: [
        "Providing feedback without time for response.",
        "Focusing on minor presentation issues.",
        "Sharing too many improvement points at once.",
        "Ignoring examples of strong practice.",
        "Failing to check whether improvements have been made.",
      ],
      inclusion: [
        "Support from a peer or adult.",
        "Visual models and worked examples.",
        "Chunked improvement tasks.",
        "Additional guidance during response time.",
      ],
    },

    {
      id: "responsive-teaching", phase: "you-do", icon: "responsive-teaching",
      title: "Responsive teaching",
      summary: "Adapt instruction in the moment based on what children's responses reveal.",
      research: ["formative", "clt", "rosenshine"],
      purpose: "Responsive teaching means adapting instruction based on child responses during the lesson. When misunderstandings are identified, teachers adjust explanations, provide additional examples or revisit key ideas.",
      useWhen: [
        "Child responses reveal misconceptions.",
        "Many children appear unsure about a concept.",
        "Children demonstrate partial understanding.",
        "Additional explanation or modelling is needed.",
      ],
      steps: [
        "Gather evidence of understanding during the lesson.",
        "Identify patterns in child responses.",
        "Adjust teaching — in the moment, or for the next lesson where necessary — by clarifying explanations or modelling again.",
        "Provide additional examples or guided practice.",
        "Re-check understanding before continuing.",
      ],
      routines: [
        "Children listen carefully to clarifications and additional explanations.",
        "Children respond to follow-up questions or tasks.",
        "Children attempt revised explanations or examples.",
      ],
      excellent: [
        "Teachers pause and adjust teaching when misconceptions arise.",
        "Children receive additional guidance when needed.",
        "Teachers ensure understanding before moving on.",
      ],
      errors: [
        "Ignoring evidence that children do not understand.",
        "Continuing the lesson without addressing misconceptions.",
        "Reteaching without checking understanding again.",
      ],
      inclusion: [
        "Adapt explanations and scaffolds to the needs of individual children.",
        "Provide additional processing time and worked examples where needed.",
        "Check understanding in ways that do not rely on speaking in front of the class — whiteboards, pointing or a quiet one-to-one check.",
      ],
    },

  ],
  /* ------------------------------------------------- INSTRUCTIONAL COACHING WITH THE PLAYBOOK
     Instructional coaching: how the playbook gets used. Shown at #/coaching, and the
     conversation lines print on each strategy's coaching card (#/coaching/visit/:id). */
  coaching: {
    "kicker": "Instructional coaching",
    "title": "Instructional Coaching with the playbook",
    "lead": "Instructional coaching is how the playbook gets used. Each half term, teachers work in pairs on one strategy: one small step, a model, a rehearsal and a second look.",
    "start": "Class teachers: read the half term below, then the conversation and the coaching agreement. Playbook lead: read the last section. Headteacher and governors: read who does what, the agreement and what the research supports.",
    "pdf": "downloads/coaching-with-the-playbook.pdf",
    "weeks": [
      {
        "name": "Teach",
        "when": "Week 1",
        "teachers": "All staff learn one strategy: read it, see it modelled, rehearse it and pick a first step.",
        "school": "The lead runs the staff meeting and pairs teachers by strength in this strategy.",
        "playbook": "The strategy page and its printed card."
      },
      {
        "name": "Coach",
        "when": "Week 2",
        "teachers": "Partners visit for 10 minutes and talk for 15. The teacher picks and rehearses a next step.",
        "school": "A leader covers each class for 10 minutes. The conversation uses staff-meeting time.",
        "playbook": "The “excellent execution” checklist on the strategy page, and the coaching card."
      },
      {
        "name": "Look again",
        "when": "Week 3 or 4",
        "teachers": "A five-minute second look at the same step: seen, partly or not yet.",
        "school": "The lead keeps the tally. A leader covers for five minutes.",
        "playbook": "The card on the teacher's desk, with the step marked."
      },
      {
        "name": "Coach",
        "when": "Week 5",
        "teachers": "A second visit and conversation. The new step carries into next half term.",
        "school": "Cover and staff-meeting time as in week 2.",
        "playbook": "The common errors and inclusion notes, to choose and adapt the step."
      },
      {
        "name": "Review",
        "when": "Week 6",
        "teachers": "Staff complete a two-minute survey and see the summary together.",
        "school": "The head and the lead choose the next strategy and reset the pairs.",
        "playbook": "The half-term tally and summary."
      }
    ],
    "again": "Next half term, start again with a new strategy and new pairs. One half term on its own is too little to change practice.",
    "what": "A colleague watches a short piece of your teaching, you agree one small thing to work on, you see what it looks like done well, you practise it, and they come back to see it in use. Nobody judges the lesson, and it is separate from appraisal. The playbook is meant to stand in for a trained coach by supplying the strategy, the points to look for, the common errors and the inclusion notes. That is untested.",
    "roles": [
      "Teachers coach each other in pairs, or a trio where numbers are odd. Both partners visit and are visited.",
      "The playbook lead, a member of your own staff, sets the pairs so that one partner is confident in the half term's strategy, and keeps the calendar and the tally.",
      "The headteacher covers classes and is coached like everyone else. The head does not coach, because the head appraises every teacher."
    ],
    "time": [
      "One 45-minute staff meeting in week 1",
      "For each teacher: about 25 minutes out of class, visiting a partner",
      "For each teacher: about an hour of conversation, inside two staff meetings",
      "Fifteen minutes of a staff meeting in week 6"
    ],
    "conversation": [
      {
        "t": "Say what you saw.",
        "d": "Start with the step marked on the card: “I saw you…” Then the other points seen. No verdict on the lesson."
      },
      {
        "t": "The teacher picks the next step.",
        "d": "One point not yet secure. If all are seen, pick one to adapt for a pupil with SEND."
      },
      {
        "t": "Look at the model.",
        "d": "Read that point and its common error together. The visitor shows it if they can."
      },
      {
        "t": "Rehearse.",
        "d": "The teacher says and does it two or three times, as in a lesson this week. The visitor plays the class."
      },
      {
        "t": "Mark the card.",
        "d": "Mark the step on the printed card. After the week 2 visit, agree the lesson for the second look."
      }
    ],
    "sheetLead": "Each strategy has its own two-sided A5 coaching card, with its “excellent execution” points and common errors already filled in. Side 1 is for before the visit; side 2 is for during and after it. Print one for each visit. The teacher visited keeps it.",
    "cardsPdf": "downloads/coaching-cards.pdf",
    /* the two-sided A5 coaching card for each strategy (#/coaching/visit/:id, and all of them at #/coaching/cards) */
    "card": {
      "name": "Coaching card",
      "intro": "One card for each visit. Side 1 before the visit, side 2 during and after it. The teacher visited keeps the card.",
      "observe": "What are we observing?",
      "lookFor": "Look for: “excellent execution”",
      "watchFor": "Watch for: common errors",
      "before": {
        "title": "Before the visit",
        "who": "Teacher and partner · 5 minutes, a day or two before",
        "prompts": [
          { "t": "The step we will watch", "d": "One point from the list above, chosen by the teacher.", "num": true },
          { "t": "When to come in", "d": "The lesson, and the 10 minutes when the strategy will be in use." },
          { "t": "What pupils will be doing then", "d": "" },
          { "t": "What we would see or hear if it works", "d": "One thing a visitor could notice in 10 minutes." },
          { "t": "Pupils to notice, and any adaptation", "d": "Seat or initials, not names. Use the inclusion notes on the strategy page." }
        ],
        "ready": "Partner: I have read the strategy page and looked at its model."
      },
      "during": {
        "title": "During the visit",
        "who": "Partner · 10 minutes",
        "tick": "Mark the points you saw. They are numbered as on side 1. Start with the agreed step.",
        "evidence": "Write what you see and hear, not what you think of it.",
        "teacher": "Teacher said or did",
        "pupils": "Pupils said or did",
        "count": "One count, if useful: pupils seen responding",
        "of": "of"
      },
      "after": {
        "title": "After the visit",
        "who": "Both · 15 minutes, the same day or the next, with the strategy page on the table",
        "lines": "The five lines, in order. No verdict on the lesson.",
        "praise": "I saw you…",
        "step": "Its number:",
        "stepWords": "This week I will…",
        "model": ["Read the point and its error together", "Partner showed it"],
        "rehearsed": "Times:",
        "second": "Second look (week 2 card): date",
        "secondResult": "The step was",
        "carry": "Week 5 card: this step carries into next half term.",
        "reflect": "Teacher: what did pupils do differently?"
      },
      "foot": "For coaching only. Never used in appraisal, pay or capability. The teacher keeps this card and need show no one.",
      "print": "Print double-sided on A5 card, flipping on the long edge. With only A4 paper, choose “Fit to page”: each side prints on its own sheet."
    },
    "agreementLead": "For the headteacher to agree with staff and union representatives before the first half term. Change the wording to suit your school, but keep the separation from appraisal. A copy to sign is in the pack.",
    "agreement": [
      "Coaching visits are made by a colleague with QTS who is not the teacher's appraiser. The lead takes a second look only where they are not that teacher's appraiser.",
      "The dates of every visit are published at the start of the half term.",
      "A visit lasts about 10 minutes and a second look about five. Nothing is graded.",
      "The visitor looks only for the “excellent execution” points of the half term's strategy.",
      "The conversation happens in private, in directed staff-meeting time.",
      "The coaching card is the only record of what was seen. The teacher keeps it and need show no one.",
      "The lead keeps a coded tally of visits and second-look results. Only the lead sees it, and it is shredded each July.",
      "Nothing from coaching is used in appraisal, pay or capability. A safeguarding or serious conduct concern is the one exception and is reported under the school's usual policies.",
      "Formal observation for appraisal, early career teachers or concerns is separate and follows the school's existing policy.",
      "An early career teacher's partner is not their induction tutor, and coaching does not use induction time.",
      "Either partner can have a pairing changed, without giving a reason.",
      "This agreement is reviewed with staff at the end of each term."
    ],
    "agreementNote": "The NEU and NASUWT each publish guidance that limits classroom observation. It is union policy, not law, and it changes, so read the current versions. In this model each teacher is visited about 18 times a year, for an estimated two and a half hours in total. Agree with staff and their representatives, in writing and before starting, how coaching visits are treated.",
    "research": [
      "The review most often quoted pooled 60 studies and found coaching improved teaching and, less strongly, reading results. For general teaching strategies the gain in results was not significant. None was British, most combined coaching with other training, and effects were smaller in large programmes.",
      "We know of no completed English trial that tests coaching on its own against pupil results.",
      "One small US trial paired a teacher with a colleague strong in the same skill, with no formal training described. Pupils of the weaker partner gained, but only in well-matched pairs, so pairs here are set by strategy.",
      "Watching each other teach is not enough. An English secondary trial of structured peer observation found no gain in results. This model adds a step, a model, a rehearsal and a second look. The combination has not been tested."
    ],
    "canTell": [
      "Whether the planned visits and conversations happened",
      "Whether the step was seen on the second look",
      "Whether staff accept it and find it workable"
    ],
    "cannotTell": [
      "Whether pupil attainment has risen. Do not expect to see that in the first year.",
      "Whether a change was caused by coaching and not by something else"
    ],
    "researchNote": "The reasons are set out in St Anne's research report, Instructional coaching in primary schools (November 2026). It is an unproven pilot.",
    "leadIntro": "The lead is a member of the school's own staff, usually a deputy head or the teaching and learning lead.",
    "leadWeeks": [
      {
        "when": "Before week 1",
        "what": "Choose the strategy with the head and set the pairs. Ask a confident colleague to model it. Reserve the first 30 minutes of the week 2 and week 5 staff meetings for conversations (45 for a trio), and put every visit on that day or the day before. Name two people for cover, publish the dates and say what the coaching time replaces."
      },
      {
        "when": "Week 1",
        "what": "Run the staff meeting. In the first half term, hand out the survey."
      },
      {
        "when": "Weeks 2 to 5",
        "what": "Tick each visit and conversation on the tally as it happens. Rebook any that slip, the same week. If you appraise no one, take a second look yourself in two or three classrooms."
      },
      {
        "when": "Week 6",
        "what": "Hand out the survey. Complete the summary and take it to staff for 15 minutes. Agree the next strategy with the head and report to governors."
      }
    ],
    "slips": [
      "Visits are cancelled. Rebook them the same week. The head covers.",
      "The conversation becomes a chat. Put the coaching card on the table and go through the five lines in order.",
      "The step is too big. A step is one thing a visitor could see in five minutes.",
      "Fewer than three-quarters of visits happened. Repeat the strategy next half term before starting a new one.",
      "It feels like monitoring. Read the coaching agreement together again, and check the head is not visiting."
    ],
    "rules": [
      "Nothing from coaching is used in appraisal, pay or capability, and teachers are not graded.",
      "Teachers are recorded on the tally by code. The lead keeps the key locked away separately.",
      "The staff survey is optional and unnamed.",
      "The coded rows and the key are shredded each July. Only the summaries are kept, and the tally is listed in the staff privacy notice."
    ],
    "packNote": "The pack also holds the run sheets for the introduction session and the week 1 staff meeting, the coaching agreement to sign, the staff survey and the half-term tally and summary."
  },
};
