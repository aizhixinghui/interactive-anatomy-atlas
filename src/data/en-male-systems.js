(function (global) {
  'use strict';

  const EN_MALE_SYSTEMS = {
    // ==================== NERVOUS & SENSORY (WHOLE BODY) ====================
    UBERON_0000955: {
      summary: 'Command center of the central nervous system comprising the cerebral hemispheres, diencephalon, cerebellum, and brainstem; although accounting for only ~2% of body mass, it consumes roughly 20% of total resting oxygen and glucose.',
      location: 'Enclosed within the rigid cranial vault, cushioned by three meningeal layers and buoyant cerebrospinal fluid, and continuous inferiorly with the spinal cord at the foramen magnum.',
      metrics: [
        { label: 'Adult Mass', value: '1,300–1,450 g' },
        { label: 'Total Neurons', value: '≈ 8.6 × 10¹⁰' },
        { label: 'Cerebral Blood Flow', value: '≈ 750 mL/min (15% CO)' },
        { label: 'Oxygen Consumption', value: '≈ 20% of total body O₂' }
      ],
      functions: [
        'Integrates somatic and visceral sensory input to generate consciousness, cognition, language, memory, and emotion',
        'Plans and executes voluntary movement while coordinating posture and motor precision via the cerebellum and basal ganglia',
        'Autonomically regulates respiration, circulation, thermoregulation, and neuroendocrine homeostasis via the brainstem and hypothalamus'
      ],
      physiology: 'Brain parenchyma stores virtually no glycogen or oxygen; complete cessation of perfusion causes loss of consciousness within ~10 seconds and irreversible neuronal necrosis within 4–6 minutes. The blood-brain barrier (BBB) selectively restricts solute entry to preserve synaptic homeostasis.',
      bloodSupply: 'Anterior circulation (paired internal carotid arteries) and posterior circulation (vertebrobasilar system) anastomose at the skull base to form the circle of Willis, providing collateral perfusion.',
      innervation: 'Gives rise to 12 pairs of cranial nerves mediating head and neck sensation, motor control, special senses, and thoracoabdominal parasympathetic outflow.',
      histology: 'Organized into gray matter (neuronal somata, dendrites, and synapses) and white matter (myelinated axonal tracts), supported by astrocytes, oligodendrocytes, and microglia.',
      pathologies: [
        { name: 'Stroke (Ischemic / Hemorrhagic)', desc: 'Acute cerebrovascular occlusion or rupture; in large-vessel ischemic stroke, roughly 1.9 million neurons are lost per minute without timely thrombolysis or thrombectomy.' },
        { name: 'Intracranial Hypertension & Herniation', desc: 'Because cranial volume is fixed (Monro–Kellie doctrine), expanding hematomas, edema, or tumors elevate ICP and risk uncal or tonsillar herniation.' }
      ]
    },

    UBERON_0002240: {
      summary: 'Cylindrical central nervous conduit within the vertebral canal serving both as the bidirectional highway between brain and periphery and as an autonomous center for segmental stretch and withdrawal reflexes.',
      location: 'Extends from the medulla oblongata at the foramen magnum to the conus medullaris at the adult L1–L2 intervertebral level (continuing as the cauda equina), giving off 31 pairs of spinal nerves (8C, 12T, 5L, 5S, 1Co).',
      metrics: [
        { label: 'Adult Length', value: '42–45 cm' },
        { label: 'Spinal Segments', value: '31 pairs (C8 T12 L5 S5 Co1)' },
        { label: 'Conus Termination', value: 'L1–L2 vertebral level (adult)' },
        { label: 'Enlargements', value: 'Cervical & lumbosacral' }
      ],
      functions: [
        'Ascending tracts: dorsal columns transmit fine touch and proprioception; spinothalamic tracts convey contralateral pain and temperature',
        'Descending tracts: lateral corticospinal tract delivers voluntary motor commands to anterior horn lower motor neurons',
        'Segmental gray matter directly integrates myotatic stretch reflexes, flexor withdrawal reflexes, and autonomic micturition/defecation circuits'
      ],
      physiology: 'Butterfly-shaped central gray matter (anterior motor horn, posterior sensory horn, and T1–L2 intermediolateral sympathetic horn) is surrounded by white matter funiculi. Adult lumbar puncture is performed at L3–L4 or L4–L5 to avoid injuring the conus medullaris.',
      bloodSupply: 'One anterior spinal artery (supplying the anterior two-thirds) and two posterior spinal arteries (posterior one-third), reinforced in the thoracolumbar cord by the great radicular artery of Adamkiewicz.',
      innervation: 'Emits motor fibers via ventral roots and receives somatic and visceral afferents via dorsal roots (housing dorsal root ganglia).',
      histology: 'Central canal flanked by H-shaped gray matter and enveloped by anterior, lateral, and posterior myelinated white matter columns.',
      pathologies: [
        { name: 'Brown-Séquard Syndrome (Hemisection)', desc: 'Ipsilateral spastic paralysis and loss of dorsal-column vibration/proprioception with contralateral loss of pain and temperature below the lesion.' },
        { name: 'Anterior Spinal Artery Syndrome', desc: 'Anterior two-thirds ischemia causing bilateral motor paralysis and spinothalamic pain/temperature loss while sparing dorsal-column sensation.' }
      ]
    },

    UBERON_0001021: {
      summary: 'Bundled myelinated and unmyelinated peripheral nerve fibers wrapped in three connective tissue sheaths that conduct high-speed bidirectional action potentials between the CNS and muscles, sensory receptors, and viscera.',
      location: 'Distributed throughout soft tissues, intermuscular planes, and osteofibrous tunnels across the body, encompassing 12 pairs of cranial nerves, 31 pairs of spinal nerves, and major plexuses (brachial, lumbosacral).',
      metrics: [
        { label: 'Aα Myelinated Velocity', value: '80–120 m/s' },
        { label: 'C Unmyelinated Velocity', value: '0.5–2.0 m/s' },
        { label: 'Connective Sheaths', value: 'Endoneurium / Perineurium / Epineurium' },
        { label: 'Axonal Regeneration', value: '≈ 1 mm / day' }
      ],
      functions: [
        'Somatic afferents rapidly relay touch, pressure, pain, temperature, and proprioception to the spinal cord and brainstem',
        'Somatic efferents release acetylcholine at neuromuscular junctions to trigger skeletal muscle contraction',
        'Autonomic fibers regulate vasomotor tone, sudomotor activity, and visceral smooth muscle and glandular function'
      ],
      physiology: 'Schwann cells insulate axons with myelin interrupted by voltage-gated Na⁺-channel-rich nodes of Ranvier, enabling rapid saltatory conduction. Unlike CNS tracts, peripheral axons can regenerate after Wallerian degeneration when endoneurial tubes remain intact.',
      bloodSupply: 'Segmental vasa nervorum arising from adjacent vessels form longitudinal anastomotic plexuses within the epineurium and perineurium.',
      innervation: 'The epineurium itself is innervated by fine nervi nervorum, whose traction or inflammation generates radicular or neuropathic pain.',
      histology: 'Endoneurium invests individual axon–Schwann units, perineurium encloses fascicles and forms the blood-nerve barrier, and dense epineurium binds fascicles into a nerve trunk.',
      pathologies: [
        { name: 'Diabetic Peripheral Neuropathy', desc: 'Length-dependent distal symmetric polyneuropathy presenting with stocking-glove numbness, paresthesias, and diminished vibration sense, predisposing to foot ulceration.' },
        { name: 'Guillain-Barré Syndrome (GBS)', desc: 'Post-infectious acute immune-mediated demyelinating polyradiculoneuropathy causing symmetric ascending flaccid paralysis, areflexia, and CSF albuminocytologic dissociation.' }
      ]
    },

    UBERON_0000970: {
      summary: 'Specialized optical and photoreceptive organ whose cornea and crystalline lens focus incident light onto the retina, converting visual scenes into neural impulses for central visual processing.',
      location: 'Paired within the bony orbits, moved by six extraocular muscles and protected anteriorly by the eyelids, conjunctiva, and lacrimal apparatus.',
      metrics: [
        { label: 'Axial Length', value: '≈ 24 mm' },
        { label: 'Total Refractive Power', value: '≈ +58–60 D (cornea ~2/3)' },
        { label: 'Normal Intraocular Pressure', value: '10–21 mmHg' },
        { label: 'Principal Cranial Nerves', value: 'CN II, III, IV, VI' }
      ],
      functions: [
        'Cornea and ciliary-muscle-accommodated lens focus near and distant objects sharply onto the fovea centralis',
        'Iris sphincter and dilator muscles dynamically regulate retinal illumination via the pupillary light reflex',
        'Ciliary body secretes aqueous humor drained via the trabecular meshwork to maintain globe shape and nourish avascular optical media'
      ],
      physiology: 'The globe comprises three tunics: fibrous (cornea and sclera), vascular uvea (iris, ciliary body, choroid), and neural (retina). The pupillary light reflex runs via CN II afferents and CN III parasympathetic efferents.',
      bloodSupply: 'Ophthalmic artery (first intracranial branch of the internal carotid) giving rise to the central retinal and ciliary arteries; venous drainage enters the cavernous sinus via ophthalmic veins.',
      innervation: 'Optic nerve (CN II) for vision; CN III, IV, and VI for extraocular motility; ophthalmic trigeminal division (CN V1) for exquisite corneal sensation.',
      histology: 'Transparent avascular cornea with orthogonal collagen lamellae, elastic lens capsule, and richly vascularized choroidal stroma.',
      pathologies: [
        { name: 'Glaucoma', desc: 'Optic neuropathy often associated with elevated intraocular pressure, producing optic disc cupping and progressive peripheral visual field loss (acute angle-closure presents with severe eye pain, halos, and corneal edema).' },
        { name: 'Cataract', desc: 'Progressive opacification of crystalline lens proteins causing painless blurring and glare; effectively treated by phacoemulsification with intraocular lens implantation.' }
      ]
    },

    UBERON_0000966: {
      summary: 'Neuroectodermal extension of the diencephalon lining the posterior globe, where rod and cone photoreceptors execute phototransduction and inner retinal circuits preprocess contrast before transmitting signals via the optic nerve.',
      location: 'Adheres to the inner surface of the posterior choroid; features the fovea centralis at the posterior pole (highest acuity) and the optic disc nasally (physiologic blind spot).',
      metrics: [
        { label: 'Rod Photoreceptors', value: '≈ 1.2 × 10⁸ (scotopic vision)' },
        { label: 'Cone Photoreceptors', value: '≈ 6 × 10⁶ (color & acuity)' },
        { label: 'Histologic Layers', value: '10 distinct neural layers' },
        { label: 'Ganglion Cell Axons', value: '≈ 1.2 × 10⁶ (optic nerve)' }
      ],
      functions: [
        'Cones (red, green, blue opsins) densely packed in the fovea mediate photopic color discrimination and fine spatial acuity',
        'Rods (rhodopsin) predominate peripherally, enabling high sensitivity in dim light and dark adaptation',
        'Horizontal and amacrine cells perform lateral inhibition, sharpening edge contrast prior to optic nerve transmission'
      ],
      physiology: 'Phototransduction operates via dark depolarization and light hyperpolarization: photon-induced isomerization of 11-cis-retinal activates transducin and PDE, hydrolyzing cGMP to close Na⁺ channels, hyperpolarizing photoreceptors and reducing glutamate release.',
      bloodSupply: 'Inner layers are supplied by the central retinal artery (an end artery); outer photoreceptors are nourished by diffusion from the choriocapillaris.',
      innervation: 'Retinal ganglion cell axons converge at the optic disc to form CN II, decussating nasally at the optic chiasm en route to the lateral geniculate nucleus.',
      histology: 'Ten stratified layers bounded externally by the retinal pigment epithelium (RPE), which phagocytoses shed outer segments, absorbs stray light, and forms the outer blood-retinal barrier.',
      pathologies: [
        { name: 'Central Retinal Artery Occlusion (CRAO)', desc: 'Ophthalmic emergency presenting as sudden, painless monocular vision loss with pale retinal edema and a classic macular cherry-red spot.' },
        { name: 'Retinal Detachment', desc: 'Separation of the neurosensory retina from the RPE, manifesting with photopsia (flashes), sudden floaters, and a curtain-like visual field defect.' }
      ]
    },

    UBERON_0000004: {
      summary: 'Portal of the respiratory tract and peripheral olfactory organ that filters, warms, and humidifies inspired air to body conditions while providing vocal resonance and chemical odor detection.',
      location: 'Midfacial projection comprising the external osteocartilaginous pyramid, paired nasal cavities (with superior, middle, and inferior turbinates), and four communicating pairs of paranasal sinuses.',
      metrics: [
        { label: 'Daily Air Conditioned', value: '≈ 10,000–15,000 L' },
        { label: 'Olfactory Mucosa Area', value: '≈ 2–5 cm² (bilateral roof)' },
        { label: 'Paranasal Sinuses', value: 'Frontal, maxillary, ethmoid, sphenoid' },
        { label: 'Nasal Cycle Rhythm', value: '2–6 hr alternating engorgement' }
      ],
      functions: [
        'Turbinates generate turbulent airflow to rapidly warm and saturate inspired air while trapping particulates in vibrissae and mucus',
        'Bipolar olfactory neurons in the superior nasal roof detect volatile odorants and project through the cribriform plate to the olfactory bulb (CN I)',
        'Paranasal sinuses lighten the craniofacial skeleton, drain mucus into the meatuses, and contribute to vocal resonance'
      ],
      physiology: 'Submucosal cavernous venous plexuses of the inferior turbinates undergo autonomically regulated alternating engorgement and decongestion (the physiologic nasal cycle).',
      bloodSupply: 'Internal carotid (anterior and posterior ethmoidal arteries) and external carotid (sphenopalatine, greater palatine, superior labial arteries) branches anastomose anteriorly at Kiesselbach plexus.',
      innervation: 'Olfactory nerve (CN I) mediates smell; trigeminal branches (CN V1/V2) supply mucosal general sensation and the sneeze reflex.',
      histology: 'Predominantly lined by pseudostratified ciliated columnar respiratory epithelium with goblet cells; the roof bears specialized non-ciliated olfactory epithelium.',
      pathologies: [
        { name: 'Allergic Rhinitis & Rhinosinusitis', desc: 'IgE-mediated mucosal edema causing sneezing, clear rhinorrhea, and congestion; ostial obstruction predisposes to secondary purulent sinusitis and facial pressure.' },
        { name: 'Epistaxis (Nosebleed)', desc: 'Over 90% originate anteriorly from Kiesselbach plexus and respond to direct nasal compression; posterior sphenopalatine bleeds occur more often in elderly hypertensive patients.' }
      ]
    },

    UBERON_0001706: {
      summary: 'Midline osteocartilaginous partition dividing the nasal cavity into right and left chambers, supporting the nasal dorsum and guiding symmetric laminar airflow.',
      location: 'Composed of the quadrangular septal cartilage anteriorly, perpendicular plate of the ethmoid posterosuperiorly, and vomer posteroinferiorly, tightly enveloped bilaterally by mucoperichondrium and mucoperiosteum.',
      metrics: [
        { label: 'Structural Components', value: 'Septal cartilage / Ethmoid / Vomer' },
        { label: 'Anterior Bleed Zone', value: 'Little area (Kiesselbach plexus)' },
        { label: 'Cartilage Nutrition', value: 'Bilateral mucoperichondrial diffusion' },
        { label: 'Common Variant', value: 'Nasal septal deviation' }
      ],
      functions: [
        'Provides structural cantilever support to the cartilaginous nasal bridge and balances bilateral nasal airflow resistance',
        'Rich anteroinferior vascular anastomosis assists in rapidly warming cold inspired air'
      ],
      physiology: 'Septal cartilage is avascular and depends entirely on diffusion from the closely adherent mucoperichondrium; an undrained traumatic septal hematoma causes ischemic chondronecrosis within days, leading to saddle-nose deformity.',
      bloodSupply: 'Kiesselbach plexus uniting terminal branches of the sphenopalatine, anterior ethmoidal, greater palatine, and superior labial arteries.',
      innervation: 'Anterior ethmoidal nerve (CN V1) and nasopalatine nerve (CN V2).',
      histology: 'Central hyaline cartilage and thin lamellar bone covered bilaterally by mucoperichondrium/mucoperiosteum and ciliated respiratory epithelium.',
      pathologies: [
        { name: 'Deviated Nasal Septum', desc: 'Developmental asymmetry or trauma causing persistent unilateral obstruction, impaired sinus drainage, or recurrent epistaxis; correctable by septoplasty.' },
        { name: 'Nasal Septal Perforation', desc: 'Complication of trauma, chronic vasoconstrictor or cocaine use, or granulomatosis with polyangiitis, often producing crusting and an audible whistle on inspiration.' }
      ]
    },

    UBERON_0001728: {
      summary: 'Superior-most, strictly respiratory chamber of the pharynx posterior to the choanae, featuring lateral Eustachian tube orifices for middle-ear pressure equalization and roof adenoid lymphoid tissue.',
      location: 'Extends from the sphenoid skull base to the free border of the soft palate (junction with oropharynx), opening anteriorly into the nasal cavities via the choanae.',
      metrics: [
        { label: 'Lateral Opening', value: 'Pharyngeal ostium of Eustachian tube' },
        { label: 'Key Recess', value: 'Pharyngeal recess (fossa of Rosenmüller)' },
        { label: 'Lymphoid Aggregate', value: 'Pharyngeal tonsil (adenoid)' },
        { label: 'Epithelial Lining', value: 'Pseudostratified ciliated columnar' }
      ],
      functions: [
        'Conducts air between the nasal cavities and oropharynx; sealed off by soft palate elevation during swallowing to prevent nasal regurgitation',
        'Equalizes middle-ear tympanic pressure via transient Eustachian tube opening during swallowing or yawning',
        'Houses the pharyngeal tonsil (adenoid), forming the superior arc of Waldeyer lymphoid ring in childhood'
      ],
      physiology: 'The pharyngeal recess (fossa of Rosenmüller) lies posterosuperior to the torus tubarius immediately beneath the foramen lacerum, serving as the classic site of origin for nasopharyngeal carcinoma.',
      bloodSupply: 'Ascending pharyngeal artery, maxillary artery branches, and ascending palatine artery.',
      innervation: 'Maxillary division of the trigeminal nerve (CN V2) and glossopharyngeal nerve (CN IX).',
      histology: 'Pseudostratified ciliated columnar respiratory epithelium overlying dense submucosal lymphoid follicles.',
      pathologies: [
        { name: 'Nasopharyngeal Carcinoma (NPC)', desc: 'Strongly EBV-associated malignancy arising in the fossa of Rosenmüller; often presents with blood-tinged postnasal secretions, unilateral serous otitis media, and painless cervical lymphadenopathy.' },
        { name: 'Pediatric Adenoid Hypertrophy', desc: 'Obstructs the choanae and Eustachian orifices, causing snoring, chronic mouth breathing, otitis media with effusion, and characteristic adenoid facies.' }
      ]
    },

    UBERON_0000167: {
      summary: 'Proximal gateway of the digestive tract combining mechanical mastication, salivary amylase digestion, gustation, speech articulation, and accessory respiration.',
      location: 'Bounded anteriorly by the lips, posteriorly by the oropharyngeal isthmus, superiorly by the hard and soft palates, and inferiorly by the tongue and floor-of-mouth musculature, housing the dentition and major salivary duct orifices.',
      metrics: [
        { label: 'Permanent Dentition', value: '32 teeth' },
        { label: 'Physiologic pH', value: '6.5–7.2' },
        { label: 'Mucosal Turnover', value: 'Rapid (7–14 days)' },
        { label: 'Primary Digestive Enzyme', value: 'Salivary α-amylase' }
      ],
      functions: [
        'Teeth shear and grind food while blending it with saliva into a lubricated bolus for swallowing',
        'Salivary α-amylase initiates starch hydrolysis while lysozyme and secretory IgA maintain oral antimicrobial defense',
        'Lips, teeth, palate, and tongue coordinate articulatory closure and resonance for intelligible speech'
      ],
      physiology: 'Rich sublingual vascularity allows sublingual drugs (such as nitroglycerin) to enter the superior vena cava directly, bypassing hepatic first-pass metabolism for rapid onset within 1–2 minutes.',
      bloodSupply: 'External carotid branches including the lingual, facial, and maxillary (descending palatine, alveolar) arteries.',
      innervation: 'Trigeminal V2/V3 for general sensation; facial (CN VII) and glossopharyngeal (CN IX) for taste and salivation; hypoglossal (CN XII) for tongue motility.',
      histology: 'Masticatory mucosa (gingiva, hard palate) is lined by keratinized/parakeratinized stratified squamous epithelium; lining mucosa (buccal, floor) is non-keratinized stratified squamous.',
      pathologies: [
        { name: 'Recurrent Aphthous Stomatitis', desc: 'Painful shallow round ulcers with erythematous halos that typically resolve in 1–2 weeks; any solitary ulcer persisting beyond 3 weeks warrants biopsy to exclude carcinoma.' },
        { name: 'Oral Squamous Cell Carcinoma', desc: 'Strongly linked to tobacco, alcohol, and betel-quid exposure, most commonly involving the lateral tongue border and floor of the mouth.' }
      ]
    },

    UBERON_0001723: {
      summary: 'Highly mobile, three-dimensionally interwoven muscular organ on the oral floor studded with taste-bud papillae, indispensable for gustation, bolus manipulation, swallowing initiation, and speech articulation.',
      location: 'Anchored to the hyoid bone and mandible, divided by the sulcus terminalis into the anterior two-thirds (body) and posterior one-third (base), comprising four paired intrinsic and four paired extrinsic muscles.',
      metrics: [
        { label: 'Taste Buds', value: '≈ 2,000–8,000' },
        { label: 'Primary Taste Modalities', value: 'Sweet, salty, sour, bitter, umami' },
        { label: 'Motor Innervation', value: 'Hypoglossal nerve (CN XII)' },
        { label: 'Sensory Boundary', value: 'Sulcus terminalis (ant 2/3 vs post 1/3)' }
      ],
      functions: [
        'Intrinsic muscles alter tongue shape while extrinsic muscles (notably genioglossus) reposition it for speech articulation and bolus propulsion',
        'Taste buds within fungiform, foliate, and circumvallate papillae transduce chemical tastants to the solitary nucleus and insular gustatory cortex',
        'Tonic genioglossus activity during sleep preserves upper airway patency against posterior collapse'
      ],
      physiology: 'Complex innervation reflects pharyngeal arch embryology: anterior two-thirds general sensation via lingual nerve (CN V3) and taste via chorda tympani (CN VII); posterior one-third general sensation and taste via CN IX; all muscles except palatoglossus (CN X) are innervated by CN XII.',
      bloodSupply: 'Paired lingual arteries (branches of the external carotid); deep lingual veins are visible on the ventral tongue surface.',
      innervation: 'Coordinated across five cranial nerves: CN V3, VII, IX, X, and XII.',
      histology: 'Orthogonally interwoven longitudinal, transverse, and vertical skeletal muscle bundles; dorsal mucosa bears filiform, fungiform, foliate, and circumvallate papillae.',
      pathologies: [
        { name: 'Hypoglossal Nerve Palsy', desc: 'Lower motor neuron injury causes ipsilateral tongue atrophy, fasciculations, and deviation of the protruded tongue toward the side of the lesion.' },
        { name: 'Obstructive Sleep Apnea (OSA)', desc: 'Sleep-related hypotonia of the tongue base and pharyngeal dilators causes recurrent upper airway collapse and intermittent hypoxia.' }
      ]
    },

    UBERON_0000341: {
      summary: 'Anatomic crossroads of the respiratory and digestive tracts housing the oropharynx, laryngopharynx, and vocal larynx, rapidly toggling between airway patency, phonation, and airway-protected swallowing.',
      location: 'Deep anterior neck extending from below the soft palate to the inferior border of the cricoid cartilage at C6, continuing anteriorly as the trachea and posteriorly as the esophagus.',
      metrics: [
        { label: 'Anatomic Subdivisions', value: 'Nasopharynx / Oropharynx / Laryngopharynx / Larynx' },
        { label: 'Phonatory Apparatus', value: 'True vocal folds (thyroid, cricoid, arytenoid)' },
        { label: 'Gag Reflex Arc', value: 'Afferent CN IX / Efferent CN X' },
        { label: 'Vocal Fold Motor Nerve', value: 'Recurrent laryngeal (except cricothyroid)' }
      ],
      functions: [
        'During swallowing, laryngeal elevation, epiglottic retroflexion, and glottic closure seal the airway against aspiration',
        'Expired airflow vibrates tension-modulated vocal folds to generate fundamental pitch shaped into speech by pharyngeal and oral resonators',
        'Sequential pharyngeal constrictor contraction propels the food bolus across the upper esophageal sphincter'
      ],
      physiology: 'All intrinsic laryngeal muscles are innervated by the recurrent laryngeal nerve except the cricothyroid (external branch of the superior laryngeal nerve); the internal branch of the superior laryngeal nerve mediates supraglottic sensation triggering the protective cough reflex.',
      bloodSupply: 'Superior and inferior laryngeal arteries (from superior and inferior thyroid arteries) and ascending pharyngeal artery.',
      innervation: 'Glossopharyngeal (CN IX) and vagus (CN X) nerves forming the pharyngeal plexus plus superior and recurrent laryngeal nerves.',
      histology: 'High-friction oropharynx, laryngopharynx, and free margins of the true vocal folds are lined by stratified squamous epithelium; remaining laryngeal surfaces bear ciliated respiratory epithelium.',
      pathologies: [
        { name: 'Acute Epiglottitis', desc: 'Life-threatening airway emergency presenting with severe odynophagia, drooling, muffled voice, and inspiratory stridor that can progress abruptly to complete obstruction.' },
        { name: 'Vocal Fold Paralysis', desc: 'Unilateral recurrent laryngeal nerve injury causes hoarseness and aspiration risk; bilateral injury fixes both folds near the midline, precipitating severe inspiratory dyspnea.' }
      ]
    },

    UBERON_0001044: {
      summary: 'Exocrine gland network comprising the paired parotid, submandibular, and sublingual glands plus hundreds of minor salivary glands, secreting 1.0–1.5 L of saliva daily for lubrication, digestion, and caries defense.',
      location: 'Distributed in the preauricular cheek, deep to the mandibular body, beneath the oral floor mucosa, and throughout the oral submucosa.',
      metrics: [
        { label: 'Daily Secretion Volume', value: '1.0–1.5 L / day' },
        { label: 'Resting Major Source', value: 'Submandibular gland (≈70%)' },
        { label: 'Stimulated Major Source', value: 'Parotid gland (≈50%)' },
        { label: 'Tonicity Profile', value: 'Hypotonic (rich in K⁺ & HCO₃⁻)' }
      ],
      functions: [
        'Lubricates food boluses for mastication, swallowing, and fluent speech while dissolving tastants for taste-bud activation',
        'Initiates starch hydrolysis via α-amylase and buffers bacterial acid via bicarbonate to prevent dental caries',
        'Delivers lysozyme, lactoferrin, and secretory IgA to maintain oral mucosal antimicrobial defense'
      ],
      physiology: 'Salivary secretion is purely under autonomic control: parasympathetic stimulation drives copious watery secretion, whereas sympathetic stimulation produces smaller volumes of protein-rich viscous saliva.',
      bloodSupply: 'Adjacent external carotid branches (superficial temporal, facial, and lingual arteries).',
      innervation: 'Parotid via CN IX (otic ganglion); submandibular and sublingual glands via CN VII (submandibular ganglion).',
      histology: 'Serous acini (purely serous in the parotid), mucous acini, and mixed acini draining through intercalated and striated ducts that actively reabsorb NaCl to yield hypotonic final saliva.',
      pathologies: [
        { name: 'Sjögren Syndrome', desc: 'Autoimmune lymphocytic infiltration of salivary and lacrimal glands causing severe xerostomia, keratoconjunctivitis sicca, and anti-SSA/SSB seropositivity.' },
        { name: 'Sialolithiasis', desc: 'Calculi obstructing salivary ducts produce painful mealtime glandular swelling, with over 80% arising in the submandibular gland due to its alkaline, mucin-rich secretion and uphill duct course.' }
      ]
    },

    UBERON_0001831: {
      summary: 'Largest of the three major salivary glands, purely serous and rich in α-amylase, uniquely traversed between its superficial and deep lobes by the main trunk and five motor branches of the facial nerve.',
      location: 'Occupies the parotid bed anteroinferior to the external auditory canal and posterior to the mandibular ramus; Stensen duct pierces the buccinator to open opposite the upper second molar.',
      metrics: [
        { label: 'Unilateral Mass', value: '15–30 g (largest)' },
        { label: 'Secretory Type', value: 'Purely serous (amylase-rich)' },
        { label: 'Duct Orifice', value: 'Buccal mucosa at upper 2nd molar' },
        { label: 'Traversing Nerve', value: 'Facial nerve (CN VII) divisions' }
      ],
      functions: [
        'Produces copious amylase-rich watery serous saliva in response to gustatory and masticatory stimulation',
        'Flushes oral food debris and buffers postprandial acid load'
      ],
      physiology: 'Although the facial nerve branches within the parotid parenchyma, it does not innervate the gland; secretomotor parasympathetic fibers arise from CN IX via the lesser petrosal nerve, synapse in the otic ganglion, and travel along the auriculotemporal nerve.',
      bloodSupply: 'Terminal external carotid artery (traversing the deep parenchyma) and superficial temporal artery branches.',
      innervation: 'Parasympathetic secretomotor supply from CN IX; the tight parotid fascia is innervated by the great auricular nerve, making acute parotitis exquisitely painful.',
      histology: 'Purely serous acini interspersed with increasing stromal adipocytes and intraparotid lymph nodes with age.',
      pathologies: [
        { name: 'Mumps (Epidemic Parotitis)', desc: 'Paramyxovirus infection causing unilateral or bilateral tender swelling centered over the angle of the mandible; postpubertal males carry risk of orchitis.' },
        { name: 'Pleomorphic Adenoma', desc: 'Most common parotid neoplasm (~80% of parotid masses are benign), presenting as a slow-growing painless mass; concurrent facial nerve palsy strongly suggests malignancy.' }
      ]
    },

    UBERON_0001736: {
      summary: 'Mixed seromucous major salivary gland in the submandibular triangle responsible for roughly 70% of basal unstimulated saliva, serving as the primary maintainer of continuous oral moisture.',
      location: 'Wraps around the posterior border of the mylohyoid muscle into superficial and deep lobes; Wharton duct courses anterosuperiorly along the oral floor to open at the sublingual caruncle.',
      metrics: [
        { label: 'Unilateral Mass', value: '7–15 g' },
        { label: 'Basal Saliva Share', value: '≈ 65–70%' },
        { label: 'Duct Orifice', value: 'Sublingual caruncle (Wharton duct)' },
        { label: 'Share of Sialoliths', value: '≈ 80–85% of all salivary stones' }
      ],
      functions: [
        'Continuously secretes mucin- and enzyme-containing mixed saliva to protect oral mucosa and enamel between meals',
        'Rapidly augments salivary flow alongside the parotid gland during feeding'
      ],
      physiology: 'Because submandibular saliva is more alkaline with higher calcium and mucin content—and Wharton duct is long and ascends against gravity—it is uniquely prone to calculus precipitation.',
      bloodSupply: 'Facial artery (grooving the deep surface of the gland) and sublingual artery branches.',
      innervation: 'Facial nerve (CN VII) parasympathetic fibers via the chorda tympani and lingual nerve synapsing in the submandibular ganglion.',
      histology: 'Mixed tubuloacinar gland with predominantly serous acini and mucous acini capped by serous demilunes.',
      pathologies: [
        { name: 'Submandibular Sialolithiasis & Sialadenitis', desc: 'Ductal stone obstruction producing classic mealtime colicky swelling and secondary bacterial infection, often palpable on bimanual floor-of-mouth exam.' }
      ]
    },

    // ==================== IMMUNE & HEMATOPOIETIC ====================
    UBERON_0002106: {
      summary: 'Largest peripheral lymphoid organ and blood-filtering hub; its red pulp culls senescent erythrocytes and sequesters platelets, while its white pulp mounts rapid adaptive immune responses against blood-borne pathogens.',
      location: 'Situated in the left upper quadrant (left hypochondrium) deep to ribs 9–11, adjacent to the gastric fundus and pancreatic tail; normally non-palpable beneath the left costal margin.',
      metrics: [
        { label: 'Adult Mass / Length', value: '150–200 g / 10–12 cm' },
        { label: 'Red / White Pulp', value: 'Blood filtration / Immune defense' },
        { label: 'Platelet Reservoir', value: '≈ 30% of total body platelets' },
        { label: 'Splenic Blood Flow', value: '≈ 250–300 mL/min' }
      ],
      functions: [
        'Red pulp macrophages test erythrocyte deformability, clearing senescent red cells, recycling iron, and pitting intracellular inclusions (Howell-Jolly bodies)',
        'White pulp (T-cell PALS and B-cell follicles) clears encapsulated bacteria and synthesizes opsonizing antibodies',
        'Sequesters roughly one-third of circulating platelets and monocytes for mobilization during acute hemorrhage or injury'
      ],
      physiology: 'Open red-pulp microcirculation forces erythrocytes to squeeze through narrow interendothelial slits of splenic sinusoids; rigid senescent, spherocytic, or sickled red cells are trapped and phagocytosed.',
      bloodSupply: 'Tortuous splenic artery (largest branch of the celiac trunk); the splenic vein joins the superior mesenteric vein to form the portal vein.',
      innervation: 'Sympathetic vasomotor fibers from the celiac plexus.',
      histology: 'Thin fibroelastic capsule with trabeculae enclosing distinct white pulp (periarteriolar lymphoid sheath, follicles, marginal zone) and sinusoid-rich red pulp.',
      pathologies: [
        { name: 'Traumatic Splenic Rupture', desc: 'Most frequently injured solid organ in blunt abdominal trauma, causing hemorrhagic shock and left shoulder referred pain (Kehr sign); unstable patients require emergent splenectomy or embolization.' },
        { name: 'Overwhelming Post-Splenectomy Infection (OPSI)', desc: 'Asplenic patients exhibit peripheral Howell-Jolly bodies and face fulminant sepsis from encapsulated organisms, requiring vaccination against S. pneumoniae, N. meningitidis, and H. influenzae.' }
      ]
    },

    UBERON_0000029: {
      summary: 'Bean-shaped secondary lymphoid organs arrayed along lymphatic vessels that filter interstitial lymph and serve as antigen-presentation hubs activating T- and B-cell adaptive immunity.',
      location: 'Approximately 400–600 nodes distributed across key drainage basins including cervical, axillary, mediastinal, hilar, mesenteric, retroperitoneal, and inguinal chains.',
      metrics: [
        { label: 'Total Body Count', value: '≈ 450–600 nodes' },
        { label: 'Normal Short Axis', value: '< 1.0 cm (soft, mobile)' },
        { label: 'Immunologic Zones', value: 'Cortex (B) / Paracortex (T) / Medulla' },
        { label: 'Specialized Venules', value: 'High endothelial venules (HEVs)' }
      ],
      functions: [
        'Filters afferent tissue lymph to trap microbes, particulate debris, and malignant cells',
        'Dendritic cells present peripherally captured antigens to naive paracortical T cells and follicular B cells',
        'Germinal centers drive somatic hypermutation, affinity maturation, class switching, and long-lived plasma and memory cell generation'
      ],
      physiology: 'Naive circulating lymphocytes continuously extravasate across high endothelial venules (HEVs) to survey nodal antigens; if no cognate antigen is encountered, they exit via efferent lymphatics and the thoracic duct back into blood.',
      bloodSupply: 'Hilar arterioles branch into cortical capillary beds and specialized paracortical high endothelial venules.',
      innervation: 'Sympathetic noradrenergic fibers innervate the capsule and paracortex, modulating neuro-immune trafficking.',
      histology: 'Collagenous capsule over a subcapsular sinus, outer cortex with B-cell follicles (germinal centers), T-cell-rich paracortex, and plasma-cell-rich medullary cords and sinuses.',
      pathologies: [
        { name: 'Metastatic Lymphadenopathy', desc: 'Typically painless, firm-to-hard, fixed or matted nodes (e.g., a left supraclavicular Virchow node strongly suggests gastrointestinal or thoracic malignancy).' },
        { name: 'Lymphoma (Hodgkin / Non-Hodgkin)', desc: 'Progressive painless lymphadenopathy often accompanied by B symptoms (fever, night sweats, weight loss), requiring excisional biopsy for architectural diagnosis.' }
      ]
    },

    UBERON_0002372: {
      summary: 'Mucosa-associated lymphoid aggregates encircling the nasopharyngeal and oropharyngeal portals (Waldeyer ring) that sample inhaled and ingested antigens directly to build early mucosal immunity.',
      location: 'Palatine tonsils sit in the lateral oropharyngeal tonsillar fossae between the palatoglossal and palatopharyngeal arches, complemented by the pharyngeal tonsil (adenoid) and lingual tonsils.',
      metrics: [
        { label: 'Anatomic Ring', value: 'Waldeyer lymphoid ring' },
        { label: 'Peak Development', value: 'Ages 4–10 (involutes post-puberty)' },
        { label: 'Surface Architecture', value: '10–20 deep branching crypts' },
        { label: 'Principal Antibody', value: 'Secretory IgA / IgG' }
      ],
      functions: [
        'Deep epithelial crypts expand antigen-sampling surface area to rapidly prime humoral and cellular mucosal immunity',
        'Generates antigen-specific B-cell clones serving as a first-line aerodigestive immune sentinel'
      ],
      physiology: 'Unlike lymph nodes, tonsils lack afferent lymphatics and instead sample lumenal pathogens directly across specialized crypt microfold epithelium, explaining physiologic hypertrophy during childhood respiratory exposures.',
      bloodSupply: 'Five-vessel supply from the tonsillar branch of the facial artery, ascending pharyngeal, dorsal lingual, and descending palatine arteries.',
      innervation: 'Glossopharyngeal nerve (CN IX) and palatine branches of CN V2 (explaining referred otalgia in tonsillitis via CN IX tympanic branch).',
      histology: 'Stratified squamous surface epithelium invaginating into crypts over dense B-cell lymphoid follicles with active germinal centers.',
      pathologies: [
        { name: 'Acute Suppurative Tonsillitis', desc: 'Fever, severe sore throat, tonsillar exudates, and tender anterior cervical nodes; Group A β-hemolytic Streptococcus requires antibiotic therapy to prevent rheumatic fever.' },
        { name: 'Peritonsillar Abscess (Quinsy)', desc: 'Unilateral severe throat pain, trismus, muffled voice, and contralateral uvular deviation requiring needle aspiration or incision and drainage.' }
      ]
    },

    UBERON_0002371: {
      summary: 'Highly active hematopoietic organ housed within cancellous bone trabeculae and medullary cavities, where hematopoietic stem cells generate hundreds of billions of blood cells daily and support B-cell maturation.',
      location: 'Adult hematopoietic red marrow concentrates in the axial skeleton (sternum, ribs, vertebrae, ilia, cranium) and proximal femora/humeri; long-bone diaphyses convert with age to fatty yellow marrow.',
      metrics: [
        { label: 'Share of Body Mass', value: '≈ 4–5% (2.5–3 kg)' },
        { label: 'Daily Cell Output', value: '≈ 2–5 × 10¹¹ blood cells' },
        { label: 'Myeloid:Erythroid Ratio', value: '2:1 – 4:1 (normal)' },
        { label: 'Preferred Biopsy Site', value: 'Posterior superior iliac spine' }
      ],
      functions: [
        'Hematopoietic stem cells (HSCs) self-renew and differentiate along myeloid (erythroid, granulocytic, monocytic, megakaryocytic) and lymphoid lineages',
        'Supports B-lymphocyte receptor rearrangement, negative selection, and long-term survival of antibody-secreting plasma cells',
        'Yellow marrow can reconvert to active red marrow during severe anemia or hemorrhage for compensatory hematopoiesis'
      ],
      physiology: 'Endosteal and perivascular marrow niches regulate HSC quiescence, proliferation, and sinusoidal egress through CXCL12, SCF, EPO, TPO, and G-CSF signaling.',
      bloodSupply: 'Nutrient arteries ramify into wide, fenestrated, thin-walled venous sinusoids through which mature blood cells migrate into circulation.',
      innervation: 'Sympathetic nerve fibers accompany marrow vessels and entrain circadian mobilization of hematopoietic stem cells.',
      histology: 'Reticular connective tissue stroma supporting erythroblastic islands, megakaryocytes, granulocytic precursors, and adipocytes; normal adult cellularity approximates (100 − age)%.',
      pathologies: [
        { name: 'Acute Leukemia (AML / ALL)', desc: 'Clonal arrest and malignant proliferation of hematopoietic blasts replacing normal marrow, presenting with anemia, febrile infection, and thrombocytopenic bleeding.' },
        { name: 'Multiple Myeloma', desc: 'Clonal bone marrow plasma cell neoplasm manifesting with CRAB features (hypercalcemia, renal injury, anemia, lytic bone lesions).' }
      ]
    },

    CL_0000738: {
      summary: 'Nucleated immune effector cells of the blood and lymphatic systems—comprising neutrophils, lymphocytes (T, B, NK), monocytes, eosinophils, and basophils—executing innate and adaptive host defense.',
      location: 'Originate from bone marrow hematopoietic stem cells, patrol the systemic vasculature, and extravasate into infected or inflamed tissues.',
      metrics: [
        { label: 'Normal Total Count', value: '4.0–10.0 × 10⁹ / L' },
        { label: 'Neutrophils', value: '50–70% (bacterial first line)' },
        { label: 'Lymphocytes', value: '20–40% (adaptive immunity)' },
        { label: 'Monocytes', value: '3–8% (phagocytosis & APC)' }
      ],
      functions: [
        'Granulocytes and monocytes rapidly chemotax to sites of infection to phagocytose pathogens and release inflammatory mediators',
        'T and B lymphocytes mediate antigen-specific cytotoxicity, neutralizing antibody production, and durable immunologic memory',
        'NK cells eliminate virus-infected and malignant cells without prior antigen sensitization'
      ],
      physiology: 'Following chemokine gradients, circulating leukocytes execute a three-step adhesion cascade—selectin-mediated rolling, integrin-mediated firm adhesion, and transendothelial diapedesis—to enter injured tissue.',
      bloodSupply: 'Distributed continuously via the systemic cardiovascular network and trafficking through high endothelial venules.',
      innervation: 'Express adrenergic and cholinergic receptors, responding to neuroendocrine stress signals (cortisol, catecholamines) that demarginate and redistribute leukocytes.',
      histology: 'Classified morphologically into polymorphonuclear granulocytes and mononuclear agranulocytes (lymphocytes and monocytes) by nuclear lobulation and cytoplasmic granules.',
      pathologies: [
        { name: 'Febrile Neutropenia', desc: 'Absolute neutrophil count <0.5 × 10⁹/L (often post-chemotherapy) with fever; a medical emergency carrying high risk of rapidly fatal sepsis.' },
        { name: 'Leukemoid Reaction vs. Leukemia', desc: 'Severe infection or stress can drive marked reactive leukocytosis with left shift, requiring morphologic and clonality evaluation to distinguish from hematologic malignancy.' }
      ]
    },

    UBERON_0000178: {
      summary: 'Specialized fluid connective tissue circulating within the heart and vasculature, composed of ~55% plasma and ~45% formed elements (erythrocytes, leukocytes, platelets) sustaining oxygen transport, nutrition, hemostasis, and homeostasis.',
      location: 'Confined within the closed systemic and pulmonary vascular beds, accounting for roughly 7–8% of adult body weight.',
      metrics: [
        { label: 'Adult Total Volume', value: '≈ 4.5–5.5 L (70 mL/kg)' },
        { label: 'Plasma / Hematocrit', value: '≈ 55% / 45%' },
        { label: 'Arterial pH', value: '7.35–7.45' },
        { label: 'Erythrocyte Lifespan', value: '≈ 120 days' }
      ],
      functions: [
        'Erythrocyte hemoglobin binds and delivers O₂ to tissues while transporting CO₂ primarily as plasma bicarbonate',
        'Plasma distributes glucose, lipoproteins, hormones, and metabolic wastes while albumin maintains oncotic pressure',
        'Platelets and the coagulation cascade rapidly seal vascular breaches, followed by fibrinolysis to restore patency'
      ],
      physiology: 'At rest, the entire blood volume completes one systemic circuit approximately every 60 seconds; plasma osmolality is tightly regulated at 280–295 mOsm/kg to safeguard erythrocyte and neuronal cell volume.',
      bloodSupply: 'Rhythmically propelled by cardiac pumping through arterial, capillary, and venous beds to perfuse every organ.',
      innervation: 'Non-innervated fluid tissue whose regional distribution and composition are tightly regulated by autonomic and endocrine mechanisms.',
      histology: 'Anucleate biconcave discoid erythrocytes, diverse nucleated leukocytes, and megakaryocyte-derived platelets suspended in straw-colored plasma.',
      pathologies: [
        { name: 'Anemia Syndromes', desc: 'Categorized by mean corpuscular volume (MCV) into microcytic (iron deficiency, thalassemia), normocytic (hemorrhage, chronic disease), and macrocytic (vitamin B12 or folate deficiency).' },
        { name: 'Disseminated Intravascular Coagulation (DIC)', desc: 'Widespread microvascular thrombosis depleting platelets and clotting factors, culminating in simultaneous severe hemorrhage and multiorgan ischemia.' }
      ]
    },

    UBERON_0001981: {
      summary: 'Closed tubular network of arteries, arterioles, capillaries, and veins totaling roughly 100,000 km that dynamically regulates regional perfusion, blood pressure, and transcapillary exchange.',
      location: 'Pervades every organ and tissue of the body except the cornea, crystalline lens, epidermis, and hyaline cartilage.',
      metrics: [
        { label: 'Total Vascular Length', value: '≈ 100,000 km' },
        { label: 'Venous Blood Share', value: '≈ 60–65% (capacitance)' },
        { label: 'Primary Resistance Site', value: 'Arterioles (BP control)' },
        { label: 'Exchange Interface', value: 'Capillaries (single endothelium)' }
      ],
      functions: [
        'Elastic arteries dampen pulsatile systolic pressure while muscular arterioles govern systemic vascular resistance and organ perfusion',
        'Capillary beds exchange water, oxygen, and solutes according to Starling hydrostatic and oncotic pressure gradients',
        'Veins utilize one-way valves and the skeletal muscle pump to return blood under low pressure to the right atrium'
      ],
      physiology: 'Vascular endothelium acts as the body’s largest paracrine organ, constitutively releasing nitric oxide (NO) and prostacyclin to promote vasodilation and maintain an antithrombotic luminal surface.',
      bloodSupply: 'Outer media and adventitia of large vessels are nourished by vasa vasorum; capillaries exchange nutrients directly.',
      innervation: 'Sympathetic vasoconstrictor fibers (α1-adrenergic) extensively innervate arteriolar and venous smooth muscle.',
      histology: 'All vessels except capillaries share three concentric tunics: tunica intima (endothelium), tunica media (smooth muscle and elastin), and tunica adventitia (connective tissue).',
      pathologies: [
        { name: 'Deep Vein Thrombosis (DVT)', desc: 'Driven by Virchow triad (stasis, hypercoagulability, endothelial injury), causing unilateral leg swelling and tenderness with risk of fatal pulmonary embolism.' },
        { name: 'Systemic Vasculitis', desc: 'Immune-mediated vessel wall inflammation stratified by caliber into large-vessel (giant cell arteritis), medium-vessel (polyarteritis nodosa), and small-vessel (ANCA-associated) syndromes.' }
      ]
    },

    UBERON_0001637: {
      summary: 'Thick-walled elastic and muscular conduits conveying oxygenated blood under high pressure from the heart to systemic capillary beds, where subtle arteriolar caliber shifts govern arterial blood pressure.',
      location: 'Typically course deep within protected osteomuscular neurovascular bundles, surfacing at palpable clinical pulse points (radial, carotid, femoral, dorsalis pedis).',
      metrics: [
        { label: 'Normal Systemic BP', value: '< 120 / 80 mmHg' },
        { label: 'Structural Classes', value: 'Elastic / Muscular / Arterioles' },
        { label: 'Key Vasodilator', value: 'Endothelial nitric oxide (NO)' },
        { label: 'Resistance Law', value: 'R ∝ 1 / r⁴ (Poiseuille)' }
      ],
      functions: [
        'Withstands high-pressure left ventricular ejection and distributes cardiac output to metabolically active organs',
        'Arteriolar myogenic tone and sympathetic input stabilize mean arterial pressure',
        'Exhibits rapid reactive hyperemia in response to local tissue hypoxia or metabolite accumulation'
      ],
      physiology: 'By Poiseuille law, a 20% reduction in arteriolar radius more than doubles local vascular resistance, allowing the circulation to increase exercising skeletal muscle perfusion more than tenfold within seconds.',
      bloodSupply: 'Inner layers receive oxygen directly from luminal blood; outer layers of large arteries are perfused by vasa vasorum.',
      innervation: 'Sympathetic noradrenergic fibers maintain basal vasoconstrictor tone.',
      histology: 'Prominent smooth muscle tunica media flanked by distinct internal and external elastic laminae, preserving a patent circular lumen.',
      pathologies: [
        { name: 'Peripheral Artery Disease (PAD)', desc: 'Lower-extremity atherosclerosis causing intermittent claudication (exertional calf pain relieved by rest), diminished pedal pulses, and ankle-brachial index (ABI) <0.9.' },
        { name: 'Essential Hypertension', desc: 'Chronic elevation of peripheral arteriolar resistance and vascular remodeling driving progressive target-organ damage to heart, brain, kidneys, and retina.' }
      ]
    },

    CL_0000084: {
      summary: 'Thymus-matured adaptive lymphocytes executing cell-mediated immunity; their T-cell receptors (TCRs) recognize MHC-presented peptide antigens to orchestrate immune responses and directly kill infected or malignant cells.',
      location: 'After thymic selection, populate lymph node paracortices and splenic periarteriolar lymphoid sheaths while continuously recirculating through blood and peripheral tissues.',
      metrics: [
        { label: 'Share of Blood Lymphocytes', value: '60–80%' },
        { label: 'Core Surface Markers', value: 'CD3⁺ (CD4⁺ / CD8⁺)' },
        { label: 'Normal CD4:CD8 Ratio', value: '1.5–2.0' },
        { label: 'Antigen Restriction', value: 'MHC-I / MHC-II restricted' }
      ],
      functions: [
        'CD4⁺ helper T cells (Th1, Th2, Th17, Tfh) secrete cytokines to activate macrophages, drive B-cell class switching, and license CD8⁺ T cells',
        'CD8⁺ cytotoxic T cells recognize MHC-I-presented viral or tumor peptides and induce target apoptosis via perforin and granzymes',
        'Regulatory T cells (Treg, FOXP3⁺) suppress excessive immune activation and enforce peripheral self-tolerance'
      ],
      physiology: 'Full T-cell activation requires two signals: TCR recognition of peptide–MHC (signal 1) and CD28–B7 costimulation (signal 2). Inhibitory checkpoints PD-1 and CTLA-4 restrain overactivation and are major targets of cancer immunotherapy.',
      bloodSupply: 'Continuously traffic through blood and lymphatics across secondary lymphoid organs.',
      innervation: 'Express neurotransmitter receptors modulating trafficking during autonomic stress.',
      histology: 'Small round lymphocytes with dense basophilic nuclei and scant sky-blue cytoplasmic rims, distinguished by CD3 immunophenotyping.',
      pathologies: [
        { name: 'HIV Infection & AIDS', desc: 'Progressive viral depletion of CD4⁺ T cells (<200/μL) leading to opportunistic infections (e.g., Pneumocystis pneumonia) and Kaposi sarcoma.' },
        { name: 'Autoimmunity & Graft Rejection', desc: 'Self-reactive T cells escaping tolerance or alloreactive CD4⁺/CD8⁺ T cells mediating cellular rejection of transplanted organs.' }
      ]
    },

    CL_0000236: {
      summary: 'Bone-marrow-matured lymphocytes mediating humoral immunity; they recognize native antigens directly via surface immunoglobulin receptors, differentiate into antibody-secreting plasma cells, and establish durable immune memory.',
      location: 'Reside primarily within lymph node cortical follicles, splenic white pulp follicles, and mucosa-associated lymphoid tissues following bone marrow maturation.',
      metrics: [
        { label: 'Share of Blood Lymphocytes', value: '10–20%' },
        { label: 'Core Surface Markers', value: 'CD19⁺ / CD20⁺ / BCR' },
        { label: 'Immunoglobulin Classes', value: 'IgG, IgA, IgM, IgE, IgD' },
        { label: 'Terminal Effector', value: 'Plasma cell (thousands Ab/sec)' }
      ],
      functions: [
        'Differentiate into plasma cells secreting specific antibodies for toxin/viral neutralization, opsonization, and classical complement activation',
        'Serve as high-efficiency professional antigen-presenting cells (MHC-II) to cognate CD4⁺ T cells',
        'Undergo somatic hypermutation and affinity maturation in germinal centers to yield long-lived memory B cells underpinning vaccine efficacy'
      ],
      physiology: 'Primary responses initially secrete pentameric IgM, then class-switch to high-affinity IgG or mucosal IgA under Tfh CD40L–CD40 signaling; re-exposure triggers rapid memory B-cell expansion.',
      bloodSupply: 'Recirculate between blood, lymph, and secondary lymphoid follicles.',
      innervation: 'Regulated by local stromal and lymphoid cytokine niches (BAFF, IL-4, IL-21).',
      histology: 'Resting cells resemble T cells morphologically; terminal plasma cells display eccentric clock-face chromatin nuclei and abundant rough endoplasmic reticulum.',
      pathologies: [
        { name: 'B-Cell Lymphomas & CLL', desc: 'Most common adult lymphoid neoplasms (e.g., DLBCL, chronic lymphocytic leukemia), characterized by light-chain-restricted clonal B-cell proliferation.' },
        { name: 'Autoantibody-Mediated Disease', desc: 'Pathogenic B-cell clones driving systemic lupus erythematosus (anti-dsDNA), myasthenia gravis (anti-AChR), and rheumatoid arthritis.' }
      ]
    },

    CL_0000623: {
      summary: 'Innate cytotoxic lymphocytes capable of lysing virus-infected and tumor cells within hours without prior sensitization, detecting MHC-I downregulation ("missing-self") to close T-cell immune evasion gaps.',
      location: 'Circulate in peripheral blood and enrich within the liver, spleen, lungs, and pregnant uterine decidua.',
      metrics: [
        { label: 'Share of Blood Lymphocytes', value: '5–15%' },
        { label: 'Classic Immunophenotype', value: 'CD3⁻ CD56⁺ CD16⁺' },
        { label: 'Cytolytic Mechanisms', value: 'Perforin / Granzymes / ADCC' },
        { label: 'Key Cytokines', value: 'IFN-γ / TNF-α' }
      ],
      functions: [
        'Eliminates virus-infected and malignant cells that downregulate MHC-I to evade CD8⁺ T-cell surveillance (missing-self recognition)',
        'Binds Fc domains of antibody-coated targets via CD16 to execute antibody-dependent cellular cytotoxicity (ADCC)',
        'Secretes early IFN-γ to activate macrophages and polarize Th1 adaptive immunity'
      ],
      physiology: 'NK cells integrate activating receptors (e.g., NKG2D sensing cellular stress ligands) against inhibitory killer-cell immunoglobulin-like receptors (KIRs recognizing self MHC-I); intact self MHC-I delivers a dominant inhibitory signal sparing healthy cells.',
      bloodSupply: 'Rapidly recruited via systemic circulation to sites of viral infection and tumor microenvironments.',
      innervation: 'Potently activated by IL-2, IL-12, IL-15, and type I interferons.',
      histology: 'Large granular lymphocytes (LGLs) featuring generous pale cytoplasm studded with prominent azurophilic cytotoxic granules.',
      pathologies: [
        { name: 'Primary NK-Cell Deficiency', desc: 'Predisposes adolescents and young adults to recurrent severe herpesvirus (HSV, VZV, CMV, EBV) and human papillomavirus infections.' },
        { name: 'Extranodal NK/T-Cell Lymphoma', desc: 'EBV-driven aggressive lymphoma classically involving the midline nasal cavity with angiocentric necrosis.' }
      ]
    },

    CL_0000576: {
      summary: 'Largest circulating innate leukocytes, which migrate from blood into tissues to differentiate into macrophages and dendritic cells uniting phagocytosis, antigen presentation, inflammatory signaling, and tissue remodeling.',
      location: 'Generated from bone marrow myeloid precursors, circulate for 1–3 days before entering parenchymal organs, and maintain a large mobilizable reservoir in the splenic red pulp.',
      metrics: [
        { label: 'Share of Blood WBCs', value: '3–8% (0.2–0.8 × 10⁹/L)' },
        { label: 'Cell Diameter', value: '15–20 μm (largest WBC)' },
        { label: 'Classic Markers', value: 'CD14⁺ / CD16' },
        { label: 'Tissue Differentiation', value: 'Macrophages & dendritic cells' }
      ],
      functions: [
        'Avidly phagocytoses intracellular bacteria, fungi, senescent cells, and necrotic tissue debris',
        'Bridges innate and adaptive immunity as professional MHC-II antigen-presenting cells',
        'Polarizes according to microenvironmental cues into pro-inflammatory microbicidal (M1) or anti-inflammatory repair (M2) macrophages'
      ],
      physiology: 'Monocytes traffic rapidly to injured tissues along CCL2–CCR2 chemokine gradients; within atherosclerotic intima, monocyte-derived macrophages engulf oxidized LDL to become lipid-laden foam cells driving plaque progression.',
      bloodSupply: 'Circulate systemically and diapedese across inflamed endothelium via integrin adhesion.',
      innervation: 'Differentiation fate is governed by local CSF-1, CCL2, and cytokine microenvironments.',
      histology: 'Kidney-bean- or horseshoe-shaped nucleus with lacy chromatin and abundant gray-blue cytoplasm often containing fine vacuoles.',
      pathologies: [
        { name: 'Atherosclerotic Foam Cell Formation', desc: 'Intimal monocyte recruitment and oxidized-LDL uptake perpetuate chronic plaque inflammation and necrotic core expansion.' },
        { name: 'Granulomatous Inflammation (e.g., Tuberculosis)', desc: 'Activated macrophages transform into epithelioid histiocytes and Langhans multinucleated giant cells walling off persistent intracellular pathogens.' }
      ]
    },

    CL_0000233: {
      summary: 'Anucleate biconvex cytoplasmic fragments shed from bone marrow megakaryocytes that initiate primary hemostasis within seconds of endothelial injury and provide the phospholipid scaffold for secondary coagulation.',
      location: 'Circulate in peripheral blood with ~30% reversibly pooled in the spleen; senescent platelets are cleared predominantly by the spleen and liver.',
      metrics: [
        { label: 'Normal Count', value: '150–400 × 10⁹ / L' },
        { label: 'Diameter', value: '2–4 μm (anucleate)' },
        { label: 'Circulating Lifespan', value: '7–10 days' },
        { label: 'Primary Regulator', value: 'Thrombopoietin (TPO)' }
      ],
      functions: [
        'Adheres to exposed subendothelial collagen via GPIb–vWF, undergoes shape change, and degranulates ADP and thromboxane A2 (TXA2)',
        'Activates GPIIb/IIIa receptors to cross-link via fibrinogen, forming the primary hemostatic plug',
        'Exposes phosphatidylserine to accelerate coagulation factor complexes and releases PDGF to stimulate vascular repair'
      ],
      physiology: 'Aspirin irreversibly acetylates platelet COX-1 to block TXA2 synthesis, whereas P2Y12 inhibitors (clopidogrel, ticagrelor) block ADP activation; because anucleate platelets cannot synthesize new enzyme, aspirin’s effect persists for their full 7–10-day lifespan.',
      bloodSupply: 'Marginated near the vessel wall by laminar erythrocyte flow for immediate surveillance of endothelial breaches.',
      innervation: 'Non-innervated cellular fragments armed with dense receptors for thrombin, ADP, epinephrine, and collagen.',
      histology: 'Small pale-purple anucleate bodies containing α-granules (vWF, fibrinogen, PDGF) and dense granules (ADP, Ca²⁺, serotonin).',
      pathologies: [
        { name: 'Immune Thrombocytopenia (ITP)', desc: 'Autoantibody-mediated splenic platelet destruction and impaired production causing mucocutaneous petechiae and ecchymoses with normal PT/APTT.' },
        { name: 'Thrombotic Thrombocytopenic Purpura (TTP)', desc: 'ADAMTS13 deficiency permits ultra-large vWF multimers to trigger widespread microvascular platelet thrombi, causing hemolytic anemia, severe thrombocytopenia, and neurologic/renal injury requiring urgent plasma exchange.' }
      ]
    },

    // ==================== MUSCULOSKELETAL & INTEGUMENTARY ====================
    UBERON_0001134: {
      summary: 'Voluntary striated muscle anchored to the skeleton comprising ~40% of adult body mass; beyond powering locomotion and posture, it is the body’s largest insulin-stimulated glucose sink, thermogenic source, and amino acid reservoir.',
      location: 'Distributed across the trunk and extremities, spanning joints via tendons in coordinated agonist–antagonist pairs.',
      metrics: [
        { label: 'Share of Body Mass', value: '≈ 38–45% (adult male)' },
        { label: 'Contractile Unit', value: 'Sarcomere (≈ 2.2 μm)' },
        { label: 'Fiber Types', value: 'Type I slow oxidative / Type II fast glycolytic' },
        { label: 'Postprandial Glucose Uptake', value: '≈ 75–80% insulin-mediated' }
      ],
      functions: [
        'Actin–myosin cross-bridge cycling generates graded force for locomotion, respiration, and postural stability',
        'Generates substantial metabolic and shivering heat for thermoregulation while driving venous return via the skeletal muscle pump',
        'Clears the majority of postprandial blood glucose via GLUT4 and secretes anti-inflammatory myokines during exercise'
      ],
      physiology: 'Motor neuron acetylcholine triggers sarcolemmal depolarization down T-tubules to release sarcoplasmic reticulum Ca²⁺, which binds troponin to uncover actin binding sites for ATP-driven cross-bridge cycling.',
      bloodSupply: 'Dense capillary beds capable of increasing muscle blood flow 15–20-fold during vigorous exercise via local metabolic vasodilation.',
      innervation: 'Spinal anterior horn α-motor neurons form motor units; muscle spindles and Golgi tendon organs feed real-time length and tension data to the spinal cord and cerebellum.',
      histology: 'Long cylindrical multinucleated syncytial fibers with peripheral nuclei and regular sarcomeric striations; quiescent satellite cells mediate regeneration.',
      pathologies: [
        { name: 'Rhabdomyolysis', desc: 'Skeletal myocyte breakdown from crush injury, extreme exertion, or statin toxicity causing myalgia, tea-colored myoglobinuria, markedly elevated serum CK, and acute kidney injury.' },
        { name: 'Myasthenia Gravis (MG)', desc: 'Autoantibodies against postsynaptic acetylcholine receptors causing fatigable ptosis, diplopia, and proximal weakness that worsens later in the day.' }
      ]
    },

    UBERON_0001135: {
      summary: 'Involuntary non-striated muscle lining hollow viscera and blood vessels that sustains tonic contraction and rhythmic peristalsis at minimal ATP cost to regulate blood pressure, airway caliber, and luminal propulsion.',
      location: 'Forms vascular tunica media, gastrointestinal muscularis propria, bronchial walls, bladder detrusor, ureters, pupillary muscles, and arrector pili.',
      metrics: [
        { label: 'Regulatory Control', value: 'Autonomic / Hormonal / Myogenic stretch' },
        { label: 'Calcium Sensor', value: 'Calmodulin (CaM) + MLCK' },
        { label: 'Energy Efficiency', value: 'Latch-bridge state (<1% skeletal ATP)' },
        { label: 'Functional Types', value: 'Single-unit (visceral) / Multi-unit (iris)' }
      ],
      functions: [
        'Single-unit visceral smooth muscle propagates slow waves via gap junctions for coordinated gastrointestinal and ureteral peristalsis',
        'Vascular and airway smooth muscle finely adjusts peripheral resistance, blood pressure, and ventilation distribution',
        'Latch-bridge cross-linking sustains long-term sphincteric and vascular tone with negligible ATP expenditure'
      ],
      physiology: 'Lacking troponin, smooth muscle contracts when rising intracellular Ca²⁺ binds calmodulin to activate myosin light-chain kinase (MLCK); NO–cGMP and β2–cAMP pathways relax it by activating myosin light-chain phosphatase (MLCP).',
      bloodSupply: 'Perfused by the intrinsic microvascular plexus of each host organ.',
      innervation: 'Autonomic varicosities release neurotransmitters diffusely alongside local stretch, oxygen tension, and hormonal cues (angiotensin II, oxytocin).',
      histology: 'Spindle-shaped mononucleated cells with central oval nuclei, no sarcomeric striations, and dense bodies anchoring actin–myosin filaments.',
      pathologies: [
        { name: 'Bronchospasm & Vasospasm', desc: 'Excessive airway smooth muscle constriction drives acute asthma exacerbations; focal coronary vasospasm triggers variant (Prinzmetal) angina.' },
        { name: 'Gastrointestinal Dysmotility', desc: 'Smooth muscle or interstitial cell of Cajal dysfunction causing gastroparesis, irritable bowel syndrome, or chronic intestinal pseudo-obstruction.' }
      ]
    },

    UBERON_00024818: {
      summary: 'Living, continuously remodeling composite connective tissue of organic collagen and inorganic hydroxyapatite providing rigid structural support, organ protection, and the body’s metabolic vault storing 99% of calcium and 85% of phosphorus.',
      location: 'Forms the dense cortical shell and load-bearing trabecular core of all 206 adult human bones.',
      metrics: [
        { label: 'Adult Bone Count', value: '206 bones' },
        { label: 'Calcium Reserve', value: '≈ 99% of total body Ca²⁺' },
        { label: 'Annual Remodeling Rate', value: 'Cortical 3–5% / Trabecular 25%' },
        { label: 'Key Bone Cells', value: 'Osteoblasts, osteoclasts, osteocytes' }
      ],
      functions: [
        'Supports body weight, provides mechanical levers for skeletal muscle action, and shields the brain, heart, lungs, and spinal cord',
        'Dynamically releases or sequesters calcium under PTH, calcitriol, and calcitonin control to stabilize serum calcium',
        'Houses the hematopoietic bone marrow niche and secretes osteocalcin participating in systemic energy metabolism'
      ],
      physiology: 'Following Wolff law, matrix-embedded osteocytes sense mechanical strain and orchestrate osteoclast resorption and osteoblast bone formation via the RANKL/OPG axis, aligning trabeculae along principal load trajectories.',
      bloodSupply: 'Nutrient arteries, metaphyseal/epiphyseal vessels, and periosteal plexuses (critical to preserve during fracture fixation).',
      innervation: 'Periosteum is densely supplied by somatic nociceptive fibers responsible for the sharp pain of fractures.',
      histology: 'Compact bone consists of concentric lamellar osteons (Haversian systems); cancellous bone forms a 3D trabecular lattice. Matrix is ~65% inorganic hydroxyapatite (compressive strength) and ~35% type I collagen (tensile resilience).',
      pathologies: [
        { name: 'Osteoporosis', desc: 'Reduced bone mineral density (DXA T-score ≤ −2.5) and microarchitectural deterioration predisposing to fragility fractures of the hip, vertebrae, and distal radius.' },
        { name: 'Osteomalacia / Rickets', desc: 'Impaired osteoid mineralization from vitamin D deficiency or hypophosphatemia, causing bone pain, proximal myopathy, and pediatric skeletal deformities.' }
      ]
    },

    UBERON_0007844: {
      summary: 'Avascular, aneural, resilient connective tissue coating synovial joint surfaces for nearly frictionless load bearing while providing flexible structural support and shock absorption in the airways, ears, and intervertebral discs.',
      location: 'Covers articular surfaces of synovial joints and forms costal cartilages, nasal and tracheobronchial rings, auricles, epiglottis, menisci, and intervertebral discs.',
      metrics: [
        { label: 'Three Histologic Types', value: 'Hyaline / Elastic / Fibrocartilage' },
        { label: 'Joint Friction Coefficient', value: '≈ 0.002–0.02 (lower than ice)' },
        { label: 'Water Content', value: '65–80% (proteoglycan-bound)' },
        { label: 'Vessels & Nerves', value: 'None (synovial fluid diffusion)' }
      ],
      functions: [
        'Articular hyaline cartilage traps water via negatively charged aggrecan proteoglycans to resist compressive loads with ultra-low friction',
        'Fibrocartilage (intervertebral discs, menisci) absorbs high axial impact and shear forces',
        'Epiphyseal growth plates drive longitudinal bone elongation throughout childhood and adolescence'
      ],
      physiology: 'Lacking internal blood vessels and nerves, articular cartilage relies on cyclic joint loading and unloading to pump nutrients from synovial fluid; consequently, full-thickness cartilage defects have very limited intrinsic regenerative capacity.',
      bloodSupply: 'Avascular; nourished strictly by diffusion from perichondrium or synovial fluid.',
      innervation: 'Aneural; osteoarthritis pain arises primarily from subchondral bone, synovitis, and capsular stretch.',
      histology: 'Hyaline cartilage contains type II collagen in a glassy matrix (joints, trachea); elastic cartilage adds dense elastic fibers (ear, epiglottis); fibrocartilage blends abundant type I collagen (discs, pubic symphysis).',
      pathologies: [
        { name: 'Osteoarthritis (OA)', desc: 'Progressive articular cartilage fibrillation and loss accompanied by subchondral sclerosis and osteophytes, causing load-related joint pain and brief morning stiffness (<30 min).' },
        { name: 'Intervertebral Disc Herniation', desc: 'Annulus fibrosus rupture allowing nucleus pulposus protrusion to compress adjacent nerve roots, producing radicular sciatica and a positive straight-leg raise.' }
      ]
    },

    UBERON_0001013: {
      summary: 'Far more than a passive energy depot, adipose tissue is the body’s largest endocrine and energy-homeostasis organ, integrating triglyceride storage, thermal insulation, brown-fat non-shivering thermogenesis, and adipokine secretion.',
      location: 'Widely distributed in subcutaneous depots (~80%), intra-abdominal omental and mesenteric visceral depots, perirenal cushions, and bone marrow; small brown fat stores persist in adult supraclavicular and paravertebral regions.',
      metrics: [
        { label: 'Energy Density', value: '≈ 9 kcal / g' },
        { label: 'Healthy Body Fat (Male)', value: '12–20%' },
        { label: 'Key Adipokines', value: 'Leptin, adiponectin, resistin' },
        { label: 'BAT Thermogenic Protein', value: 'UCP-1 (uncoupling protein-1)' }
      ],
      functions: [
        'White adipose tissue stores dense triglycerides and mobilizes free fatty acids and glycerol via lipolysis during fasting',
        'Secretes leptin to suppress hypothalamic appetite and adiponectin to enhance systemic insulin sensitivity',
        'Brown adipose tissue uncouples oxidative phosphorylation via mitochondrial UCP-1 to generate heat; perirenal and orbital pads cushion organs'
      ],
      physiology: 'Visceral and subcutaneous depots are metabolically distinct: excess visceral fat undergoes macrophage infiltration and chronic low-grade inflammation, draining free fatty acids, TNF-α, and IL-6 directly into the portal vein to drive hepatic insulin resistance.',
      bloodSupply: 'Highly plastic microvascular network that expands angiogenically alongside depot growth.',
      innervation: 'Sympathetic fibers act via β3-adrenergic receptors to stimulate lipolysis and brown-fat thermogenesis.',
      histology: 'White adipocytes hold a single large unilocular lipid droplet compressing the nucleus peripherally (signet-ring appearance); brown adipocytes contain multilocular droplets and densely packed mitochondria.',
      pathologies: [
        { name: 'Metabolic Syndrome & Central Obesity', desc: 'Excess visceral adiposity clustering with insulin resistance, hypertension, hypertriglyceridemia, and low HDL-C, markedly elevating type 2 diabetes and cardiovascular risk.' }
      ]
    },

    UBERON_0000014: {
      summary: 'Largest organ by surface area and mass, comprising epidermis, dermis, and hypodermis to provide a physical-immunologic barrier, precise thermoregulation, vitamin D synthesis, and rich somatosensory perception.',
      location: 'Envelops the entire external body surface—thinnest on the eyelids (~0.5 mm) and thickest on palms and soles (~4 mm)—transitioning into mucosa at body orifices.',
      metrics: [
        { label: 'Adult Surface Area', value: '1.6–2.0 m²' },
        { label: 'Share of Body Mass', value: '≈ 12–16% (with subcutis)' },
        { label: 'Epidermal Turnover', value: '≈ 28 days' },
        { label: 'Total Sweat Glands', value: '≈ 2–4 million' }
      ],
      functions: [
        'Stratum corneum lipid brick-and-mortar barrier prevents transepidermal water loss and blocks pathogens, toxins, and UV radiation',
        'Dermal arteriovenous anastomoses and eccrine sweat evaporation maintain core temperature across wide ambient ranges',
        'UVB radiation converts epidermal 7-dehydrocholesterol into vitamin D3 precursor',
        'Meissner, Pacinian, Merkel, and free nerve endings transduce fine touch, vibration, pressure, pain, and temperature'
      ],
      physiology: 'Basal keratinocytes continuously proliferate and differentiate upward to desquamate; melanocytes transfer melanosomes forming supranuclear umbrellas shielding DNA from UV injury, while Langerhans cells conduct epidermal immune surveillance.',
      bloodSupply: 'Superficial subpapillary and deep dermal vascular plexuses, with abundant acral arteriovenous shunts regulating heat dissipation.',
      innervation: 'Segmentally mapped into spinal dermatomes (e.g., T4 nipple, T10 umbilicus), providing essential landmarks for neurologic localization.',
      histology: 'Keratinized stratified squamous epidermis (five layers from stratum basale to stratum corneum) interlocked via dermal papillae with collagen- and elastin-rich dermis.',
      pathologies: [
        { name: 'Malignant Melanoma', desc: 'Pigmented lesion screened by ABCDE criteria (Asymmetry, Border irregularity, Color variegation, Diameter >6 mm, Evolving); early excision yields high cure rates.' },
        { name: 'Herpes Zoster (Shingles)', desc: 'Reactivation of latent varicella-zoster virus in dorsal root ganglia producing painful clustered vesicles strictly along a unilateral dermatome.' }
      ]
    },

    UBERON_0000310: {
      summary: 'Modified apocrine sweat gland structure within the anterior thoracic superficial fascia; males retain a nipple-areola complex and rudimentary quiescent ducts that remain hormone-responsive to estrogen/androgen shifts.',
      location: 'Overlies the pectoralis major within anterior chest superficial fascia at the level of the 4th intercostal space (T4 dermatome).',
      metrics: [
        { label: 'Sensory Dermatome', value: 'T4 intercostal nerve' },
        { label: 'Primary Lymph Drainage', value: 'Ipsilateral axillary nodes (>75%)' },
        { label: 'Male Architecture', value: 'Rudimentary ducts / No lobules' },
        { label: 'Hormonal Sensitivity', value: 'Estrogen stimulates / Androgen inhibits' }
      ],
      functions: [
        'Develops into a full lactational organ in females; persists as a sexually dimorphic vestigial ductal structure in males',
        'Retains estrogen and progesterone receptors responsive to systemic shifts in the estrogen-to-androgen ratio'
      ],
      physiology: 'Circulating androgens normally suppress male mammary ductal proliferation; elevated estrogen-to-androgen ratios (from cirrhosis, spironolactone, antiandrogens, or hypogonadism) induce subareolar glandular hyperplasia.',
      bloodSupply: 'Internal thoracic perforators, lateral thoracic artery, and intercostal arterial branches.',
      innervation: 'Anterior and lateral cutaneous branches of intercostal nerves 2–6, with T4 specifically supplying the nipple.',
      histology: 'Male breast tissue consists predominantly of fibrofatty stroma with sparse short ducts and virtually no lobular acini.',
      pathologies: [
        { name: 'Gynecomastia', desc: 'Benign symmetric rubbery subareolar glandular disc proliferation driven by hormonal imbalance; must be distinguished from pseudogynecomastia and evaluated for drug, hepatic, or endocrine causes.' },
        { name: 'Male Breast Cancer', desc: 'Accounts for ~1% of all breast cancers, strongly associated with BRCA2 mutations, typically presenting as a firm eccentric painless mass with nipple retraction or bloody discharge.' }
      ]
    },

    // ==================== MALE REPRODUCTIVE ====================
    UBERON_0000473: {
      summary: 'Paired male gonads suspended within the scrotum whose seminiferous tubules continuously produce spermatozoa throughout adulthood while interstitial Leydig cells synthesize testosterone governing virilization, bone/muscle health, and fertility.',
      location: 'Suspended by the spermatic cords within the scrotum (left typically slightly lower); cremasteric and dartos reflexes maintain testicular temperature 2–3°C below core body temperature.',
      metrics: [
        { label: 'Unilateral Volume / Mass', value: '15–25 mL / 18–25 g' },
        { label: 'Spermatogenic Cycle', value: '≈ 64–74 days' },
        { label: 'Optimal Temperature', value: '34–35 °C (below core)' },
        { label: 'Primary Hormone', value: 'Testosterone (Leydig cells)' }
      ],
      functions: [
        'Seminiferous tubule spermatogonia undergo meiosis to produce tens to hundreds of millions of haploid spermatozoa daily',
        'Sertoli cells respond to FSH by forming the blood-testis barrier, nourishing germ cells, and secreting inhibin B',
        'Leydig cells respond to LH by synthesizing testosterone to sustain spermatogenesis, libido, muscle mass, bone density, and erythropoiesis'
      ],
      physiology: 'Because the testes originate retroperitoneally and descend through the inguinal canal, their arterial supply arises high from the abdominal aorta and their lymphatics drain directly to para-aortic (not inguinal) lymph nodes.',
      bloodSupply: 'Paired testicular arteries from the abdominal aorta (L2); the pampiniform venous plexus acts as a countercurrent heat exchanger (left drains perpendicularly into the left renal vein, predisposing to left-sided varicocele).',
      innervation: 'Sympathetic visceral afferents via the aortic and renal plexuses (T10–T11, explaining referred lower abdominal/groin pain).',
      histology: 'Dense tunica albuginea partitions the parenchyma into 250–300 lobules packed with tightly coiled seminiferous tubules.',
      pathologies: [
        { name: 'Testicular Torsion', desc: 'Urologic emergency from axial twisting of the spermatic cord obstructing blood flow; presents with abrupt severe scrotal pain and absent cremasteric reflex requiring detorsion within 6 hours.' },
        { name: 'Varicocele', desc: 'Dilated tortuous pampiniform veins ("bag of worms" on standing), predominantly left-sided, which can elevate scrotal temperature and impair sperm motility.' }
      ]
    },

    UBERON_0001301: {
      summary: 'Comma-shaped, tightly coiled tubular organ hugging the posterolateral testis that reabsorbs rete testis fluid, matures immotile spermatozoa into motile fertile gametes, and stores them prior to ejaculation.',
      location: 'Adheres to the superior pole and posterolateral border of each testis, divided into head, body, and tail, continuing seamlessly into the vas deferens.',
      metrics: [
        { label: 'Uncoiled Duct Length', value: '≈ 4–6 m (highly coiled)' },
        { label: 'Sperm Transit / Maturation', value: '≈ 10–14 days' },
        { label: 'Anatomic Regions', value: 'Head / Body / Tail (storage)' },
        { label: 'Epithelial Lining', value: 'Pseudostratified columnar with stereocilia' }
      ],
      functions: [
        'Reabsorbs ~90% of testicular efferent fluid to concentrate the sperm suspension',
        'Secretes glycoproteins that remodel sperm membranes, conferring forward motility and fertilizing capacity',
        'Stores mature quiescent spermatozoa safely within the mildly acidic, hyperosmotic cauda epididymidis'
      ],
      physiology: 'Spermatozoa exiting the testis are immotile and incapable of fertilization; roughly two weeks of biochemical maturation within the epididymal lumen are essential to acquire functional fertility.',
      bloodSupply: 'Epididymal branches of the testicular artery anastomosing with the artery to the vas deferens.',
      innervation: 'Pelvic plexus sympathetic fibers trigger vigorous tail smooth muscle contraction during emission.',
      histology: 'Tall principal cells bearing long absorptive stereocilia, encircled by a smooth muscle coat that thickens progressively from head to tail.',
      pathologies: [
        { name: 'Acute Epididymitis', desc: 'Most common cause of acute adult unilateral scrotal pain—typically sexually transmitted (Chlamydia/Gonorrhea) in younger men and enteric uropathogens in older men; shows increased Doppler flow and positive Prehn sign.' },
        { name: 'Epididymal Cyst / Spermatocele', desc: 'Common painless, smooth, transilluminating fluid-filled cyst at the epididymal head; typically benign and managed conservatively.' }
      ]
    },

    UBERON_0001000: {
      summary: 'Thick-walled muscular conduit ascending from the cauda epididymidis through the spermatic cord and inguinal canal into the pelvis, looping behind the bladder to join the seminal vesicle duct as the ejaculatory duct.',
      location: 'Courses from the scrotum through the inguinal canal along the lateral pelvic wall, easily palpated subcutaneously in the scrotum as a firm, cord-like structure.',
      metrics: [
        { label: 'Unilateral Length', value: '≈ 40–45 cm' },
        { label: 'Muscular Wall', value: 'Three exceptionally thick smooth muscle layers' },
        { label: 'Terminal Union', value: 'Joins seminal vesicle duct → ejaculatory duct' },
        { label: 'Contraceptive Target', value: 'Scrotal vasectomy' }
      ],
      functions: [
        'Executes powerful sympathetically driven peristalsis during emission to propel mature sperm rapidly into the prostatic urethra',
        'Terminal ampulla provides brief supplemental sperm storage'
      ],
      physiology: 'Its disproportionately thick trilaminar smooth muscle coat (inner longitudinal, middle circular, outer longitudinal) relative to its narrow lumen generates high-velocity directional expulsion during emission.',
      bloodSupply: 'Artery to the vas deferens (usually from the superior or inferior vesical artery), anastomosing with the testicular artery.',
      innervation: 'Dense noradrenergic sympathetic fibers derived from the pelvic plexus.',
      histology: 'Narrow stellate lumen lined by pseudostratified columnar epithelium with stereocilia wrapped in three massive smooth muscle layers.',
      pathologies: [
        { name: 'Congenital Bilateral Absence of Vas Deferens (CBAVD)', desc: 'Strongly associated with CFTR mutations; presents with obstructive azoospermia, low-volume acidic fructose-negative semen, and non-palpable vasa despite normal spermatogenesis.' }
      ]
    },

    UBERON_0000998: {
      summary: 'Paired coiled saccular accessory glands posterior to the bladder base; rather than storing spermatozoa, they secrete ~60–70% of total semen volume as an alkaline, fructose-rich nutritive fluid.',
      location: 'Situated between the bladder fundus and rectum, superoposterior to the prostate and lateral to the vasal ampullae, emptying via the ejaculatory ducts through the prostate.',
      metrics: [
        { label: 'Share of Semen Volume', value: '≈ 60–70%' },
        { label: 'Primary Energy Substrate', value: 'Fructose (sperm motility ATP)' },
        { label: 'Key Functional Proteins', value: 'Semenogelin / Prostaglandins' },
        { label: 'Secretion pH', value: 'Mildly alkaline (7.4–7.8)' }
      ],
      functions: [
        'Supplies abundant fructose as the direct metabolic fuel for sperm flagellar motility',
        'Alkaline buffers neutralize acidic vaginal secretions to prolong sperm survival',
        'Secretes semenogelin for transient post-ejaculatory coagulation and prostaglandins modulating reproductive tract smooth muscle'
      ],
      physiology: 'Seminal vesicle epithelial height and secretory output strictly depend on dihydrotestosterone (DHT); sympathetic stimulation triggers forceful muscular emptying during emission.',
      bloodSupply: 'Branches of the inferior vesical and middle rectal arteries.',
      innervation: 'Pelvic plexus sympathetic fibers (driving ejaculatory contraction) and parasympathetic fibers.',
      histology: 'Highly folded honeycomb-like mucosal plicae lined by pseudostratified columnar secretory epithelium surrounded by two smooth muscle layers.',
      pathologies: [
        { name: 'Acute / Chronic Seminal Vesiculitis', desc: 'Leading benign cause of hematospermia in young and middle-aged men, often accompanied by painful ejaculation, perineal discomfort, and concurrent prostatitis.' }
      ]
    },

    UBERON_0002367: {
      summary: 'Chestnut-sized fibromuscular accessory gland unique to males encircling the proximal urethra immediately below the bladder neck, secreting ~25–30% of semen volume including prostate-specific antigen (PSA).',
      location: 'Positioned inferior to the bladder neck, posterior to the pubic symphysis, and directly anterior to the rectal wall (palpable on digital rectal exam); traversed by the prostatic urethra and ejaculatory ducts.',
      metrics: [
        { label: 'Normal Volume / Mass', value: '≈ 20 mL / 20 g' },
        { label: 'McNeal Zones', value: 'Peripheral / Transition / Central' },
        { label: 'Share of Semen Volume', value: '≈ 25–30%' },
        { label: 'Key Protease', value: 'PSA (semen liquefaction)' }
      ],
      functions: [
        'Secretes milky, mildly acidic fluid rich in citrate, zinc, and PSA protease that liquefies coagulated semen within 15–30 minutes to liberate motile sperm',
        'Fibromuscular stroma contracts during ejaculation to close the bladder neck and prevent retrograde ejaculation'
      ],
      physiology: 'Prostatic growth depends on 5α-reductase conversion of testosterone to potent DHT. Zonal anatomy maps directly to pathology: the periurethral transition zone gives rise to benign prostatic hyperplasia (BPH), whereas ~75% of prostate carcinomas originate in the posterior peripheral zone.',
      bloodSupply: 'Inferior vesical, internal pudendal, and middle rectal branches; the prostatic venous plexus communicates with the valveless vertebral venous plexus (Batson plexus), facilitating lumbar spine and pelvic bone metastases.',
      innervation: 'Cavernous nerves from the pelvic plexus course immediately posterolateral to the prostatic capsule (spared during nerve-sparing prostatectomy to preserve erectile function).',
      histology: '30–50 compound tubuloalveolar glands embedded in dense fibromuscular stroma, frequently containing eosinophilic corpora amylacea with advancing age.',
      pathologies: [
        { name: 'Benign Prostatic Hyperplasia (BPH)', desc: 'Transition-zone hyperplasia compressing the urethra, causing urinary frequency, nocturia, hesitancy, weak stream, and incomplete emptying; managed with α1-blockers and 5α-reductase inhibitors.' },
        { name: 'Prostate Adenocarcinoma', desc: 'Predominantly peripheral-zone malignancy often asymptomatic early; diagnosed via PSA screening, digital rectal exam, multiparametric MRI (PI-RADS), and targeted biopsy (Gleason grading).' }
      ]
    },

    UBERON_0000989: {
      summary: 'Male external copulatory and urinary organ composed of paired dorsal corpora cavernosa and a ventral urethra-enclosing corpus spongiosum, governed by integrated neurovascular hemodynamics for micturition, erection, and ejaculation.',
      location: 'Anchored to the inferior pubic arch within the superficial perineal pouch, divided into root, shaft, and glans, with erectile cylinders encased in tough tunica albuginea.',
      metrics: [
        { label: 'Erectile Columns', value: '2 corpora cavernosa + 1 corpus spongiosum' },
        { label: 'Erection Mediator', value: 'NO → cGMP (parasympathetic S2–S4)' },
        { label: 'Ejaculation Control', value: 'Sympathetic T11–L2 + pudendal nerve' },
        { label: 'Primary Arterial Supply', value: 'Internal pudendal (cavernosal arteries)' }
      ],
      functions: [
        'Spongy urethra serves as the shared terminal conduit for urine excretion and semen expulsion',
        'Parasympathetic nitric oxide (NO) dilates cavernosal sinusoids, compressing subtunical emissary veins to achieve rigid high-pressure erection'
      ],
      physiology: 'Erection (parasympathetic S2–S4) and ejaculation (sympathetic T11–L2) rely on distinct autonomic limbs. PDE5 inhibitors (e.g., sildenafil) prevent cGMP breakdown, amplifying physiologic NO-mediated cavernosal smooth muscle relaxation.',
      bloodSupply: 'Dorsal, deep (cavernosal), and bulbourethral arteries arising from the internal pudendal artery.',
      innervation: 'Dorsal nerve of the penis (pudendal branch) mediates glans and skin sensation; pelvic splanchnic fibers via cavernous nerves mediate erection.',
      histology: 'Erectile bodies consist of endothelium-lined vascular sinusoids interlaced with smooth muscle trabeculae, bound by dense tensile collagenous tunica albuginea.',
      pathologies: [
        { name: 'Erectile Dysfunction (ED)', desc: 'Impaired endothelial NO bioavailability, atherosclerosis, diabetic neuropathy, or psychogenic factors; vasculogenic ED often precedes coronary artery disease by 2–5 years.' },
        { name: 'Ischemic Priapism', desc: 'Painful persistent erection >4 hours unrelated to sexual stimulation causing cavernosal hypoxia and acidosis; a urologic emergency requiring corporeal aspiration and α-agonist injection.' }
      ]
    }
  };

  global.ANATOMY_EN_MALE_SYSTEMS = EN_MALE_SYSTEMS;
})(window);
