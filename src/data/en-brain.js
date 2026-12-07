(function (global) {
  'use strict';

  const EN_BRAIN = {
    UBERON_0000956: {
      summary: 'Multilayered sheet of gray matter covering the cerebral hemispheres, serving as the highest neural center for consciousness, perception, language, executive function, and fine voluntary motor control.',
      location: 'Covers the external surface of both telencephalic hemispheres, extensively folded into gyri and sulci to maximize cortical surface area within the cranial vault.',
      metrics: [
        { label: 'Surface Area', value: '2,200–2,600 cm²' },
        { label: 'Cortical Thickness', value: '1.5–4.5 mm' },
        { label: 'Neuron Count', value: '≈ 1.6 × 10¹⁰' },
        { label: 'Neocortical Layers', value: '6 layers (I–VI)' }
      ],
      functions: [
        'Integrates somatosensory, visual, auditory, and vestibular inputs into conscious perception',
        'Initiates and modulates skilled voluntary movement via the corticospinal tract',
        'Mediates language comprehension and expression, working memory, abstract reasoning, and social cognition'
      ],
      physiology: 'Neocortex is organized horizontally into six laminae (molecular to multiform layer) and vertically into functional columns (minicolumns/macrocolumns). Layer IV receives primary specific thalamic afferents, layer V pyramidal neurons project to the brainstem and spinal cord, and layers II/III mediate corticocortical association connections.',
      bloodSupply: 'Anterior cerebral artery (medial surface), middle cerebral artery (lateral convexity), and posterior cerebral artery (occipital and inferior temporal surfaces); cortical veins drain into the superior sagittal and transverse sinuses.',
      innervation: 'Receives widespread ascending neuromodulatory projections from the thalamus, locus coeruleus (norepinephrine), raphe nuclei (serotonin), basal forebrain (acetylcholine), and ventral tegmental area (dopamine).',
      histology: 'Composed of excitatory glutamatergic pyramidal neurons (~80%) and inhibitory GABAergic interneurons (~20%), supported by glial cells maintaining synaptic homeostasis and myelination.',
      clinicalSummary: 'Focal cortical lesions produce classic localizing neurological deficits (aphasia, hemianopia, monoparesis, focal seizures), whereas diffuse degeneration manifests as dementia syndromes.',
      pathologies: [
        { name: 'Acute Ischemic Stroke', desc: 'Middle cerebral artery territory infarction typically produces contralateral hemiparesis, hemisensory loss, and dominant-hemisphere aphasia.' },
        { name: 'Alzheimer Disease (AD)', desc: 'Amyloid-β plaques and tau neurofibrillary tangles spread from entorhinal to association cortex, causing progressive cognitive decline.' },
        { name: 'Focal Epilepsy', desc: 'Abnormal hypersynchronous discharges of localized cortical networks produce semiology tightly coupled to the epileptogenic zone.' }
      ],
      diagnostics: 'High-resolution brain MRI (T1/T2/FLAIR/DWI) for cortical thickness and infarction; EEG for synchronized cortical discharges; FDG-PET for regional metabolism.'
    },

    UBERON_0001870: {
      summary: 'The most anterior and largest cerebral lobe cortex, encompassing primary motor cortex, premotor areas, Broca language area, and the prefrontal executive network.',
      location: 'Located anterior to the central sulcus and superior to the lateral (Sylvian) sulcus, occupying the anterior third of the cerebral hemisphere above the anterior cranial fossa.',
      metrics: [
        { label: 'Cortical Share', value: '≈ 33–38%' },
        { label: 'Core Areas', value: 'BA 4, 6, 8–12, 44–47' },
        { label: 'Maturation Age', value: '≈ 25 years' },
        { label: 'Primary Supply', value: 'ACA / MCA' }
      ],
      functions: [
        'Precentral gyrus (BA 4) drives contralateral fine voluntary motor output via the corticospinal tract',
        'Premotor and supplementary motor areas (BA 6) govern motor planning, sequencing, and bimanual coordination',
        'Posterior inferior frontal gyrus of the dominant hemisphere (Broca area, BA 44/45) executes expressive speech motor production'
      ],
      physiology: 'The frontal lobe exhibits a pronounced rostrocaudal functional gradient: posterior regions adjacent to the central sulcus execute motor commands, mid-regions mediate motor preparation and eye movements (frontal eye field, BA 8), and anterior prefrontal regions manage abstract goals, behavioral inhibition, and value-based judgment.',
      bloodSupply: 'Anterior cerebral artery (medial surface and superior border) and superior division of the middle cerebral artery (lateral convexity and Broca area).',
      innervation: 'Receives strong feedback modulation via basal ganglia–thalamocortical loops (striatum → globus pallidus → thalamic VA/VL nuclei) and cerebellothalamic pathways.',
      histology: 'Primary motor cortex (agranular cortex) contains giant Betz pyramidal cells in layer V with a sparse layer IV, whereas prefrontal cortex is classic granular cortex.',
      clinicalSummary: 'Frontal lesions cause contralateral upper motor neuron weakness, expressive aphasia, personality disinhibition, apathy, and re-emergence of primitive frontal release signs (e.g., grasp reflex).',
      pathologies: [
        { name: 'Broca Aphasia (Expressive Aphasia)', desc: 'Dominant inferior frontal gyrus injury yields non-fluent, telegraphic speech with relatively preserved auditory comprehension.' },
        { name: 'Frontotemporal Dementia (FTD)', desc: 'Behavioral-variant FTD presents with prominent social disinhibition, loss of empathy, apathy, and executive dysfunction.' }
      ],
      diagnostics: 'Neuropsychological test batteries (Trail Making, Stroop, verbal fluency); brain MRI demonstrating frontal atrophy or infarction.'
    },

    UBERON_0000451: {
      summary: 'Higher-order association cortex at the anterior pole of the frontal lobe governing working memory, cognitive flexibility, impulse control, long-term decision-making, and socio-emotional regulation.',
      location: 'Situated anterior to premotor cortex (BA 6) and subdivided into dorsolateral (dlPFC), orbitofrontal (OFC), and ventromedial (vmPFC) functional regions.',
      metrics: [
        { label: 'Brodmann Areas', value: 'BA 9–12, 46, 47' },
        { label: 'Myelination Span', value: 'Birth to 25 years' },
        { label: 'Key Thalamic Link', value: 'Mediodorsal nucleus (MD)' },
        { label: 'Monoamine Tuning', value: 'Inverted-U DA / NE curve' }
      ],
      functions: [
        'Dorsolateral prefrontal cortex (dlPFC) maintains and manipulates working memory, planning, and cognitive control',
        'Orbitofrontal and ventromedial zones (OFC/vmPFC) integrate emotional valence, reward expectation, and social norm-guided decision-making',
        'Exerts top-down inhibitory control and cognitive reappraisal over limbic structures such as the amygdala'
      ],
      physiology: 'Layer III pyramidal neurons in prefrontal cortex form dense recurrent excitatory microcircuits capable of sustained delay-period firing—the cellular substrate of working memory. Performance depends critically on optimal mesocortical dopamine (D1) and locus coeruleus norepinephrine (α2A) tone.',
      bloodSupply: 'Frontopolar branches of the anterior cerebral artery and frontal branches of the middle cerebral artery.',
      innervation: 'Reciprocally connected with the thalamic mediodorsal nucleus (MD) and projects via frontostriatal loops to the caudate nucleus and nucleus accumbens.',
      histology: 'Classic granular neocortex; layer III pyramidal neurons exhibit markedly higher dendritic spine density than primary sensory areas, reflecting complex multimodal synaptic integration.',
      clinicalSummary: 'Prefrontal circuit dysfunction underlies the negative and cognitive symptoms of schizophrenia, ADHD, major depressive disorder, and impulse-control disorders.',
      pathologies: [
        { name: 'Orbitofrontal Syndrome', desc: 'Bilateral orbitofrontal trauma or neoplasm causes impaired judgment, emotional lability, and socially inappropriate behavior (classic Phineas Gage syndrome).' },
        { name: 'Dysexecutive Syndrome', desc: 'dlPFC injury manifests as perseveration, impaired planning, and severe deficits in working memory.' }
      ],
      diagnostics: 'Wisconsin Card Sorting Test (WCST) and Go/No-Go tasks; task-based fMRI quantifying executive network activation.'
    },

    UBERON_0002702: {
      summary: 'Broad longitudinal gyrus on the lateral frontal surface forming the core anatomical substrate of the dorsolateral prefrontal cortex (dlPFC), supporting working memory, attentional orienting, and skilled writing.',
      location: 'Bounded superiorly by the superior frontal sulcus and inferiorly by the inferior frontal sulcus, extending from the frontal pole to the precentral sulcus.',
      metrics: [
        { label: 'Brodmann Areas', value: 'BA 9, 46, 8, 6' },
        { label: 'Dorsal / Ventral Bounds', value: 'Superior / Inferior frontal sulci' },
        { label: 'Core Network', value: 'Central executive network' },
        { label: 'Primary Supply', value: 'MCA superior division' }
      ],
      functions: [
        'Mid-anterior segment (BA 9/46) serves as a hub for working memory and executive cognitive control',
        'Posterior region borders the frontal eye field (BA 8), driving voluntary contralateral saccadic eye movements',
        'Dominant posterior portion (Exner area) contributes to fine motor programming for writing'
      ],
      physiology: 'Together with the intraparietal sulcus, the middle frontal gyrus anchors the frontoparietal control network (FPN), dynamically shifting attentional focus during multistep tasks and coordinating dorsal and ventral attention systems.',
      bloodSupply: 'Prefrontal and precentral sulcal branches of the middle cerebral artery.',
      innervation: 'Tightly interconnected with the inferior parietal lobule and supramarginal gyrus via the superior longitudinal fasciculus (SLF II/III).',
      histology: 'Six-layered granular association neocortex with abundant long-range corticocortical association fibers.',
      clinicalSummary: 'The left dorsolateral middle frontal gyrus is the standard clinical target for repetitive transcranial magnetic stimulation (rTMS) in treatment-resistant depression.',
      pathologies: [
        { name: 'Conjugate Gaze Palsy', desc: 'Acute frontal eye field lesions cause transient tonic eye deviation toward the ipsilesional side ("looking at the lesion").' },
        { name: 'Neuromodulation Target in Major Depression', desc: 'Left dlPFC hypometabolism correlates with impaired affect regulation; high-frequency rTMS improves depressive symptoms.' }
      ],
      diagnostics: 'Structural MRI identifying superior/inferior frontal sulcal landmarks; neuronavigated rTMS targeting BA 46.'
    },

    UBERON_0001872: {
      summary: 'Multimodal association lobe integrating somatosensory processing, spatial perception, visuomotor coordination, calculation, and reading.',
      location: 'Positioned posterior to the central sulcus, anterior to the parieto-occipital sulcus, and superior to the posterior ramus of the lateral sulcus; comprises the postcentral gyrus, superior parietal lobule, and inferior parietal lobule (supramarginal and angular gyri).',
      metrics: [
        { label: 'Core Areas', value: 'BA 1–3, 5, 7, 39, 40' },
        { label: 'Anterior Landmark', value: 'Central sulcus' },
        { label: 'Primary Stream', value: 'Dorsal spatial stream (Where)' },
        { label: 'Primary Supply', value: 'MCA / ACA' }
      ],
      functions: [
        'Postcentral gyrus (BA 3, 1, 2) receives contralateral discriminative touch, proprioception, and vibration',
        'Non-dominant (typically right) parietal lobe mediates 3D spatial attention and body schema representation',
        'Dominant (typically left) angular and supramarginal gyri support arithmetic, reading/writing, left-right orientation, and skilled tool use (praxis)'
      ],
      physiology: 'Ventral posterior thalamic nuclei (VPL/VPM) project somatosensory inputs somatotopically (sensory homunculus) to the postcentral gyrus, cascading posteriorly to the superior and inferior parietal lobules to merge with the dorsal visual stream for spatial coordinate transformation during reaching and grasping.',
      bloodSupply: 'Anterior and posterior parietal branches of the middle cerebral artery (lateral surface) and precuneal branches of the anterior cerebral artery (medial surface).',
      innervation: 'Receives afferents from thalamic ventral posterior and pulvinar nuclei; bidirectionally linked with frontal motor and executive cortices via the superior longitudinal fasciculus.',
      histology: 'Primary somatosensory cortex (BA 3b) features an exceptionally dense layer IV of granule cells, classified as koniocortex.',
      clinicalSummary: 'Parietal injury produces highly distinctive higher-order cortical syndromes, including hemispatial neglect and Gerstmann syndrome.',
      pathologies: [
        { name: 'Hemispatial Neglect', desc: 'Most commonly follows right parietal stroke, causing patients to disregard left-sided space (e.g., drawing only the right half of a clock face).' },
        { name: 'Gerstmann Syndrome', desc: 'Dominant angular gyrus tetrad comprising acalculia, agraphia, finger agnosia, and left-right disorientation.' },
        { name: 'Ideomotor Apraxia', desc: 'Inability to pantomime or execute skilled learned motor acts on command despite intact strength and comprehension.' }
      ],
      diagnostics: 'Clock-drawing and line-bisection tests for neglect; cortical sensory testing (stereognosis, two-point discrimination).'
    },

    UBERON_0001871: {
      summary: 'Cerebral lobe inferior to the lateral sulcus responsible for auditory processing, language comprehension, ventral-stream object recognition, and medial temporal episodic memory and emotion.',
      location: 'Occupies the middle cranial fossa, separated superiorly from the frontal and parietal lobes by the lateral sulcus, continuous posteriorly with the occipital lobe, and enclosing the hippocampal formation and amygdala medially.',
      metrics: [
        { label: 'Core Areas', value: 'BA 20–22, 37, 38, 41–42' },
        { label: 'Auditory Cortex', value: 'Heschl gyrus (BA 41)' },
        { label: 'Language Area', value: 'Wernicke area (BA 22)' },
        { label: 'Primary Supply', value: 'MCA inferior division / PCA' }
      ],
      functions: [
        'Primary auditory cortex decodes tonotopic frequency maps and temporal acoustic patterns',
        'Posterior superior temporal gyrus of the dominant hemisphere (Wernicke area) mediates spoken and written semantic comprehension',
        'Inferior temporal and fusiform gyri execute complex object and face recognition; medial temporal structures consolidate declarative memory'
      ],
      physiology: 'Auditory signals ascend via the medial geniculate body to Heschl transverse gyri; visual signals advance along the occipitotemporal ventral ("What") stream into object and semantic representations; medial temporal cortex forms an integrated memory-emotion hub with the hippocampus and amygdala.',
      bloodSupply: 'Temporal branches of the middle cerebral artery (lateral surface) and inferior temporal branches of the posterior cerebral artery (basal and medial surfaces).',
      innervation: 'Connected to Broca area via the arcuate/superior longitudinal fasciculus, to occipital cortex via the inferior longitudinal fasciculus, and to orbitofrontal cortex via the uncinate fasciculus.',
      histology: 'Six-layered neocortex laterally, transitioning medially across the parahippocampal gyrus into three-layered allocortex (archicortex/paleocortex).',
      clinicalSummary: 'The temporal lobe is the most frequent site of adult focal epilepsy and shows selective vulnerability to herpes simplex encephalitis and Alzheimer pathology.',
      pathologies: [
        { name: 'Wernicke Aphasia (Receptive Aphasia)', desc: 'Dominant posterior superior temporal lesion produces fluent but paraphasic, semantically empty speech with severely impaired comprehension.' },
        { name: 'Temporal Lobe Epilepsy (TLE)', desc: 'Characterized by epigastric rising auras, déjà vu, and oroalimentary automatisms.' },
        { name: 'Contralateral Superior Quadrantanopia', desc: 'Injury to Meyer loop of the optic radiation produces a "pie in the sky" visual field defect.' }
      ],
      diagnostics: 'Long-term video-EEG monitoring, coronal high-resolution hippocampal MRI, and automated visual perimetry.'
    },

    UBERON_0002771: {
      summary: 'Multimodal semantic association gyrus along the mid-lateral temporal lobe linking auditory, visual, and language networks for lexical-semantic retrieval and motion perception.',
      location: 'Lies between the superior and inferior temporal sulci, extending from the temporal pole posteriorly toward the angular gyrus and lateral occipital cortex.',
      metrics: [
        { label: 'Brodmann Area', value: 'BA 21 (bordering BA 37 posteriorly)' },
        { label: 'Superior / Inferior Bounds', value: 'Superior / Inferior temporal sulci' },
        { label: 'Core Function', value: 'Lexical semantics / Audiovisual integration' },
        { label: 'Primary Supply', value: 'MCA inferior division' }
      ],
      functions: [
        'Mediates lexical-conceptual mapping and sentence-level semantic integration (left-dominant)',
        'Posterior segment (adjacent to MT/V5) contributes to visual motion and tool-action representation',
        'Integrates facial expression, prosody, and social cues supporting social cognition'
      ],
      physiology: 'Connected to the inferior frontal gyrus via the inferior fronto-occipital fasciculus (IFOF) and ventral arcuate fibers, forming the ventral semantic stream of dual-stream language architecture that maps phonological and orthographic forms onto conceptual memory.',
      bloodSupply: 'Middle and posterior temporal branches of the middle cerebral artery.',
      innervation: 'Reciprocally linked with the superior temporal gyrus, angular gyrus, anterior temporal semantic hub, and pars triangularis of the inferior frontal gyrus.',
      histology: 'Six-layered high-order association neocortex rich in corticocortical association fibers.',
      clinicalSummary: 'Left posterior middle temporal gyrus injury causes anomic aphasia and word comprehension deficits, making it a critical eloquent zone during neurosurgical resection.',
      pathologies: [
        { name: 'Anomic Aphasia / Semantic Deficit', desc: 'Patients can describe object utility yet struggle to retrieve exact nouns, while repetition remains relatively intact.' },
        { name: 'Semantic Dementia Progression', desc: 'Progressive atrophy of the anterior temporal lobe and middle temporal gyrus erodes conceptual knowledge.' }
      ],
      diagnostics: 'Boston Naming Test, task-based language fMRI, and intraoperative direct cortical stimulation mapping.'
    },

    UBERON_0002021: {
      summary: 'Posterior-most cerebral lobe dedicated to visual information processing, containing primary visual cortex (V1, striate cortex) and extrastriate visual association areas (V2–V5).',
      location: 'Situated posterior to the parieto-occipital sulcus and pre-occipital notch, resting inferiorly on the tentorium cerebelli and centered medially around the calcarine sulcus.',
      metrics: [
        { label: 'Brodmann Areas', value: 'BA 17 (V1), 18, 19' },
        { label: 'Key Landmarks', value: 'Calcarine sulcus / Cuneus / Lingual gyrus' },
        { label: 'Macular Representation', value: '≈ 50% of V1 area' },
        { label: 'Primary Supply', value: 'Posterior cerebral artery (PCA)' }
      ],
      functions: [
        'Primary visual cortex (BA 17) decodes orientation, contrast, color, and binocular disparity from the contralateral visual hemifield in strict retinotopic order',
        'Projects motion and spatial location signals dorsally to the parietal lobe (Where/How stream)',
        'Projects form, color, and object/face identity signals ventrally to the temporal lobe (What stream)'
      ],
      physiology: 'Optic radiation fibers from the lateral geniculate nucleus terminate in layer IVc (line of Gennari) along the upper and lower banks of the calcarine sulcus. Cortical magnification devotes disproportionately large occipital pole territory to the macula for high central visual acuity.',
      bloodSupply: 'Primarily calcarine branches of the posterior cerebral artery; the occipital pole (macular region) often receives collateral middle cerebral artery anastomoses, explaining macular sparing.',
      innervation: 'Receives primary input from the lateral geniculate nucleus (LGN) and pulvinar, sending feedback projections to parietal, temporal, and superior collicular targets.',
      histology: 'Primary visual cortex contains a macroscopically visible horizontal myelinated band in layer IV—the stria of Gennari—giving rise to the name striate cortex.',
      clinicalSummary: 'Unilateral occipital infarction causes contralateral homonymous hemianopia with macular sparing; bilateral lesions produce cortical blindness with preserved pupillary light reflexes.',
      pathologies: [
        { name: 'Homonymous Hemianopia (Macular Sparing)', desc: 'PCA occlusion causes contralateral visual hemifield loss while dual occipital-pole perfusion often preserves central vision.' },
        { name: 'Anton Syndrome', desc: 'Bilateral occipital lesions produce cortical blindness accompanied by anosognosia (denial of blindness) and visual confabulation.' },
        { name: 'Migraine Visual Aura', desc: 'Cortical spreading depression across occipital cortex generates scintillating scotomas and fortification spectra.' }
      ],
      diagnostics: 'Automated visual perimetry, visual evoked potentials (VEP), and brain MRI/MRA evaluating the posterior cerebral arteries.'
    },

    UBERON_0003027: {
      summary: 'Arch-shaped limbic cortex wrapping dorsally around the corpus callosum, bridging prefrontal cognitive control, affective pain processing, autonomic regulation, and the default mode network.',
      location: 'Located on the medial hemispheric wall immediately superior to the callosal sulcus and inferior to the cingulate sulcus, spanning medial frontal and parietal lobes.',
      metrics: [
        { label: 'Brodmann Areas', value: 'BA 23, 24, 25, 29–33' },
        { label: 'Functional Subdivisions', value: 'Anterior (ACC) / Mid / Posterior (PCC)' },
        { label: 'Core Circuits', value: 'Papez circuit / Salience network' },
        { label: 'Primary Supply', value: 'Pericallosal artery (ACA)' }
      ],
      functions: [
        'Anterior cingulate cortex (ACC) drives conflict monitoring, error detection, motivation, and affective pain processing',
        'Subgenual cingulate cortex (BA 25) regulates emotional valence and visceral autonomic output',
        'Posterior cingulate cortex (PCC) anchors the default mode network (DMN), supporting autobiographical memory and self-referential thought'
      ],
      physiology: 'The cingulum bundle links prefrontal cortex, cingulate cortex, and parahippocampal gyrus within the classic Papez circuit. Dorsal ACC increases firing during response conflict to recruit dorsolateral prefrontal cognitive control.',
      bloodSupply: 'Pericallosal and callosomarginal branches of the anterior cerebral artery, with minor posterior contribution from the posterior cerebral artery.',
      innervation: 'Reciprocally connected with anterior thalamic nuclei, amygdala, prefrontal cortex, insula, and hippocampal formation.',
      histology: 'Mesocortex (transitional between allocortex and neocortex); layer V of the anterior cingulate contains specialized spindle-shaped von Economo neurons.',
      clinicalSummary: 'Bilateral anterior cingulate damage causes akinetic mutism; subgenual cingulate cortex (BA 25) is an investigational deep brain stimulation (DBS) target for refractory depression.',
      pathologies: [
        { name: 'Akinetic Mutism', desc: 'Bilateral medial frontal/ACC injury leaves patients awake yet lacking spontaneous motor or verbal initiation.' },
        { name: 'Chronic Pain Affective Dysregulation & Depression', desc: 'ACC hyperexcitability amplifies pain unpleasantness, while BA 25 metabolic dysregulation characterizes severe major depression.' }
      ],
      diagnostics: 'Resting-state fMRI (default mode and salience networks), FDG-PET, and sagittal structural MRI.'
    },

    UBERON_0002421: {
      summary: 'Arch-shaped medial temporal allocortical complex (hippocampus proper, dentate gyrus, and subiculum) essential for consolidating short-term experiences into long-term declarative memory and constructing spatial cognitive maps.',
      location: 'Forms the floor and medial wall of the inferior (temporal) horn of the lateral ventricle, curving posterosuperiorly into the crus of the fornix.',
      metrics: [
        { label: 'Unilateral Volume', value: '≈ 3.0–3.5 cm³' },
        { label: 'Classic Circuit', value: 'Trisynaptic loop (EC→DG→CA3→CA1)' },
        { label: 'Signature Rhythm', value: 'Theta oscillation (4–8 Hz)' },
        { label: 'Primary Supply', value: 'Anterior choroidal artery / PCA' }
      ],
      functions: [
        'Encodes newly acquired episodic and semantic memories and transfers them to neocortex via systems consolidation',
        'Place cells coordinate with entorhinal grid cells to construct allocentric spatial navigation maps',
        'Subgranular zone of the dentate gyrus retains adult neurogenesis, supporting pattern separation and HPA-axis stress feedback inhibition'
      ],
      physiology: 'Entorhinal perforant-path inputs enter the dentate gyrus (pattern separation), project via mossy fibers to CA3 (autoassociative network), and relay via Schaffer collaterals to CA1 and subiculum for cortical output. NMDA receptor-dependent long-term potentiation (LTP) underpins synaptic memory encoding.',
      bloodSupply: 'Hippocampal branches of the posterior cerebral artery and anterior choroidal artery; CA1 is exceptionally vulnerable to hypoxia-ischemia (Sommer sector).',
      innervation: 'Projects via the fornix to the mammillary bodies and septal nuclei; receives cholinergic medial septal input driving theta oscillations.',
      histology: 'Classic three-layered archicortex (molecular, pyramidal, polymorphic layers), with the dentate gyrus and cornu Ammonis interlocking as two C-shaped laminae.',
      clinicalSummary: 'Bilateral hippocampal resection or severe injury causes profound anterograde amnesia (inability to form new declarative memories) while sparing procedural skill learning.',
      pathologies: [
        { name: 'Early Atrophy in Alzheimer Disease', desc: 'Entorhinal cortex and hippocampal CA1/subiculum degenerate earliest, presenting with impaired recent episodic memory.' },
        { name: 'Hippocampal Sclerosis & Mesial TLE', desc: 'Neuronal loss with gliosis appears on MRI as hippocampal volume loss and FLAIR hyperintensity.' },
        { name: 'Selective Hypoxic-Ischemic Injury', desc: 'Following cardiac arrest, CA1 pyramidal neurons undergo delayed excitotoxic necrosis first.' }
      ],
      diagnostics: 'Oblique coronal high-resolution hippocampal MRI (MTA visual rating) and episodic memory testing (RAVLT / MoCA delayed recall).'
    },

    UBERON_0001954: {
      summary: 'Ram’s-horn-shaped pyramidal cell subfields (CA1, CA2, CA3) of the hippocampus proper mediating associative pattern completion, temporal sequence coding, and precision output to neocortex.',
      location: 'Forms the core rolled lamina of the hippocampal formation, interlocked between the dentate hilus and the subiculum.',
      metrics: [
        { label: 'Major Subfields', value: 'CA1 / CA2 / CA3' },
        { label: 'Key Synapse', value: 'Schaffer collateral (CA3→CA1)' },
        { label: 'Ischemic Vulnerability', value: 'CA1 (Sommer sector)' },
        { label: 'Neurotransmitter', value: 'Glutamate (NMDA/AMPA)' }
      ],
      functions: [
        'CA3 leverages dense recurrent collaterals for pattern completion, retrieving whole memories from partial cues',
        'CA2 specializes in social recognition memory and exhibits relative resistance to ischemic excitotoxicity',
        'CA1 integrates direct entorhinal input with CA3 retrieval signals, comparing expectation against experience before projecting to the subiculum and neocortex'
      ],
      physiology: 'The CA3→CA1 synapse is the canonical model of Hebbian long-term potentiation (LTP); sharp-wave ripples (SWRs, 150–250 Hz) during quiet rest and slow-wave sleep drive compressed memory replay and consolidation.',
      bloodSupply: 'Microvascular arcades of PCA hippocampal branches; CA1 exhibits sparser capillary density and high glutamate receptor density.',
      innervation: 'Receives dentate mossy fibers, direct entorhinal projections, and basal forebrain cholinergic modulation.',
      histology: 'Compact band of large pyramidal neurons; CA3 pyramidal somata are largest and bear complex thorny excrescences receiving mossy-fiber terminals.',
      clinicalSummary: 'Selective CA1 and CA3 pyramidal neuronal loss is a defining pathological hallmark of hippocampal sclerosis, post-anoxic amnesia, and neurodegenerative dementia.',
      pathologies: [
        { name: 'ILAE Type 1 Hippocampal Sclerosis', desc: 'Severe neuronal loss in CA1 and CA4 represents the most frequent pathology in drug-resistant mesial temporal lobe epilepsy.' },
        { name: 'Transient Global Amnesia (TGA)', desc: 'Reversible punctate CA1 diffusion restriction on DWI MRI causes hours of acute anterograde amnesia.' }
      ],
      diagnostics: 'High-field 3T/7T hippocampal subfield MRI; DWI sequence (detecting punctate CA1 hyperintensity 24–72 hours after TGA onset).'
    },

    UBERON_0001876: {
      summary: 'Almond-shaped subcortical nuclear complex in the anterior medial temporal lobe serving as the core hub for fear conditioning, threat detection, emotional valence assignment, and emotional memory enhancement.',
      location: 'Positioned immediately anterior to the hippocampal head and anterosuperior to the tip of the inferior ventricular horn, deep to the uncus.',
      metrics: [
        { label: 'Unilateral Volume', value: '≈ 1.4–1.8 cm³' },
        { label: 'Nuclear Groups', value: 'Basolateral / Central / Corticomedial' },
        { label: 'Major Pathways', value: 'Stria terminalis / Ventral amygdalofugal' },
        { label: 'Primary Supply', value: 'Anterior choroidal artery' }
      ],
      functions: [
        'Basolateral complex (BLA) integrates multimodal sensory and prefrontal inputs to pair stimuli with emotional significance',
        'Central nucleus (CeA) drives hypothalamus, periaqueductal gray, and brainstem to trigger freezing, tachycardia, and HPA-axis stress responses',
        'Modulates hippocampal consolidation to strengthen long-term memory for emotionally salient events'
      ],
      physiology: 'Threat cues trigger rapid vigilance within tens of milliseconds via a fast subcortical thalamus→amygdala "low road," while a slower thalamus→sensory cortex→prefrontal→amygdala "high road" provides contextual appraisal and fear extinction.',
      bloodSupply: 'Primarily the anterior choroidal artery (from the internal carotid artery), supplemented by deep perforators of the middle cerebral artery.',
      innervation: 'Bidirectionally connected with ventromedial prefrontal cortex (vmPFC), hippocampus, hypothalamus, locus coeruleus, and brainstem autonomic nuclei.',
      histology: 'Basolateral nuclei exhibit cortex-like glutamatergic architecture, whereas central and medial nuclei display striatum-like GABAergic projection architecture.',
      clinicalSummary: 'Amygdala hyperactivity characterizes anxiety disorders and PTSD, whereas bilateral destruction produces emotional blunting and loss of fear.',
      pathologies: [
        { name: 'Klüver-Bucy Syndrome', desc: 'Bilateral anterior temporal and amygdala lesions cause placidity, hyperorality, visual agnosia, and hypersexuality.' },
        { name: 'PTSD & Anxiety Disorders', desc: 'Impaired top-down prefrontal inhibition over the amygdala leads to defective fear extinction and hypervigilance.' }
      ],
      diagnostics: 'Structural and functional MRI (emotional face-processing paradigms) alongside standardized neuropsychiatric rating scales.'
    },

    UBERON_0001873: {
      summary: 'C-shaped dorsal striatal nucleus of the basal ganglia deeply interconnected with prefrontal cortex to govern goal-directed behavior, cognitive flexibility, procedural habit formation, and oculomotor control.',
      location: 'Arches along the lateral margin of the thalamus and lateral ventricle wall, divided into a head (bulging into the frontal horn), body, and tail (coursing along the roof of the inferior horn to the amygdala).',
      metrics: [
        { label: 'Anatomical Parts', value: 'Head / Body / Tail' },
        { label: 'Principal Neurons', value: 'Medium spiny neurons (MSN, 95%)' },
        { label: 'Primary Transmitters', value: 'GABA / Dopamine modulation' },
        { label: 'Primary Supply', value: 'Recurrent artery of Heubner / Lenticulostriate' }
      ],
      functions: [
        'Forms the associative cortico–basal ganglia–thalamocortical loop mediating rule switching, planning, and reward-based learning',
        'Pairs with the putamen as the neostriatum, serving as the primary input gateway of the basal ganglia',
        'Contributes to voluntary saccade initiation and spatiotemporal gating of behavioral actions'
      ],
      physiology: 'GABAergic medium spiny neurons (MSNs) segregate into D1-expressing direct-pathway neurons (facilitating action/cognitive release) and D2-expressing indirect-pathway neurons (suppressing competing behaviors), finely balanced by nigrostriatal dopamine.',
      bloodSupply: 'Recurrent artery of Heubner (anteroinferior head) and lateral lenticulostriate branches of the middle cerebral artery (superior head and body).',
      innervation: 'Receives broad frontoparietal association glutamatergic afferents and nigrostriatal dopaminergic input; projects to globus pallidus and substantia nigra pars reticulata.',
      histology: 'Organized into an interdigitated neurochemical mosaic of striosomes (patches) and surrounding matrix.',
      clinicalSummary: 'Selective atrophy of the caudate head is the signature neuroimaging hallmark of Huntington disease.',
      pathologies: [
        { name: 'Huntington Disease (HD)', desc: 'Autosomal dominant HTT CAG-repeat expansion degenerates caudate MSNs, producing "boxcar" frontal horn enlargement on MRI with chorea and neuropsychiatric decline.' },
        { name: 'Obsessive-Compulsive Disorder (OCD)', desc: 'Hyperactivity of the orbitofrontal–caudate–thalamic loop correlates with intrusive thoughts and compulsive rituals.' }
      ],
      diagnostics: 'Brain MRI measuring the bicaudate ratio; HTT genetic testing for Huntington disease.'
    },

    UBERON_0001874: {
      summary: 'Large lateral division of the lentiform nucleus forming the dorsal striatum with the caudate nucleus; receives sensorimotor cortical input to calibrate movement amplitude, velocity, and muscle tone.',
      location: 'Situated deep to the insular cortex and medial to the external capsule, separated medially from the globus pallidus by the lateral medullary lamina and continuous anteroinferiorly with the caudate head.',
      metrics: [
        { label: 'Classification', value: 'Lateral lentiform / Dorsal striatum' },
        { label: 'Major Inputs', value: 'Motor cortex / Substantia nigra (SNc)' },
        { label: 'Neurotransmitters', value: 'GABA (modulated by DA/ACh)' },
        { label: 'Primary Supply', value: 'Lateral lenticulostriate arteries (MCA)' }
      ],
      functions: [
        'Regulates fluidity of movement initiation, amplitude, rhythm, and balanced muscle tone',
        'Supports procedural motor skill acquisition and automated habit execution',
        'Collaborates with the globus pallidus to select target movements while suppressing unwanted involuntary motion'
      ],
      physiology: 'Substantia nigra pars compacta releases dopamine into the putamen via the nigrostriatal tract, exciting the D1 direct pathway and inhibiting the D2 indirect pathway to facilitate thalamocortical motor drive. Dopamine depletion shifts balance toward excessive inhibition, causing bradykinesia and rigidity.',
      bloodSupply: 'Lateral lenticulostriate arteries (Charcot arteries of cerebral hemorrhage) arising perpendicularly from the M1 segment of the middle cerebral artery, predisposing to hypertensive microaneurysms.',
      innervation: 'Receives glutamatergic input from primary motor, premotor, and somatosensory cortices plus dopaminergic input from SNc; projects to GPe and GPi.',
      histology: 'Dense GABAergic medium spiny neurons interwoven with large aspiny cholinergic interneurons forming intricate local microcircuits.',
      clinicalSummary: 'The putamen is the most frequent site of hypertensive intracerebral hemorrhage and the earliest, most severely dopamine-depleted striatal zone in Parkinson disease.',
      pathologies: [
        { name: 'Hypertensive Putaminal Hemorrhage', desc: 'Rupture of lenticulostriate vessels frequently compresses the adjacent internal capsule, causing acute contralateral hemiplegia, hemisensory loss, and hemianopia.' },
        { name: 'Parkinson Disease (PD)', desc: 'Marked loss of dopaminergic terminals in the posterior putamen produces bradykinesia, lead-pipe/cogwheel rigidity, and resting tremor.' }
      ],
      diagnostics: 'Emergent non-contrast head CT for acute hematoma detection; DAT-SPECT imaging assessing striatal dopaminergic terminal integrity.'
    },

    UBERON_0001875: {
      summary: 'Medial division of the lentiform nucleus comprising external (GPe) and internal (GPi) segments, serving as the primary inhibitory output hub of the basal ganglia gating thalamic motor release.',
      location: 'Lies medial to the putamen and lateral to the genu and posterior limb of the internal capsule; appears pale on fresh section due to abundant traversing myelinated fibers.',
      metrics: [
        { label: 'Subdivisions', value: 'External (GPe) / Internal (GPi)' },
        { label: 'Neurotransmitter', value: 'GABA (high tonic firing)' },
        { label: 'Core Output', value: 'GPi → Thalamic VA/VL nuclei' },
        { label: 'Primary Supply', value: 'Anterior choroidal / Lenticulostriate' }
      ],
      functions: [
        'GPi exerts continuous tonic GABAergic inhibition ("brake") on motor thalamus to prevent involuntary movements',
        'Direct-pathway activation transiently inhibits GPi (disinhibition), releasing thalamic excitation of motor cortex to initiate desired actions',
        'GPe regulates the indirect pathway via the subthalamic nucleus (STN) to reinforce suppression of competing movements'
      ],
      physiology: 'Pallidal neurons fire tonically at 60–80 Hz at rest. Direct striatal input creates brief pauses in GPi discharge, opening precise temporal windows for selected motor programs.',
      bloodSupply: 'Anterior choroidal artery (primarily supplying GPi) and lenticulostriate branches of the middle cerebral artery (supplying GPe).',
      innervation: 'Receives afferents from the striatum (caudate/putamen) and subthalamic nucleus; GPi projects via the ansa lenticularis and lenticular fasciculus to thalamic VA/VL nuclei.',
      histology: 'Large GABAergic neurons with long dendrites enveloped by dense myelinated efferent fascicles.',
      clinicalSummary: 'The globus pallidus is selectively vulnerable to carbon monoxide poisoning and hypoxia, and GPi is a premier surgical target for deep brain stimulation (DBS) in Parkinson disease and dystonia.',
      pathologies: [
        { name: 'Carbon Monoxide Pallidal Necrosis', desc: 'Acute CO intoxication produces symmetric bilateral T2/FLAIR hyperintensity in the globus pallidus on MRI, often with delayed parkinsonism.' },
        { name: 'Dystonia & Levodopa-Induced Dyskinesia', desc: 'Abnormal oscillatory GPi firing drives sustained twisting postures and dyskinesias responsive to GPi-DBS.' }
      ],
      diagnostics: 'Brain MRI (T2/FLAIR/SWI evaluating iron deposition and bilateral pallidal lesions); stereotactic microelectrode recording during DBS.'
    },

    UBERON_0001882: {
      summary: 'Core nucleus of the ventral striatum situated where the caudate head and putamen fuse anteroinferiorly, acting as the central hub for reward processing, incentive salience, pleasure anticipation, and reinforcement learning.',
      location: 'Positioned inferior to the anterior limb of the internal capsule and lateral to the septum pellucidum, subdivided into a Core and Shell.',
      metrics: [
        { label: 'Classification', value: 'Ventral striatum' },
        { label: 'Subdivisions', value: 'Core (motor action) / Shell (limbic reward)' },
        { label: 'Core Pathway', value: 'Mesolimbic dopamine tract (VTA→NAc)' },
        { label: 'Primary Supply', value: 'Recurrent artery of Heubner (ACA)' }
      ],
      functions: [
        'Encodes reward prediction error and incentive salience ("wanting" motivational drive)',
        'Integrates contextual and affective signals from prefrontal cortex, hippocampus, and amygdala into approach behavior',
        'Mediates reinforcement learning for both natural rewards (food, social bonding) and addictive substances'
      ],
      physiology: 'Ventral tegmental area (VTA) dopaminergic neurons fire phasic bursts into the nucleus accumbens upon unexpected reward cues, reshaping D1/D2 medium spiny neuron synaptic plasticity to reinforce goal-seeking behaviors.',
      bloodSupply: 'Recurrent artery of Heubner and fine anterior perforated substance branches of the anterior cerebral artery.',
      innervation: 'Receives VTA dopaminergic input alongside glutamatergic projections from vmPFC, basolateral amygdala, and hippocampal subiculum; outputs to ventral pallidum.',
      histology: 'Resembles dorsal striatum, dominated by GABAergic medium spiny neurons enriched in dopamine and opioid receptors.',
      clinicalSummary: 'Hijacking of nucleus accumbens synaptic plasticity underlies substance addiction and relapse, whereas blunted signaling contributes to anhedonia in major depression.',
      pathologies: [
        { name: 'Substance & Behavioral Addiction', desc: 'Drugs of abuse trigger supraphysiological accumbal dopamine surges, driving compulsive drug-seeking and cue-induced relapse.' },
        { name: 'Anhedonia', desc: 'Blunted reward-anticipation signaling in major depressive disorder and schizophrenia manifests as diminished motivation and pleasure.' }
      ],
      diagnostics: 'Monetary incentive delay fMRI paradigms and dopamine-receptor PET imaging (research and specialized clinical evaluation).'
    },

    UBERON_0001894: {
      summary: 'Deep midline brain division situated between the telencephalon and midbrain, comprising the thalamus, hypothalamus, epithalamus (pineal gland), and subthalamus to coordinate sensory relay, homeostasis, endocrine axes, and circadian rhythms.',
      location: 'Surrounds the lateral walls and floor of the third ventricle, roofed by the cerebral hemispheres and corpus callosum and continuous inferiorly with the midbrain.',
      metrics: [
        { label: 'Four Divisions', value: 'Thalamus / Hypothalamus / Epithalamus / Subthalamus' },
        { label: 'Central Cavity', value: 'Third ventricle' },
        { label: 'Embryonic Origin', value: 'Posterior prosencephalon' },
        { label: 'Primary Supply', value: 'Circle of Willis perforators / PCA' }
      ],
      functions: [
        'Thalamus serves as the obligatory sensory relay and attentional gate for all modalities except olfaction',
        'Hypothalamo-pituitary axis maintains thermoregulation, feeding, fluid-electrolyte balance, autonomic tone, and endocrine homeostasis',
        'Epithalamic pineal gland governs circadian timing; subthalamic nucleus modulates basal ganglia motor braking'
      ],
      physiology: 'The diencephalon integrates somatic, visceral, and arousal signals ascending from the brainstem and spinal cord, distributing them across neocortex and limbic networks to sustain conscious wakefulness and systemic homeostasis.',
      bloodSupply: 'Thalamoperforating, thalamogeniculate, and posterior choroidal branches of the posterior cerebral artery plus posterior communicating artery perforators.',
      innervation: 'Extensively interconnected with all cortical lobes, basal ganglia, limbic system, brainstem reticular formation, and spinal autonomic centers.',
      histology: 'Composed of sharply demarcated gray matter nuclear groups interwoven with dense white matter laminae (internal medullary lamina, thalamic radiations).',
      clinicalSummary: 'Even small deep perforator strokes or midline neoplasms in the diencephalon can produce profound coma, panhypopituitarism, sensory loss, or movement disorders.',
      pathologies: [
        { name: 'Artery of Percheron Infarction', desc: 'Occlusion of a single anatomic variant trunk causes bilateral paramedian thalamic/midbrain infarction with acute coma, vertical gaze palsy, and amnesia.' },
        { name: 'Wernicke Encephalopathy', desc: 'Thiamine (vitamin B1) deficiency injures mammillary bodies and periventricular gray, causing the triad of ophthalmoplegia, ataxia, and confusion.' }
      ],
      diagnostics: 'Brain MRI (axial/coronal FLAIR and DWI are highly sensitive for symmetric bilateral diencephalic pathology).'
    },

    UBERON_0001897: {
      summary: 'Largest ovoid paired nuclear complex of the diencephalon, serving as the master hub for sensory relay, motor feedback integration, sleep-wake oscillation, and cortical attentional gating.',
      location: 'Paired on either side of the third ventricle medial to the posterior limb of the internal capsule, frequently bridged across the midline by the interthalamic adhesion.',
      metrics: [
        { label: 'Anteroposterior Length', value: '≈ 3.0–3.5 cm' },
        { label: 'Nuclear Groups', value: 'Anterior / Medial / Lateral / Geniculate' },
        { label: 'Sleep Signature', value: 'Sleep spindles (12–14 Hz)' },
        { label: 'Primary Supply', value: 'PCA perforators / Posterior communicating' }
      ],
      functions: [
        'Specific relay nuclei: VPL/VPM (somatosensory), LGN (vision), MGN (audition), VA/VL (basal ganglia and cerebellar motor feedback)',
        'Association nuclei (mediodorsal MD, pulvinar) coordinate cognition, attentional focus, and transthalamic corticocortical communication',
        'Thalamic reticular nucleus (TRN) acts as an inhibitory gate regulating sensory filtering and generating sleep spindles'
      ],
      physiology: 'Thalamic relay neurons operate in two firing modes: tonic linear transmission during wakefulness for faithful sensory fidelity, and rhythmic burst firing during non-REM sleep paced by the thalamic reticular nucleus to gate out external sensory noise.',
      bloodSupply: 'Thalamoperforating, thalamogeniculate, and posterior choroidal branches of the posterior cerebral artery, plus the tuberothalamic artery from the posterior communicating artery.',
      innervation: 'Nearly every thalamic nucleus forms tight reciprocal thalamocortical loops with dedicated cortical regions.',
      histology: 'Y-shaped internal medullary lamina partitions anterior, medial, and lateral nuclear groups, sheathed laterally by the GABAergic thalamic reticular nucleus.',
      clinicalSummary: 'Ventral posterior thalamic stroke causes contralateral hemisensory loss that may evolve weeks later into severe, refractory central post-stroke (thalamic) pain.',
      pathologies: [
        { name: 'Dejerine-Roussy Syndrome (Thalamic Pain)', desc: 'Thalamogeniculate artery infarction yields contralateral hemianesthesia followed by spontaneous burning pain and allodynia.' },
        { name: 'Fatal Familial Insomnia (FFI)', desc: 'Prion neurodegeneration selectively destroying anteroventral and mediodorsal thalamic nuclei causes intractable insomnia and dysautonomia.' }
      ],
      diagnostics: 'High-resolution brain MRI (identifying lacunar thalamic infarcts), somatosensory evoked potentials (SSEP), and polysomnography (PSG).'
    },

    UBERON_0001898: {
      summary: 'Compact yet vital homeostatic command center orchestrating core body temperature, feeding, fluid-electrolyte balance, circadian rhythm, stress response, and endocrine axes via the pituitary and descending autonomic pathways.',
      location: 'Situated anteroinferior to the thalamus along the lower walls and floor of the third ventricle, adjacent anteriorly to the optic chiasm and linked inferiorly to the pituitary via the infundibular stalk.',
      metrics: [
        { label: 'Weight', value: '≈ 4 g (0.3% of brain mass)' },
        { label: 'Key Nuclei', value: 'SCN / Paraventricular / Arcuate' },
        { label: 'Circadian Pacemaker', value: 'Suprachiasmatic nucleus (SCN)' },
        { label: 'Endocrine Axes', value: 'HPA / HPT / HPG / GH' }
      ],
      functions: [
        'Suprachiasmatic nucleus (SCN) receives retinal photic input to synchronize systemic 24-hour circadian rhythms',
        'Supraoptic and paraventricular nuclei synthesize ADH (vasopressin) and oxytocin for neurohypophyseal release',
        'Arcuate, lateral, and ventromedial nuclei integrate leptin, ghrelin, and glucose signals to regulate appetite and energy balance',
        'Preoptic and posterior hypothalamic zones coordinate heat dissipation and thermogenesis to maintain ~37.0°C core temperature'
      ],
      physiology: 'Hypothalamic neurosecretory neurons release hypophysiotropic hormones (CRH, TRH, GnRH, GHRH, somatostatin, dopamine) into the hypophyseal portal vasculature to control the anterior pituitary, while descending fibers regulate brainstem and spinal sympathetic/parasympathetic preganglionic neurons.',
      bloodSupply: 'Dense microvascular plexus from the Circle of Willis (anterior communicating, ACA, posterior communicating, and superior hypophyseal arteries); circumventricular zones lack a tight blood-brain barrier to directly sample plasma osmolality and hormones.',
      innervation: 'Reciprocally linked with limbic structures (amygdala, hippocampus), brainstem nucleus tractus solitarius, and retina (retinohypothalamic tract).',
      histology: 'Comprises more than a dozen cytoarchitectonically distinct neuroendocrine and autonomic regulatory nuclei.',
      clinicalSummary: 'Hypothalamic injury (craniopharyngioma, inflammation, trauma) produces diabetes insipidus, poikilothermia, hypersomnolence, hypothalamic obesity, and multi-axis hypopituitarism.',
      pathologies: [
        { name: 'Central Diabetes Insipidus', desc: 'Injury to supraoptic/paraventricular nuclei or pituitary stalk impairs ADH secretion, causing marked polyuria and dilute urine.' },
        { name: 'Narcolepsy Type 1', desc: 'Selective loss of lateral hypothalamic orexin (hypocretin) neurons causes irresistible daytime sleepiness and cataplexy.' }
      ],
      diagnostics: 'Contrast-enhanced sellar MRI, water-deprivation/desmopressin testing, pituitary-target hormone panels, and CSF orexin measurement.'
    },

    UBERON_0001905: {
      summary: 'Pinecone-shaped midline neuroendocrine gland of the posterior epithalamus that synthesizes and secretes melatonin in darkness to communicate light-dark circadian timing throughout the body.',
      location: 'Rests in the midline depression between the superior colliculi beneath the posterior roof of the third ventricle and inferior to the great cerebral vein of Galen.',
      metrics: [
        { label: 'Size', value: '≈ 5–8 mm' },
        { label: 'Weight', value: '≈ 100–150 mg' },
        { label: 'Primary Hormone', value: 'Melatonin' },
        { label: 'Blood-Brain Barrier', value: 'Absent (circumventricular organ)' }
      ],
      functions: [
        'Converts tryptophan via serotonin into melatonin in response to darkness, releasing it directly into blood and CSF',
        'Assists the suprachiasmatic nucleus in entraining sleep-wake cycles and seasonal biological rhythms',
        'Secretes indolamine derivatives with antioxidant and cytoprotective properties'
      ],
      physiology: 'Light inhibits melatonin via a multisynaptic circuit: intrinsically photosensitive retinal ganglion cells → hypothalamic SCN → paraventricular nucleus → upper thoracic intermediolateral cell column → superior cervical ganglion postganglionic sympathetic fibers → pineal β1-adrenoceptors. In darkness, sympathetic norepinephrine activates rate-limiting AANAT to drive nocturnal melatonin peaking.',
      bloodSupply: 'Medial posterior choroidal branches of the posterior cerebral artery, providing extraordinarily high perfusion per gram (second only to the kidney).',
      innervation: 'Innervated predominantly by postganglionic noradrenergic sympathetic fibers from the superior cervical ganglia.',
      histology: 'Composed of pinealocytes and interstitial astrocytes; adult glands commonly accumulate calcified concretions (corpora arenacea / brain sand) serving as a natural midline CT landmark.',
      clinicalSummary: 'Pineal region masses compress the cerebral aqueduct causing obstructive hydrocephalus and compress the dorsal midbrain tectum producing classic Parinaud syndrome.',
      pathologies: [
        { name: 'Parinaud Syndrome (Dorsal Midbrain Syndrome)', desc: 'Mass compression of the superior colliculi and posterior commissure yields upgaze palsy, light-near pupillary dissociation, and convergence-retraction nystagmus.' },
        { name: 'Pineal Germinoma', desc: 'Midline germ-cell neoplasm of adolescents presenting with obstructive hydrocephalus, headache, and precocious or delayed puberty.' }
      ],
      diagnostics: 'Head CT (shifted pineal calcification indicating mass effect), contrast-enhanced pineal/sellar MRI, and CSF AFP/β-hCG tumor markers.'
    },

    UBERON_0002038: {
      summary: 'Darkly pigmented neuromelanin-rich band in the ventral midbrain divided into the dopaminergic pars compacta (SNc) and GABAergic pars reticulata (SNr), critical for smooth motor initiation and vigor.',
      location: 'Spans symmetrically across the midbrain between the cerebral peduncle (crus cerebri) ventrally and the midbrain tegmentum dorsally.',
      metrics: [
        { label: 'Subdivisions', value: 'Pars compacta (SNc) / Pars reticulata (SNr)' },
        { label: 'Core Transmitters', value: 'Dopamine (SNc) / GABA (SNr)' },
        { label: 'Signature Pigment', value: 'Neuromelanin' },
        { label: 'Primary Supply', value: 'PCA / Basilar perforators' }
      ],
      functions: [
        'Pars compacta (SNc) supplies dopamine via the nigrostriatal tract to caudate and putamen, balancing direct and indirect motor pathways',
        'Pars reticulata (SNr), homologous to GPi, serves as a major basal ganglia output nucleus inhibiting superior colliculus and thalamus to gate saccades and head/neck movement',
        'Contributes to temporal action coding and reward-guided motor habit learning'
      ],
      physiology: 'SNc dopaminergic neurons sustain high metabolic demand across massive unmyelinated axonal arbors; oxidative dopamine byproducts polymerize into neuromelanin, imparting the nucleus’s macroscopic dark pigmentation.',
      bloodSupply: 'Interpeduncular perforators from the P1 segment of the posterior cerebral artery and branches of the posterior choroidal arteries.',
      innervation: 'Receives inhibitory input from striatum and GPe plus excitatory input from the subthalamic nucleus; SNc projects rostrally to dorsal striatum.',
      histology: 'Large SNc somata laden with neuromelanin granules; Parkinson disease displays intracellular eosinophilic Lewy bodies (α-synuclein aggregates).',
      clinicalSummary: 'Classic cardinal motor signs of Parkinson disease emerge once 50–70% of nigral dopaminergic neurons have degenerated.',
      pathologies: [
        { name: 'Parkinson Disease', desc: 'Nigral depigmentation and Lewy body accumulation produce resting tremor, bradykinesia, rigidity, and postural instability.' },
        { name: 'Drug-Induced Parkinsonism', desc: 'Dopamine D2 receptor antagonists (e.g., first-generation antipsychotics) block nigrostriatal transmission, causing reversible extrapyramidal signs.' }
      ],
      diagnostics: 'Neuromelanin-sensitive MRI (NM-MRI) and SWI evaluating loss of the nigrosome-1 "swallow-tail sign"; DAT-SPECT; levodopa challenge.'
    },

    UBERON_0002148: {
      summary: 'Tiny blue-gray nucleus in the dorsal pontine tegmentum along the lateral floor of the fourth ventricle, representing the primary central source of norepinephrine (NE) governing arousal, attentional gain, and stress reactivity.',
      location: 'Paired beneath the superolateral angle of the rhomboid fossa in the upper pons; neuromelanin content lends a pale bluish tint on gross inspection.',
      metrics: [
        { label: 'Unilateral Neurons', value: '≈ 15,000–25,000' },
        { label: 'Core Transmitter', value: 'Norepinephrine (NE)' },
        { label: 'Projection Scope', value: 'Neocortex / Hippocampus / Cerebellum / Cord' },
        { label: 'Primary Supply', value: 'Basilar pontine branches / SCA' }
      ],
      functions: [
        'Maintains wakeful arousal: firing peaks during high vigilance and falls nearly silent during REM sleep',
        'Balances focused exploitation versus environmental exploration via phasic versus tonic discharge modes',
        'Coordinates with the amygdala and hypothalamus during acute stress to boost sympathetic arousal and emotional memory consolidation'
      ],
      physiology: 'Despite numbering only tens of thousands of cells, extensively collateralized locus coeruleus axons innervate virtually the entire neocortex and limbic system, elevating cortical signal-to-noise ratio for salient stimuli.',
      bloodSupply: 'Long circumferential pontine branches of the basilar artery and perforators of the superior cerebellar artery (SCA).',
      innervation: 'Receives afferents from prefrontal cortex, hypothalamic orexin neurons, and medullary paragigantocellular nucleus; projects globally to forebrain, cerebellum, and spinal dorsal horn (descending analgesia).',
      histology: 'Compact cluster of large pigmented catecholaminergic neurons expressing tyrosine hydroxylase (TH) and dopamine β-hydroxylase (DBH).',
      clinicalSummary: 'The locus coeruleus is among the earliest brainstem nuclei affected by tau pathology in Alzheimer disease and α-synuclein pathology in Parkinson disease, and is the principal target of α2-agonist sedatives such as dexmedetomidine.',
      pathologies: [
        { name: 'Prodromal Neurodegenerative Involvement', desc: 'Early LC degeneration in AD and PD manifests as REM sleep behavior disorder, attentional decline, and depression.' },
        { name: 'PTSD & Panic Hyperarousal', desc: 'Noradrenergic hyperreactivity drives exaggerated startle and nightmares (responsive to α1-antagonist prazosin).' }
      ],
      diagnostics: 'Neuromelanin-sensitive LC-MRI contrast ratios; dynamic pupillometry as a noninvasive proxy of phasic LC activity.'
    },

    UBERON_0001896: {
      summary: 'Lowest segment of the brainstem bridging the pons and spinal cord; serves as the vital autonomic center regulating respiratory rhythm, blood pressure, heart rate, swallowing, coughing, and vomiting, and houses the pyramidal decussation.',
      location: 'Positioned immediately superior to the foramen magnum dorsal to the clivus, bounded superiorly by the pontomedullary junction and continuous inferiorly with the C1 spinal cord segment.',
      metrics: [
        { label: 'Length', value: '≈ 2.8–3.2 cm' },
        { label: 'Cranial Nerves', value: 'CN IX, X, XI, XII' },
        { label: 'Vital Nuclei', value: 'NTS / Nucleus ambiguus / pre-Bötzinger' },
        { label: 'Primary Supply', value: 'Vertebral / PICA / Anterior spinal' }
      ],
      functions: [
        'Pre-Bötzinger complex and dorsal/ventral respiratory groups generate and pace automatic breathing rhythm',
        'Nucleus tractus solitarius (NTS) and rostral ventrolateral medulla (RVLM) integrate baroreceptor reflexes to regulate heart rate and vascular resistance',
        'Pyramidal decussation crosses ~85–90% of corticospinal fibers; gracile and cuneate nuclei relay conscious proprioception across the medial lemniscus'
      ],
      physiology: 'Dense long tracts and cranial nerve nuclei IX–XII are packed within a compact cross-section supplied by distinct medial versus lateral arterial territories, yielding textbook crossed brainstem stroke syndromes.',
      bloodSupply: 'Medial medulla via vertebral and anterior spinal artery branches; dorsolateral medulla via the posterior inferior cerebellar artery (PICA) and vertebral artery.',
      innervation: 'Gives rise to glossopharyngeal (IX), vagus (X), spinal accessory (XI), and hypoglossal (XII) nerves while serving as the main ascending/descending conduit.',
      histology: 'Ventral surface displays prominent pyramids and inferior olivary nuclei; dorsal lower medulla shows gracile/cuneate tubercles opening rostrally into the inferior floor of the fourth ventricle.',
      clinicalSummary: 'The medulla is the final bulwark of cardiorespiratory survival; tonsillar herniation through the foramen magnum causes fatal respiratory arrest, while small vessel occlusions yield classic medullary syndromes.',
      pathologies: [
        { name: 'Wallenberg Syndrome (Lateral Medullary)', desc: 'PICA or vertebral occlusion causes vertigo, dysphagia/hoarseness, ipsilateral Horner syndrome, ipsilateral facial and contralateral body pain/temperature loss, and ipsilateral ataxia.' },
        { name: 'Dejerine Syndrome (Medial Medullary)', desc: 'Anterior spinal artery occlusion causes ipsilateral tongue paralysis (deviation toward lesion), contralateral hemiparesis, and contralateral proprioceptive loss.' }
      ],
      diagnostics: 'Thin-slice brainstem DWI-MRI (may require 24–48 h repeat imaging to exclude early false negatives) and vertebrobasilar CTA/MRA.'
    },

    UBERON_0002037: {
      summary: 'Posterior fossa "little brain" accounting for ~10% of brain volume yet housing over half of all central neurons; governs motor coordination, postural balance, error correction, precision timing, and smooth cognitive modulation.',
      location: 'Occupies the posterior cranial fossa dorsal to the pons and medulla, separated superiorly from the occipital lobes by the tentorium cerebelli, comprising a midline vermis and paired hemispheres.',
      metrics: [
        { label: 'Weight', value: '≈ 135–150 g' },
        { label: 'Neuron Share', value: '≈ 70–80% of brain neurons' },
        { label: 'Cortical Layers', value: '3 layers (Molecular / Purkinje / Granular)' },
        { label: 'Deep Nuclei', value: 'Dentate / Emboliform / Globose / Fastigial' }
      ],
      functions: [
        'Continuously compares efference copies of motor commands with proprioceptive feedback to correct trajectory, force, and timing (internal forward models)',
        'Vestibulocerebellum maintains posture and vestibulo-ocular reflex (VOR); spinocerebellum coordinates gait and truncal tone',
        'Cerebrocerebellum supports skilled motor learning, verbal fluency, and non-motor cognitive/affective modulation'
      ],
      physiology: 'Uniform cerebellar microcircuitry integrates mossy-fiber inputs (via granule cell parallel fibers) with climbing-fiber motor error signals from the inferior olive; all cortical computation converges onto the sole cortical output neuron—the GABAergic Purkinje cell—projecting to deep cerebellar nuclei.',
      bloodSupply: 'Superior cerebellar (SCA), anterior inferior cerebellar (AICA), and posterior inferior cerebellar (PICA) arteries with rich pial anastomoses.',
      innervation: 'Linked to midbrain, pons, and medulla via superior, middle, and inferior cerebellar peduncles; double-crossed pathways cause cerebellar lesions to produce ipsilateral ataxia.',
      histology: 'Surface folded into tightly packed parallel folia with branching internal white matter (arbor vitae) beneath a strictly three-layered cortex.',
      clinicalSummary: 'Cerebellar injury produces signature ipsilateral ataxia: dysmetria, intention tremor, dysdiadochokinesia, scanning dysarthria, and wide-based gait.',
      pathologies: [
        { name: 'Acute Cerebellar Infarction / Hemorrhage', desc: 'Beyond vertigo and ataxia, posterior fossa edema can compress the fourth ventricle causing acute obstructive hydrocephalus and brainstem compression—a neurosurgical emergency.' },
        { name: 'Alcoholic Cerebellar Degeneration', desc: 'Chronic ethanol toxicity and thiamine deficiency preferentially injure the anterior superior vermis, causing prominent lower-limb and gait ataxia.' }
      ],
      diagnostics: 'Finger-to-nose, heel-to-shin, rapid alternating movement, and Romberg exams; posterior fossa MRI (superior to CT by avoiding bone beam-hardening artifact).'
    },

    UBERON_0002245: {
      summary: 'Expansive lateral cerebrocerebellar (neocerebellar) hemispheres flanking the midline vermis, specialized for ipsilateral limb dexterity, visuomotor coordination, millisecond timing, and higher-order cognitive-affective smoothing.',
      location: 'Positioned symmetrically lateral to the cerebellar vermis, receiving massive contralateral cerebral cortical input relayed via pontine nuclei through the middle cerebellar peduncle.',
      metrics: [
        { label: 'Functional Division', value: 'Neocerebellum / Cerebrocerebellum' },
        { label: 'Primary Output Nucleus', value: 'Dentate nucleus' },
        { label: 'Dominant Circuit', value: 'Cortico–ponto–cerebello–thalamic loop' },
        { label: 'Clinical Laterality', value: 'Ipsilateral appendicular ataxia' }
      ],
      functions: [
        'Plans and coordinates multijoint skilled movements of ipsilateral limbs (e.g., musical performance, precision grasping)',
        'Forms closed loops with prefrontal and parietal association cortices supporting verbal fluency, sequence prediction, and affective modulation',
        'Relays precision timing corrections via the dentate nucleus and red nucleus/thalamic VL to contralateral motor cortex'
      ],
      physiology: 'The neocerebellum co-expanded evolutionarily with prefrontal cortex; each hemisphere receives crossed pontocerebellar input from the contralateral cerebrum and sends crossed superior cerebellar peduncle output back to that same cerebral hemisphere, yielding net ipsilateral limb control.',
      bloodSupply: 'Superior cerebellar artery (superior surface) and PICA/AICA (inferior surface).',
      innervation: 'Primary afferents arrive via pontocerebellar fibers in the middle cerebellar peduncle; primary efferents exit the dentate nucleus via the superior cerebellar peduncle to contralateral thalamic VL.',
      histology: 'Densely arrayed horizontal cerebellar folia enclosing the deeply convoluted, purse-shaped dentate nucleus.',
      clinicalSummary: 'Hemispheric lesions predominantly cause ipsilateral appendicular ataxia (dysmetria, intention tremor), contrasting with vermian lesions that cause truncal and gait instability.',
      pathologies: [
        { name: 'Cerebellar Cognitive Affective Syndrome (Schmahmann)', desc: 'Posterior cerebellar hemispheric injury impairs executive function, visuospatial processing, linguistic grammar, and affective regulation.' },
        { name: 'Pilocytic Astrocytoma', desc: 'Common benign pediatric cystic-solid hemispheric tumor presenting with ipsilateral limb clumsiness and raised intracranial pressure.' }
      ],
      diagnostics: 'Focused cerebellar neurological examination and contrast-enhanced brain MRI.'
    },

    UBERON_0002285: {
      summary: 'Paired C-shaped cerebrospinal fluid (CSF) chambers deep within each cerebral hemisphere housing extensive choroid plexus for CSF secretion, mechanical buoyancy, and intracranial pressure homeostasis.',
      location: 'Embedded within both cerebral hemispheres with frontal (anterior) horn, central body, occipital (posterior) horn, and temporal (inferior) horn; communicates with the third ventricle via the interventricular foramen of Monro.',
      metrics: [
        { label: 'Daily CSF Production', value: '≈ 450–500 mL/day' },
        { label: 'Total CNS CSF Volume', value: '≈ 130–150 mL' },
        { label: 'Normal Opening Pressure', value: '80–180 mmH₂O' },
        { label: 'Outlet Foramen', value: 'Interventricular foramen (Monro)' }
      ],
      functions: [
        'Choroid plexus epithelium actively secretes clear CSF, turning over total volume roughly 3–4 times daily',
        'Provides mechanical buoyancy (reducing effective 1,400 g brain weight to ~50 g) and shock absorption',
        'Facilitates parenchymal metabolic waste clearance (glymphatic system) and extracellular chemical homeostasis'
      ],
      physiology: 'CSF produced by lateral ventricular choroid plexus flows through the foramina of Monro into the third ventricle, via the cerebral aqueduct into the fourth ventricle, exits through the median (Magendie) and lateral (Luschka) apertures into the subarachnoid space, and is reabsorbed via arachnoid granulations into the superior sagittal sinus.',
      bloodSupply: 'Anterior choroidal artery (internal carotid branch) and posterior choroidal arteries (PCA branches) perfuse the choroid plexus.',
      innervation: 'Choroid plexus secretion is modulated by sympathetic and parasympathetic fibers; ependymal cilia assist directional CSF propulsion.',
      histology: 'Lined by a single layer of ciliated cuboidal-to-columnar ependymal cells; the lateral subventricular zone (SVZ) harbors a neural stem cell niche.',
      clinicalSummary: 'Impaired CSF flow or reabsorption produces ventricular enlargement (hydrocephalus), one of the most frequent acute and chronic neurosurgical conditions.',
      pathologies: [
        { name: 'Normal Pressure Hydrocephalus (NPH)', desc: 'Communicating hydrocephalus in older adults presenting with the classic triad of magnetic gait apraxia, cognitive decline, and urinary incontinence ("wet, wobbly, wacky").' },
        { name: 'Obstructive Hydrocephalus', desc: 'Aqueductal stenosis or mass obstruction of the foramen of Monro causes acute ventricular dilation, severe headache, vomiting, and obtundation.' }
      ],
      diagnostics: 'Head CT/MRI calculating Evans index (>0.30 indicates ventriculomegaly); lumbar puncture manometry and high-volume tap test (NPH).'
    },

    UBERON_0002360: {
      summary: 'Three-layered connective tissue membranes (dura mater, arachnoid mater, pia mater) enveloping the brain and spinal cord to provide mechanical protection, house CSF and cerebral vasculature, and form dural venous sinuses.',
      location: 'Interposed between the inner cranial table/vertebral canal and the neural parenchyma; the arachnoid and pia enclose the CSF-filled subarachnoid space.',
      metrics: [
        { label: 'Meningeal Layers', value: 'Dura / Arachnoid / Pia mater' },
        { label: 'Key Spaces', value: 'Epidural / Subdural / Subarachnoid' },
        { label: 'Dural Reflections', value: 'Falx cerebri / Tentorium cerebelli' },
        { label: 'Pain Sensitivity', value: 'Very high (CN V, X, C1–C3)' }
      ],
      functions: [
        'Tough fibrous dura resists mechanical impact and forms the falx cerebri and tentorium cerebelli to stabilize brain compartments',
        'Subarachnoid space cushions the brain in CSF and carries the Circle of Willis and major pial arteries',
        'Pia mater adheres intimately to brain contours and invests penetrating vessels to form perivascular (Virchow-Robin) spaces for waste clearance'
      ],
      physiology: 'Brain parenchyma itself lacks nociceptors; instead, dura mater, venous sinuses, and meningeal arteries are densely innervated by trigeminal pain afferents, making traction, inflammation, or hemorrhage potent triggers of severe headache.',
      bloodSupply: 'Middle meningeal artery (maxillary branch entering via foramen spinosum) plus anterior and posterior meningeal arteries; venous drainage enters dural venous sinuses.',
      innervation: 'Supratentorial meninges are innervated by the trigeminal nerve (CN V1–V3); infratentorial meninges by the vagus nerve (CN X) and upper cervical nerves (C1–C3).',
      histology: 'Dura comprises dense collagenous connective tissue (periosteal + meningeal layers); arachnoid forms an avascular trabecular web; pia consists of delicate mesothelium and loose connective tissue.',
      clinicalSummary: 'Meningeal infection (meningitis) and subarachnoid hemorrhage (SAH) elicit classic meningeal irritation signs (nuchal rigidity, Kernig sign, Brudzinski sign).',
      pathologies: [
        { name: 'Bacterial Meningitis', desc: 'Fever, severe headache, neck stiffness, and altered mental status constitute a life-threatening emergency requiring immediate empiric antimicrobial therapy.' },
        { name: 'Subarachnoid Hemorrhage (SAH)', desc: 'Most often from ruptured saccular aneurysms, classically presenting as a sudden "thunderclap" worst headache of life.' }
      ],
      diagnostics: 'Emergent non-contrast head CT (sensitive for acute hemorrhage), lumbar puncture for CSF cell count/chemistry/microbiology, and CTA/DSA.'
    },

    UBERON_0002363: {
      summary: 'Outermost, toughest bilayered fibrous meningeal membrane whose outer periosteal layer lines the skull while its inner meningeal layer folds inward as the falx cerebri and tentorium cerebelli, separating to enclose the dural venous sinuses.',
      location: 'Adheres to the inner table of the cranium (tightest along cranial sutures and the middle meningeal groove) and continues through the foramen magnum as spinal dura mater.',
      metrics: [
        { label: 'Bilayer Structure', value: 'Periosteal + Meningeal layers' },
        { label: 'Major Venous Sinuses', value: 'Superior sagittal / Transverse / Cavernous' },
        { label: 'Landmark Artery', value: 'Middle meningeal artery (deep to pterion)' },
        { label: 'Thickness', value: '≈ 0.5–1.0 mm' }
      ],
      functions: [
        'Forms the strongest fibrous barrier within the skull, compartmentalizing cerebral hemispheres and posterior fossa',
        'Encloses valveless rigid-walled dural venous sinuses draining global cerebral venous blood and reabsorbing CSF via arachnoid granulations',
        'Houses meningeal lymphatic vessels mediating CNS immune surveillance and macromolecular drainage'
      ],
      physiology: 'The periosteal and meningeal layers remain fused except where they split to form triangular, non-collapsible venous sinus channels that ensure uninterrupted intracranial venous outflow.',
      bloodSupply: 'Middle meningeal artery (predominant), anterior meningeal artery (from anterior ethmoidal), and posterior meningeal arteries.',
      innervation: 'Trigeminal meningeal branches (V1 supplying anterior fossa and tentorium; V2/V3 supplying middle cranial fossa), exquisitely sensitive to stretch and inflammation.',
      histology: 'Densely interwoven bundles of type I collagen and fibroblasts conferring high tensile strength.',
      clinicalSummary: 'Hemorrhages into potential spaces on either side of the dura (epidural vs. subdural hematoma) exhibit textbook CT morphologies and clinical trajectories.',
      pathologies: [
        { name: 'Epidural Hematoma (EDH)', desc: 'Typically follows pterional temporal fracture tearing the middle meningeal artery; CT shows a biconvex lens shape bounded by sutures, classically with a lucid interval.' },
        { name: 'Subdural Hematoma (SDH)', desc: 'Results from bridging vein rupture; CT displays a crescentic collection crossing sutures (not midline), often presenting chronically in older adults after minor trauma.' },
        { name: 'Meningioma', desc: 'Most common primary benign intracranial tumor arising from arachnoid cap cells with a broad dural base and characteristic MRI "dural tail sign."' }
      ],
      diagnostics: 'Emergent head CT (differentiating biconvex vs. crescentic hematomas) and contrast-enhanced MRI (meningioma and dural enhancement).'
    }
  };

  const EN_BRAIN_META = {
    UBERON_0000956: {
      brainRegionEn: 'Cortical Lobes',
      brodmann: 'BA 1–47 (Six-layered neocortex)',
      tracts: 'Corticospinal tract · Corpus callosum · Superior/inferior longitudinal fasciculi · Thalamocortical radiations',
      transmitters: 'Glutamate (pyramidal neurons 80%) · GABA (interneurons 20%)'
    },
    UBERON_0001870: {
      brainRegionEn: 'Cortical Lobes',
      brodmann: 'BA 4, 6, 8–12, 44–47',
      tracts: 'Corticospinal tract · Corticobulbar tract · Frontopontine tract · Arcuate fasciculus',
      transmitters: 'Glutamate · Dopamine (mesocortical modulation)'
    },
    UBERON_0000451: {
      brainRegionEn: 'Cortical Lobes',
      brodmann: 'BA 9, 10, 11, 12, 46, 47',
      tracts: 'Mediodorsal thalamic–prefrontal loop · Uncinate fasciculus · Cingulum · Frontostriatal loops',
      transmitters: 'Dopamine (D1) · Norepinephrine (α2A) · Glutamate'
    },
    UBERON_0002702: {
      brainRegionEn: 'Cortical Lobes',
      brodmann: 'BA 8, 9, 46 (dlPFC / FEF)',
      tracts: 'Dorsal attention network · Frontal eye field–superior colliculus tract · Superior longitudinal fasciculus',
      transmitters: 'Glutamate · Dopamine · Acetylcholine'
    },
    UBERON_0001872: {
      brainRegionEn: 'Cortical Lobes',
      brodmann: 'BA 1, 2, 3, 5, 7, 39, 40',
      tracts: 'Ventral posterior thalamocortical somatosensory radiation · Dorsal visual stream ("Where/How") · Superior longitudinal fasciculus',
      transmitters: 'Glutamate · GABA · Acetylcholine (attentional modulation)'
    },
    UBERON_0001871: {
      brainRegionEn: 'Cortical Lobes',
      brodmann: 'BA 20, 21, 22, 37, 38, 41, 42',
      tracts: 'Auditory radiation · Ventral visual stream ("What") · Arcuate fasciculus · Inferior longitudinal fasciculus',
      transmitters: 'Glutamate · GABA · Acetylcholine'
    },
    UBERON_0002771: {
      brainRegionEn: 'Cortical Lobes',
      brodmann: 'BA 21 (Ventral semantic hub)',
      tracts: 'Inferior fronto-occipital fasciculus (IFOF) · Extreme capsule ventral semantic pathway · Posterior arcuate fasciculus',
      transmitters: 'Glutamate · GABA'
    },
    UBERON_0002021: {
      brainRegionEn: 'Cortical Lobes',
      brodmann: 'BA 17 (V1), 18 (V2), 19 (V3–V5)',
      tracts: 'Optic radiation (LGN → calcarine sulcus) · Splenium of corpus callosum · Inferior longitudinal fasciculus',
      transmitters: 'Glutamate · GABA (orientation-selective lateral inhibition)'
    },
    UBERON_0003027: {
      brainRegionEn: 'Limbic System',
      brodmann: 'BA 23, 24, 29, 30, 31, 32, 33',
      tracts: 'Cingulum bundle · Papez emotion–memory circuit · Salience network (ACC–anterior insula)',
      transmitters: 'Glutamate · Dopamine · Endogenous opioids (affective pain modulation)'
    },
    UBERON_0002421: {
      brainRegionEn: 'Limbic System',
      brodmann: 'Three-layered archicortex (DG / CA1–CA4 / Subiculum)',
      tracts: 'Trisynaptic circuit (perforant path → mossy fibers → Schaffer collaterals) · Fornix → mammillary bodies',
      transmitters: 'Glutamate (NMDA/AMPA-mediated LTP) · Acetylcholine (medial septal theta drive)'
    },
    UBERON_0001954: {
      brainRegionEn: 'Limbic System',
      brodmann: 'Cornu Ammonis (CA1 / CA2 / CA3)',
      tracts: 'CA3 recurrent autoassociative network · Schaffer collaterals → CA1 · Output via subiculum and fornix',
      transmitters: 'Glutamate (CA1 Sommer sector highly vulnerable to hypoxic excitotoxicity) · GABA'
    },
    UBERON_0001876: {
      brainRegionEn: 'Limbic System',
      brodmann: 'Basolateral complex (BLA) / Central nucleus (CeA) / Corticomedial nuclei',
      tracts: 'Stria terminalis · Ventral amygdalofugal pathway · Uncinate fasciculus',
      transmitters: 'Glutamate (fear conditioning) · GABA (central nucleus gating) · Norepinephrine'
    },
    UBERON_0001873: {
      brainRegionEn: 'Basal Ganglia',
      brodmann: 'Dorsal striatum (Caudate: head / body / tail)',
      tracts: 'Associative cortico–striato–pallido–thalamocortical loop · Nigrostriatal pathway',
      transmitters: 'GABA (95% medium spiny neurons) · Dopamine (D1/D2 modulation) · Acetylcholine'
    },
    UBERON_0001874: {
      brainRegionEn: 'Basal Ganglia',
      brodmann: 'Dorsal striatum / Lateral lentiform nucleus',
      tracts: 'Motor cortex–putamen–pallidal direct & indirect pathways · Nigrostriatal dopaminergic projection',
      transmitters: 'GABA · Dopamine · Substance P / Enkephalin'
    },
    UBERON_0001875: {
      brainRegionEn: 'Basal Ganglia',
      brodmann: 'Globus pallidus externus (GPe) / internus (GPi)',
      tracts: 'Ansa lenticularis · Lenticular fasciculus · Thalamic fasciculus (GPi → thalamic VA/VL)',
      transmitters: 'GABA (high-frequency tonic inhibitory output gating thalamocortical drive)'
    },
    UBERON_0001882: {
      brainRegionEn: 'Basal Ganglia',
      brodmann: 'Ventral striatum (Core / Shell)',
      tracts: 'Mesolimbic reward pathway (VTA → NAc) · Convergent amygdala, hippocampal, and prefrontal afferents',
      transmitters: 'Dopamine (reward prediction error) · GABA · Glutamate'
    },
    UBERON_0002038: {
      brainRegionEn: 'Basal Ganglia',
      brodmann: 'Pars compacta (SNc) / Pars reticulata (SNr)',
      tracts: 'Nigrostriatal dopaminergic tract (SNc → dorsal striatum) · SNr → thalamus & superior colliculus',
      transmitters: 'Dopamine (SNc, neuromelanin-rich) · GABA (SNr)'
    },
    UBERON_0001894: {
      brainRegionEn: 'Diencephalon & Endocrine',
      brodmann: 'Dorsal thalamus / Hypothalamus / Epithalamus / Subthalamus',
      tracts: 'Internal capsule thalamic radiations · Mammillothalamic tract · Hypothalamo–pituitary portal & neural tracts',
      transmitters: 'Glutamate · GABA · Hypothalamic releasing/inhibiting neuropeptides'
    },
    UBERON_0001897: {
      brainRegionEn: 'Diencephalon & Endocrine',
      brodmann: 'Anterior / Medial / Ventral (VA, VL, VPL, VPM) / Lateral & medial geniculate nuclei',
      tracts: 'Reciprocal thalamocortical loops · Spinothalamic tract · Medial lemniscus · Optic & auditory radiations',
      transmitters: 'Glutamate (relay neurons) · GABA (thalamic reticular nucleus pacing sleep spindles)'
    },
    UBERON_0001898: {
      brainRegionEn: 'Diencephalon & Endocrine',
      brodmann: 'Suprachiasmatic (SCN) / Paraventricular (PVN) / Supraoptic (SON) / Arcuate nuclei',
      tracts: 'Hypothalamo–pituitary axes (HPA/HPT/HPG) · Medial forebrain bundle · Dorsal longitudinal fasciculus',
      transmitters: 'CRH / TRH / GnRH · Vasopressin (ADH) · Oxytocin · Orexin (hypocretin)'
    },
    UBERON_0001905: {
      brainRegionEn: 'Diencephalon & Endocrine',
      brodmann: 'Epithalamus (Pinealocytes / Corpora arenacea calcifications)',
      tracts: 'Multisynaptic photic pathway: Retina → SCN → PVN → Superior cervical ganglion → Pineal gland',
      transmitters: 'Melatonin (tryptophan → serotonin → melatonin) · Norepinephrine (β1-receptor activation)'
    },
    UBERON_0002148: {
      brainRegionEn: 'Brainstem & Cerebellum',
      brodmann: 'Dorsal pontine tegmentum (A6 noradrenergic nucleus)',
      tracts: 'Dorsal noradrenergic bundle (widespread projections to neocortex, hippocampus, amygdala, cerebellum, spinal cord)',
      transmitters: 'Norepinephrine (principal CNS source driving arousal, vigilance, and stress response)'
    },
    UBERON_0001896: {
      brainRegionEn: 'Brainstem & Cerebellum',
      brodmann: 'Medulla (CN IX–XII nuclei · NTS · Nucleus ambiguus · Pyramidal decussation)',
      tracts: 'Corticospinal pyramidal decussation · Medial lemniscal decussation · Olivocerebellar climbing fibers',
      transmitters: 'Glutamate (pre-Bötzinger respiratory rhythm) · Acetylcholine (dorsal motor vagal nucleus) · Serotonin'
    },
    UBERON_0002037: {
      brainRegionEn: 'Brainstem & Cerebellum',
      brodmann: 'Three-layered cerebellar cortex (Molecular / Purkinje / Granular) + Deep nuclei',
      tracts: 'Cortico–ponto–cerebello–dentato–thalamic loop · Superior, middle, and inferior cerebellar peduncles',
      transmitters: 'GABA (sole Purkinje output) · Glutamate (granule parallel fibers & climbing fibers)'
    },
    UBERON_0002245: {
      brainRegionEn: 'Brainstem & Cerebellum',
      brodmann: 'Cerebrocerebellum (Lateral neocerebellum + Dentate nucleus)',
      tracts: 'Cerebral cortex → pontine nuclei → contralateral middle cerebellar peduncle → dentate → contralateral thalamic VL → motor cortex',
      transmitters: 'GABA (Purkinje cells) · Glutamate (mossy fibers / climbing fibers)'
    },
    UBERON_0002285: {
      brainRegionEn: 'Meninges & Ventricles',
      brodmann: 'Lateral ventricle (Frontal / Central / Occipital / Temporal horns + Choroid plexus)',
      tracts: 'CSF circulation: Lateral ventricle → foramen of Monro → third ventricle → cerebral aqueduct → fourth ventricle',
      transmitters: 'CSF ionic homeostasis (≈ 500 mL/day secretion; ≈ 150 mL total volume)'
    },
    UBERON_0002360: {
      brainRegionEn: 'Meninges & Ventricles',
      brodmann: 'Three meningeal layers (Dura mater / Arachnoid mater / Pia mater)',
      tracts: 'Subarachnoid CSF circulation · Arachnoid granulation reabsorption to superior sagittal sinus · Meningeal lymphatics',
      transmitters: 'Trigeminal nociceptive afferents (CGRP mediating migraine and meningeal irritation pain)'
    },
    UBERON_0002363: {
      brainRegionEn: 'Meninges & Ventricles',
      brodmann: 'Dura mater (Periosteal + Meningeal layers forming falx cerebri & tentorium cerebelli)',
      tracts: 'Dural venous sinus drainage (superior/inferior sagittal, transverse, sigmoid sinuses → internal jugular vein)',
      transmitters: 'Trigeminal (V1–V3) and vagal meningeal branch nociceptors'
    }
  };

  global.ANATOMY_EN_BRAIN = EN_BRAIN;
  global.ANATOMY_EN_BRAIN_META = EN_BRAIN_META;
})(window);
