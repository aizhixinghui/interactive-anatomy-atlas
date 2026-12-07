(function (global) {
  'use strict';

  const EN_MALE_VISCERA = {
    // ==================== CARDIOVASCULAR ====================
    UBERON_0000948: {
      summary: 'A four-chambered muscular pump in the middle mediastinum that contracts rhythmically 60–100 times per minute to drive both the pulmonary and systemic circulations, delivering oxygen and nutrients throughout the body.',
      location: 'Occupies the middle mediastinum between the lungs; roughly two-thirds lies to the left of the midline, with the apex directed anteriorly, inferiorly, and to the left at the left 5th intercostal space, medial to the midclavicular line.',
      metrics: [
        { label: 'Adult Weight', value: '280–340 g' },
        { label: 'Resting Cardiac Output', value: '4.5–5.5 L/min' },
        { label: 'Stroke Volume', value: '60–80 mL' },
        { label: 'Daily Beats', value: '≈ 100,000 beats' }
      ],
      functions: [
        'Right heart receives systemic venous return and pumps it through the pulmonary circulation for oxygenation',
        'Left heart receives oxygenated pulmonary venous blood and ejects it into the aorta at high systemic pressure',
        'Sinoatrial node pacing and the His–Purkinje conduction system coordinate sequential atrial-to-ventricular contraction',
        'Atrial myocytes secrete atrial natriuretic peptide (ANP) in response to stretch to regulate blood volume and blood pressure'
      ],
      physiology: 'Each cardiac cycle comprises isovolumetric contraction, ventricular ejection, isovolumetric relaxation, and ventricular filling. Myocardium obeys the Frank–Starling law: increased preload (end-diastolic volume) augments contractile force within physiological limits, automatically matching right and left ventricular outputs.',
      bloodSupply: 'Left and right coronary arteries arise from the aortic sinuses at the root of the ascending aorta and perfuse the myocardium predominantly during ventricular diastole; venous blood drains largely via the coronary sinus into the right atrium.',
      innervation: 'Sympathetic fibers (T1–T4) increase heart rate and contractility via β1-adrenergic receptors; vagal parasympathetic fibers (CN X) slow SA and AV nodal conduction via M2 muscarinic receptors.',
      histology: 'The cardiac wall consists of three layers: inner endocardium, thick myocardium (striated cardiomyocytes joined by intercalated discs forming a functional syncytium), and outer epicardium (visceral pericardium).',
      pathologies: [
        { name: 'Acute Myocardial Infarction (AMI)', desc: 'Coronary plaque rupture and thrombotic occlusion cause myocardial ischemic necrosis, classically presenting with crushing chest pain, ECG ST-segment elevation, and elevated troponin.' },
        { name: 'Congestive Heart Failure', desc: 'Impaired pumping produces systemic and/or pulmonary venous congestion with exertional dyspnea, orthopnea, peripheral edema, and elevated BNP.' }
      ]
    },

    UBERON_0002084: {
      summary: 'The thickest-walled, highest-work conical pumping chamber of the heart, responsible for ejecting oxygenated blood into the aorta against systemic vascular resistance.',
      location: 'Forms the cardiac apex and most of the left, posterior, and inferior surfaces of the heart; receives blood via the mitral orifice and ejects through the aortic valve into the ascending aorta.',
      metrics: [
        { label: 'Wall Thickness', value: '8–12 mm (3× right ventricle)' },
        { label: 'Systolic Pressure', value: '100–130 mmHg' },
        { label: 'End-Diastolic Pressure', value: '4–12 mmHg' },
        { label: 'Normal Ejection Fraction', value: '55–70%' }
      ],
      functions: [
        'Generates systemic arterial pressure sufficient to perfuse the brain, kidneys, coronary bed, and peripheral tissues',
        'Anchors the mitral valve leaflets during systole via two robust papillary muscles and chordae tendineae to prevent regurgitation',
        'Active diastolic relaxation and compliance govern left atrial emptying and pulmonary venous pressure'
      ],
      physiology: 'Its circular cross-section resists high wall tension according to the Law of Laplace (T = Pr/2h). Chronic pressure overload (hypertension, aortic stenosis) induces concentric hypertrophy, whereas volume overload (mitral regurgitation) drives eccentric dilation.',
      bloodSupply: 'Supplied primarily by the left anterior descending artery (LAD; anterior wall and anterior two-thirds of the septum), left circumflex artery (LCx; lateral wall), and right coronary artery (inferior wall).',
      innervation: 'Densely innervated by sympathetic adrenergic fibers regulating myocardial inotropy, with relatively sparse parasympathetic innervation.',
      histology: 'Helically arranged, multilayered myocardial fibers produce a wringing torsional shortening during systole that maximizes ejection efficiency.',
      pathologies: [
        { name: 'Hypertensive Left Ventricular Hypertrophy (LVH)', desc: 'Chronic afterload elevation thickens the ventricular wall, impairs diastolic compliance, and increases subendocardial ischemia risk.' },
        { name: 'Left Heart Failure & Acute Pulmonary Edema', desc: 'Impaired left ventricular emptying sharply elevates pulmonary capillary wedge pressure, causing pink frothy sputum and bilateral pulmonary crackles.' }
      ]
    },

    UBERON_0002079: {
      summary: 'The most posteriorly situated thin-walled chamber of the heart, receiving oxygenated blood from four pulmonary veins and delivering a vital end-diastolic "atrial kick" across the mitral valve into the left ventricle.',
      location: 'Forms most of the cardiac base directly anterior to the esophagus and inferior to the tracheal bifurcation, projecting anterosuperiorly as the left atrial appendage.',
      metrics: [
        { label: 'Mean Chamber Pressure', value: '6–12 mmHg' },
        { label: 'Wall Thickness', value: '≈ 2–3 mm' },
        { label: 'Pulmonary Venous Ostia', value: '4 (valveless)' },
        { label: 'End-Diastolic Contribution', value: '≈ 20% of LV filling' }
      ],
      functions: [
        'Acts as a low-resistance reservoir and conduit for pulmonary venous return',
        'Atrial contraction contributes roughly 20% of left ventricular filling, becoming critical in stiff ventricles or tachycardia',
        'Myocardial sleeves around pulmonary vein ostia influence electrical stability and serve as key ectopic trigger sites for atrial fibrillation'
      ],
      physiology: 'Functions sequentially as a reservoir during ventricular systole, a conduit in early diastole, and a booster pump in late diastole. Its close apposition to the esophagus enables high-resolution imaging via transesophageal echocardiography (TEE).',
      bloodSupply: 'Supplied predominantly by left atrial branches of the left circumflex coronary artery.',
      innervation: 'Autonomic ganglionated plexi of vagal and sympathetic cardiac fibers concentrate densely at the pulmonary vein–left atrial junctions.',
      histology: 'Smooth internal endocardial lining derived from absorbed embryonic pulmonary veins, with pectinate muscles restricted to the left atrial appendage.',
      pathologies: [
        { name: 'Atrial Fibrillation & LAA Thrombus', desc: 'Ectopic firing from pulmonary vein ostia causes chaotic atrial activation; blood stasis promotes left atrial appendage thrombosis and cardioembolic stroke.' },
        { name: 'Left Atrial Enlargement', desc: 'Mitral stenosis or chronic hypertension elevates left atrial pressure, causing pulmonary venous congestion, a double-density sign on chest radiograph, and splayed carina.' }
      ]
    },

    UBERON_0006618: {
      summary: 'Ear-shaped muscular blind pouches projecting anterosuperiorly from each atrium, lined internally by pectinate muscles and serving both volume-buffering and atrial natriuretic peptide (ANP) secretory roles.',
      location: 'The right auricle overlaps the anterolateral root of the ascending aorta; the narrower, hooked left atrial appendage curves anteriorly around the left side of the pulmonary trunk.',
      metrics: [
        { label: 'Internal Architecture', value: 'Prominent pectinate muscles' },
        { label: 'AF Thrombus Origin', value: '> 90% from left auricle' },
        { label: 'Endocrine Product', value: 'Atrial natriuretic peptide (ANP)' },
        { label: 'Imaging Gold Standard', value: 'Transesophageal echo (TEE)' }
      ],
      functions: [
        'Serves as a compliant decompression chamber buffering acute surges in atrial pressure',
        'Rich in ANP-containing granules that sense atrial stretch and promote renal natriuresis and diuresis',
        'Contracts rhythmically during sinus rhythm to maintain brisk internal blood flow and prevent stasis'
      ],
      physiology: 'The left atrial appendage exhibits variable multilobed morphologies (chicken-wing, windsock, cauliflower) with a narrow ostium and slow flow; loss of mechanical contraction in atrial fibrillation predisposes to spontaneous echo contrast and mural thrombus.',
      bloodSupply: 'Atrial branches of the left circumflex or right coronary artery.',
      innervation: 'Cardiac autonomic ganglionated plexi cluster around the auricular base.',
      histology: 'Derived from the primitive embryonic atrium, with crisscrossing myocardial trabeculae forming rough pectinate muscles.',
      pathologies: [
        { name: 'Left Atrial Appendage Thrombus', desc: 'Dislodged mural thrombus travels through the left ventricle and aorta into cerebral arteries, causing large-territory cardioembolic ischemic stroke.' }
      ]
    },

    UBERON_0002135: {
      summary: 'A bileaflet (anterior and posterior) one-way atrioventricular valve separating the left atrium and left ventricle, tethered by chordae tendineae and papillary muscles to prevent systolic regurgitation.',
      location: 'Occupies the left atrioventricular orifice; best auscultated at the cardiac apex in the left 5th intercostal space at the midclavicular line.',
      metrics: [
        { label: 'Normal Orifice Area', value: '4.0–6.0 cm²' },
        { label: 'Leaflets', value: '2 (anterior / posterior)' },
        { label: 'Closure Sound', value: 'Major component of S1' },
        { label: 'Auscultation Site', value: 'Left 5th ICS, midclavicular line' }
      ],
      functions: [
        'Opens smoothly during left ventricular diastole to permit low-pressure filling from the left atrium',
        'Coapts tightly under 120 mmHg systolic pressure while papillary muscle contraction tensions the chordae tendineae to prevent leaflet prolapse'
      ],
      physiology: 'The mitral apparatus is an integrated unit comprising the annulus, leaflets, chordae tendineae, papillary muscles, and adjacent left ventricular myocardium; disruption of any component (e.g., papillary muscle rupture after MI) causes acute severe regurgitation.',
      bloodSupply: 'Leaflets are largely avascular fibrous sheets nourished by diffusion from intracavitary blood; the posteromedial papillary muscle receives single-vessel supply from the PDA and is most vulnerable to ischemic rupture.',
      innervation: 'Sparse autonomic nerve fibers and mechanoreceptors at the annular base.',
      histology: 'Three-layered connective tissue core (atrialis, spongiosa, dense fibrosa) surfaced by vascular endothelium.',
      pathologies: [
        { name: 'Mitral Stenosis (MS)', desc: 'Most commonly rheumatic; valve area < 1.5 cm² causes exertional dyspnea, hemoptysis, an opening snap, and a low-pitched diastolic rumble at the apex.' },
        { name: 'Mitral Regurgitation / Prolapse (MR / MVP)', desc: 'Produces a blowing holosystolic apical murmur radiating to the left axilla; prolapse classically features a mid-systolic click.' }
      ]
    },

    UBERON_0002134: {
      summary: 'A trileaflet atrioventricular valve (anterior, posterior, and septal leaflets) between the right atrium and right ventricle that prevents systolic backflow into the right atrium and venae cavae.',
      location: 'Occupies the right atrioventricular orifice; best auscultated along the left lower sternal border at the 4th–5th intercostal spaces.',
      metrics: [
        { label: 'Normal Orifice Area', value: '7.0–9.0 cm²' },
        { label: 'Leaflets', value: '3 (anterior / posterior / septal)' },
        { label: 'Inspiratory Accentuation', value: 'Carvallo sign' },
        { label: 'Auscultation Site', value: 'Left 4th–5th ICS, sternal border' }
      ],
      functions: [
        'Permits unobstructed low-pressure inflow of caval venous blood into the right ventricle',
        'Closes during right ventricular systole to ensure unidirectional ejection into the pulmonary artery'
      ],
      physiology: 'Deep inspiration increases negative intrathoracic pressure and systemic venous return, augmenting right-sided flow and intensifying tricuspid regurgitation murmurs (Carvallo sign)—a classic bedside distinction from mitral murmurs.',
      bloodSupply: 'Leaflets are essentially avascular; right ventricular papillary muscles are supplied by the right coronary and left anterior descending arteries.',
      innervation: 'Sparse autonomic fibers along the fibrous annulus.',
      histology: 'Thinner collagenous and elastic fibrous leaflets than the mitral valve, surfaced by endocardial endothelium.',
      pathologies: [
        { name: 'Tricuspid Regurgitation (TR)', desc: 'Manifests with prominent jugular systolic v waves, positive hepatojugular reflux, pulsatile hepatomegaly, and peripheral edema.' },
        { name: 'Right-Sided Infective Endocarditis', desc: 'Strongly associated with intravenous drug use or indwelling central venous catheters; friable vegetations embolize to cause septic pulmonary emboli.' }
      ]
    },

    UBERON_0002146: {
      summary: 'A trileaflet semilunar valve situated between the right ventricular outflow tract and the pulmonary trunk, preventing diastolic reflux of blood from the pulmonary artery back into the right ventricle.',
      location: 'The most anterior and superior of the four cardiac valves; auscultated at the left 2nd intercostal space adjacent to the sternal border.',
      metrics: [
        { label: 'Valve Morphology', value: '3 semilunar cusps (no chordae)' },
        { label: 'Closure Sound', value: 'Pulmonic component of S2 (P2)' },
        { label: 'Normal PA Pressure', value: '15–30 / 4–12 mmHg' },
        { label: 'Auscultation Site', value: 'Left 2nd ICS, sternal border' }
      ],
      functions: [
        'Opens passively during right ventricular ejection into the low-resistance pulmonary circulation',
        'Snaps shut passively in diastole as pulmonary arterial pressure exceeds right ventricular pressure, generating the P2 component of S2'
      ],
      physiology: 'Inspiration increases right ventricular venous return and slightly prolongs right ventricular ejection, delaying P2 relative to aortic valve closure (A2) and producing normal physiological splitting of the second heart sound.',
      bloodSupply: 'Cusps are avascular and nourished by direct diffusion from luminal blood.',
      innervation: 'Outflow tract myocardium receives sympathetic and vagal cardiac fibers.',
      histology: 'Three thin pocket-like semilunar cusps reinforced along the center of each free margin by a small fibrous nodule for tight coaptation.',
      pathologies: [
        { name: 'Congenital Pulmonary Valve Stenosis', desc: 'Produces a harsh crescendo-decrescendo systolic ejection murmur at the left 2nd ICS that increases with inspiration; severe obstruction causes right ventricular hypertrophy.' },
        { name: 'Graham Steell Murmur', desc: 'Severe pulmonary hypertension dilates the pulmonic annulus, producing an early diastolic decrescendo blowing regurgitation murmur.' }
      ]
    },

    UBERON_0000947: {
      summary: 'The largest-caliber, most elastic arterial trunk of the systemic circulation, originating from the left ventricle and distributing oxygenated blood via ascending, arch, thoracic, and abdominal segments to all organs and limbs.',
      location: 'Arises at the aortic valve, arches posteriorly over the left lung root, descends left of the vertebral column through the aortic hiatus of the diaphragm, and bifurcates into the common iliac arteries at L4.',
      metrics: [
        { label: 'Root / Ascending Diameter', value: '25–35 mm' },
        { label: 'Total Length', value: '≈ 30–40 cm' },
        { label: 'Typical Luminal Pressure', value: '120 / 80 mmHg' },
        { label: 'Elastic Damping', value: 'Windkessel effect' }
      ],
      functions: [
        'Elastic tunica media expands during systole to store potential energy and recoils in diastole, smoothing pulsatile output into continuous diastolic perfusion (Windkessel effect)',
        'Three great arch branches (brachiocephalic, left common carotid, left subclavian) supply the head, neck, and upper extremities',
        'Aortic arch baroreceptors continuously relay systemic arterial pressure feedback to the medulla'
      ],
      physiology: 'Aging and atherosclerosis fragment and calcify aortic elastic lamellae, reducing compliance and driving isolated systolic hypertension, widened pulse pressure, and increased pulse-wave velocity.',
      bloodSupply: 'Inner wall is nourished by diffusion from luminal blood; adventitia and outer third of the tunica media are supplied by vasa vasorum.',
      innervation: 'Aortic arch adventitia contains dense vagal afferent baroreceptor fibers.',
      histology: 'Prototypical elastic artery whose tunica media contains 40–70 concentric fenestrated elastic lamellae interspersed with smooth muscle cells.',
      pathologies: [
        { name: 'Acute Aortic Dissection', desc: 'Intimal tear allows high-pressure blood to split the tunica media, causing abrupt tearing chest-to-back pain and inter-arm blood pressure asymmetry; Stanford type A requires emergent surgery.' },
        { name: 'Abdominal Aortic Aneurysm (AAA)', desc: 'Most common in older male smokers below the renal arteries; rupture risk escalates sharply beyond 5.5 cm diameter, warranting ultrasound screening and repair.' }
      ]
    },

    UBERON_0001621: {
      summary: 'The dedicated nutrient arterial network arising from the left and right aortic sinuses and encircling the myocardium like a crown to sustain the heart’s continuous high-oxygen metabolism.',
      location: 'Courses subepicardially within the atrioventricular and interventricular sulci, comprising the left coronary artery (dividing into LAD and LCx) and the right coronary artery (RCA).',
      metrics: [
        { label: 'Resting Coronary Flow', value: '225–250 mL/min' },
        { label: 'Oxygen Extraction', value: '65–75% (highest in body)' },
        { label: 'Primary Perfusion Phase', value: 'Ventricular diastole (≈ 80%)' },
        { label: 'Flow Reserve (CFR)', value: '3–5× baseline' }
      ],
      functions: [
        'Left anterior descending artery (LAD) perfuses the anterior LV wall, apex, and anterior two-thirds of the interventricular septum',
        'Left circumflex artery (LCx) supplies the lateral and posterior LV walls',
        'Right coronary artery (RCA) supplies the RV, inferior LV wall, SA node (~60% of individuals), and AV node (~85%)'
      ],
      physiology: 'Because resting myocardial oxygen extraction is near-maximal, increased demand during exercise relies almost entirely on adenosine- and nitric oxide-mediated vasodilation of resistance arterioles. High systolic wall stress compresses intramyocardial vessels, making left ventricular perfusion predominantly diastolic.',
      bloodSupply: 'Originates directly from the sinuses of Valsalva; native intercoronary collaterals are small, rendering major branches functional end-arteries.',
      innervation: 'Local metabolic vasodilators (adenosine, CO₂, H⁺) override sympathetic α-adrenergic vasoconstriction under physiological demand.',
      histology: 'Muscular arteries whose intima is highly susceptible to disturbed shear stress, LDL retention, and atherosclerotic plaque formation.',
      pathologies: [
        { name: 'Stable Angina Pectoris', desc: 'Fixed coronary stenosis ≥ 70% causes exertional supply–demand mismatch, presenting as substernal pressure relieved within minutes by rest or nitroglycerin.' },
        { name: 'Acute Coronary Syndrome (ACS)', desc: 'Vulnerable plaque rupture or erosion triggers platelet aggregation and occlusive thrombosis, requiring urgent reperfusion via PCI or fibrinolysis.' }
      ]
    },

    // ==================== RESPIRATORY ====================
    UBERON_0002048: {
      summary: 'Paired spongy thoracic gas-exchange organs containing roughly 300 million alveoli that form an ultrathin blood–air barrier for O₂ uptake and CO₂ elimination, while contributing to acid–base regulation and vasoactive metabolism.',
      location: 'Flank the mediastinum within the thoracic cavity; the right lung has three lobes (superior, middle, inferior), while the left lung has two lobes and a cardiac notch; bases rest on the diaphragm and apices extend above the first rib.',
      metrics: [
        { label: 'Alveolar Count', value: '≈ 3–4.8 × 10⁸' },
        { label: 'Gas-Exchange Area', value: '70–100 m²' },
        { label: 'Total Lung Capacity (Male)', value: '≈ 5.8–6.0 L' },
        { label: 'Blood–Air Barrier', value: '0.2–0.6 μm thick' }
      ],
      functions: [
        'Mediates passive diffusion of O₂ into and CO₂ out of pulmonary capillary blood to maintain arterial PaO₂ and acid–base homeostasis',
        'Type II pneumocytes secrete pulmonary surfactant (dipalmitoylphosphatidylcholine) to lower alveolar surface tension and prevent atelectasis',
        'Pulmonary capillary endothelium expresses angiotensin-converting enzyme (ACE), converting angiotensin I to angiotensin II'
      ],
      physiology: 'Optimal gas exchange depends on ventilation–perfusion (V/Q ≈ 0.8) matching; localized alveolar hypoxia triggers hypoxic pulmonary vasoconstriction (HPV), shunting blood away from poorly ventilated regions toward better-ventilated alveoli.',
      bloodSupply: 'Dual circulation: pulmonary arteries deliver systemic venous blood for gas exchange, while bronchial arteries from the thoracic aorta nourish the airways and parenchyma.',
      innervation: 'Parasympathetic vagal fibers induce bronchoconstriction and mucous secretion; sympathetic β2-adrenergic stimulation produces bronchodilation.',
      histology: 'Type I pneumocytes (covering ~95% of alveolar surface for diffusion), type II pneumocytes (surfactant synthesis and epithelial regeneration), and alveolar macrophages.',
      pathologies: [
        { name: 'Chronic Obstructive Pulmonary Disease (COPD)', desc: 'Smoking-related small-airway remodeling and emphysema produce persistent airflow limitation (FEV1/FVC < 0.70) and progressive dyspnea.' },
        { name: 'Pulmonary Embolism (PE)', desc: 'Typically originates from lower-extremity deep vein thrombosis, causing acute dyspnea, pleuritic pain, hypoxemia, elevated D-dimer, and potentially acute right heart failure.' }
      ]
    },

    UBERON_0003126: {
      summary: 'A semirigid conducting airway extending from the inferior border of the cricoid cartilage to the carina, reinforced by 16–20 C-shaped hyaline cartilage rings that maintain patency under negative inspiratory pressure.',
      location: 'Begins at C6, descends in the midline of the neck into the superior mediastinum directly anterior to the esophagus, and bifurcates at the sternal angle (T4–T5) into the left and right main bronchi.',
      metrics: [
        { label: 'Adult Length', value: '10–12 cm' },
        { label: 'Internal Diameter', value: '16–20 mm' },
        { label: 'Cartilage Support', value: '16–20 C-shaped rings' },
        { label: 'Carina Level', value: 'T4–T5 (sternal angle)' }
      ],
      functions: [
        'Provides a low-resistance central conduit linking the upper and lower respiratory tracts',
        'Mucociliary escalator continuously propels trapped inhaled particulates and pathogens cephalad toward the pharynx',
        'Posterior trachealis smooth muscle contracts during coughing to narrow the lumen and accelerate expiratory shear velocity'
      ],
      physiology: 'Goblet cells and submucosal glands produce a bilayered mucus blanket swept orally by pseudostratified ciliated columnar epithelium beating synchronously at 10–15 Hz, forming the airway’s primary physical defense.',
      bloodSupply: 'Segmental lateral supply from the inferior thyroid arteries superiorly and bronchial arteries inferiorly.',
      innervation: 'Recurrent laryngeal branches of the vagus nerve and pulmonary plexus supply mucosal cough receptors and parasympathetic smooth muscle tone.',
      histology: 'Pseudostratified ciliated columnar respiratory epithelium, submucosal seromucous glands, C-shaped hyaline cartilage rings, and posterior trachealis muscle.',
      pathologies: [
        { name: 'Post-Intubation Tracheal Stenosis / Tracheomalacia', desc: 'Prolonged high-pressure endotracheal cuff compression causes mucosal ischemia and concentric fibrosis, presenting with inspiratory stridor and dyspnea.' },
        { name: 'Tracheal Foreign Body Obstruction', desc: 'Sudden choking, severe coughing, cyanosis, or asphyxiation requiring immediate Heimlich maneuver or rigid bronchoscopic extraction.' }
      ]
    },

    UBERON_0002185: {
      summary: 'A branching arborized system of conducting airways arising at the tracheal carina that distributes warmed, humidified air sequentially into pulmonary lobes, bronchopulmonary segments, and terminal bronchioles.',
      location: 'The right main bronchus is wider, shorter, and more vertical (~25° from midline), whereas the left main bronchus is narrower, longer, and more horizontal (~45°), entering each lung at the hilum.',
      metrics: [
        { label: 'Right Main Bronchus', value: '≈ 2.5 cm (wide, steep)' },
        { label: 'Left Main Bronchus', value: '≈ 5.0 cm (narrow, oblique)' },
        { label: 'Conducting Generations', value: 'Generations 1–16' },
        { label: 'Anatomical Dead Space', value: '≈ 150 mL' }
      ],
      functions: [
        'Routes inspired air into 5 pulmonary lobes and 18–20 anatomically independent bronchopulmonary segments',
        'Bronchial smooth muscle tone governs airway resistance (Poiseuille’s law: resistance varies inversely with radius to the fourth power)',
        'Mucociliary clearance and bronchus-associated lymphoid tissue (BALT) defend against inhaled microbes'
      ],
      physiology: 'Bronchial smooth muscle expresses β2-adrenergic receptors (relaxation) and M3 muscarinic receptors (constriction), serving as the principal pharmacological targets of inhaled bronchodilators such as albuterol and tiotropium.',
      bloodSupply: 'Bronchial arteries from the descending thoracic aorta or intercostal arteries; venous drainage splits between the azygos system and pulmonary veins (contributing to physiological right-to-left shunt).',
      innervation: 'Vagal parasympathetic fibers mediate bronchoconstriction and mucous secretion; sympathetic input promotes bronchodilation.',
      histology: 'As luminal caliber decreases, hyaline cartilage transitions from full rings to irregular plates before disappearing in bronchioles, while relative smooth muscle thickness increases.',
      pathologies: [
        { name: 'Bronchial Asthma', desc: 'Chronic eosinophilic airway inflammation with bronchial hyperresponsiveness causing reversible bronchospasm, expiratory wheezing, and nocturnal cough.' },
        { name: 'Bronchiectasis', desc: 'Destruction of elastic and muscular wall components yields irreversible airway dilation with CT signet-ring and tram-track signs, copious purulent sputum, and hemoptysis.' }
      ]
    },

    UBERON_0000977: {
      summary: 'A double-layered serous membrane investing the lung surface (visceral pleura) and lining the inner chest wall, mediastinum, and diaphragm (parietal pleura), enclosing a sealed negative-pressure pleural cavity that mechanically couples the lungs to the thoracic cage.',
      location: 'Forms two independent, sealed thoracic sacs; the costodiaphragmatic recess is the most dependent zone upright and the earliest site of pleural fluid accumulation.',
      metrics: [
        { label: 'Resting Pleural Pressure', value: '-3 to -5 cmH₂O' },
        { label: 'Normal Pleural Fluid', value: '5–15 mL per side' },
        { label: 'Costodiaphragmatic Limit', value: '10th rib, midaxillary line' },
        { label: 'Pain Sensitivity', value: 'Parietal sharp / visceral insensitive' }
      ],
      functions: [
        'Maintains subatmospheric intrapleural pressure that opposes lung elastic recoil and keeps alveoli expanded',
        'Thin serous fluid film eliminates mechanical friction between the moving lung and chest wall during respiration',
        'Complete separation of left and right cavities limits direct contralateral collapse in simple unilateral pneumothorax'
      ],
      physiology: 'Microvessels of the parietal pleura continuously filter small volumes of serous fluid that are resorbed through parietal lymphatic stomata, maintaining a microscopic lubricating film and negative pressure.',
      bloodSupply: 'Parietal pleura is supplied by intercostal, internal thoracic, and superior phrenic arteries; visceral pleura is perfused by bronchial and pulmonary microvasculature.',
      innervation: 'Parietal pleura receives somatic sensory innervation via intercostal nerves and the phrenic nerve (central diaphragm, referring pain to the ipsilateral shoulder); visceral pleura has only autonomic afferents and lacks pain perception.',
      histology: 'Single layer of flat mesothelial cells resting on a fibroelastic connective tissue basement membrane rich in microvessels.',
      pathologies: [
        { name: 'Pneumothorax & Tension Pneumothorax', desc: 'Air entry abolishes negative pleural pressure and collapses the ipsilateral lung; tension pneumothorax shifts the mediastinum, impairing venous return and requiring immediate needle decompression.' },
        { name: 'Pleural Effusion', desc: 'Pathologic fluid accumulation classified by Light’s criteria into transudates (heart failure, cirrhosis) and exudates (pneumonia, tuberculosis, malignancy).' }
      ]
    },

    UBERON_0001103: {
      summary: 'A dome-shaped fibromuscular sheet separating the thoracic and abdominal cavities that serves as the principal muscle of inspiration, performing 70–80% of resting ventilatory work.',
      location: 'Spans the inferior thoracic aperture with the right dome slightly higher than the left (~5th rib) over the liver; pierced by the caval hiatus (T8), esophageal hiatus (T10), and aortic hiatus (T12).',
      metrics: [
        { label: 'Resting Ventilation Share', value: '70–80%' },
        { label: 'Descent Excursion', value: '1–2 cm quiet / 7–10 cm deep' },
        { label: 'Major Hiatus Levels', value: 'T8 / T10 / T12' },
        { label: 'Motor Innervation', value: 'Phrenic nerve (C3–C5)' }
      ],
      functions: [
        'Contraction flattens the domes, elongating the vertical thoracic diameter to generate negative inspiratory pressure',
        'Co-contracts with abdominal wall muscles to elevate intra-abdominal pressure during defecation, parturition, vomiting, and coughing',
        'Right crus forms a muscular sling around the distal esophagus, reinforcing the lower esophageal sphincter against reflux'
      ],
      physiology: 'Quiet inspiration is an active, energy-consuming diaphragmatic contraction, whereas quiet expiration relies predominantly on passive elastic recoil of the lungs and chest wall. High proportions of fatigue-resistant oxidative fibers enable continuous lifelong cycling.',
      bloodSupply: 'Superior phrenic, pericardiacophrenic, and musculophrenic arteries superiorly; inferior phrenic arteries (first paired branches of the abdominal aorta) inferiorly.',
      innervation: 'Paired phrenic nerves (C3, C4, C5) supply all motor fibers and central sensory innervation; lower six intercostal nerves provide peripheral sensory supply.',
      histology: 'Peripheral radiating skeletal muscle fibers converging centrally onto a tough trefoil aponeurosis—the central tendon.',
      pathologies: [
        { name: 'Hiatal Hernia', desc: 'Protrusion of the abdominal esophagus or gastric fundus through a widened esophageal hiatus into the thorax, predisposing to refractory GERD.' },
        { name: 'Phrenic Nerve Palsy', desc: 'Mediastinal tumor or cardiothoracic surgical injury elevates the affected hemidiaphragm and causes paradoxical upward motion during a fluoroscopic sniff test.' }
      ]
    },

    // ==================== DIGESTIVE ====================
    UBERON_0001043: {
      summary: 'A muscular conduit connecting the pharynx to the gastric cardia that propels swallowed boluses safely into the stomach via coordinated primary and secondary peristalsis while upper and lower sphincters prevent reflux.',
      location: 'Extends from the inferior border of the cricoid cartilage (C6), descends anterior to the spine and posterior to the trachea and left atrium, traverses the diaphragmatic esophageal hiatus at T10, and joins the stomach.',
      metrics: [
        { label: 'Total Length', value: '≈ 25 cm (15–40 cm from incisors)' },
        { label: 'Physiological Constrictions', value: '15 / 25 / 40 cm' },
        { label: 'Transit Time', value: '≈ 6–10 s' },
        { label: 'Mucosal Epithelium', value: 'Non-keratinized stratified squamous' }
      ],
      functions: [
        'Upper esophageal sphincter (cricopharyngeus) prevents aerophagia and protects the airway from regurgitated gastric contents',
        'Coordinated peristaltic waves transport solids and liquids unidirectionally to the stomach',
        'Lower esophageal sphincter (LES) acts with the diaphragmatic crura to maintain a high-pressure antireflux barrier'
      ],
      physiology: 'The muscularis externa transitions smoothly from striated skeletal muscle in the upper third (rapid voluntary initiation), to mixed skeletal and smooth muscle in the middle third, to pure smooth muscle in the distal third controlled by enteric nitric oxide/VIP inhibition and cholinergic excitation.',
      bloodSupply: 'Inferior thyroid arteries (cervical), thoracic aortic branches (thoracic), and left gastric/inferior phrenic arteries (abdominal); distal submucosal veins form a critical portacaval anastomosis.',
      innervation: 'Vagal trunks, esophageal plexus, and intramural myenteric (Auerbach) plexus.',
      histology: 'Abrasion-resistant non-keratinized stratified squamous mucosa; lacks a serosal layer (adventitia only), facilitating early local invasion of esophageal carcinoma into mediastinal structures.',
      pathologies: [
        { name: 'Portal Hypertensive Esophageal Varices', desc: 'Cirrhosis opens portosystemic collaterals, engorging distal submucosal veins whose rupture causes life-threatening hematemesis.' },
        { name: 'Achalasia', desc: 'Degeneration of inhibitory myenteric neurons impairs LES relaxation and causes aperistalsis, producing a classic bird-beak narrowing on barium esophagram.' }
      ]
    },

    UBERON_0007650: {
      summary: 'The anatomical and physiological antireflux gatekeeper where non-keratinized squamous esophageal mucosa transitions abruptly into simple columnar gastric epithelium (endoscopically visible as the squamocolumnar Z-line).',
      location: 'Positioned to the left of the T11 vertebra, 1–2 cm below the diaphragmatic esophageal hiatus, reinforced by the right diaphragmatic crus and the acute angle of His.',
      metrics: [
        { label: 'Endoscopic Landmark', value: 'Z-line (squamocolumnar junction)' },
        { label: 'Resting LES Pressure', value: '10–30 mmHg' },
        { label: 'Distance from Incisors', value: '≈ 38–40 cm' },
        { label: 'Epithelial Transition', value: 'Squamous → simple columnar' }
      ],
      functions: [
        'Intrinsic LES tone and crural diaphragmatic pinch form a synergistic barrier against acidic gastric reflux',
        'Relaxes transiently during swallowing via vagally mediated NO/VIP signaling to allow bolus entry into the stomach',
        'Permits controlled belching to vent excess intragastric gas'
      ],
      physiology: 'Antireflux competence relies on intrinsic smooth muscle LES tone, external crural compression, intra-abdominal esophageal length, and the flap-valve angle of His. Transient lower esophageal sphincter relaxations (TLESRs) are the primary mechanism of reflux episodes.',
      bloodSupply: 'Ascending branches of the left gastric artery and esophageal branches of the left inferior phrenic artery; submucosal veins constitute a major portosystemic watershed.',
      innervation: 'Anterior and posterior vagal trunks with dense excitatory and inhibitory enteric interneurons.',
      histology: 'Abrupt demarcation between stratified squamous esophageal epithelium and mucus-secreting simple columnar cardiac epithelium.',
      pathologies: [
        { name: 'GERD & Barrett Esophagus', desc: 'Chronic acid-bile exposure induces intestinal metaplasia with goblet cells above the Z-line, representing a premalignant precursor to esophageal adenocarcinoma.' },
        { name: 'Mallory–Weiss Tear', desc: 'Forceful, repetitive retching causes longitudinal mucosal lacerations at the junction, presenting with bright-red upper gastrointestinal bleeding.' }
      ]
    },

    UBERON_0000945: {
      summary: 'The most dilated, J-shaped muscular reservoir of the gastrointestinal tract, integrating food storage, acid sterilization, mechanical churning, initial proteolysis, and intrinsic factor secretion.',
      location: 'Occupies the left upper quadrant and epigastrium beneath the diaphragm and left hepatic lobe, medial to the spleen; subdivided into cardia, fundus, body, and pyloric antrum/canal.',
      metrics: [
        { label: 'Volume Range', value: '50 mL fasting → 1.5 L fed' },
        { label: 'Gastric Juice pH', value: '1.5–2.0 (strongly acidic)' },
        { label: 'Daily Secretion', value: '1.5–2.5 L' },
        { label: 'Emptying Half-Time', value: '≈ 20 min liquids / ≈ 2 h solids' }
      ],
      functions: [
        'Parietal cells secrete HCl via H⁺/K⁺-ATPase to sterilize food and activate pepsinogen, and secrete intrinsic factor essential for vitamin B12 absorption',
        'Chief cells release pepsinogen to initiate protein digestion; antral G cells secrete gastrin to stimulate acid output',
        'Three smooth muscle layers accommodate meals via receptive relaxation and grind chyme for regulated pyloric metering into the duodenum'
      ],
      physiology: 'The gastric mucosa resists autodigestion through a layered mucus–bicarbonate barrier, tight epithelial junctions, brisk mucosal blood flow, and prostaglandin E2-mediated cytoprotection.',
      bloodSupply: 'Rich anastomotic arcades from the celiac trunk: left and right gastric arteries (lesser curvature), left and right gastroepiploic arteries (greater curvature), and short gastric arteries (fundus); veins drain into the portal system.',
      innervation: 'Vagus nerve stimulates acid secretion and motility; celiac ganglion sympathetic fibers inhibit motility and convey visceral pain to T6–T9.',
      histology: 'Deep gastric pits opening into fundic/oxyntic and pyloric glands; uniquely endowed with three smooth muscle layers (inner oblique, middle circular, outer longitudinal).',
      pathologies: [
        { name: 'Peptic Ulcer Disease (PUD)', desc: 'Driven primarily by H. pylori and NSAIDs; gastric ulcers typically worsen postprandially and may complicate with hemorrhage, perforation, outlet obstruction, or malignancy.' },
        { name: 'Pernicious Anemia (Autoimmune Gastritis)', desc: 'Autoantibodies against parietal cells or intrinsic factor destroy oxyntic glands, causing vitamin B12 malabsorption and megaloblastic anemia.' }
      ]
    },

    UBERON_0002107: {
      summary: 'The largest solid gland and central biochemical hub of the human body, orchestrating carbohydrate–lipid–protein metabolism, bile synthesis, plasma protein and coagulation factor production, xenobiotic detoxification, and immune filtration.',
      location: 'Lies in the right upper quadrant beneath the diaphragm and largely protected by the right costal margin, with the left lobe crossing the midline; organized into 8 functionally independent Couinaud segments.',
      metrics: [
        { label: 'Adult Weight', value: '1,300–1,600 g' },
        { label: 'Total Blood Flow', value: '≈ 1,500 mL/min (25% CO)' },
        { label: 'Dual Blood Supply', value: '75% portal vein / 25% hepatic artery' },
        { label: 'Daily Bile Output', value: '600–1,000 mL' }
      ],
      functions: [
        'Maintains glycemic homeostasis (glycogenesis, glycogenolysis, gluconeogenesis), lipoprotein metabolism, and ammonia clearance via the urea cycle',
        'Synthesizes albumin and nearly all coagulation factors (except factor VIII; factors II, VII, IX, and X are vitamin K-dependent)',
        'Biotransforms drugs, ethanol, bilirubin, and endogenous hormones via cytochrome P450 phase I and conjugation phase II pathways',
        'Synthesizes bile acids for intestinal fat emulsification while Kupffer macrophages clear portal-borne pathogens'
      ],
      physiology: 'Blood flows unidirectionally from portal triads through sinusoids to central veins, establishing metabolic zonation: periportal Zone 1 is oxygen-rich (β-oxidation, gluconeogenesis), while pericentral Zone 3 is CYP450-rich and most vulnerable to hypoxia and acetaminophen toxicity. Hepatocytes retain remarkable regenerative capacity.',
      bloodSupply: 'Proper hepatic artery (oxygenated) and hepatic portal vein (nutrient- and hormone-rich) mingle in hepatic sinusoids and drain via right, middle, and left hepatic veins into the IVC.',
      innervation: 'Hepatic plexus (sympathetic and vagal fibers) modulates perfusion and glycogenolysis; parenchyma lacks pain fibers, whereas stretching Glisson’s capsule causes right upper quadrant ache.',
      histology: 'Hexagonal classic lobules with radiating hepatocyte plates, intercellular bile canaliculi, and perisinusoidal space of Disse housing vitamin A-storing stellate cells (the source of fibrogenesis when activated).',
      pathologies: [
        { name: 'Cirrhosis & Portal Hypertension', desc: 'Stellate cell activation drives diffuse fibrosis and regenerative nodules, leading to ascites, splenomegaly, esophageal varices, and hepatic encephalopathy.' },
        { name: 'Metabolic Dysfunction-Associated Steatotic Liver Disease (MASLD)', desc: 'Most prevalent chronic liver disorder globally, linked to insulin resistance and capable of progressing to steatohepatitis, cirrhosis, and hepatocellular carcinoma.' }
      ]
    },

    UBERON_0002110: {
      summary: 'A pear-shaped muscular sac nestled in the cystic fossa on the visceral surface of the liver that concentrates and stores hepatic bile during fasting and contracts forcefully after lipid-rich meals to discharge bile into the duodenum.',
      location: 'Adheres to the inferior surface of the right hepatic lobe; the fundus projects onto the abdominal wall at the intersection of the right midclavicular line and right costal margin (Murphy sign locus).',
      metrics: [
        { label: 'Capacity', value: '30–50 mL' },
        { label: 'Bile Concentration', value: '5–10× hepatic bile' },
        { label: 'Primary Contractile Hormone', value: 'Cholecystokinin (CCK)' },
        { label: 'Surface Projection', value: 'Right costal margin × MCL' }
      ],
      functions: [
        'Actively reabsorbs Na⁺ and water across its mucosa to concentrate stored hepatic bile 5–10-fold',
        'Contracts briskly in response to duodenal cholecystokinin (CCK) following fatty or protein-rich meals while simultaneously relaxing the sphincter of Oddi'
      ],
      physiology: 'Solubilizing cholesterol requires a precise micellar balance of bile salts, phosphatidylcholine, and cholesterol; cholesterol supersaturation or gallbladder hypomotility precipitates crystals that nucleate gallstones.',
      bloodSupply: 'Cystic artery (usually from the right hepatic artery), coursing within the hepatocystic triangle of Calot—a critical landmark during laparoscopic cholecystectomy.',
      innervation: 'Vagal parasympathetic fibers stimulate contraction; celiac plexus sympathetic afferents convey biliary colic, classically radiating to the right infrascapular region.',
      histology: 'Simple tall columnar microvillous epithelium lacking a muscularis mucosae or submucosa; spiral valves of Heister inside the cystic duct maintain luminal patency.',
      pathologies: [
        { name: 'Acute Calculous Cholecystitis', desc: 'Gallstone impaction in the cystic duct causes persistent postprandial RUQ pain, fever, leukocytosis, gallbladder wall thickening (> 4 mm), and a positive sonographic Murphy sign.' },
        { name: 'Acute Ascending Cholangitis', desc: 'Choledocholithiasis with biliary infection produces Charcot’s triad (RUQ pain, fever/rigors, jaundice) and progresses to Reynolds’ pentad with hypotension and altered mental status.' }
      ]
    },

    UBERON_0001264: {
      summary: 'A retroperitoneal mixed exocrine–endocrine gland whose acini secrete a full complement of digestive enzymes and bicarbonate-rich pancreatic juice, while its islets of Langerhans tightly regulate systemic glucose homeostasis.',
      location: 'Lies transversely across the posterior abdominal wall at L1–L2; the head sits within the C-loop of the duodenum, the body crosses the spine and abdominal aorta, and the tail extends to the splenic hilum.',
      metrics: [
        { label: 'Length / Weight', value: '15–20 cm / 70–100 g' },
        { label: 'Daily Pancreatic Juice', value: '1,200–1,500 mL (pH 8.0)' },
        { label: 'Exocrine / Endocrine Ratio', value: '98% acini / 1–2% islets' },
        { label: 'Key Islet Cells', value: 'β (insulin) / α (glucagon)' }
      ],
      functions: [
        'Exocrine acini secrete trypsinogen, lipase, and amylase while ductal cells secrete alkaline HCO₃⁻ to neutralize gastric acid in the duodenum',
        'Islet β cells sense hyperglycemia and release insulin to promote glucose uptake, glycogenesis, and lipogenesis',
        'Islet α cells secrete glucagon during fasting to mobilize hepatic glycogenolysis and gluconeogenesis, preventing hypoglycemia'
      ],
      physiology: 'Proteases are synthesized as inactive zymogens to prevent autodigestion and are activated only in the duodenal lumen by enterokinase; secretin drives alkaline ductal fluid output while CCK stimulates enzyme-rich acinar secretion.',
      bloodSupply: 'Superior and inferior pancreaticoduodenal arcades (head) and splenic artery branches including dorsal and greater pancreatic arteries (body and tail); venous drainage enters the portal vein.',
      innervation: 'Vagal input augments exocrine and endocrine secretion; greater splanchnic sympathetic afferents transmit deep epigastric pain radiating straight through to the back.',
      histology: 'Serous acini with centroacinar cells (exocrine) interspersed with highly vascularized endocrine cell clusters—islets of Langerhans—most concentrated in the pancreatic tail.',
      pathologies: [
        { name: 'Acute Pancreatitis', desc: 'Most often caused by gallstones or alcohol; premature intrapancreatic zymogen activation triggers autodigestion, severe epigastric-to-back pain, and serum lipase > 3× upper limit of normal.' },
        { name: 'Type 1 & Type 2 Diabetes Mellitus', desc: 'Autoimmune β-cell destruction (T1DM) or peripheral insulin resistance with relative secretory failure (T2DM) produces chronic hyperglycemia and microvascular/macrovascular complications.' },
        { name: 'Pancreatic Head Adenocarcinoma', desc: 'Compresses the distal common bile duct, classically presenting with painless progressive obstructive jaundice and a palpable nontender gallbladder (Courvoisier sign).' }
      ]
    },

    UBERON_0002114: {
      summary: 'The shortest, widest, and most fixed C-shaped proximal segment of the small intestine, where acidic gastric chyme mixes with bile and pancreatic juice to initiate comprehensive chemical digestion and iron/calcium absorption.',
      location: 'Begins at the gastric pylorus, curves around the pancreatic head mostly in a retroperitoneal position (except the intraperitoneal bulb), and ends at the suspensory ligament of Treitz where the jejunum begins.',
      metrics: [
        { label: 'Length', value: '≈ 25 cm (12 fingerbreadths)' },
        { label: 'Key Papilla', value: 'Major duodenal papilla (Vater)' },
        { label: 'Primary Absorbed Nutrients', value: 'Iron / Calcium / Folate' },
        { label: 'Signature Glands', value: 'Submucosal Brunner glands' }
      ],
      functions: [
        'Submucosal Brunner glands and pancreatic bicarbonate rapidly neutralize gastric acid to optimal enzymatic pH',
        'Receives bile and pancreatic secretions at the ampulla of Vater to emulsify fats and hydrolyze proteins and starches',
        'Enteroendocrine cells sense luminal acid and lipids, releasing secretin and CCK to feedback-regulate gastric emptying and pancreatobiliary output',
        'Primary site of active dietary ferrous iron and calcium absorption'
      ],
      physiology: 'The suspensory ligament of Treitz (duodenojejunal flexure) serves as the standard clinical landmark dividing upper from lower gastrointestinal hemorrhage.',
      bloodSupply: 'Foregut–midgut junction receives dual arterial arcades from the gastroduodenal artery (celiac trunk) and inferior pancreaticoduodenal artery (superior mesenteric artery).',
      innervation: 'Vagus nerve and celiac/superior mesenteric plexuses.',
      histology: 'Submucosa packed with alkaline mucus-secreting Brunner glands—the defining histologic hallmark distinguishing duodenum from jejunum and ileum.',
      pathologies: [
        { name: 'Duodenal Ulcer', desc: 'Associated with H. pylori in > 90% of cases; classically causes fasting or nocturnal epigastric pain relieved transiently by meals, and posterior ulcers risk gastroduodenal artery hemorrhage.' },
        { name: 'Celiac Disease', desc: 'Gluten-triggered immune enteropathy causing duodenal villous atrophy, crypt hyperplasia, iron-deficiency anemia, and steatorrhea.' }
      ]
    },

    UBERON_0002108: {
      summary: 'The convoluted muscular tube comprising duodenum, jejunum, and ileum that accomplishes over 90% of human nutrient absorption via three-tiered surface amplification: plicae circulares, villi, and brush-border microvilli.',
      location: 'Extends from the pylorus to the ileocecal valve in the right lower quadrant; the jejunum and ileum are suspended centrally by the mobile fan-shaped mesentery.',
      metrics: [
        { label: 'In Vivo Length', value: '≈ 4–6 m' },
        { label: 'Absorptive Surface Area', value: '≈ 30–40 m² (3-tier amplification)' },
        { label: 'Chyme Transit Time', value: '3–5 hours' },
        { label: 'Epithelial Turnover', value: '3–5 days' }
      ],
      functions: [
        'Brush-border disaccharidases and peptidases complete terminal digestion for active uptake via SGLT1 and PEPT1 transporters',
        'Absorbed lipid micelles are re-esterified into chylomicrons and exported into central lacteals of the lymphatic system',
        'Absorbs approximately 7–8 L/day of ingested and secreted gastrointestinal water and electrolytes'
      ],
      physiology: 'Plicae circulares (3×), mucosal villi (10×), and enterocyte microvilli (20×) multiply absorptive area enormously; Lgr5⁺ crypt stem cells continuously regenerate the epithelium every few days.',
      bloodSupply: 'Jejunal and ileal arterial arcades from the superior mesenteric artery (SMA); venous drainage travels via the superior mesenteric vein into the portal vein for hepatic first-pass metabolism.',
      innervation: 'Highly autonomous enteric nervous system (submucosal Meissner and myenteric Auerbach plexuses), modulated by vagal and sympathetic fibers.',
      histology: 'Simple columnar absorptive enterocytes, mucus-secreting goblet cells, antimicrobial Paneth cells at crypt bases, and abundant lamina propria immune cells.',
      pathologies: [
        { name: 'Adhesive Small Bowel Obstruction', desc: 'Presents with colicky abdominal pain, vomiting, distension, and obstipation; upright radiographs show stepladder air–fluid levels.' },
        { name: 'Acute Mesenteric Ischemia', desc: 'Embolic SMA occlusion (often from atrial fibrillation) causes severe abdominal pain out of proportion to early physical examination findings, rapidly progressing to bowel infarction.' }
      ]
    },

    UBERON_0002116: {
      summary: 'The distal three-fifths of the small intestine, enriched with aggregated lymphoid follicles (Peyer patches) and uniquely responsible at its terminal segment for vitamin B12 and enterohepatic bile acid reabsorption.',
      location: 'Occupies primarily the lower abdomen and pelvis, terminating at the ileocecal valve in the right iliac fossa where it joins the cecum.',
      metrics: [
        { label: 'Length Share', value: 'Distal 3/5 of small bowel (2–3.5 m)' },
        { label: 'Exclusive Absorption', value: 'Vitamin B12 / Bile acids' },
        { label: 'Immune Hallmark', value: 'Peyer patches' },
        { label: 'Vascular Pattern', value: 'Multitiered arcades / short vasa recta' }
      ],
      functions: [
        'Terminal ileum specifically absorbs vitamin B12–intrinsic factor complexes via cubilin receptors',
        'Actively reabsorbs ~95% of secreted bile acids via ASBT transporters to sustain enterohepatic circulation',
        'Peyer patches and specialized M cells continuously sample luminal antigens to induce mucosal secretory IgA immunity'
      ],
      physiology: 'The ileocecal valve regulates intermittent chyme delivery into the large intestine while preventing reflux of densely colonized colonic flora back into the low-bacteria small bowel.',
      bloodSupply: 'Ileal branches and ileocolic artery arising from the superior mesenteric artery.',
      innervation: 'Enteric nervous system modulated by the superior mesenteric plexus.',
      histology: 'Shorter, narrower villi than the jejunum with prominent macroscopic Peyer lymphoid aggregates along the antimesenteric border.',
      pathologies: [
        { name: 'Terminal Ileal Crohn Disease', desc: 'Transmural granulomatous inflammation with skip lesions causing right lower quadrant pain, chronic diarrhea, strictures, and fistulae.' },
        { name: 'Meckel Diverticulum', desc: 'True congenital diverticulum from incomplete vitelline duct obliteration (Rule of 2s: 2% of population, within 2 feet of ileocecal valve, often containing ectopic gastric mucosa causing painless hematochezia).' }
      ]
    },

    UBERON_0001153: {
      summary: 'The wide, thin-walled blind pouch marking the origin of the large intestine in the right lower quadrant, receiving liquid ileal chyme and giving attachment to the vermiform appendix.',
      location: 'Rests intraperitoneally in the right iliac fossa; continuous superiorly with the ascending colon, attached inferiorly to the appendix, and joined medially by the terminal ileum at the ileocecal valve.',
      metrics: [
        { label: 'Luminal Diameter', value: '≈ 6–8 cm (widest colonic segment)' },
        { label: 'Perforation Threshold', value: '> 9–12 cm (Law of Laplace)' },
        { label: 'Anatomical Landmark', value: 'Convergence of 3 taeniae coli' },
        { label: 'Arterial Supply', value: 'Ileocolic artery (SMA)' }
      ],
      functions: [
        'Receives and temporarily holds liquid ileal effluent while initiating colonic water/Na⁺ absorption and microbial fermentation',
        'Resident commensal microbiota ferment indigestible dietary fiber into short-chain fatty acids (notably butyrate) that nourish colonocytes'
      ],
      physiology: 'Because the cecum has the widest radius and thinnest wall in the colon, the Law of Laplace dictates that it experiences the greatest wall tension—and is the first site to suffer ischemic perforation—in closed-loop distal colonic obstruction.',
      bloodSupply: 'Anterior and posterior cecal arteries arising from the ileocolic branch of the superior mesenteric artery.',
      innervation: 'Parasympathetic vagal fibers and sympathetic fibers from the superior mesenteric plexus.',
      histology: 'Villus-free mucosa with deep goblet-cell-rich crypts; outer longitudinal muscle coalesces into three taeniae coli that converge at the appendiceal base.',
      pathologies: [
        { name: 'Cecal Volvulus', desc: 'Axial torsion of a hypermobile cecum causes acute obstruction and marked distension, with CT showing a coffee-bean sign pointing toward the left upper quadrant.' },
        { name: 'Cecal Carcinoma', desc: 'Because the lumen is capacious and stool is liquid, right-sided tumors rarely obstruct early and instead present with occult iron-deficiency anemia and weight loss.' }
      ]
    },

    UBERON_0001154: {
      summary: 'A narrow, blind-ended lymphoid tube attached to the posteromedial cecum that acts not as a purely vestigial remnant, but as a mucosal immune organ and biofilm safe-house for repopulating beneficial gut flora.',
      location: 'Its base consistently lies at the convergence of the three cecal taeniae coli, projecting to McBurney’s point (one-third of the distance from the right ASIS to the umbilicus); tip orientation varies widely, most commonly retrocecal.',
      metrics: [
        { label: 'Average Length', value: '6–10 cm' },
        { label: 'Normal Outer Diameter', value: '< 6 mm' },
        { label: 'Surface Landmark', value: 'McBurney’s point' },
        { label: 'Vascular Anatomy', value: 'Single end-artery (no collaterals)' }
      ],
      functions: [
        'Serves as dense gut-associated lymphoid tissue (GALT) supporting B/T-lymphocyte maturation and secretory IgA production in youth',
        'Provides a protected biofilm reservoir of commensal bacteria that helps recolonize the colon after severe infectious diarrhea'
      ],
      physiology: 'Its narrow blind lumen and sole end-arterial supply mean that luminal obstruction by a fecalith or lymphoid hyperplasia rapidly raises intraluminal pressure, obstructing venous outflow and arterial perfusion to precipitate gangrene and perforation.',
      bloodSupply: 'Appendicular artery (a branch of the ileocolic artery running in the free margin of the mesoappendix), functioning as an end-artery.',
      innervation: 'Visceral afferents enter the T10 spinal segment (producing early periumbilical referred pain); transmural inflammation irritating parietal peritoneum shifts pain to sharp, localized RLQ tenderness.',
      histology: 'Mucosa and submucosa densely packed with confluent lymphoid follicles, maximal in adolescence and progressively fibrosing with age.',
      pathologies: [
        { name: 'Acute Appendicitis', desc: 'The most common surgical abdomen; classically begins with vague periumbilical pain migrating to McBurney’s point with rebound tenderness, guarding, nausea, fever, and leukocytosis.' }
      ]
    },

    UBERON_0001155: {
      summary: 'The inverted U-shaped main body of the large intestine (ascending, transverse, descending, and sigmoid segments) responsible for water and electrolyte salvage, stool formation, and hosting the body’s largest microbial ecosystem.',
      location: 'Frames the abdominal cavity from the cecum around the hepatic and splenic flexures to the rectosigmoid junction at S3; ascending and descending segments are secondarily retroperitoneal, whereas transverse and sigmoid segments are intraperitoneal on mesenteries.',
      metrics: [
        { label: 'Adult Length', value: '≈ 1.2–1.5 m' },
        { label: 'Daily Water Absorption', value: '1.0–1.5 L (max 4–5 L)' },
        { label: 'Microbiome Density', value: '≈ 10¹³–10¹⁴ bacteria' },
        { label: 'Macroscopic Hallmarks', value: 'Taeniae coli / haustra / appendices epiploicae' }
      ],
      functions: [
        'Actively reabsorbs Na⁺, Cl⁻, and water while secreting K⁺ and HCO₃⁻ to compact liquid chyme into formed stool',
        'Anaerobic microbiota synthesize vitamin K and biotin and ferment fiber into anti-inflammatory short-chain fatty acids',
        'Propels fecal contents toward the rectum via intermittent mass movements triggered by the postprandial gastrocolic reflex'
      ],
      physiology: 'The splenic flexure forms the vascular watershed (Griffith’s point) between the superior mesenteric (middle colic) and inferior mesenteric (left colic) arteries, making it the site most prone to ischemic colitis during systemic hypotension.',
      bloodSupply: 'Cecum through proximal two-thirds of transverse colon via the superior mesenteric artery; distal third through sigmoid colon via the inferior mesenteric artery, linked by the marginal artery of Drummond.',
      innervation: 'Vagus nerve supplies parasympathetic fibers to the proximal two-thirds; pelvic splanchnic nerves (S2–S4) supply the distal third.',
      histology: 'Flat villus-free surface with deep straight crypts of Lieberkühn densely populated by mucus-secreting goblet cells.',
      pathologies: [
        { name: 'Colorectal Carcinoma (CRC)', desc: 'Most cases follow the adenoma–carcinoma sequence; right-sided lesions present with anemia/mass, left-sided with altered bowel habits, hematochezia, or obstruction.' },
        { name: 'Ulcerative Colitis (UC)', desc: 'Continuous mucosal inflammation extending proximally from the rectum, presenting with bloody mucoid diarrhea and tenesmus.' },
        { name: 'Colonic Diverticulosis', desc: 'False mucosal herniations at vasa recta penetration points, predominantly in the high-pressure sigmoid colon; may complicate with diverticulitis or painless brisk lower GI bleeding.' }
      ]
    },

    UBERON_0001052: {
      summary: 'The terminal pelvic reservoir linking the sigmoid colon to the anal canal, coordinating compliant fecal storage and voluntary continence through the rectal ampulla and puborectalis sling.',
      location: 'Begins anterior to S3, follows the sacral–coccygeal curvature through the pelvic diaphragm into the anal canal; in males lies immediately posterior to the bladder base, seminal vesicles, and prostate.',
      metrics: [
        { label: 'Length', value: '12–15 cm' },
        { label: 'Internal Folds', value: '3 transverse folds of Houston' },
        { label: 'Anorectal Angle', value: '≈ 90° resting / ≈ 135° defecation' },
        { label: 'Pectinate Line Divide', value: 'Visceral vs somatic pain' }
      ],
      functions: [
        'Rectal ampulla serves as a compliant temporary reservoir prior to socially appropriate defecation',
        'Intramural stretch receptors trigger the rectoanal inhibitory reflex while cortical control coordinates pelvic floor relaxation for voluntary evacuation'
      ],
      physiology: 'The puborectalis muscle slings anteriorly around the anorectal junction to maintain an ~90° anorectal angle—the primary mechanical barrier to incontinence—and relaxes during defecation to straighten the canal. Distal rectal veins bridge portal and systemic beds, allowing suppositories to partially bypass hepatic first-pass metabolism.',
      bloodSupply: 'Rich triple arterial supply from superior rectal (IMA), middle rectal (internal iliac), and inferior rectal (internal pudendal) arteries.',
      innervation: 'Above the pectinate line: autonomic pelvic splanchnic (S2–S4) and sympathetic nerves (insensitive to cutting pain); below the pectinate line: somatic pudendal nerve (exquisitely pain-sensitive).',
      histology: 'Lacks taeniae coli, haustra, and epiploic appendages; possesses a continuous circumferential outer longitudinal smooth muscle coat and abundant goblet cells.',
      pathologies: [
        { name: 'Rectal Carcinoma', desc: 'Presents with hematochezia, pencil-thin stools, tenesmus, and incomplete evacuation; high-resolution pelvic MRI is the gold standard for circumferential resection margin staging.' },
        { name: 'Hemorrhoidal Disease', desc: 'Internal hemorrhoids above the pectinate line cause painless bright-red bleeding; external hemorrhoids below it cause acute painful thrombosis.' }
      ]
    },

    // ==================== URINARY ====================
    UBERON_0002113: {
      summary: 'Paired bean-shaped retroperitoneal filtration and homeostatic organs containing roughly 2 million nephrons that ultrafilter plasma, reclaim essential solutes, excrete metabolic waste, and regulate blood pressure, erythropoiesis, and mineral metabolism.',
      location: 'Lie against the posterior abdominal wall flanking T12–L3; the right kidney sits 1–2 cm lower than the left beneath the liver, with the renal hila positioned near the L1 transpyloric plane.',
      metrics: [
        { label: 'Weight / Dimensions', value: '120–150 g / 11×6×3 cm each' },
        { label: 'Renal Blood Flow (RBF)', value: '1,100–1,200 mL/min (20% CO)' },
        { label: 'Glomerular Filtration Rate', value: '90–120 mL/min (≈ 180 L/day)' },
        { label: 'Total Nephrons (Both)', value: '≈ 1.6–2.0 × 10⁶' }
      ],
      functions: [
        'Excretes urea, creatinine, uric acid, and drug metabolites via glomerular filtration and selective tubular reabsorption/secretion',
        'Tightly regulates extracellular volume, osmolality, electrolytes (Na⁺, K⁺, Ca²⁺), and systemic acid–base balance (HCO₃⁻ reclamation and H⁺ excretion)',
        'Juxtaglomerular apparatus releases renin (RAAS); peritubular interstitial cells secrete erythropoietin (EPO); proximal tubular 1α-hydroxylase activates vitamin D3'
      ],
      physiology: 'Myogenic autoregulation and tubuloglomerular feedback hold RBF and GFR nearly constant across mean arterial pressures of 80–180 mmHg; the medullary countercurrent multiplier generates an osmotic gradient up to 1,200 mOsm/L for urine concentration.',
      bloodSupply: 'Renal arteries arise directly from the abdominal aorta and divide into segmental, interlobar, arcuate, and interlobular branches; renal veins drain to the IVC (the longer left renal vein crosses anterior to the aorta).',
      innervation: 'Renal sympathetic plexus constricts afferent/efferent arterioles, stimulates renin release, and enhances proximal Na⁺ reabsorption.',
      histology: 'Outer granular cortex (renal corpuscles and convoluted tubules) surrounding 8–18 inner medullary pyramids (loops of Henle and collecting ducts) draining into calyces and the renal pelvis.',
      pathologies: [
        { name: 'Chronic Kidney Disease (CKD)', desc: 'Progressive irreversible nephron loss—most commonly from diabetes or hypertension—causing EPO-deficiency anemia, hyperkalemia, metabolic acidosis, and renal osteodystrophy.' },
        { name: 'Nephrolithiasis', desc: 'Most commonly calcium oxalate stones; ureteral migration triggers severe flank-to-groin colic with microscopic or gross hematuria.' }
      ]
    },

    UBERON_0001225: {
      summary: 'The outer reddish-brown parenchymal zone of the kidney housing all glomeruli, proximal and distal convoluted tubules, and juxtaglomerular apparatuses, receiving ~90% of renal blood flow to drive plasma ultrafiltration and bulk solute reabsorption.',
      location: 'Forms a continuous outer shell deep to the fibrous renal capsule and extends inward between medullary pyramids as the renal columns of Bertin.',
      metrics: [
        { label: 'Thickness', value: '≈ 1.0–1.5 cm' },
        { label: 'Share of Renal Blood Flow', value: '≈ 90%' },
        { label: 'Proximal Reabsorption', value: '≈ 65% H₂O/Na⁺ / 100% glucose' },
        { label: 'Core Structures', value: 'Glomeruli / convoluted tubules / JGA' }
      ],
      functions: [
        'Glomerular filtration barrier (fenestrated endothelium, basement membrane, podocyte slit diaphragms) ultrafilters plasma by both size and negative charge selectivity',
        'Proximal convoluted tubules reclaim virtually all filtered glucose (via SGLT2), amino acids, and ~65% of water and sodium',
        'Juxtaglomerular apparatus (macula densa and JG cells) senses distal NaCl delivery to modulate renin release and GFR'
      ],
      physiology: 'Although cortical oxygen tension far exceeds that of the relatively hypoxic medulla, metabolically demanding proximal tubular cells remain highly susceptible to ischemic or nephrotoxic (aminoglycoside, contrast) acute tubular necrosis.',
      bloodSupply: 'Interlobular arteries give rise to afferent arterioles forming glomerular capillary tufts, exiting via efferent arterioles into peritubular capillary networks.',
      innervation: 'Dense postganglionic sympathetic fibers innervate afferent arterioles and juxtaglomerular granular cells (β1-mediated renin secretion).',
      histology: 'Dense spherical renal corpuscles surrounded by eosinophilic brush-bordered proximal convoluted tubules and paler, wider-lumened distal convoluted tubules.',
      pathologies: [
        { name: 'Nephrotic Syndrome', desc: 'Podocyte or filtration barrier injury yields heavy proteinuria (> 3.5 g/day), hypoalbuminemia, generalized edema, and hyperlipidemia.' },
        { name: 'Acute Glomerulonephritis', desc: 'Immune-complex glomerular inflammation presenting with dysmorphic hematuria, red cell casts, hypertension, and oliguria.' }
      ]
    },

    UBERON_0001255: {
      summary: 'A highly distensible muscular pelvic reservoir in which the detrusor muscle, smooth trigone, and internal/external sphincters coordinate low-pressure urine storage and cortically regulated voluntary micturition.',
      location: 'Rests in the anterior lesser pelvis behind the pubic symphysis when empty, rising above the symphysis when distended; in males lies superior to the prostate and anterior to the seminal vesicles and rectum.',
      metrics: [
        { label: 'Physiological Capacity', value: '300–500 mL' },
        { label: 'First Urge to Void', value: '≈ 150–200 mL' },
        { label: 'Storage Intravesical Pressure', value: '< 10–15 cmH₂O (high compliance)' },
        { label: 'Lining Epithelium', value: 'Urothelium (transitional)' }
      ],
      functions: [
        'Compliant detrusor relaxation maintains low storage pressure, protecting the upper urinary tract from reflux and hydronephrosis',
        'Under pontine micturition center coordination, synchronized detrusor contraction and sphincter relaxation achieve complete emptying'
      ],
      physiology: 'Storage is dominated by sympathetic input (T11–L2: β3 detrusor relaxation, α1 internal sphincter contraction) and somatic pudendal tone (external sphincter); voiding switches to pelvic splanchnic parasympathetic drive (S2–S4: M3 detrusor contraction).',
      bloodSupply: 'Superior and inferior vesical arteries from the internal iliac artery; venous drainage via the vesical venous plexus to internal iliac veins.',
      innervation: 'Pelvic splanchnic nerves (S2–S4 parasympathetic), hypogastric nerves (T11–L2 sympathetic), and pudendal nerve (S2–S4 somatic).',
      histology: 'Stratified transitional urothelium capped by impermeable umbrella cells, lamina propria, and three interwoven smooth muscle layers forming the detrusor; the trigone remains smooth even when empty.',
      pathologies: [
        { name: 'Bladder Urothelial Carcinoma', desc: 'Strongly linked to tobacco smoking and occupational aromatic amines; classically presents in older adults with painless gross hematuria.' },
        { name: 'Neurogenic Bladder', desc: 'Spinal cord injury or diabetic neuropathy disrupts micturition reflexes, causing urinary retention, overflow incontinence, and secondary hydronephrosis.' }
      ]
    },

    // ==================== ENDOCRINE ====================
    UBERON_0000007: {
      summary: 'A pea-sized master endocrine gland seated in the sella turcica, comprising the adenohypophysis (anterior lobe) and neurohypophysis (posterior lobe), which integrates hypothalamic commands to regulate growth, metabolism, stress, reproduction, and fluid balance.',
      location: 'Occupies the hypophyseal fossa of the sphenoid bone beneath the diaphragma sellae and optic chiasm, flanked laterally by the cavernous sinuses (housing the internal carotid arteries and cranial nerves III, IV, V1, V2, and VI).',
      metrics: [
        { label: 'Dimensions / Weight', value: '12×9×6 mm / ≈ 0.5–0.6 g' },
        { label: 'Anterior Hormones', value: 'GH / PRL / ACTH / TSH / LH / FSH' },
        { label: 'Posterior Hormones', value: 'ADH / Oxytocin (hypothalamic)' },
        { label: 'Superior Relation', value: 'Optic chiasm (bitemporal hemianopia)' }
      ],
      functions: [
        'Adenohypophysis secretes six tropic and effector hormones governing the thyroid, adrenal cortex, gonads, mammary glands, and somatic growth',
        'Neurohypophysis stores and releases hypothalamus-synthesized antidiuretic hormone (ADH) and oxytocin on demand',
        'Maintains circulating target-gland hormone levels within narrow ranges via long- and short-loop negative feedback'
      ],
      physiology: 'Hypothalamic releasing hormones reach the anterior lobe through the hypophyseal portal system; uniquely, prolactin is under tonic dopaminergic inhibition, so stalk compression ("stalk effect") elevates serum prolactin.',
      bloodSupply: 'Superior hypophyseal arteries (supplying the portal plexus to the anterior lobe) and inferior hypophyseal arteries (posterior lobe), both arising from the internal carotid arteries.',
      innervation: 'Hypothalamohypophyseal tract axons project directly into the neurohypophysis to release neurohormones into systemic capillaries.',
      histology: 'Adenohypophysis arises from oral ectoderm (Rathke’s pouch) with acidophilic, basophilic, and chromophobic endocrine cells; neurohypophysis arises from diencephalic neuroectoderm containing unmyelinated axons and pituicytes.',
      pathologies: [
        { name: 'Pituitary Adenoma (Prolactinoma / Acromegaly / Cushing Disease)', desc: 'Functioning tumors produce hormone excess syndromes; macroadenomas (≥ 10 mm) cause headache, bitemporal hemianopia, and hypopituitarism.' },
        { name: 'Pituitary Apoplexy', desc: 'Acute hemorrhagic infarction of a pituitary adenoma causing sudden severe headache, visual loss, ophthalmoplegia, and adrenal crisis—an endocrine emergency.' }
      ]
    },

    UBERON_0002046: {
      summary: 'A butterfly- or H-shaped pure endocrine gland in the anterior neck that synthesizes and stores thyroid hormones (T4, T3), governing basal metabolic rate, thermogenesis, cardiac chronotropy/inotropy, and neuroskeletal development.',
      location: 'Straddles the anterolateral aspect of tracheal rings 2–4 with paired lobes joined by an isthmus; enclosed by pretracheal fascia so it elevates on swallowing, closely backed by the parathyroid glands and recurrent laryngeal nerves.',
      metrics: [
        { label: 'Adult Weight', value: '15–25 g' },
        { label: 'Principal Hormones', value: 'T4 (80–90%) / T3 (active)' },
        { label: 'Parafollicular C Cells', value: 'Calcitonin' },
        { label: 'Perfusion Rate', value: '4–6 mL/g/min (very high)' }
      ],
      functions: [
        'Nuclear T3 signaling upregulates Na⁺/K⁺-ATPase and mitochondrial oxidative phosphorylation, elevating basal metabolic rate and heat production',
        'Increases cardiac and peripheral β-adrenergic receptor density, augmenting heart rate, cardiac output, and gut motility',
        'Essential during fetal and early postnatal life for cerebral cortical myelination and linear skeletal maturation',
        'Parafollicular C cells secrete calcitonin to inhibit osteoclasts and assist in lowering serum calcium'
      ],
      physiology: 'Follicular cells actively concentrate iodide via the sodium–iodide symporter (NIS); thyroid peroxidase (TPO) oxidizes iodide and organifies thyroglobulin tyrosine residues, storing months of T4/T3 reserve within luminal colloid.',
      bloodSupply: 'Superior thyroid arteries (external carotid) and inferior thyroid arteries (thyrocervical trunk); veins drain to internal jugular and brachiocephalic veins.',
      innervation: 'Cervical sympathetic vasomotor fibers; the external branch of the superior laryngeal nerve runs near the superior thyroid artery and the recurrent laryngeal nerve near the inferior thyroid artery.',
      histology: 'Packed spherical thyroid follicles lined by simple cuboidal epithelium surrounding eosinophilic thyroglobulin colloid, with scattered parafollicular C cells.',
      pathologies: [
        { name: 'Graves Disease (Toxic Diffuse Goiter)', desc: 'TSH-receptor stimulating antibodies (TRAb) drive autonomous hyperthyroidism with palpitations, heat intolerance, weight loss, tremor, ophthalmopathy, and suppressed TSH.' },
        { name: 'Hashimoto Thyroiditis', desc: 'Autoimmune lymphocytic infiltration (TPOAb/TgAb positive) progressively destroys follicles, representing the leading cause of primary hypothyroidism in iodine-replete regions.' }
      ]
    },

    UBERON_0002369: {
      summary: 'Paired dual-origin endocrine glands capping the superior poles of the kidneys: an outer mesodermal cortex secreting mineralocorticoids, glucocorticoids, and androgens for fluid and stress homeostasis, and an inner neural-crest medulla releasing catecholamines for acute fight-or-flight responses.',
      location: 'Sit retroperitoneally within renal fascia superomedial to each kidney (T11–T12); the pyramidal right gland abuts the IVC, while the semilunar left gland borders the abdominal aorta and pancreatic tail.',
      metrics: [
        { label: 'Weight per Gland', value: '4–5 g' },
        { label: 'Cortical Zones', value: 'Glomerulosa / Fasciculata / Reticularis' },
        { label: 'Cortical Hormones', value: 'Aldosterone / Cortisol / DHEA' },
        { label: 'Medullary Hormones', value: 'Epinephrine (80%) / NE (20%)' }
      ],
      functions: [
        'Zona glomerulosa secretes aldosterone under RAAS and K⁺ control to promote renal Na⁺ retention, K⁺ excretion, and blood pressure maintenance',
        'Zona fasciculata secretes cortisol under HPA-axis (ACTH) control to mobilize glucose, temper inflammation, and preserve vascular catecholamine responsiveness',
        'Zona reticularis produces weak androgens (DHEA/androstenedione); medullary chromaffin cells discharge epinephrine directly into blood during acute stress'
      ],
      physiology: 'Cortical venous effluent perfuses the medulla before exiting, delivering high local cortisol concentrations that induce phenylethanolamine N-methyltransferase (PNMT) to methylate norepinephrine into epinephrine—an elegant anatomical–biochemical coupling.',
      bloodSupply: 'Rich arterial plexus from superior, middle, and inferior suprarenal arteries; drained by a single central adrenal vein (short right vein directly into IVC; left vein into the left renal vein).',
      innervation: 'Preganglionic cholinergic sympathetic fibers (greater splanchnic nerve) synapse directly onto medullary chromaffin cells, which function as modified sympathetic ganglia.',
      histology: 'Lipid-rich mesodermal cortical layers surrounding neural-crest-derived nests of large basophilic medullary chromaffin cells.',
      pathologies: [
        { name: 'Primary Adrenal Insufficiency (Addison Disease)', desc: 'Cortical destruction causes fatigue, hypotension, hyponatremia, hyperkalemia, and mucocutaneous hyperpigmentation driven by elevated ACTH/MSH.' },
        { name: 'Pheochromocytoma', desc: 'Catecholamine-secreting medullary tumor producing episodic hypertension with the classic triad of headache, palpitations, and diaphoresis.' }
      ]
    }
  };

  global.ANATOMY_EN_MALE_VISCERA = EN_MALE_VISCERA;
})(window);
