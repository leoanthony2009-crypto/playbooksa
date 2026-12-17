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
   • classroom ....... "What’s happening in my class?": situations mapped to strategies, for teachers and TAs
   • writing ......... "Improving Writing": unit planning guidance, research and coaching for writing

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
     No longer shown: the "This term's focus" band (Autumn 2) was taken off the
     home page in December 2026. The data stays so that copies and edits saved
     on staff devices still load cleanly. */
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
     conversation stages print on each strategy's coaching card (#/coaching/visit/:id).
     Rebuilt December 2026 from the implementation handover: an evidence-informed,
     school-designed, unvalidated pilot. Editorial checks still open are listed in
     docs/coaching-editorial-checks.md (not shown on the site). */
  coaching: {
    "kicker": "Instructional coaching",
    "title": "Instructional Coaching with the playbook",
    "lead": "Instructional coaching is how we bring the Teaching Playbook to life. Each half term, teachers work in pairs on one shared strategy: one small step, a model, a rehearsal and a second look.",
    "purpose": "We develop knowledge of effective teaching, professional judgement about when and how to use it, and the skill to put it into practice. Coaching is developmental, not evaluative. It is separate from appraisal.",
    "start": "Class teachers: read Our model, The half term, The conversation and The coaching agreement. Playbook lead: read For the lead. Headteacher and governors: read Who does what, The agreement and What the research supports.",
    "pdf": "downloads/coaching-with-the-playbook.pdf",
    "model": {
      "motto": "Learn. Observe. Choose. Model. Rehearse. Look again.",
      "text": [
        "The St Anne’s Playbook Coaching Model uses our shared teaching curriculum to support reciprocal professional learning. Teachers learn why a strategy works, see it modelled and practise it. A colleague observes a short episode of teaching. Together they explore what happened, agree one precise action step, examine a model and rehearse the step. The teacher applies it in class and the colleague returns to look again.",
        "The playbook provides the strategy, excellent execution criteria, common errors and inclusion notes. These are prompts for professional judgement, not a checklist for grading teachers. The playbook scaffolds coaching; it does not replace coaching expertise. Teachers receive preparation and support in coaching.",
        "The purpose is to improve classroom practice in ways that support pupils’ learning, participation and independence. We do not assume that observing a technique proves that pupils have learnt more."
      ],
      "stages": [
        { "t": "Learn", "d": "Understand why and see a model" },
        { "t": "Observe", "d": "Notice practice and pupil response" },
        { "t": "Choose", "d": "Agree one precise step" },
        { "t": "Model", "d": "Explore what success looks like" },
        { "t": "Rehearse", "d": "Practise, refine and apply in class" },
        { "t": "Look again", "d": "Review the step and consolidate" }
      ],
      "loop": "Then repeat with the next step.",
      "base": ["Shared playbook", "Professional trust", "Protected time", "Coaching expertise"],
      "caption": "The St Anne’s Playbook Coaching Model: six repeated stages, supported by shared strategy knowledge and professional trust.",
      "support": "Support varies with familiarity with the strategy, not simply years of teaching. An ECT or experienced teacher may need a smaller step, more explicit modelling or additional rehearsal. A teacher who is secure may refine or adapt a strategy, or investigate how pupils respond. Nobody is required to invent a SEND adaptation simply because all criteria were seen: consolidate, refine or adapt where there is a genuine learning need."
    },
    "halfTermCaption": "The half-term coaching cycle: five stages across six weeks, then consolidate or introduce another strategy.",
    "weeks": [
      {
        "name": "Teach",
        "when": "Week 1",
        "short": "Learn the strategy, see a model, rehearse and choose a step.",
        "teachers": "Teachers learn one shared strategy: read it, explore its purpose, see it modelled, rehearse it and choose an initial step.",
        "school": "The playbook lead runs the 45-minute staff meeting, prepares an agreed model and pairs teachers by relevant expertise. No appraiser coaches their appraisee.",
        "playbook": "The strategy page and its printed card."
      },
      {
        "name": "Coach",
        "when": "Week 2",
        "short": "10-minute visit and 15-minute conversation for each teacher.",
        "teachers": "Partners visit each other for ten minutes and hold a private fifteen-minute conversation for each teacher. Explore evidence of practice and pupil response; agree, model and rehearse one next step.",
        "school": "A leader arranges classroom cover. Conversations take place in directed staff-meeting time.",
        "playbook": "The excellent execution criteria and the coaching card."
      },
      {
        "name": "Look again",
        "when": "Week 3 or 4",
        "short": "5-minute follow-up on the agreed action step.",
        "teachers": "A five-minute follow-up on the agreed step: seen, partly seen, not yet seen or no opportunity. No opportunity means the episode did not provide a suitable opportunity, not that the teacher failed. Agree any further practice or revisit needed.",
        "school": "The lead records completion and the limited outcome on the coded tally. A leader arranges cover.",
        "playbook": "The coaching card, with the agreed step marked."
      },
      {
        "name": "Coach",
        "when": "Week 5",
        "short": "10-minute visit and 15-minute conversation; agree continuity.",
        "teachers": "A second ten-minute visit and fifteen-minute conversation. Review the previous step and consolidate, refine or extend it. Agree an appropriate opportunity to revisit the step in the next cycle.",
        "school": "Cover and directed time as in week 2.",
        "playbook": "The common errors and inclusion notes."
      },
      {
        "name": "Review",
        "when": "Week 6",
        "short": "Review aggregate findings; consolidate or introduce the next strategy.",
        "teachers": "Staff complete an optional, unnamed two-minute survey and review the aggregate summary together in fifteen minutes of staff-meeting time.",
        "school": "The headteacher and lead decide whether to consolidate the strategy or introduce another. Review pairings; retain them where continuity is useful.",
        "playbook": "The half-term tally and summary."
      }
    ],
    "again": "Across half terms: at the next week 2 visit, review the carried-forward week 5 action step first, where a suitable opportunity exists. If a new strategy or pairing makes this impractical, plan a suitable follow-up within the existing allocation, or consolidate the previous strategy. The teacher shares only the agreed step with the next partner, not their previous coaching card. At the end of the school year agree how an outstanding step will be revisited in the next available cycle. Do not silently drop it or add unbudgeted visits. A single half term is not enough to establish lasting change.",
    "roles": [
      "Teachers coach each other in pairs. Both visit and are visited.",
      "Where numbers are odd, a trio uses a directed ring (A visits B, B visits C, C visits A); each person receives and provides one visit per round. Arrange expertise and appraiser exclusions for every link.",
      "The playbook lead is a member of staff who coordinates the strategy, prepares models, supports coaching skills, arranges partnerships and maintains the calendar and tally.",
      "The headteacher protects time, arranges or provides cover and is coached where teaching. The headteacher does not coach, because they appraise teachers. A headteacher who does not teach is not assigned a classroom visit.",
      "Arrange non-reciprocal cover for any headteacher coaching outside the normal pair pattern; do not give another teacher extra duties without agreement.",
      "Governors receive aggregate information only. ECT mentoring and induction tutor responsibilities remain distinct."
    ],
    "time": [
      "Staff-meeting time per half term: 45 minutes in week 1; 30 minutes in week 2 and week 5 (45 minutes if a trio requires sequential conversations); 15 minutes in week 6.",
      "Per teacher, about 25 minutes out of class to visit a partner (10 + 5 + 10).",
      "Per teacher, about 60 minutes of reciprocal conversation across the two coaching meetings (30 minutes as teacher, 30 as visitor).",
      "Each teacher receives about 25 minutes of classroom visits per half term, or 150 minutes across six half terms (18 visits)."
    ],
    "timeNote": "These are core estimates, not a cap or entitlement. Initial coaching preparation, cover logistics, trio scheduling, headteacher arrangements and any additional lead visits must be separately planned and agreed. Name what existing directed activity is replaced; do not assume additional unpaid time.",
    "conversationCaption": "The 15-minute coaching conversation: five stages, with suggested timings.",
    "conversation": [
      {
        "t": "Notice and explore.",
        "min": "3 min",
        "d": "Start with the agreed step: “I noticed you…” Describe what happened without grading. Ask: “What did you notice about the pupils’ responses?” Distinguish observation from inference."
      },
      {
        "t": "Choose one step.",
        "min": "3 min",
        "d": "The teacher chooses a precise, achievable action step with their partner’s support. Relate it to the intended learning and use the excellent execution criteria as prompts. Keep the same step if it needs consolidation."
      },
      {
        "t": "Model.",
        "min": "3 min",
        "d": "Explore an agreed example: live demonstration, written script or existing video if available. Identify the essential features and why they matter. If neither partner is confident, seek an agreed model from the lead rather than improvising."
      },
      {
        "t": "Rehearse and refine.",
        "min": "4 min",
        "d": "The teacher practises the step as it will be used in an upcoming lesson. The partner plays the class, gives specific feedback and supports a repeat or adjustment."
      },
      {
        "t": "Commit.",
        "min": "2 min",
        "d": "Mark the step on the teacher-owned card. Agree when it will be used and the focus and timing of the next look."
      }
    ],
    "conversationNote": "Timings are guides, not a script for judging conversation quality.",
    "stepTitle": "What makes a good action step?",
    "stepLead": "One action the teacher can realistically rehearse and the visitor can see within a suitable five-minute episode. For example:",
    "stepExamples": [
      "Cold Calling: ask the question, allow thinking time, then name the pupil.",
      "Mini-whiteboards: use one shared signal to reveal answers together.",
      "Modelling: verbalise one decision in the worked example and explain why.",
      "Think–Pair–Share: give individual thinking time before paired discussion."
    ],
    "stepNote": "These are examples to check against the strategy pages, not replacement execution criteria.",
    "sheetLead": "Each strategy has its own two-sided A5 coaching card, with its excellent execution points and common errors taken from the strategy page. Side 1 supports preparation; side 2 supports observation, conversation, rehearsal and follow-up. Print one for each visit. The teacher visited retains the card.",
    "sheetNote": "Cards ask for no pupil names or other personal pupil information, and no rating of the teacher. There is no central store of cards. I Do, We Do and You Do are playbook categories, not a compulsory lesson sequence.",
    "cardsPdf": "downloads/coaching-cards.pdf",
    /* the two-sided A5 coaching card for each strategy (#/coaching/visit/:id, and all of them at #/coaching/cards) */
    "card": {
      "name": "Coaching card",
      "intro": "One card for each visit. Side 1 before the visit, side 2 during and after it. The teacher visited retains the card.",
      "observe": "What are we observing?",
      "lookFor": "Look for: excellent execution",
      "watchFor": "Watch for: common errors",
      "before": {
        "title": "Before the visit",
        "who": "Teacher and partner · 5 minutes, a day or two before",
        "prompts": [
          { "t": "Agreed step", "d": "One point from the list above, chosen by the teacher.", "num": true },
          { "t": "Intended pupil learning", "d": "What pupils should learn in this part of the lesson." },
          { "t": "When to come in", "d": "The lesson, and the ten minutes when the strategy will be in use." },
          { "t": "What we would see or hear if it works", "d": "One thing a visitor could notice in ten minutes." },
          { "t": "Any adaptation", "d": "From the inclusion notes on the strategy page. No pupil names." }
        ],
        "ready": "Partner: I have read the strategy page and looked at the agreed model."
      },
      "during": {
        "title": "During the visit",
        "who": "Partner · 10 minutes",
        "tick": "Mark the points you saw, starting with the agreed step. These are prompts, not a grade.",
        "evidence": "Observed evidence, briefly: what you see and hear, not what you think of it.",
        "teacher": "Teacher said or did",
        "pupils": "Pupils said or did",
        "count": "One count, if useful: pupils seen responding",
        "of": "of"
      },
      "after": {
        "title": "After the visit",
        "who": "Both · 15 minutes, the same day or the next, with the strategy page on the table",
        "lines": "The five stages, in order. No verdict on the lesson.",
        "praise": "I noticed you…",
        "step": "Its number:",
        "stepWords": "Agreed step:",
        "modelLabel": "Model used:",
        "model": ["Live", "Script", "Video", "Lead’s model"],
        "rehearsed": "Times:",
        "feedback": "Rehearsal feedback:",
        "next": "Next opportunity (lesson, date):",
        "second": "Second look: date",
        "secondResult": "Follow-up:",
        "status": ["Seen", "Partly seen", "Not yet seen", "No opportunity"],
        "carry": "Week 5 card: agree when the step will be revisited next half term. Only the step is shared with a new partner.",
        "reflect": "Teacher: what did pupils do differently?"
      },
      "foot": "For coaching only. Never used in appraisal, pay or capability. The teacher retains this card and need show no one.",
      "print": "Print double-sided on A5 card, flipping on the long edge. With only A4 paper, choose “Fit to page”: each side prints on its own sheet."
    },
    "agreementLead": "For the headteacher to agree with staff and recognised union representatives before starting. Adapt the wording to the school context while retaining separation from appraisal. A copy to sign is in the pack.",
    "agreement": [
      "Coaching visits are by a colleague with QTS who is not the teacher’s appraiser. The lead takes an additional second look only if not that teacher’s appraiser and agreed in advance.",
      "Dates are published at the start of the half term. Visits last approximately ten minutes; second looks approximately five. Nothing is graded.",
      "The visitor focuses only on the agreed strategy and step. Conversations are private and take place in protected directed time.",
      "The teacher retains their card and need show no one. Only the agreed step is shared with a new partner where required.",
      "The lead records only coded completion and second-look outcomes. The code key is kept securely and separately. No individual coaching information is shared with the headteacher or governors.",
      "Nothing from coaching is used in appraisal, pay or capability. Safeguarding or serious conduct concerns are reported under existing school policies; this is not a promise of absolute confidentiality.",
      "Formal observations for appraisal, statutory ECT induction or concerns remain separate.",
      "An ECT’s partner is not their induction tutor. Where practicable keep the reciprocal coach distinct from the statutory mentor; ensure roles and records are separate in every case. Coaching does not use protected statutory induction time or substitute for required induction, mentoring or ITTECF-related training where applicable.",
      "Either partner may request a change without giving a reason.",
      "The optional staff survey is unnamed. Do not collect identifiable free text or report small groups where individuals could be inferred.",
      "The coded tally and key are destroyed each July, subject to the school’s approved retention requirements. Only non-identifiable summaries remain. List the tally in the staff privacy notice. Coded records with a key are pseudonymised, not anonymous.",
      "Review the agreement with staff each term."
    ],
    "agreementNote": "Check the applicable employment arrangements before implementation, and agree in writing how the approximately 18 coaching visits per year are treated alongside other observations.",
    "researchLead": "Research on instructional coaching is promising but does not establish the effectiveness of our specific model. The St Anne’s model is an evidence-informed, school-designed, unvalidated pilot.",
    "researchMore": "The studies behind this",
    "research": [
      "The causal meta-analysis by Kraft, Blazar and Hogan (2018) pooled 60 studies and reported positive average effects on instruction and achievement. Effects varied, and were smaller in larger programmes. The evidence has important limitations concerning general teaching strategies, the US evidence base and bundled programmes.",
      "Papay and colleagues’ field experiment suggests that pairing teachers with colleagues who have complementary strengths can help, but it does not validate all reciprocal coaching models.",
      "An English secondary trial of structured peer observation (the EEF’s Teacher Observation trial) did not improve attainment. Observation alone is not sufficient evidence of improvement.",
      "Our design combines shared strategy knowledge, precise goals, modelling, rehearsal, feedback and follow-up. Research on coaching at scale emphasises coaching expertise and the enabling conditions of vision, culture, systems and capacity, and acknowledges that its own model had not been empirically evaluated at the time of writing. These are design principles, not proof that our model works."
    ],
    "tocCaption": "Our theory of change: an intended pathway, not evidence that this model improves attainment.",
    "toc": [
      { "t": "Enabling conditions", "d": "Shared purpose, trust, protected time, models and coaching expertise" },
      { "t": "Coaching activities", "d": "Learning, observation, precise steps, modelling, rehearsal and follow-up" },
      { "t": "Teacher development", "d": "Knowledge, motivation, professional judgement and technical skill" },
      { "t": "Classroom practice", "d": "More effective and responsive implementation of teaching strategies" },
      { "t": "Intended pupil outcomes: not yet established", "d": "Improved learning, participation and independence" }
    ],
    "canTell": [
      "Whether planned visits and conversations occurred",
      "Whether a step was observed at follow-up",
      "Whether staff find coaching useful, manageable and trustworthy"
    ],
    "cannotTell": [
      "Whether a change was caused by coaching",
      "Whether a short visit demonstrates sustained practice",
      "Whether attainment rose because of this model"
    ],
    "researchNote": "Review feasibility and acceptability before making claims about effects on pupils. Do not use short-term attainment as a coaching success target.",
    "leadIntro": "The lead is a member of the school’s own staff who coordinates the strategy, prepares models, supports coaching skills, arranges partnerships and maintains the calendar and tally.",
    "leadWeeks": [
      {
        "when": "Before the first cycle",
        "what": "Establish the purpose and agreement. Model a complete 15-minute coaching conversation. Use a shared classroom scenario to practise noticing evidence, choosing a step, modelling, rehearsal and feedback. Check confidence and provide ongoing support. Plan this within agreed directed time; it is not accredited training."
      },
      {
        "when": "Before week 1",
        "what": "Choose the strategy with the headteacher. Set pairs by relevant expertise and compatibility, excluding appraisers. Prepare a credible model. Reserve 30 minutes in the week 2 and week 5 staff meetings (45 for sequential trio conversations). Arrange visits on that day or the day before, name cover staff, publish dates and state what activity coaching replaces."
      },
      {
        "when": "Week 1",
        "what": "Run the strategy session. In the first half term offer a baseline survey of confidence, workload expectations and trust (not a teacher-performance baseline)."
      },
      {
        "when": "Weeks 2 to 5",
        "what": "Tick visits and conversations on the tally; rebook missed visits in the same week where possible. Support coaching skills through shared examples and practice, without collecting private cards. Optional lead follow-up in two or three classrooms only where agreed and where the lead is not the appraiser; account for the extra time and observation load. If the lead appraises any teacher, do not grant them access to identifiable coaching outcomes for that teacher: assign tally custody to an agreed non-appraising colleague or use non-identifiable aggregation. If this cannot be achieved, redesign the data collection before starting."
      },
      {
        "when": "Week 6",
        "what": "Offer the survey, complete the summary, discuss it for 15 minutes with staff and report aggregates to governors. Decide whether to consolidate or introduce a new strategy. Record barriers, actions and continuity arrangements."
      }
    ],
    "slips": [
      "Visits are cancelled: rebook them.",
      "Conversations drift: return to the five stages.",
      "Steps are too big: shrink them.",
      "Modelling is uncertain: use the agreed model.",
      "Rehearsal is weak: repeat it with precise feedback.",
      "Coaching feels like monitoring: review the agreement.",
      "Fewer than three-quarters of planned visits occurred: repeat the strategy next half term, as the original pilot rule. This is a local feasibility trigger, not a research-derived threshold. Address the cause rather than blaming teachers."
    ],
    "rules": [
      "No new central teacher-level coaching record.",
      "Keep the coded tally and key separate and secure; limit custody to agreed non-appraising staff.",
      "The survey is optional and unnamed.",
      "Destroy rows and key each July in line with approved retention requirements; retain only aggregate summaries.",
      "Check the privacy notice. Do not publish small-cell results."
    ],
    "packNote": "The pack also holds the run sheets for the introduction session and the week 1 staff meeting, the coaching agreement to sign, the staff survey and the half-term tally and summary."
  },
  /* ----------------------------------------------- WHAT'S HAPPENING IN MY CLASS
     For teachers and TAs: start from what you see, ask what is causing it, check the
     preconditions, then try one of the playbook's own strategies.
     Each situation: id, icon, title, sub, see (what you might notice),
       causes [{ q, d, try: [{ id: strategy id, why }] }],
       check [{ group: precondition group id, text }],
       ta (what a teaching assistant can do), signs (how you will know it is working),
       why [{ t, s: [source ids] }], evidence (ids from the research list above), also (other situation ids)
     Sources are listed once, under `sources`, and checked in docs/classroom-editorial-checks.md. */
  classroom: {
    kicker: "For teachers and TAs",
    title: "What’s happening in my class?",
    lead: "Pick what you are seeing. Each situation asks what might be causing it, names the conditions to check first and points to playbook strategies to try, with the research behind them. Every situation has a section for teaching assistants.",
    steps: [
      { t: "Pick what you see", d: "Choose the situation closest to your class." },
      { t: "Ask why", d: "The same problem can have different causes. Choose the one that fits." },
      { t: "Check the conditions", d: "A missing precondition is often the real problem." },
      { t: "Try one thing", d: "Pick one strategy and use it for two or three weeks." },
      { t: "Look again", d: "Use the signs to see whether it is working." }
    ],
    why: "Schools are advised to find the cause of a problem before choosing a solution, and to be careful not to confuse what they can see with what is causing it.",
    whySources: ["eef-impl"],
    taTitle: "For teaching assistants",
    ta: "Each situation has a section for TAs. Across all of them, the evidence points the same way: add to the teacher’s teaching rather than replace it, help children become independent rather than reliant on an adult, and know the lesson’s purpose before it starts.",
    taSources: ["eef-ta"],
    send: "These are suggestions for the whole class, not a diagnosis. If a child’s difficulties continue despite good teaching, talk to the SENCo.",
    sendSources: ["eef-send"],
    coaching: "Working with a coaching partner? A strategy you choose here can be your half-term focus.",
    labels: {
      see: "You might notice",
      causes: "What might be causing it?",
      check: "Check the preconditions first",
      try: "Try",
      ta: "If you are a TA",
      signs: "How you will know it is working",
      why: "Why this works",
      evidence: "In the playbook’s research",
      sources: "Sources",
      also: "See also"
    },
    situations: [
      {
        id: "engagement", icon: "eye",
        title: "Children seem switched off",
        sub: "Little effort, drifting attention, and the same few children doing the work.",
        see: [
          "Few hands go up, and they are the same ones each time.",
          "Children wait, copy or look busy rather than think.",
          "Work starts slowly or is left unfinished."
        ],
        causes: [
          { q: "Are only some children being asked to think?",
            d: "If one child answers while the rest wait, most of the class can opt out. Engagement rises when every child has to think and respond.",
            try: [
              { id: "cold-calling", why: "Any child may be asked, so every child prepares an answer." },
              { id: "mini-whiteboards", why: "Every child answers at once, and you see every answer." },
              { id: "think-pair-share", why: "Every child gets thinking time and a partner to rehearse with." }
            ] },
          { q: "Is the work pitched too hard or too easy?",
            d: "Children switch off when they cannot see how to start, and when a task asks nothing new of them.",
            try: [
              { id: "modelling", why: "Shows exactly how to begin, so the task feels possible." },
              { id: "responsive-teaching", why: "Adjust the next step to what the class has just shown you." }
            ] },
          { q: "Is the lesson losing pace?",
            d: "Attention drifts during long stretches of teacher talk, slow transitions and waiting.",
            try: [
              { id: "movement-based-engagement", why: "Short, planned movement resets attention without losing learning time." },
              { id: "breaking-the-plane", why: "Moving around the room keeps you close to the learning." }
            ] }
        ],
        check: [
          { group: "planning", text: "The objective and success criteria are clear to the children, not only to the adults." },
          { group: "environment", text: "Seating has been chosen to support focus." },
          { group: "resources", text: "Resources are simple, so the thinking is about the learning and not the worksheet." }
        ],
        ta: [
          "During teacher input, sit near children who tend to drift and prompt them to write or show an answer. Avoid repeating the teacher’s explanation.",
          "Ask “What’s your first step?” before offering any help.",
          "Tell the teacher which children did not respond, so they can check in."
        ],
        signs: [
          "More children respond when asked, not only the usual few.",
          "Most children have started within a couple of minutes of the task being set."
        ],
        why: [
          { t: "Engagement has behavioural, emotional and cognitive parts. A child can look busy without thinking hard, so aim for the thinking.", s: ["fredricks"] },
          { t: "We remember what we think about. Tasks that make children think about meaning lead to more learning than tasks that only keep them occupied.", s: ["willingham"] },
          { t: "Effective teachers ask a large number of questions and check the responses of all pupils, not just volunteers.", s: ["rosenshine"] },
          { t: "In Kounin’s classroom studies, keeping momentum and making transitions smooth were linked to children staying involved in their work.", s: ["kounin"] }
        ],
        evidence: ["tlac", "formative", "behaviour"],
        also: ["talk", "behaviour"]
      },
      {
        id: "stuck", icon: "steps",
        title: "Children get stuck in independent work",
        sub: "Hands go up as soon as the task starts, or work stalls after the first question.",
        see: [
          "Many children ask for help in the first few minutes.",
          "The same mistake appears across the class.",
          "Children start but cannot get past the first step."
        ],
        causes: [
          { q: "Was the model clear enough?",
            d: "If the steps were not made visible, children have nothing to follow when they work alone.",
            try: [
              { id: "modelling", why: "Model each step, say your thinking aloud and leave the worked example on display." },
              { id: "targeted-questioning", why: "Check the key step has been understood before moving on." }
            ] },
          { q: "Was there enough guided practice?",
            d: "Going straight from the teacher’s model to independent work is a big jump. Children need to practise with support until most of them are succeeding.",
            try: [
              { id: "mini-whiteboards", why: "Try one or two examples together and see who is ready." },
              { id: "think-pair-share", why: "Children rehearse the method with a partner before trying alone." }
            ] },
          { q: "Is there a misconception nobody has spotted?",
            d: "When the whole class makes the same mistake, the problem is usually in the explanation rather than the children.",
            try: [
              { id: "responsive-teaching", why: "Stop the class, reteach the step and set them off again." },
              { id: "whole-class-feedback", why: "Deal with the common error with everyone at once." }
            ] }
        ],
        check: [
          { group: "planning", text: "New learning is broken into small steps, and planning anticipates common misconceptions." },
          { group: "resources", text: "A worked example or sentence stems are ready to use." }
        ],
        ta: [
          "Give the least help first. Ask what the child could try, then prompt, then give a clue, and only model if you need to. Do not do the task for them.",
          "Point the child back to the teacher’s worked example before explaining it again yourself.",
          "Note which step children are stuck on and tell the teacher, so it can be retaught."
        ],
        signs: [
          "Fewer hands go up in the first five minutes of independent work.",
          "Most children get the first few questions right."
        ],
        why: [
          { t: "Present new material in small steps with practice after each one, and get a high success rate in guided practice before children work alone.", s: ["rosenshine"] },
          { t: "Novices learn more from studying worked examples than from solving problems unaided, because unguided problem solving uses up the working memory they need for learning.", s: ["sweller", "kirschner"] },
          { t: "Checking understanding during the lesson lets the teacher find and correct misconceptions before they settle.", s: ["blackwiliam"] }
        ],
        evidence: ["rosenshine", "clt", "formative"],
        also: ["dependent", "understood"]
      },
      {
        id: "forgetting", icon: "brain",
        title: "They forget what was taught last week",
        sub: "It looked secure in the lesson, but it has gone by the next one.",
        see: [
          "Children can do it on the day but not a week later.",
          "Earlier learning has to be retaught before new learning can start.",
          "Children cannot use what they learnt in a new context."
        ],
        causes: [
          { q: "Is earlier learning being revisited?",
            d: "Learning that is never recalled fades quickly. Recalling it from memory, spread out over time, makes it last.",
            try: [
              { id: "low-stakes-quizzes", why: "Short, regular quizzes on earlier learning, with no marks that matter." },
              { id: "mini-whiteboards", why: "A quick recall question at the start of the lesson, with every child answering." }
            ] },
          { q: "Did children think hard about what it means?",
            d: "Children remember what they think about. If a task let them get by on surface features, that is what they will remember.",
            try: [
              { id: "targeted-questioning", why: "Ask why and how, not only what." },
              { id: "agree-challenge-build", why: "Children explain and extend each other’s reasoning." }
            ] },
          { q: "Was too much new content introduced at once?",
            d: "If working memory was overloaded, little of the lesson will have been stored.",
            try: [
              { id: "modelling", why: "Break the content into smaller steps." },
              { id: "responsive-teaching", why: "Check understanding before adding the next step." }
            ] }
        ],
        check: [
          { group: "planning", text: "Retrieval practice and spaced learning are planned in, not left to chance." },
          { group: "planning", text: "Content is sequenced so that each lesson builds on what came before." }
        ],
        ta: [
          "At the start of the lesson, ask your group quick recall questions and give them time to remember before you help.",
          "Let children try to remember before they look at their books or the working wall.",
          "Keep a note of what your group could not recall and share it with the teacher."
        ],
        signs: [
          "Children answer questions on last week’s and last term’s learning without notes.",
          "Less time is spent reteaching at the start of a new unit."
        ],
        why: [
          { t: "Practising recall leads to better long-term retention than re-reading the material or being told it again.", s: ["roediger", "dunlosky"] },
          { t: "Spreading practice out over time gives better retention than the same amount of practice in one block.", s: ["cepeda", "dunlosky"] },
          { t: "Memory is the residue of thought: we remember what we have thought about.", s: ["willingham"] },
          { t: "Begin lessons with a short review of previous learning.", s: ["rosenshine"] }
        ],
        evidence: ["retrieval", "rosenshine", "clt"],
        also: ["understood", "shallow"]
      },
      {
        id: "behaviour", icon: "warn",
        title: "Behaviour is drifting",
        sub: "Low-level chatter, fidgeting and off-task talk that builds through the lesson.",
        see: [
          "Chatter rises during independent work.",
          "Transitions take a long time.",
          "The same reminders are given again and again."
        ],
        causes: [
          { q: "Are routines clear and practised?",
            d: "Children find it easier to behave well when they know exactly what to do, and the routine has been taught and rehearsed.",
            try: [
              { id: "movement-based-engagement", why: "Planned, rehearsed movement makes transitions quick and calm." },
              { id: "proximity-precise-praise", why: "Name the behaviour you want, so others know what it looks like." }
            ] },
          { q: "Is an adult where the learning is?",
            d: "Children are less likely to drift when an adult is nearby and noticing. Teaching from the front all lesson leaves the back of the room alone.",
            try: [
              { id: "breaking-the-plane", why: "Teach from different parts of the room." },
              { id: "proximity-precise-praise", why: "Use proximity before words to bring a child back to the task." }
            ] },
          { q: "Do children know what to do next?",
            d: "Off-task behaviour often starts when children are stuck or have finished. It can be a learning problem rather than a behaviour one.",
            try: [
              { id: "modelling", why: "Make the task clear before setting children off." },
              { id: "responsive-teaching", why: "Check who has started and who has not." }
            ] }
        ],
        check: [
          { group: "expectations", text: "A calm, predictable classroom with clear routines and behaviour expectations." },
          { group: "expectations", text: "Positive behaviour strategies that focus on reinforcement." },
          { group: "environment", text: "Seating has been chosen to support engagement and behaviour." }
        ],
        ta: [
          "Use the class routines and language exactly as the teacher does, so children hear the same message from every adult.",
          "Use proximity and a quiet word before a public reminder.",
          "Notice and name good learning behaviour, not only poor behaviour."
        ],
        signs: [
          "Fewer repeated reminders are needed.",
          "Transitions are quicker."
        ],
        why: [
          { t: "The EEF’s recommendations include knowing and understanding pupils, teaching learning behaviours, using simple classroom routines and applying classroom management strategies consistently.", s: ["eef-behaviour"] },
          { t: "Teachers who showed they knew what was happening across the room, and kept the lesson moving, had fewer behaviour problems.", s: ["kounin"] },
          { t: "If one child’s behaviour persists, look for an underlying need. The EEF recommends targeted approaches for individual pupils.", s: ["eef-behaviour"] }
        ],
        evidence: ["behaviour", "tlac"],
        also: ["engagement", "stuck"]
      },
      {
        id: "talk", icon: "active-listening",
        title: "A few children do all the talking",
        sub: "Discussion is led by a confident few while others stay quiet.",
        see: [
          "The same children answer every question.",
          "Quieter children say “I don’t know” or nothing at all.",
          "Children talk to the teacher, not to each other."
        ],
        causes: [
          { q: "Is it hands up by default?",
            d: "When children choose whether to answer, the confident ones answer and the rest learn they can stay quiet.",
            try: [
              { id: "cold-calling", why: "Answering becomes the expectation for everyone." },
              { id: "think-pair-share", why: "Every child has an answer ready before anyone is asked." }
            ] },
          { q: "Do quieter children have time to think?",
            d: "Many children need a few seconds to form an answer. If the first hand is taken straight away, they never get there.",
            try: [
              { id: "think-pair-share", why: "Thinking time first, then rehearse with a partner." },
              { id: "mini-whiteboards", why: "Every child writes an answer before anyone speaks." }
            ] },
          { q: "Are children listening to each other?",
            d: "If talk only goes between the teacher and one child, everyone else can switch off.",
            try: [
              { id: "active-listening", why: "Children track the speaker and respond to what was said." },
              { id: "agree-challenge-build", why: "Children have to listen in order to agree, challenge or build." }
            ] }
        ],
        check: [
          { group: "expectations", text: "Inclusive practice that makes every child feel valued." },
          { group: "expectations", text: "Relationships built on trust, so a wrong answer feels safe." },
          { group: "resources", text: "Sentence stems are ready to use." }
        ],
        ta: [
          "In paired talk, help a quieter child rehearse an answer so they are ready if they are asked.",
          "Offer sentence stems rather than answers.",
          "After asking a question, wait. Count to five in your head before you rephrase it."
        ],
        signs: [
          "More children contribute across the lesson.",
          "Children refer to what someone else said."
        ],
        why: [
          { t: "Dialogic teaching aims for talk that is collective, reciprocal and supportive, with children building on each other’s ideas.", s: ["alexander"] },
          { t: "When teachers waited three seconds or more after a question, answers were longer and more children responded.", s: ["rowe"] },
          { t: "Cold calling makes taking part the expected norm for everyone, not only volunteers.", s: ["lemov"] }
        ],
        evidence: ["dialogic", "tlac", "vygotsky"],
        also: ["shallow", "engagement"]
      },
      {
        id: "shallow", icon: "targeted-questioning",
        title: "Answers are short or shallow",
        sub: "Children give one-word answers and find it hard to explain their reasoning.",
        see: [
          "One-word answers, even from children who understand.",
          "Children can give the answer but not say how they got it.",
          "Written explanations are thin."
        ],
        causes: [
          { q: "Are the questions closed?",
            d: "Questions with one short right answer get short answers.",
            try: [
              { id: "targeted-questioning", why: "Plan questions that ask how and why, and follow up." },
              { id: "agree-challenge-build", why: "Children have to give reasons to agree or challenge." }
            ] },
          { q: "Have children seen what a good explanation looks like?",
            d: "Children may not know what a full answer sounds like until they have heard one.",
            try: [
              { id: "modelling", why: "Model a full spoken or written explanation, then ask children to say it back." },
              { id: "peer-self-assessment", why: "Children judge answers against a model or the success criteria." }
            ] },
          { q: "Is the first answer accepted and the lesson moved on?",
            d: "If a partly right answer is accepted, children learn that is enough.",
            try: [
              { id: "agree-challenge-build", why: "Ask others to agree, challenge or build on it." },
              { id: "active-listening", why: "Children follow and respond to each other’s answers." }
            ] }
        ],
        check: [
          { group: "resources", text: "Sentence stems are prepared and used, not just displayed." },
          { group: "planning", text: "Success criteria show what a full answer includes." }
        ],
        ta: [
          "Ask “How do you know?” and “Can you say more?” rather than accepting the first answer.",
          "Point to the sentence stems on display.",
          "Resist finishing the child’s sentence for them."
        ],
        signs: [
          "Children explain using “because” without being prompted.",
          "Answers are longer in discussion and in books."
        ],
        why: [
          { t: "Effective teachers ask many questions, including questions about process, and ask children to explain how they reached an answer.", s: ["rosenshine"] },
          { t: "Talk in which children reason, justify and build on others’ ideas supports understanding.", s: ["alexander"] },
          { t: "When teachers model their thinking aloud, children learn how to plan and explain their own.", s: ["eef-meta"] }
        ],
        evidence: ["dialogic", "rosenshine", "metacognition"],
        also: ["talk", "forgetting"]
      },
      {
        id: "understood", icon: "mini-whiteboards",
        title: "I can’t tell who has understood",
        sub: "The lesson moves on without a clear picture of who is secure and who is not.",
        see: [
          "Marking shows misunderstandings you did not spot in the lesson.",
          "“Does everyone understand?” gets nods.",
          "You find out who was lost only at the end."
        ],
        causes: [
          { q: "Am I only getting answers from a few children?",
            d: "A few right answers from volunteers tell you little about the rest of the class.",
            try: [
              { id: "mini-whiteboards", why: "See every child’s answer at once." },
              { id: "cold-calling", why: "Sample children you would not otherwise hear from." }
            ] },
          { q: "Are my checks precise enough?",
            d: "“Does everyone understand?” rarely gets an honest answer. A question that would show the misconception tells you much more.",
            try: [
              { id: "targeted-questioning", why: "Plan the question that will show who has the misconception." },
              { id: "low-stakes-quizzes", why: "Wrong answer options that reflect common mistakes show who holds them." }
            ] },
          { q: "Do I act on what I find?",
            d: "Checking only helps if what you see changes what you do next.",
            try: [
              { id: "responsive-teaching", why: "Reteach, move on or split the class, depending on what you see." },
              { id: "whole-class-feedback", why: "Deal with common errors in the next lesson." }
            ] }
        ],
        check: [
          { group: "planning", text: "What children showed last lesson shapes this one." },
          { group: "planning", text: "Planning names the likely misconceptions." }
        ],
        ta: [
          "Tell the teacher what you are seeing in your group during the lesson, not only afterwards.",
          "Ask children to show you how they got their answer, not just the answer.",
          "Agree with the teacher beforehand what understanding looks like in this task."
        ],
        signs: [
          "You can name who needs more help before the lesson ends.",
          "There are fewer surprises when you mark books."
        ],
        why: [
          { t: "Formative assessment, gathering evidence of learning and using it to adjust teaching, can raise achievement.", s: ["blackwiliam", "wiliam"] },
          { t: "Check for understanding often. Asking “Are there any questions?” and taking silence as understanding is a feature of less effective teaching.", s: ["rosenshine"] }
        ],
        evidence: ["formative", "rosenshine"],
        also: ["stuck", "feedback"]
      },
      {
        id: "feedback", icon: "whole-class-feedback",
        title: "Feedback isn’t making a difference",
        sub: "Children make the same mistakes after feedback, or the work is finished but not improved.",
        see: [
          "The same errors come back after they have been marked.",
          "Comments are read, or not, and then nothing changes.",
          "Children finish work but do not improve it."
        ],
        causes: [
          { q: "Does the feedback say what to do next?",
            d: "Comments that grade or praise the work do little. Feedback helps when it tells the child what to do next.",
            try: [
              { id: "whole-class-feedback", why: "Share the common next steps with everyone, with an example." },
              { id: "intensive-interactions", why: "Short, precise feedback while the child is still working." }
            ] },
          { q: "Is there time to act on it?",
            d: "Feedback that children never use does not improve learning.",
            try: [
              { id: "whole-class-feedback", why: "Build in time to correct or redraft straight away." },
              { id: "peer-self-assessment", why: "Children check and improve their own work against the criteria." }
            ] },
          { q: "Do children know what good looks like?",
            d: "Without a clear picture of success, children cannot judge their own work.",
            try: [
              { id: "modelling", why: "Show a strong example and talk through what makes it strong." },
              { id: "peer-self-assessment", why: "Children compare their work with the model." }
            ] }
        ],
        check: [
          { group: "planning", text: "Success criteria have clear steps that children can check against." },
          { group: "stafftime", text: "Teacher time goes on instruction, questioning and feedback." }
        ],
        ta: [
          "Give feedback while the child is working and let them make the correction themselves.",
          "Point to the success criteria rather than to the error.",
          "Pass on the common mistakes you see, so the teacher can address them with the whole class."
        ],
        signs: [
          "Children use the feedback in their next piece of work.",
          "The same error appears less often."
        ],
        why: [
          { t: "Feedback works best when it helps the learner answer three questions: where am I going, how am I doing, and where next?", s: ["hattie"] },
          { t: "The EEF recommends laying the foundations with good teaching, giving feedback that moves learning forward, and planning how pupils will receive and use it.", s: ["eef-feedback"] },
          { t: "Checking their own work against a model helps children monitor their learning.", s: ["eef-meta"] }
        ],
        evidence: ["feedback", "formative", "metacognition"],
        also: ["understood", "shallow"]
      },
      {
        id: "dependent", icon: "inclusion",
        title: "Some children rely on adult help",
        sub: "Children wait for an adult before starting, or only work when someone sits with them.",
        see: [
          "Children wait for an adult before they start.",
          "Work stops when the adult moves away.",
          "The same children work with a TA in most lessons."
        ],
        causes: [
          { q: "Does help come too quickly?",
            d: "If an adult steps in as soon as a child hesitates, the child learns to wait.",
            try: [
              { id: "intensive-interactions", why: "Short, focused visits that leave the thinking with the child." },
              { id: "modelling", why: "Point back to the model instead of explaining again." }
            ] },
          { q: "Do these children always work with an adult?",
            d: "Children who spend most of their time with a TA get less time with the teacher and can become separated from the class.",
            try: [
              { id: "intensive-interactions", why: "The teacher plans time with these children too." },
              { id: "think-pair-share", why: "Talk with a partner before asking an adult." }
            ] },
          { q: "Do children know what to do when they are stuck?",
            d: "Children need to be taught what to do when they don’t know what to do.",
            try: [
              { id: "modelling", why: "Think aloud about what you do when you get stuck." },
              { id: "peer-self-assessment", why: "Children check their work against the criteria before asking for help." }
            ] }
        ],
        check: [
          { group: "stafftime", text: "Teaching assistants are deployed to support independence, not to create dependency." },
          { group: "resources", text: "Resources are designed to support independence and self-regulation." }
        ],
        ta: [
          "Give the least help first. Let the child try, then prompt, then give a clue, then model. Correct only as a last resort.",
          "Give children time to try before you step in. Move away and come back.",
          "Talk about how they are working (“What will you do if you get stuck?”) as well as what they are doing."
        ],
        signs: [
          "Children start without waiting for an adult.",
          "Children use the working wall or the model before asking."
        ],
        why: [
          { t: "Large-scale research in England found that pupils who received the most TA support made less progress than similar pupils who received less. TA support had come to replace, rather than add to, time with the teacher.", s: ["blatchford"] },
          { t: "The EEF recommends that TAs add value to what teachers do rather than replace them, and help pupils develop independent learning skills.", s: ["eef-ta"] },
          { t: "A scaffolding framework (self-scaffolding, prompting, clueing, modelling, correcting) helps adults give the least help needed.", s: ["bosanquet", "eef-meta"] },
          { t: "High-quality teaching from the class teacher is the foundation for pupils with SEND.", s: ["eef-send"] }
        ],
        evidence: ["metacognition", "vygotsky"],
        also: ["stuck", "feedback"]
      }
    ],
    sources: [
      { id: "eef-impl", short: "EEF 2024", cite: "Education Endowment Foundation (2024). A School’s Guide to Implementation. Guidance report, second edition." },
      { id: "eef-ta", short: "EEF 2018", cite: "Sharples, J., Webster, R. and Blatchford, P. (2015, updated 2018). Making Best Use of Teaching Assistants. Education Endowment Foundation guidance report." },
      { id: "eef-behaviour", short: "EEF 2019", cite: "Education Endowment Foundation (2019). Improving Behaviour in Schools. Guidance report." },
      { id: "eef-feedback", short: "EEF 2021", cite: "Education Endowment Foundation (2021). Teacher Feedback to Improve Pupil Learning. Guidance report." },
      { id: "eef-meta", short: "EEF 2025", cite: "Education Endowment Foundation (2025). Metacognition and Self-Regulated Learning. Guidance report, updated edition." },
      { id: "eef-send", short: "EEF 2020", cite: "Education Endowment Foundation (2020). Special Educational Needs in Mainstream Schools. Guidance report." },
      { id: "rosenshine", short: "Rosenshine 2012", cite: "Rosenshine, B. (2012). Principles of Instruction: research-based strategies that all teachers should know. American Educator, 36(1), 12–19 and 39." },
      { id: "sweller", short: "Sweller et al. 2019", cite: "Sweller, J., van Merriënboer, J. J. G. and Paas, F. (2019). Cognitive architecture and instructional design: 20 years later. Educational Psychology Review, 31(2), 261–292." },
      { id: "kirschner", short: "Kirschner et al. 2006", cite: "Kirschner, P. A., Sweller, J. and Clark, R. E. (2006). Why minimal guidance during instruction does not work. Educational Psychologist, 41(2), 75–86." },
      { id: "willingham", short: "Willingham 2021", cite: "Willingham, D. T. (2021). Why Don’t Students Like School? Second edition. Jossey-Bass." },
      { id: "roediger", short: "Roediger and Karpicke 2006", cite: "Roediger, H. L. and Karpicke, J. D. (2006). Test-enhanced learning: taking memory tests improves long-term retention. Psychological Science, 17(3), 249–255." },
      { id: "dunlosky", short: "Dunlosky et al. 2013", cite: "Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J. and Willingham, D. T. (2013). Improving students’ learning with effective learning techniques. Psychological Science in the Public Interest, 14(1), 4–58." },
      { id: "cepeda", short: "Cepeda et al. 2006", cite: "Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T. and Rohrer, D. (2006). Distributed practice in verbal recall tasks: a review and quantitative synthesis. Psychological Bulletin, 132(3), 354–380." },
      { id: "blackwiliam", short: "Black and Wiliam 1998", cite: "Black, P. and Wiliam, D. (1998). Assessment and classroom learning. Assessment in Education, 5(1), 7–74." },
      { id: "wiliam", short: "Wiliam 2018", cite: "Wiliam, D. (2018). Embedded Formative Assessment. Second edition. Solution Tree." },
      { id: "kounin", short: "Kounin 1970", cite: "Kounin, J. S. (1970). Discipline and Group Management in Classrooms. Holt, Rinehart and Winston." },
      { id: "alexander", short: "Alexander 2020", cite: "Alexander, R. (2020). A Dialogic Teaching Companion. Routledge." },
      { id: "rowe", short: "Rowe 1986", cite: "Rowe, M. B. (1986). Wait time: slowing down may be a way of speeding up! Journal of Teacher Education, 37(1), 43–50." },
      { id: "lemov", short: "Lemov 2021", cite: "Lemov, D. (2021). Teach Like a Champion 3.0. Jossey-Bass." },
      { id: "hattie", short: "Hattie and Timperley 2007", cite: "Hattie, J. and Timperley, H. (2007). The power of feedback. Review of Educational Research, 77(1), 81–112." },
      { id: "fredricks", short: "Fredricks et al. 2004", cite: "Fredricks, J. A., Blumenfeld, P. C. and Paris, A. H. (2004). School engagement: potential of the concept, state of the evidence. Review of Educational Research, 74(1), 59–109." },
      { id: "blatchford", short: "Blatchford et al. 2012", cite: "Blatchford, P., Russell, A. and Webster, R. (2012). Reassessing the Impact of Teaching Assistants. Routledge." },
      { id: "bosanquet", short: "Bosanquet et al. 2016", cite: "Bosanquet, P., Radford, J. and Webster, R. (2016). The Teaching Assistant’s Guide to Effective Interaction. Routledge." }
    ]
  },
  /* "Improving Writing" (Dec 2026): opened from the Foundations band; page in writing.js.
     Planning for writing is the school's English unit guidance (Spring 1). Every research
     sentence cites a listed source; strategies are linked by id. */
  writing: {
    kicker: "For teachers and TAs",
    title: "Improving Writing",
    lead: "Writing Excellence in eight areas, how we plan a writing unit, what the research says about improving pupils' writing, and how to use coaching to get better at teaching it.",
    planning: {
      title: "Planning for writing",
      term: "Spring 1 · Classic Texts",
      intro: "Pupils will experience a range of classic texts and use them as a stimulus for writing. Throughout the half term, children write for a range of audiences and purposes based on the text.",
      example: "For example, in Year 5 with The Lion, the Witch and the Wardrobe, children could write a setting description of Narnia from Lucy's point of view, a character description of Mr Tumnus and a diary entry as Edmund about his secret meeting with the White Witch.",
      texts: [
        { year: "Reception", text: "A variety of traditional tales and nursery rhymes" },
        { year: "Year 1", text: "My Naughty Little Sister by Dorothy Edwards, and The Comet by Joe Todd-Stanton" },
        { year: "Year 2", text: "The Twits by Roald Dahl" },
        { year: "Year 3", text: "Charlotte's Web by E. B. White" },
        { year: "Year 4", text: "The Borrowers by Mary Norton" },
        { year: "Year 5", text: "The Lion, the Witch and the Wardrobe by C. S. Lewis" },
        { year: "Year 6", text: "Tom's Midnight Garden by Philippa Pearce" }
      ],
      stagesNote: "These are stages of a writing unit, not individual days. The time spent on each stage depends on the purpose and outcome of the unit.",
      stages: [
        { t: "Hook / immersive experience", d: "Create an engaging experience to immerse children in the context for writing. Establish the audience and purpose and generate enthusiasm, ideas and vocabulary.", try: ["think-pair-share"] },
        { t: "Reading as writers", d: "Read, explore and discuss high-quality model texts that reflect the intended form, purpose and audience of the writing. Explore how the writer has crafted the text and the impact of their choices.", try: ["targeted-questioning", "agree-challenge-build"] },
        { t: "Develop a writing toolkit", d: "Draw on the model texts to identify and collect the key features, techniques and language choices that make the writing effective. Use these to create a shared writing toolkit that children can draw on in their own writing.", try: ["modelling"] },
        { t: "Guided practice and explicit teaching", d: "Teach a sequence of focused lessons, each developing one element of the writing toolkit. Keep returning to the model texts to explore, imitate and practise effective writing choices.", try: ["modelling", "mini-whiteboards"],
          release: [
            { t: "Modelled writing (I do)", d: "The teacher takes the lead, thinking aloud to show the thought processes and decisions of an expert writer." },
            { t: "Shared writing (We do)", d: "Teacher and pupils build a text together, discussing choices about language, vocabulary, grammar and structure." },
            { t: "Guided writing", d: "The teacher works with a selected group to give targeted support, scaffolding or extra challenge." },
            { t: "Independent application (You do)", d: "Pupils apply the skills and techniques they have practised in their own writing." }
          ],
          tip: "Keep modelled and shared writing on display so pupils can refer to it throughout the unit." },
        { t: "Plan", d: "Children plan their independent writing, drawing on the model texts, the writing toolkit, vocabulary collections and learning from earlier lessons.", try: [] },
        { t: "Write", d: "Children write independently, applying the skills, techniques and writerly choices taught and practised throughout the unit.", try: [] },
        { t: "Edit and improve", d: "Give dedicated time to review, edit and improve writing, independently and together. Children reflect on how well their writing suits its audience and purpose. Use purple pens and editing flaps.", try: ["peer-self-assessment", "whole-class-feedback"] },
        { t: "Publish", d: "Where appropriate, children produce a final published piece for an authentic audience and purpose.", try: [] }
      ],
      starters: "Each English lesson begins with a 10-minute grammar, punctuation and spelling (GPS) or handwriting starter. Refer to the year group objectives and progression documents.",
      starterTry: ["low-stakes-quizzes", "mini-whiteboards"]
    },
    improving: {
      title: "Improving writing",
      intro: "Five things the research says make the biggest difference to primary pupils' writing, and where each one sits in our unit structure.",
      points: [
        { t: "Teach writing as a process.", d: "Writing can be broken into planning, drafting, sharing, evaluating, revising, editing and publishing. Teach pupils a strategy for each step, model it, then give supported practice and take the support away gradually.", s: ["eef-ks2", "eef-ks1"], where: "Stages 4 to 8", try: ["modelling"] },
        { t: "Make handwriting and spelling automatic.", d: "Pupils need extensive, purposeful practice so that handwriting and spelling take little effort, leaving their attention free for what they want to say. Spelling should be taught explicitly, and can focus on words that belong to the topic or genre.", s: ["eef-ks1", "eef-ks2"], where: "Lesson starters", try: ["low-stakes-quizzes"] },
        { t: "Practise building sentences.", d: "Sentence construction improves with plenty of practice, for example combining short sentences into longer ones and discussing which version works best.", s: ["eef-ks2"], where: "Stage 4", try: ["mini-whiteboards"] },
        { t: "Think aloud as an expert writer.", d: "Showing pupils the decisions behind each sentence, and why one choice is better than another, makes an expert's thinking visible so pupils can copy it.", s: ["rosenshine", "eef-meta"], where: "Stage 4, modelled writing", try: ["modelling"] },
        { t: "Give feedback that pupils use.", d: "Feedback works when it is focused on the goal, and when pupils have time to act on it. Plan editing time with one clear focus taken from the toolkit.", s: ["eef-feedback"], where: "Stage 7", try: ["whole-class-feedback", "peer-self-assessment"] }
      ],
      ta: "In guided and independent writing, prompt pupils to use the toolkit and the displayed model rather than writing for them. Ask a question or point to the model, then step back.",
      taSources: ["eef-ta"]
    },
    coaching: {
      title: "Coaching writing",
      intro: "Use the playbook's instructional coaching cycle with writing as the focus. Choose one stage of the unit, usually modelled writing, shared writing or edit and improve, and work on one precise step at a time.",
      steps: [
        { t: "Learn", d: "Read the Planning for writing stage you have chosen together, and the playbook strategy that goes with it (often Modelling)." },
        { t: "Observe", d: "Visit for ten minutes during that stage. Look at what pupils write, not only what the teacher says." },
        { t: "Choose", d: "Agree one precise step. Pick from the examples below or write your own." },
        { t: "Model", d: "The coach shows the step, for example thinking aloud through two sentences of a model text." },
        { t: "Rehearse", d: "The teacher practises the step with the coach, then uses it in class." },
        { t: "Look again", d: "Compare pupils' books before and after. Is the step showing up in their writing?" }
      ],
      examples: [
        "When modelling, think aloud one decision per sentence and name the toolkit feature it uses.",
        "In shared writing, collect two or three suggestions on mini-whiteboards before choosing one, and say why.",
        "Keep the modelled paragraph on display and point back to it at least twice during independent writing.",
        "Start editing time by naming one focus from the toolkit and showing one example of it being fixed.",
        "In guided writing, ask the group to explain one choice in their own sentence before moving on."
      ],
      evidence: "Pupils' books are the main evidence. Bring two or three books to the coaching conversation and look at the step together."
    },
    excellence: {
      title: "Writing Excellence",
      tagline: "From foundational fluency to confident, independent writers",
      intro: "Eight areas of writing, each set out in the same six steps. Start with the area that matches what your pupils need most.",
      steps: [
        { id: "understand", t: "Understand", q: "What does the evidence suggest?" },
        { id: "see", t: "See it", q: "What does effective practice look like?" },
        { id: "try", t: "Try it", q: "What can I use tomorrow?" },
        { id: "adapt", t: "Adapt it", q: "How can I meet different needs?" },
        { id: "check", t: "Check it", q: "How do I know pupils have learned?" },
        { id: "reflect", t: "Reflect", q: "What should I change next?" }
      ],
      areas: [
        {
          id: "develops", n: "01", icon: "brain", title: "How Writing Develops", sub: "Cognitive load, transcription, composition and working memory.",
          understand: [
            { t: "Writing draws on two sets of skills at once: transcription (handwriting or typing, and spelling) and composition (generating ideas, choosing words and building sentences and texts). Pupils need to develop both.", s: ["eef-ks1", "berninger-2002"] },
            { t: "Working memory can only hold a few new things at once. While handwriting and spelling still take effort, they use up the attention pupils need for ideas and sentences.", s: ["sweller-2019", "kellogg-2008"] },
            { t: "In the primary years, handwriting fluency and spelling explain a large part of the difference in how much, and how well, pupils compose.", s: ["graham-1997"] },
            { t: "Writing develops over many years, from telling what you know towards shaping a text for a reader. Each step depends on the earlier skills becoming automatic, which takes extended, deliberate practice.", s: ["kellogg-2008"] }
          ],
          see: [
            "Pupils say a sentence aloud and improve it before they write it down.",
            "New content, new vocabulary and a new text type are not all introduced in the same lesson.",
            "Short, frequent handwriting and spelling practice runs alongside composition, not instead of it.",
            "When a pupil writes very little, the teacher checks handwriting and spelling before deciding the pupil is short of ideas."
          ],
          try: [
            { t: "Say it, then write it", d: "Before writing, pupils rehearse each sentence aloud to a partner, then write it. The sentence is held in mind before the effort of writing it down." },
            { t: "Take away one load", d: "When the focus is composition, give a word bank for tricky topic words or scribe for some pupils. When the focus is handwriting or spelling, keep the content simple and familiar." },
            { t: "Two-minute copying check", d: "Pupils copy a familiar sentence for two minutes. Note who is slow or whose letters are poorly formed: they need more handwriting practice." }
          ],
          strategies: ["think-pair-share", "modelling"],
          adapt: [
            { who: "SEND", d: "For pupils with motor or processing difficulties, separate composing from recording: oral composition, a scribe or typing, with handwriting practice planned at another time." },
            { who: "EAL", d: "Let pupils plan or talk through ideas in their first language, then rehearse the English sentence aloud before writing it." },
            { who: "Disadvantage", d: "Pupils with less background knowledge have more to hold in mind. Build the content knowledge first, so writing time is spent on writing." },
            { who: "Greater depth", d: "Once handwriting and spelling are fluent, raise the compositional demand: a tighter word limit, a harder audience or a change of viewpoint." }
          ],
          check: [
            "Can pupils write a familiar sentence quickly and legibly, without stopping to think about letter formation?",
            "Does the quality of a pupil's writing drop sharply when the content is new? The load may be too high.",
            "Compare what a pupil can say with what they write. A big gap points to handwriting or spelling, not ideas."
          ],
          reflect: [
            "Which pupils in my class are held back by handwriting and spelling rather than by ideas?",
            "In my last writing lesson, how many new things were pupils asked to manage at once?",
            "What one load could I take away next week so pupils can focus on the writing goal?"
          ]
        },
        {
          id: "foundations", n: "02", icon: "edit", title: "Writing Foundations", sub: "Handwriting, spelling, dictation and sentence fluency.",
          understand: [
            { t: "Teaching handwriting improves its legibility and fluency, and also improves the length and quality of pupils' writing.", s: ["santangelo-2016"] },
            { t: "Spelling should be taught explicitly, building on phonics, and pupils need extensive practice so that it becomes automatic.", s: ["eef-ks1", "eef-ks2"] },
            { t: "Teaching spelling and composition together improves both, which suggests the two develop together rather than one after the other.", s: ["berninger-2002"] },
            { t: "Teaching pupils to construct sentences, with plenty of practice, builds the fluency that frees attention for the whole text.", s: ["eef-ks2", "ies-2012"] }
          ],
          see: [
            "Short daily handwriting practice, with the teacher watching how letters are formed, not just the finished line.",
            "Spelling taught as patterns and word families, then practised in sentences, not only in tests.",
            "Dictation: the teacher reads a sentence that uses taught words and punctuation, pupils hold it in mind and write it, then check it together.",
            "Pupils write often: frequent short pieces build fluency."
          ],
          try: [
            { t: "Three-sentence dictation", d: "Dictate three sentences that use this week's spelling pattern and punctuation focus. Pupils write them, check against the correct version and correct in a different colour." },
            { t: "Handwriting from a model", d: "Model the letter or join on the board, describing the movement as you go. Pupils practise five, circle their best and say why it is the best." },
            { t: "Sentence sprints", d: "Show a picture and give two minutes. Pupils write as many accurate simple sentences as they can, then choose their best to read aloud." }
          ],
          strategies: ["mini-whiteboards", "low-stakes-quizzes"],
          adapt: [
            { who: "SEND", d: "Use one consistent letter-formation script, wider lines and pencil grips where needed. For persistent motor difficulties, ask the SENCo about touch-typing." },
            { who: "EAL", d: "Teach the meaning and pronunciation of spelling words, not just the letters. Choose dictation sentences that model common English sentence patterns." },
            { who: "Disadvantage", d: "Make sure the practice happens in school. Do not rely on home practice for spelling and handwriting." },
            { who: "Greater depth", d: "Dictate longer sentences with several clauses, and investigate word origins, prefixes and suffixes." }
          ],
          check: [
            "A short weekly dictation shows whether spelling patterns carry over into sentences, not just lists.",
            "Watch pupils as they write: letter-formation errors are visible before they become habits.",
            "Count the words written in a timed task at the start and end of a half term."
          ],
          reflect: [
            "Are my spelling lessons teaching patterns, or only testing lists?",
            "Whose handwriting has not improved this term, and what have I changed for them?",
            "Do pupils use the spellings they have been taught in their independent writing?"
          ]
        },
        {
          id: "sentence-craft", n: "03", icon: "sliders", title: "Sentence Craft", sub: "Sentence combining, expanding, manipulating and refining.",
          understand: [
            { t: "Sentence combining, where pupils join short sentences into longer and more varied ones, improves the quality of pupils' writing.", s: ["graham-perin-2007", "saddler-2005"] },
            { t: "Sentence construction should be taught and practised, with pupils discussing the effect of different choices, rather than taught as separate grammar exercises.", s: ["eef-ks2", "myhill-2012"] },
            { t: "Grammar taught within writing, linking a structure to its effect on the reader, improves pupils' writing. In one large study the benefit was greatest for more able writers.", s: ["myhill-2012"] },
            { t: "Explicit, repeated practice at sentence level, such as expanding short sentences and using conjunctions, builds the foundations for longer texts.", s: ["hochman-2017"] }
          ],
          see: [
            "Short sentence activities that use the content pupils are studying.",
            "The teacher asks: which version works better for the reader, and why?",
            "Pupils practise one sentence structure several times before using it in a longer piece.",
            "Grammatical terms are used, and always linked to what the structure does."
          ],
          try: [
            { t: "Combine it", d: "Give two or three short sentences, for example \"The fox crept. It was hungry. It was near the farm.\" Pupils combine them in different ways on mini-whiteboards, then discuss which works best." },
            { t: "Because, but, so", d: "Give a stem from the topic, for example \"Mr Tumnus helped Lucy\". Pupils finish it three times, with because, but and so, and see how each word changes the thinking." },
            { t: "Expand the sentence", d: "Start with a short sentence, for example \"The door opened.\" Pupils add when, where, how or why, one question at a time." }
          ],
          strategies: ["mini-whiteboards", "agree-challenge-build"],
          adapt: [
            { who: "SEND", d: "Use sentence frames and colour for the parts of a sentence. Offer fewer choices and a worked example for each structure." },
            { who: "EAL", d: "Teach the conjunction or structure explicitly, with its meaning, and rehearse it aloud before writing. Compare with the pupil's first language where it helps." },
            { who: "Disadvantage", d: "Read aloud sentences from rich texts and talk about them. Pupils who read less at home meet fewer models of longer sentences." },
            { who: "Greater depth", d: "Ask pupils to shape sentences for effect: move a clause for emphasis, cut words for pace, or vary sentence length on purpose across a paragraph." }
          ],
          check: [
            "Can pupils use the taught structure correctly in a sentence of their own, not only in the exercise?",
            "Can they explain why they chose one version over another?",
            "Look at longer writing a few weeks later: does the structure appear without a prompt?"
          ],
          reflect: [
            "Are my sentence activities linked to the writing pupils will do, or do they stand alone?",
            "Which structure do most pupils still avoid, and why?",
            "How often do pupils talk about the effect of a sentence, not just its parts?"
          ]
        },
        {
          id: "teaching", n: "04", icon: "modelling", title: "Teaching Writing", sub: "Explicit instruction, worked examples and guided practice.",
          understand: [
            { t: "Explicitly teaching pupils strategies for planning, drafting, revising and editing, with modelling and support that is gradually removed, is one of the most effective ways to improve writing.", s: ["graham-2012-meta", "eef-ks2"] },
            { t: "Modelling, thinking aloud and worked examples show beginners how an expert approaches a task, which reduces the load of learning something new.", s: ["rosenshine", "sweller-2019"] },
            { t: "Guided practice with a high success rate, followed by independent practice, is a feature of effective teaching.", s: ["rosenshine"] },
            { t: "Teaching pupils to plan, monitor and evaluate their own writing helps them become independent writers.", s: ["eef-meta", "ies-2012"] }
          ],
          see: [
            "The teacher writes live in front of the class, thinking aloud about choices, changing their mind and correcting mistakes.",
            "Worked examples and the model text stay on display and are referred to throughout the unit.",
            "Support is reduced step by step, I do, we do, you do, with a check for understanding at each step.",
            "Pupils are taught a named strategy, for example a planning routine, and use it until it is automatic."
          ],
          try: [
            { t: "Think aloud one paragraph", d: "Write one paragraph live. Say one decision per sentence out loud, for example \"I'm starting with the setting so the reader can picture it.\"" },
            { t: "Spot the difference", d: "Show a weaker and a stronger version of the same paragraph. Pupils find what makes the second one stronger, and add it to the toolkit." },
            { t: "Shared writing with choices", d: "Collect three suggestions for the next sentence on mini-whiteboards, choose one with the class and say why." }
          ],
          strategies: ["modelling", "mini-whiteboards", "responsive-teaching"],
          adapt: [
            { who: "SEND", d: "Break the model into smaller steps and give a partly completed example. Put a copy of the modelled text on the pupil's desk, not only on the board." },
            { who: "EAL", d: "Highlight the language in the model: useful phrases, joining words and vocabulary. Let pupils borrow them directly." },
            { who: "Disadvantage", d: "Pupils who rarely see adults write at home gain a great deal from watching the teacher write and think aloud." },
            { who: "Greater depth", d: "Ask pupils to critique and improve the teacher's model, or to rewrite it for a different audience." }
          ],
          check: [
            "During guided practice, look at mini-whiteboards: is the success rate high before pupils write independently?",
            "Can pupils name the strategy they are using and say what to do next?",
            "Compare independent writing with the model: what carried over, and what did not?"
          ],
          reflect: [
            "Did I model the thinking, or only the finished product?",
            "When did I take the support away, and was it too early or too late?",
            "Which part of my modelling would I like a coach to watch?"
          ]
        },
        {
          id: "sequence", n: "05", icon: "steps", title: "Writing Sequence Builder", sub: "Adaptable teaching sequences based on year group and purpose.",
          understand: [
            { t: "Writing can be taught as a process, from planning to publishing, with pupils taught a strategy for each step.", s: ["eef-ks2", "eef-ks1"] },
            { t: "Pupils should write for a range of purposes and audiences, and learn the features of each form by reading good examples.", s: ["ies-2012", "dfe-2013"] },
            { t: "The national curriculum and the early years framework set out what pupils should learn about composition, vocabulary, grammar and punctuation in each year.", s: ["dfe-2013", "dfe-eyfs"] },
            { t: "Learning sticks when new material builds on what is already secure and is reviewed regularly.", s: ["rosenshine"] }
          ],
          see: [
            "A unit starts with a clear purpose and audience, and every lesson builds towards the final piece.",
            "Grammar and sentence work is chosen because the final piece needs it.",
            "Earlier units are revisited: pupils apply skills taught before, not only new ones."
          ],
          tryIntro: "Choose a year group and a purpose to build a sequence. It follows the stages in Planning for writing; adapt it to your class, your text and the time you have.",
          try: [],
          strategies: ["modelling", "peer-self-assessment"],
          builder: {
            years: [
              { id: "r", label: "Reception", focus: "Write recognisable letters, spell words by saying the sounds, and write simple phrases and sentences that others can read." },
              { id: "y1", label: "Year 1", focus: "Say a sentence before writing it, join words and clauses with and, and use capital letters, full stops, question marks and exclamation marks. Sequence sentences to make short narratives." },
              { id: "y2", label: "Year 2", focus: "Expanded noun phrases, joining clauses with when, if, that, because, or, and and but, and keeping past or present tense consistent." },
              { id: "y3", label: "Year 3", focus: "Paragraphs to group related ideas, headings and subheadings, and conjunctions, adverbs and prepositions to show time and cause." },
              { id: "y4", label: "Year 4", focus: "Fronted adverbials, noun phrases expanded with prepositional phrases, paragraphs organised around a theme, and Standard English forms." },
              { id: "y5", label: "Year 5", focus: "Relative clauses, modal verbs and adverbs to show possibility, brackets, dashes or commas for parenthesis, and links within and across paragraphs." },
              { id: "y6", label: "Year 6", focus: "Formal and informal language, the passive voice, a wide range of ways to link ideas, and colons, semi-colons and dashes." }
            ],
            purposes: [
              { id: "entertain", label: "To entertain", forms: "story, poem, play script or diary", features: "a clear opening, build-up and ending, characters shown through action and speech, and vivid description of setting", audience: "a younger class or a class story collection" },
              { id: "inform", label: "To inform", forms: "report, explanation, instructions, recount or biography", features: "a clear introduction, facts grouped into sections, subject vocabulary, and a concluding summary", audience: "parents, another class or a class information book" },
              { id: "persuade", label: "To persuade", forms: "letter, advert, leaflet or speech", features: "a clear point of view, reasons with evidence, language that speaks to the reader, and a strong ending", audience: "the headteacher, a local business or the school council" },
              { id: "discuss", label: "To discuss", forms: "balanced argument or review", features: "an opening question, points for and against with evidence, linking words for contrast, and a reasoned conclusion", audience: "a class debate or the school newsletter" }
            ]
          },
          adapt: [
            { who: "SEND", d: "Keep the same purpose but shorten the sequence or the final piece, and plan extra guided writing at the stage pupils find hardest." },
            { who: "EAL", d: "Add a talk stage before writing: pupils retell or rehearse the text type aloud before they write it." },
            { who: "Disadvantage", d: "Give the hook and knowledge-building stages their full time. Do not assume pupils share the background knowledge the text needs." },
            { who: "Greater depth", d: "Add a second, freer outcome: the same purpose in a different form, or a piece for a real reader outside school." }
          ],
          check: [
            "At the end of each stage, check that pupils can do what the next stage needs.",
            "Compare the final pieces with the toolkit: which features did most pupils use, and which did they miss?",
            "Look back at the last unit with the same purpose: are skills from then still there?"
          ],
          reflect: [
            "Did the sequence give enough time to the stage pupils found hardest?",
            "Was the grammar focus the one the final piece needed?",
            "What will I change next time I teach this purpose?"
          ]
        },
        {
          id: "adaptive", n: "06", icon: "inclusion", title: "Adaptive Writing", sub: "SEND, EAL, disadvantage, greater depth and targeted support.",
          understand: [
            { t: "High-quality teaching for pupils with SEND builds on approaches that work for all pupils, such as scaffolding, explicit instruction and flexible grouping, adapted to the individual.", s: ["eef-send"] },
            { t: "Scaffolds should be temporary: the aim is to remove them as pupils become more independent.", s: ["eef-send", "rosenshine"] },
            { t: "Pupils learning English as an additional language benefit from support that develops language and content together, with talk before writing.", s: ["gibbons-2015"] },
            { t: "Teaching assistants should add to the teacher's teaching, not replace it, and help pupils become independent.", s: ["eef-ta"] },
            { t: "Pupils who are struggling with writing should be identified early and given targeted support that matches their needs.", s: ["eef-ks2", "ofsted-2022"] }
          ],
          see: [
            "The same ambitious writing goal for every pupil, with different routes to reach it.",
            "Scaffolds such as word banks, sentence frames and partly completed models are planned, and so is their removal.",
            "Small-group support is linked to what is being taught in class that week.",
            "Confident writers are stretched by harder thinking, not just by more writing."
          ],
          try: [
            { t: "Scaffold ladder", d: "Prepare three levels of support for the same task: a sentence frame, a word bank, and the model text only. Pupils start where they need to and move up." },
            { t: "Pre-teach the words", d: "Before the lesson, teach a small group five words they will need, with pictures and spoken sentences." },
            { t: "Challenge by constraint", d: "For confident writers, add a constraint: no adjectives, exactly 50 words, or the same scene from the villain's point of view." }
          ],
          strategies: ["responsive-teaching", "proximity-precise-praise"],
          adapt: [
            { who: "SEND", d: "Agree with the SENCo which barrier matters most for each pupil (handwriting, spelling, language, attention or confidence) and adapt for that barrier, not for a label." },
            { who: "EAL", d: "Plan for the pupil's stage of English: visuals and talk partners early on, then explicit teaching of the language of each text type." },
            { who: "Disadvantage", d: "Check who is falling behind early and give extra teaching in school time. Make sure they get the same rich texts and real audiences as everyone else." },
            { who: "Greater depth", d: "Ask for more control and more choice: deliberate effects, a demanding audience, or the same content in two forms." },
            { who: "If you are a TA", d: "Prompt pupils to use the model and the toolkit rather than writing for them. Ask a question or point to the model, then step back." }
          ],
          check: [
            "Are pupils using less support over time? Keep a note of which scaffolds each pupil still needs.",
            "Does targeted support show up in pupils' class writing, not only in intervention books?",
            "Are pupils with SEND and EAL producing writing for the same purposes and audiences as their classmates?"
          ],
          reflect: [
            "Which scaffold have I left in place for too long?",
            "Is my most confident writer being stretched, or just kept busy?",
            "Who has not had a chance to write independently this week?"
          ]
        },
        {
          id: "assess", n: "07", icon: "check-circle", title: "Assess and Respond", sub: "Diagnostic tools, misconceptions and next teaching steps.",
          understand: [
            { t: "Formative assessment of writing, including teacher feedback, peer feedback and self-assessment, improves pupils' writing.", s: ["graham-2011-assess"] },
            { t: "Feedback should move learning forward against clear goals, and pupils need time to act on it.", s: ["eef-feedback"] },
            { t: "Teachers should find each pupil's specific strengths and needs, for example spelling, sentence construction or organisation, and target teaching at them.", s: ["eef-ks2", "ofsted-2022"] },
            { t: "Teaching pupils to evaluate their own writing against clear criteria helps them revise on their own.", s: ["eef-meta", "graham-2011-assess"] }
          ],
          see: [
            "After the lesson the teacher reads the books and sorts them: secure, nearly there, not yet.",
            "Common errors are taught back to the whole class at the start of the next lesson.",
            "Pupils revise with one clear focus from the toolkit."
          ],
          misconceptions: [
            { m: "A sentence is a line of writing.", sign: "Full stops at the ends of lines, or none at all.", next: "Say the sentence, count the ideas and mark where each ends. Dictate pairs of short sentences." },
            { m: "More adjectives make better writing.", sign: "Strings of adjectives before every noun.", next: "Compare a precise noun with an adjective-heavy phrase. Ask pupils to choose one adjective, or none." },
            { m: "Editing means copying it out neatly.", sign: "The best copy has the same errors as the draft.", next: "Model one edit with one focus, and mark changes in purple pen." },
            { m: "A comma can join two sentences.", sign: "Long runs of clauses joined by commas.", next: "Teach that two sentences need a full stop or a joining word. Sort correct and incorrect examples." },
            { m: "Paragraphs are just for length.", sign: "New paragraphs start at random points.", next: "Sort sentences into groups by topic or time, and name the job of each paragraph." },
            { m: "Spelling only counts in spelling tests.", sign: "Taught words are misspelt in independent writing.", next: "Before handing in, pupils check five taught words in their own writing." }
          ],
          try: [
            { t: "Sort the books", d: "After the lesson, sort books into three piles against the lesson goal. Plan the start of the next lesson for the middle pile." },
            { t: "Whole-class feedback sheet", d: "Note three strengths, three common errors and two examples to share. Start the next lesson with them." },
            { t: "One-focus edit", d: "Name one focus, show one example being fixed, then give pupils ten minutes to find and fix it in their own work." }
          ],
          strategies: ["whole-class-feedback", "peer-self-assessment", "responsive-teaching"],
          adapt: [
            { who: "SEND", d: "Assess what pupils can compose aloud as well as on paper, so handwriting or spelling difficulties do not hide what they know." },
            { who: "EAL", d: "Separate errors of English from errors of writing: a pupil may plan and organise well while still learning English grammar." },
            { who: "Disadvantage", d: "Spot gaps early with regular low-stakes checks, and close them in class rather than leaving them to home." },
            { who: "Greater depth", d: "Use criteria about the effect on the reader, not just a list of features, so feedback pushes beyond the checklist." }
          ],
          check: [
            "Are pupils acting on feedback? Look for the edits, not for the comments.",
            "Does the error you taught back appear less often in the next piece?",
            "Can pupils say what they need to improve next in their writing?"
          ],
          reflect: [
            "What did pupils' books tell me this week that I did not expect?",
            "Is my marking changing my teaching, or only recording it?",
            "Which misconception keeps coming back, and how will I teach it differently?"
          ]
        },
        {
          id: "purpose", n: "08", icon: "sparkle", title: "Writing for Purpose", sub: "Authentic audiences, creativity, publishing and pupil agency.",
          understand: [
            { t: "Pupils should write for a range of purposes and audiences, and know who they are writing for.", s: ["ies-2012", "dfe-2013"] },
            { t: "Real audiences and chances to publish can increase pupils' motivation to write.", s: ["young-2021", "cremin-2012"] },
            { t: "Some choice over topic and form, within a clear structure, helps pupils see themselves as writers.", s: ["young-2021", "cremin-2012"] },
            { t: "Teachers who write themselves and share their writing help build a community of writers in the classroom.", s: ["cremin-2012"] }
          ],
          see: [
            "Every unit names its real reader at the start: another class, parents, a local business or the school website.",
            "Published writing is displayed, read aloud or sent.",
            "Some writing time gives pupils a choice of topic or form.",
            "Pupils talk about themselves as writers and about the writers they admire."
          ],
          try: [
            { t: "Name the reader", d: "Start the unit by telling pupils exactly who will read the final piece and why. Write the reader's name on the toolkit." },
            { t: "Author's chair", d: "At the end of the week, two pupils read their writing to the class. Classmates give one specific compliment and ask one question." },
            { t: "Free-choice slot", d: "Give one short session a week in which pupils choose what to write, using what they have been taught." }
          ],
          strategies: ["think-pair-share", "proximity-precise-praise"],
          adapt: [
            { who: "SEND", d: "Offer different ways to publish: typed, recorded, illustrated or performed, so every pupil can share their writing." },
            { who: "EAL", d: "Value writing in a first language for some purposes, for example a dual-language book for younger pupils." },
            { who: "Disadvantage", d: "Make sure every pupil has a real reader in school. Not every family can be the audience at home." },
            { who: "Greater depth", d: "Ask confident writers to write for a demanding real reader, for example a letter to a local councillor or a review for the school website." }
          ],
          check: [
            "Can pupils say who they are writing for, and how that changed their choices?",
            "Do pupils choose to write in their own time? Ask them.",
            "Did the published piece reach its reader, and did the reader respond?"
          ],
          reflect: [
            "Which of this term's writing pieces reached a real reader?",
            "Where could pupils have more choice next half term?",
            "When did I last share my own writing with the class?"
          ]
        }
      ]
    },
    sources: [
      { id: "school", short: "St Anne's English guidance", cite: "St Anne's Catholic Primary School. Planning an English Unit: Spring 1, Classic Texts. Internal guidance." },
      { id: "eef-ks1", short: "EEF 2020", cite: "Education Endowment Foundation (2020). Improving Literacy in Key Stage 1. Guidance report, second edition." },
      { id: "eef-ks2", short: "EEF 2021", cite: "Education Endowment Foundation (2021). Improving Literacy in Key Stage 2. Guidance report, second edition." },
      { id: "eef-meta", short: "EEF 2025", cite: "Education Endowment Foundation (2025). Metacognition and Self-Regulated Learning. Guidance report, updated edition." },
      { id: "eef-feedback", short: "EEF 2021", cite: "Education Endowment Foundation (2021). Teacher Feedback to Improve Pupil Learning. Guidance report." },
      { id: "eef-ta", short: "EEF 2018", cite: "Sharples, J., Webster, R. and Blatchford, P. (2015, updated 2018). Making Best Use of Teaching Assistants. Education Endowment Foundation guidance report." },
      { id: "rosenshine", short: "Rosenshine 2012", cite: "Rosenshine, B. (2012). Principles of Instruction: research-based strategies that all teachers should know. American Educator, 36(1), 12–19 and 39." },
      { id: "graham-1997", short: "Graham et al. 1997", cite: "Graham, S., Berninger, V. W., Abbott, R. D., Abbott, S. P. and Whitaker, D. (1997). Role of mechanics in composing of elementary school students: a new methodological approach. Journal of Educational Psychology, 89(1), 170–182." },
      { id: "berninger-2002", short: "Berninger et al. 2002", cite: "Berninger, V. W., Vaughan, K., Abbott, R. D., Begay, K., Coleman, K. B., Curtin, G., Hawkins, J. M. and Graham, S. (2002). Teaching spelling and composition alone and together: implications for the simple view of writing. Journal of Educational Psychology, 94(2), 291–304." },
      { id: "kellogg-2008", short: "Kellogg 2008", cite: "Kellogg, R. T. (2008). Training writing skills: a cognitive developmental perspective. Journal of Writing Research, 1(1), 1–26." },
      { id: "sweller-2019", short: "Sweller et al. 2019", cite: "Sweller, J., van Merriënboer, J. J. G. and Paas, F. (2019). Cognitive architecture and instructional design: 20 years later. Educational Psychology Review, 31(2), 261–292." },
      { id: "santangelo-2016", short: "Santangelo and Graham 2016", cite: "Santangelo, T. and Graham, S. (2016). A comprehensive meta-analysis of handwriting instruction. Educational Psychology Review, 28(2), 225–265." },
      { id: "graham-perin-2007", short: "Graham and Perin 2007", cite: "Graham, S. and Perin, D. (2007). Writing Next: effective strategies to improve writing of adolescents in middle and high schools. Alliance for Excellent Education." },
      { id: "saddler-2005", short: "Saddler and Graham 2005", cite: "Saddler, B. and Graham, S. (2005). The effects of peer-assisted sentence-combining instruction on the writing performance of more and less skilled young writers. Journal of Educational Psychology, 97(1), 43–54." },
      { id: "myhill-2012", short: "Myhill et al. 2012", cite: "Myhill, D., Jones, S., Lines, H. and Watson, A. (2012). Re-thinking grammar: the impact of embedded grammar teaching on students' writing and students' metalinguistic understanding. Research Papers in Education, 27(2), 139–166." },
      { id: "hochman-2017", short: "Hochman and Wexler 2017", cite: "Hochman, J. C. and Wexler, N. (2017). The Writing Revolution: a guide to advancing thinking through writing in all subjects and grades. Jossey-Bass." },
      { id: "ies-2012", short: "Graham et al. 2012 (IES)", cite: "Graham, S., Bollinger, A., Booth Olson, C., D'Aoust, C., MacArthur, C., McCutchen, D. and Olinghouse, N. (2012). Teaching Elementary School Students to Be Effective Writers: a practice guide (NCEE 2012-4058). Institute of Education Sciences, US Department of Education." },
      { id: "graham-2012-meta", short: "Graham et al. 2012", cite: "Graham, S., McKeown, D., Kiuhara, S. and Harris, K. R. (2012). A meta-analysis of writing instruction for students in the elementary grades. Journal of Educational Psychology, 104(4), 879–896." },
      { id: "graham-2011-assess", short: "Graham, Harris and Hebert 2011", cite: "Graham, S., Harris, K. R. and Hebert, M. (2011). Informing Writing: the benefits of formative assessment. Alliance for Excellent Education." },
      { id: "eef-send", short: "EEF 2020 (SEND)", cite: "Education Endowment Foundation (2020). Special Educational Needs in Mainstream Schools. Guidance report." },
      { id: "gibbons-2015", short: "Gibbons 2015", cite: "Gibbons, P. (2015). Scaffolding Language, Scaffolding Learning: teaching English language learners in the mainstream classroom. Second edition. Heinemann." },
      { id: "ofsted-2022", short: "Ofsted 2022", cite: "Ofsted (2022). Research review series: English." },
      { id: "dfe-2013", short: "DfE 2013", cite: "Department for Education (2013). The national curriculum in England: English programmes of study, key stages 1 and 2." },
      { id: "dfe-eyfs", short: "DfE EYFS", cite: "Department for Education. Statutory framework for the early years foundation stage (early learning goal for writing)." },
      { id: "young-2021", short: "Young and Ferguson 2021", cite: "Young, R. and Ferguson, F. (2021). Writing for Pleasure: theory, research and practice. Routledge." },
      { id: "cremin-2012", short: "Cremin and Myhill 2012", cite: "Cremin, T. and Myhill, D. (2012). Writing Voices: creating communities of writers. Routledge." }
    ]
  },
};
