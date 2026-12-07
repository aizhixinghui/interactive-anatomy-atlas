(function (global) {
  'use strict';

  /**
   * English localization data for female-specific anatomy (9 structures),
   * muscular system reference tables (3 structures), and clinical quiz bank (14 items).
   */
  const ANATOMY_EN_FEMALE = {
    UBERON_0000992: {
      summary: 'Paired female gonads situated in the ovarian fossae along the lateral walls of the true pelvis, combining cyclic follicular development and ovulation (gametogenesis) with steroidogenesis of estrogen and progesterone.',
      location: 'Paired within the ovarian fossae on the lateral pelvic walls (at the bifurcation of the internal and external iliac arteries), tethered to the uterine cornua by the ovarian ligament and suspended from the pelvic wall by the infundibulopelvic (suspensory) ligament.',
      metrics: [
        { label: 'Dimensions', value: '≈ 3.5 × 2.0 × 1.0 cm' },
        { label: 'Primordial Follicle Reserve', value: '~300,000–400,000 at puberty' },
        { label: 'Lifetime Ovulations', value: '~400–500 mature oocytes' },
        { label: 'Principal Hormones', value: 'Estradiol (E2) · Progesterone (P4)' }
      ],
      functions: [
        'Recruits, matures, and ovulates a dominant oocyte each cycle under hypothalamic–pituitary–ovarian (HPO) axis FSH/LH regulation',
        'Synthesizes estrogens via cooperative theca and granulosa cell steroidogenesis (follicular phase) and secretes progesterone and estrogen from the corpus luteum to sustain the secretory endometrium',
        'Secretes anti-Müllerian hormone (AMH) and inhibin B, reflecting ovarian reserve and exerting negative feedback on pituitary FSH'
      ],
      physiology: 'Operates via the two-cell, two-gonadotropin model: LH stimulates theca interna cells to convert cholesterol to androstenedione, which diffuses to granulosa cells and is aromatized to estradiol under FSH-induced aromatase activity. Sustained high preovulatory estradiol triggers a positive-feedback LH surge, inducing follicular rupture, ovulation, and luteinization.',
      bloodSupply: 'Dual anastomotic supply from the ovarian artery (arising directly from the abdominal aorta and entering via the infundibulopelvic ligament) and the ovarian branch of the uterine artery; the right ovarian vein drains into the IVC, while the left drains into the left renal vein.',
      innervation: 'Ovarian plexus (sympathetic and parasympathetic fibers from the aortic and renal plexuses); visceral pain afferents travel to the T10–T11 spinal cord segments.',
      histology: 'Covered by a simple cuboidal germinal epithelium overlying the tunica albuginea; the outer cortex houses follicles at all developmental stages alongside corpora lutea and albicantia, while the central medulla consists of loose, richly vascularized connective tissue.',
      pathologies: [
        { name: 'Polycystic Ovary Syndrome (PCOS)', desc: 'Hyperandrogenism, ovulatory dysfunction, and polycystic ovarian morphology, frequently associated with insulin resistance.' },
        { name: 'Ovarian Torsion', desc: 'Rotation of the ovary and fallopian tube around the infundibulopelvic ligament, compromising vascular perfusion and constituting a gynecologic surgical emergency.' },
        { name: 'Epithelial Ovarian Carcinoma', desc: 'Typically presents insidiously at advanced stages; evaluated with CA-125/HE4 and transvaginal ultrasonography, and frequently linked to BRCA1/2 mutations.' }
      ]
    },

    UBERON_0003889: {
      summary: 'Paired fibromuscular tubes extending from the ovaries to the uterine cornua—subdivided into intramural (interstitial), isthmic, ampullary, and infundibular/fimbriated segments—serving as the physiological site of fertilization and early embryonic transport.',
      location: 'Enclosed within the free superior margin of the broad ligament (mesosalpinx); the medial end pierces the uterine cornu to enter the uterine cavity, while the flared lateral infundibulum and fimbriae drape freely over the ovarian surface.',
      metrics: [
        { label: 'Mean Length', value: '≈ 10–12 cm' },
        { label: 'Anatomical Segments', value: 'Intramural · Isthmus · Ampulla · Infundibulum' },
        { label: 'Site of Fertilization', value: 'Ampulla of the fallopian tube' },
        { label: 'Transit Time', value: '~3–4 days post-fertilization to uterine cavity' }
      ],
      functions: [
        'Sweeps over the ovary at ovulation via smooth muscle peristalsis and ciliary beating of the fimbriae to capture the cumulus–oocyte complex',
        'Provides the physiological microenvironment within the ampulla for sperm capacitation, fertilization, and early cleavage-stage nourishment',
        'Propels the developing zygote toward the uterine cavity for implantation through coordinated mucosal ciliary beating and rhythmic myosalpinx contractions'
      ],
      physiology: 'Estrogen promotes epithelial ciliogenesis, accelerates ciliary beat frequency, and enhances tubal peristalsis; postovulatory progesterone relaxes isthmic smooth muscle tone, timing delivery of the morula/blastocyst into the uterine cavity during the window of implantation.',
      bloodSupply: 'Dual arterial arcades within the mesosalpinx formed by anastomoses between the tubal branches of the uterine and ovarian arteries.',
      innervation: 'Autonomic fibers from the uterovaginal and ovarian plexuses (sympathetic T10–L2 and parasympathetic S2–S4).',
      histology: 'Mucosa folded into complex longitudinal plicae (most elaborate in the ampulla) lined by simple columnar ciliated and secretory (peg) cells; muscularis of inner circular and outer longitudinal smooth muscle; outer serosa derived from the broad ligament.',
      pathologies: [
        { name: 'Tubal (Ectopic) Pregnancy', desc: 'Accounts for >95% of ectopic pregnancies, most commonly in the ampulla; rupture can cause life-threatening hemoperitoneum.' },
        { name: 'Hydrosalpinx & Tubal Adhesions', desc: 'Usually sequelae of pelvic inflammatory disease (Chlamydia trachomatis or Neisseria gonorrhoeae), representing a leading cause of tubal-factor female infertility.' },
        { name: 'Serous Tubal Intraepithelial Carcinoma (STIC)', desc: 'Recognized precursor lesion of high-grade serous ovarian carcinoma, predominantly arising at the fimbriated end.' }
      ]
    },

    UBERON_0000995: {
      summary: 'Thick-walled, inverted-pear-shaped hollow muscular organ situated centrally in the true pelvis between the bladder and rectum, serving as the anatomical core for menstruation, implantation, gestation, and parturition.',
      location: 'Occupies the central true pelvis, bordered anteriorly by the urinary bladder (vesicouterine pouch), posteriorly by the rectum (rectouterine pouch of Douglas), and inferiorly continuous with the vagina.',
      metrics: [
        { label: 'Non-Gravid Dimensions', value: '≈ 7.5 × 5.0 × 2.5 cm' },
        { label: 'Non-Gravid Weight', value: '≈ 50–70 g (~1,000 g at term)' },
        { label: 'Physiological Position', value: 'Anteverted and anteflexed' },
        { label: 'Wall Layers', value: 'Endometrium · Myometrium · Perimetrium' }
      ],
      functions: [
        'Undergoes cyclic endometrial shedding and regeneration (menstruation) while preparing a receptive site for blastocyst implantation and placentation',
        'Undergoes marked myometrial hypertrophy and hyperplasia during pregnancy, expanding luminal volume over 500-fold to house the fetus and amniotic fluid',
        'Generates polarized, rhythmic oxytocin- and prostaglandin-driven contractions during labor to achieve cervical dilation and fetal delivery'
      ],
      physiology: 'The myometrium comprises three interwoven smooth muscle strata; the middle stratum forms spiral interlacing bundles encircling uterine vessels, creating "living ligatures" after delivery that compress placental-bed sinusoids for rapid hemostasis. Four paired ligaments (round, broad, cardinal, and uterosacral) and the pelvic floor muscles maintain uterine support.',
      bloodSupply: 'Paired uterine arteries (arising from the anterior division of the internal iliac artery, crossing anterior to the ureter ~2 cm lateral to the cervix) anastomosing with the ovarian arteries.',
      innervation: 'Uterovaginal plexus (Frankenhäuser ganglion); uterine corpus pain travels via sympathetic afferents to T11–T12, whereas cervical dilation pain travels via pelvic splanchnic nerves to S2–S4.',
      histology: 'From lumen outward: hormonally responsive endometrium, massive three-layered smooth muscle myometrium, and visceral peritoneal serosa (perimetrium).',
      pathologies: [
        { name: 'Uterine Leiomyoma (Fibroids)', desc: 'Most common benign uterine neoplasm of reproductive age; classified as submucosal, intramural, or subserosal, causing menorrhagia and bulk symptoms.' },
        { name: 'Adenomyosis', desc: 'Invasion of endometrial glands and stroma into the myometrium, producing progressive dysmenorrhea and symmetric uterine enlargement.' },
        { name: 'Uterine Prolapse', desc: 'Descent of the uterus into or beyond the vaginal canal due to laxity of the pelvic floor and cardinal/uterosacral ligaments.' }
      ]
    },

    UBERON_0001295: {
      summary: 'Highly hormone-responsive mucosal lining of the uterine cavity, differentiated into a superficial stratum functionalis that cyclically sheds and regenerates and a permanent deep stratum basalis.',
      location: 'Lines the entire uterine body cavity, resting directly upon the myometrium (without a submucosa) and transitioning inferiorly into the endocervical mucosa.',
      metrics: [
        { label: 'Proliferative Thickness', value: '≈ 1–3 mm → 8–10 mm' },
        { label: 'Secretory Thickness', value: '≈ 10–14 mm (trilaminar → hyperechoic)' },
        { label: 'Window of Implantation', value: 'Days 6–10 post-ovulation' },
        { label: 'Key Vasculature', value: 'Spiral arterioles (hormone-sensitive)' }
      ],
      functions: [
        'Undergoes precisely sequenced proliferative, secretory, and menstrual remodeling governed by ovarian estrogen and progesterone',
        'Accumulates glycogen-rich secretions and apical pinopodes during the secretory phase to enable blastocyst adhesion and trophoblast invasion during the implantation window',
        'Decidualizes during pregnancy into decidua basalis, capsularis, and parietalis, mediating maternal–fetal immune tolerance and forming the maternal component of the placenta'
      ],
      physiology: 'Luteolysis causes an abrupt decline in estrogen and progesterone, triggering rhythmic vasospasm and ischemia of the spiral arterioles in the stratum functionalis. Subsequent vasodilation, vessel rupture, and rising prostaglandin F2α shed the functional layer as menstrual flow, while basalis glandular epithelium rapidly mediates scar-free re-epithelialization.',
      bloodSupply: 'Uterine artery branches give rise to arcuate arteries → radial arteries → straight basal arteries (supplying the stratum basalis) and coiled spiral arterioles (supplying the stratum functionalis).',
      innervation: 'Sparse autonomic nerve endings restricted to the stratum basalis; the stratum functionalis lacks nociceptive nerve fibers.',
      histology: 'Simple columnar epithelium (ciliated and secretory cells) invaginating into tubular uterine glands within a cellular, spindle-cell- and leukocyte-rich lamina propria (endometrial stroma).',
      pathologies: [
        { name: 'Endometriosis', desc: 'Ectopic implantation of functional endometrial tissue outside the uterine cavity (e.g., ovarian endometriomas, pelvic peritoneum), causing chronic pelvic pain and infertility.' },
        { name: 'Endometrial Carcinoma', desc: 'Most common gynecologic malignancy in developed countries; typically presents with postmenopausal bleeding and is associated with unopposed estrogen exposure.' },
        { name: 'Asherman Syndrome (Intrauterine Adhesions)', desc: 'Injury to the stratum basalis from vigorous curettage impairs regeneration and causes intrauterine synechiae, presenting as amenorrhea or hypomenorrhea.' }
      ]
    },

    UBERON_0000002: {
      summary: 'Cylindrical lower segment of the uterus bridging the uterine corpus and vagina, serving as an antimicrobial barrier, mucus-gated conduit for sperm, and mechanical load-bearing support throughout pregnancy.',
      location: 'Forms the most inferior portion of the uterus below the isthmus, anchored centrally in the pelvis by the cardinal and uterosacral ligaments, with its lower third protruding into the vaginal vault.',
      metrics: [
        { label: 'Mean Length', value: '≈ 2.5–3.0 cm' },
        { label: 'Primary Composition', value: '~85% dense collagenous connective tissue' },
        { label: 'Epithelial Junction', value: 'Squamocolumnar junction (SCJ) / Transformation zone' },
        { label: 'Intrapartum Dilation', value: 'Closed → 10 cm (full dilation)' }
      ],
      functions: [
        'Endocervical glands secrete a protective mucus plug that blocks ascending pathogens outside ovulation but thins into estrogen-driven spinnbarkeit mucus at mid-cycle to facilitate sperm ascent',
        'Maintains mechanical closure against rising intrauterine pressure during gestation via its dense collagen framework, preventing preterm birth',
        'Undergoes collagenase-mediated ripening, effacement, and dilation to 10 cm during labor to form the soft birth canal'
      ],
      physiology: 'The endocervical canal is lined by simple tall columnar mucin-secreting epithelium, whereas the ectocervix is covered by stratified squamous epithelium. Their interface—the transformation zone (TZ)—undergoes continuous squamous metaplasia, rendering its immature basal cells uniquely susceptible to persistent high-risk HPV infection.',
      bloodSupply: 'Principally supplied by the descending cervicovaginal branches of the uterine artery.',
      innervation: 'Pelvic splanchnic nerves (S2–S4 parasympathetic) and uterovaginal plexus; stretching and dilation pain refers to the lumbosacral region.',
      histology: 'Predominantly dense fibrous collagenous stroma (only ~10–15% smooth muscle) enclosing branching mucin-secreting endocervical glands (whose obstruction produces Nabothian cysts).',
      pathologies: [
        { name: 'Cervical Intraepithelial Neoplasia (CIN / SIL) & Cervical Cancer', desc: 'Virtually all cases result from persistent high-risk HPV (e.g., types 16/18) infection; early detection and interception are achieved through cytology and HPV co-testing.' },
        { name: 'Cervical Insufficiency', desc: 'Painless mid-trimester cervical shortening and dilation predisposing to recurrent second-trimester pregnancy loss or preterm birth.' },
        { name: 'Chronic Cervicitis', desc: 'Infectious inflammation of the endocervical mucosa causing hyperemia, mucopurulent discharge, or postcoital bleeding.' }
      ]
    },

    UBERON_0012249: {
      summary: 'Vaginal portion of the cervix protruding into the superior vaginal vault, lined by non-keratinized stratified squamous epithelium around the central external os and directly accessible to speculum inspection and cervical cancer screening.',
      location: 'Forms the inferior extremity of the uterine cervix fully exposed within the central vaginal fornix, directly visible on speculum examination along with the external cervical os.',
      metrics: [
        { label: 'Epithelial Type', value: 'Non-keratinized stratified squamous epithelium' },
        { label: 'External Os Shape', value: 'Circular (nulliparous) · Transverse slit (parous)' },
        { label: 'Screening Target', value: 'Squamocolumnar transformation zone (TZ)' },
        { label: 'Cellular Glycogen', value: 'Glycogen-rich (stains mahogany brown with iodine)' }
      ],
      functions: [
        'Forms the first physical barrier of the upper genital tract using multilayered, glycogen-rich squamous epithelium resistant to vaginal acidity and mechanical friction',
        'Meets the endocervical columnar epithelium at the squamocolumnar junction and transformation zone, which shifts physiologically outward or inward with age and estrogen levels',
        'Provides a direct visual interface for colposcopic acetic acid and Lugol iodine testing to guide targeted biopsy of premalignant lesions'
      ],
      physiology: 'High estrogen levels during adolescence and reproductive years induce outward eversion of endocervical columnar epithelium onto the ectocervix (physiological cervical ectropion); exposure to the acidic vaginal milieu progressively converts this everted columnar epithelium via squamous metaplasia, creating the transformation zone.',
      bloodSupply: 'Anastomosing cervicovaginal branches of the uterine artery and superior branches of the vaginal artery.',
      innervation: 'Superficial ectocervical mucosa has sparse nociceptors (explaining minimal pain during small punch biopsies), while deep stretch afferents travel via S2–S4.',
      histology: 'Thick non-keratinized stratified squamous epithelium (basal, parabasal, intermediate, and superficial layers) with abundant cytoplasmic glycogen in upper strata, overlying dense fibrous connective tissue.',
      pathologies: [
        { name: 'High-Risk HPV Transformation Zone Lesions', desc: 'Over 90% of cervical squamous cell carcinomas arise within the ectocervical transformation zone; acetowhite epithelium and iodine-negative areas signify dysplasia.' },
        { name: 'Cervical Polyps', desc: 'Benign hyperplastic endocervical mucosal projections protruding through the external os, commonly causing contact bleeding.' }
      ]
    },

    UBERON_0000996: {
      summary: 'Elastic fibromuscular canal linking the uterine cervix to the vulvar vestibule—anterior to the rectum and posterior to the bladder and urethra—serving as the conduit for menstrual flow, copulation, and childbirth.',
      location: 'Courses anteroinferiorly through the lower central true pelvis; its anterior wall abuts the bladder and urethra across the vesicovaginal septum, while its posterior wall abuts the rectum and perineal body across the rectovaginal septum.',
      metrics: [
        { label: 'Anterior / Posterior Wall Length', value: 'Anterior ≈ 7–9 cm · Posterior ≈ 10–12 cm' },
        { label: 'Normal Microbiome pH', value: '3.8 – 4.5 (Lactobacillus-dominated)' },
        { label: 'Fornix Anatomy', value: 'Posterior fornix deepest, adjacent to pouch of Douglas' },
        { label: 'Mucosal Features', value: 'Aglandular · Prominent transverse rugae' }
      ],
      functions: [
        'Encircles the cervix superiorly to form anterior, posterior, and lateral fornices, with the deep posterior fornix directly abutting the lowest pelvic recess (pouch of Douglas)',
        'Stores estrogen-dependent epithelial glycogen metabolized by resident lactobacilli into lactic acid, maintaining a self-cleansing acidic barrier (pH 3.8–4.5)',
        'Exhibits marked distensibility via elastic fibers and transverse rugae to form the lower soft birth canal during parturition'
      ],
      physiology: 'Because the vaginal mucosa lacks intrinsic glands, lubrication derives primarily from plasma transudate across the rich submucosal venous plexus, supplemented by cervical mucus and Bartholin gland secretions. Postmenopausal hypoestrogenism thins the epithelium, depletes glycogen, and elevates pH, predisposing to atrophic vaginitis.',
      bloodSupply: 'Upper third via vaginal branches of the uterine artery, middle third via the vaginal artery, and lower third via branches of the internal pudendal and middle rectal arteries.',
      innervation: 'Upper two-thirds receive autonomic innervation (uterovaginal plexus) and are relatively insensitive to pain; the lower third receives somatic innervation (pudendal nerve, S2–S4) with acute touch and pain sensitivity.',
      histology: 'Non-keratinized stratified squamous mucosa over an elastic- and venous-plexus-rich lamina propria; inner circular and outer longitudinal smooth muscle layers; outer dense fibrous adventitia.',
      pathologies: [
        { name: 'Bacterial Vaginosis & Vulvovaginal Candidiasis', desc: 'Disruption of the Lactobacillus microbiome or fungal overgrowth presenting with abnormal discharge, malodor, or pruritus.' },
        { name: 'Anterior & Posterior Vaginal Wall Prolapse', desc: 'Pelvic fascial laxity or obstetric injury resulting in cystocele or rectocele, often accompanied by stress urinary incontinence.' },
        { name: 'Culdocentesis Indication', desc: 'In suspected hemoperitoneum (e.g., ruptured ectopic pregnancy), needle aspiration via the posterior vaginal fornix yields non-clotting blood to aid emergency diagnosis.' }
      ]
    },

    UBERON_0001987: {
      summary: 'Temporary composite gestational organ formed jointly by the fetal chorion frondosum and maternal decidua basalis, uniting fetal gas exchange, nutrient transport, waste excretion, immunologic protection, and potent endocrine secretion.',
      location: 'Normally implants along the posterior, anterior, or lateral wall of the uterine body (well clear of the internal cervical os) and connects to the fetus via the umbilical cord.',
      metrics: [
        { label: 'Term Weight', value: '≈ 450–600 g (~1/6 of fetal birth weight)' },
        { label: 'Villous Exchange Area', value: '≈ 12–14 m²' },
        { label: 'Uteroplacental Blood Flow', value: '500–700 mL/min at term' },
        { label: 'Principal Hormones', value: 'hCG · Progesterone · Estriol · hPL' }
      ],
      functions: [
        'Mediates maternal–fetal exchange across the intervillous space and placental barrier via simple diffusion (O₂/CO₂), facilitated diffusion (glucose), and active transport (amino acids, iron, calcium)',
        'Serves as a gestational endocrine hub: syncytiotrophoblast secretes hCG to rescue the corpus luteum, then assumes primary production of progesterone, estriol, and human placental lactogen (hPL) after ~10 weeks',
        'Actively transports maternal IgG for neonatal passive immunity while establishing maternal–fetal immune tolerance toward the semi-allogeneic fetus'
      ],
      physiology: 'Invasive trophoblasts remodel maternal spiral arteries into low-resistance, high-capacitance conduits that perfuse the intervillous space with oxygenated maternal blood bathing the fetal chorionic villi. Because this hemochorial barrier separates maternal blood from fetal capillary endothelium via the syncytiotrophoblast, the two circulations normally never mix.',
      bloodSupply: 'Two independent circulations: maternal spiral branches of the uterine artery perfuse the intervillous space; on the fetal side, paired umbilical arteries carry deoxygenated blood to the placenta and a single umbilical vein returns oxygenated blood to the fetus.',
      innervation: 'Both the placenta and umbilical cord are entirely aneural; vascular tone is regulated humorally by vasoactive mediators (nitric oxide, prostacyclin, endothelin) and local oxygen tension.',
      histology: 'The fetal surface is covered by translucent amnion receiving the umbilical cord; the dark-red maternal surface is subdivided into 15–20 cotyledons composed microscopically of abundant tertiary chorionic villi bathed in maternal blood.',
      pathologies: [
        { name: 'Placenta Previa', desc: 'Implantation of the placenta over the lower uterine segment or covering the internal cervical os, presenting with painless third-trimester vaginal bleeding.' },
        { name: 'Placental Abruption', desc: 'Premature partial or complete separation of the placenta prior to delivery, causing severe abdominal pain, uterine rigidity, and maternal–fetal jeopardy.' },
        { name: 'Preeclampsia (Placental Origin)', desc: 'Defective spiral artery remodeling induces placental ischemia and release of anti-angiogenic factors (e.g., sFlt-1), driving systemic maternal endothelial dysfunction and hypertension.' }
      ]
    },

    UBERON_0002481: {
      summary: 'Highly mineralized specialized connective tissue forming all 206 bones of the human skeleton, fulfilling five core roles: structural support, organ protection, mechanical leverage, hematopoiesis, and systemic calcium–phosphate homeostasis.',
      location: 'Distributed throughout the axial skeleton (cranium, vertebral column, thoracic cage) and appendicular skeleton (limbs and girdles), forming the rigid framework of the body.',
      metrics: [
        { label: 'Adult Bone Count', value: '206 bones (80 axial · 126 appendicular)' },
        { label: 'Inorganic Mineral', value: '~65% (hydroxyapatite crystals)' },
        { label: 'Organic Matrix', value: '~35% (90% type I collagen)' },
        { label: 'Annual Remodeling Rate', value: 'Cortical ~3% · Trabecular ~25%' }
      ],
      functions: [
        'Combines compressive strength from hydroxyapatite mineral crystals with tensile resilience from type I collagen fibers',
        'Serves as the dynamic reservoir for 99% of body calcium and 85% of phosphorus, regulated by PTH, calcitonin, and active vitamin D to maintain serum mineral homeostasis',
        'Senses mechanical loading via osteocytes to coordinate osteoclastic resorption and osteoblastic formation through the RANKL/OPG axis (Wolff’s law)'
      ],
      physiology: 'Estrogen robustly preserves bone mass by suppressing osteoclast differentiation and promoting osteoclast apoptosis. Postmenopausal estrogen deficiency precipitates high-turnover bone loss—most pronounced in trabecular-rich vertebral bodies and the femoral neck—leading to postmenopausal osteoporosis.',
      bloodSupply: 'Triple vascular supply from nutrient, metaphyseal/epiphyseal, and periosteal arteries permeating bone lamellae via Haversian and Volkmann canals.',
      innervation: 'The periosteum is richly innervated by nociceptive and sympathetic fibers (the principal source of fracture pain), while vasomotor nerves accompany vessels within the marrow and Haversian canals.',
      histology: 'Organized into compact bone (concentric Haversian osteons) and cancellous/trabecular bone (3D trabecular lattice), populated by osteoblasts, osteocytes, osteoclasts, and bone-lining cells.',
      pathologies: [
        { name: 'Postmenopausal Osteoporosis', desc: 'Estrogen deficiency tips remodeling toward net resorption and trabecular microarchitectural deterioration, predisposing to vertebral compression, hip, and distal radius fragility fractures.' },
        { name: 'Osteomalacia', desc: 'Impaired mineralization of newly formed osteoid due to vitamin D deficiency, manifesting as diffuse bone pain and proximal muscle weakness.' },
        { name: 'Osteomyelitis', desc: 'Hematogenous or post-traumatic bacterial infection of bone marrow and cortex, most frequently caused by Staphylococcus aureus.' }
      ]
    }
  };

  const ANATOMY_EN_MUSCULAR = {
    UBERON_0001134: {
      muscleGroups: [
        {
          region: 'head_neck',
          regionEn: 'Head & Neck',
          muscles: [
            {
              nameEn: 'Sternocleidomastoid',
              latin: 'M. sternocleidomastoideus',
              origin: 'Anterior manubrium of sternum and medial third of clavicle',
              insertion: 'Mastoid process of temporal bone and lateral superior nuchal line',
              nerve: 'Accessory nerve (CN XI) · C2–C3',
              action: 'Unilaterally flexes head ipsilaterally and rotates face contralaterally; bilaterally flexes neck or extends head'
            },
            {
              nameEn: 'Trapezius',
              latin: 'M. trapezius',
              origin: 'External occipital protuberance, nuchal ligament, and C7–T12 spinous processes',
              insertion: 'Lateral third of clavicle, acromion, and spine of scapula',
              nerve: 'Accessory nerve (CN XI) · C3–C4',
              action: 'Upper fibers elevate scapula, middle fibers retract, and lower fibers depress and assist upward rotation of scapula'
            },
            {
              nameEn: 'Masseter',
              latin: 'M. masseter',
              origin: 'Inferior border and medial surface of zygomatic arch',
              insertion: 'Lateral surface of mandibular ramus and angle (masseteric tuberosity)',
              nerve: 'Mandibular division of trigeminal nerve (CN V3)',
              action: 'Powerfully elevates the mandible to close the jaw during mastication; highest bite force per cross-sectional area'
            }
          ]
        },
        {
          region: 'trunk',
          regionEn: 'Trunk & Core',
          muscles: [
            {
              nameEn: 'Pectoralis major',
              latin: 'M. pectoralis major',
              origin: 'Medial half of clavicle, anterior sternum, and 1st–6th costal cartilages',
              insertion: 'Crest of greater tubercle of humerus',
              nerve: 'Lateral and medial pectoral nerves (C5–T1)',
              action: 'Adducts, medially rotates, and flexes the shoulder joint; assists rib elevation during forced inspiration when upper limb is fixed'
            },
            {
              nameEn: 'Latissimus dorsi',
              latin: 'M. latissimus dorsi',
              origin: 'T7–L5 spinous processes, thoracolumbar fascia, and posterior iliac crest',
              insertion: 'Floor of intertubercular sulcus (crest of lesser tubercle) of humerus',
              nerve: 'Thoracodorsal nerve (C6–C8)',
              action: 'Extends, adducts, and medially rotates the shoulder; primary prime mover for pull-ups and swimming strokes'
            },
            {
              nameEn: 'Rectus abdominis',
              latin: 'M. rectus abdominis',
              origin: 'Pubic symphysis and pubic crest',
              insertion: 'Anterior surface of 5th–7th costal cartilages and xiphoid process',
              nerve: '7th–11th intercostal nerves and subcostal nerve',
              action: 'Flexes the vertebral column, posteriorly tilts the pelvis, stabilizes the core, and compresses abdominal viscera during forced expiration'
            },
            {
              nameEn: 'Erector spinae',
              latin: 'M. erector spinae',
              origin: 'Posterior sacrum, posterior iliac crest, and lumbar/thoracic spinous processes',
              insertion: 'Superior rib angles, transverse and spinous processes, and mastoid process',
              nerve: 'Segmental dorsal rami of spinal nerves',
              action: 'Bilaterally extends the vertebral column to maintain erect posture; unilaterally produces lateral flexion of the trunk'
            }
          ]
        },
        {
          region: 'upper',
          regionEn: 'Upper Limb',
          muscles: [
            {
              nameEn: 'Deltoid',
              latin: 'M. deltoideus',
              origin: 'Lateral third of clavicle, acromion, and spine of scapula',
              insertion: 'Deltoid tuberosity of humerus',
              nerve: 'Axillary nerve (C5–C6)',
              action: 'Middle fibers are primary shoulder abductors (15°–90°); anterior fibers flex and medially rotate; posterior fibers extend and laterally rotate'
            },
            {
              nameEn: 'Biceps brachii',
              latin: 'M. biceps brachii',
              origin: 'Long head: supraglenoid tubercle; Short head: coracoid process of scapula',
              insertion: 'Radial tuberosity and antebrachial fascia (via bicipital aponeurosis)',
              nerve: 'Musculocutaneous nerve (C5–C6)',
              action: 'Powerfully flexes the elbow and supinates the forearm (strongest supinator); assists shoulder flexion'
            },
            {
              nameEn: 'Triceps brachii',
              latin: 'M. triceps brachii',
              origin: 'Long head: infraglenoid tubercle; Lateral & medial heads: posterior humerus',
              insertion: 'Olecranon process of ulna',
              nerve: 'Radial nerve (C6–C8)',
              action: 'Sole primary extensor of the elbow joint; long head also assists shoulder extension and adduction'
            },
            {
              nameEn: 'Rotator cuff (Supraspinatus, Infraspinatus, Teres minor, Subscapularis)',
              latin: 'Musculi rotator cuff',
              origin: 'Supraspinous, infraspinous, and subscapular fossae and lateral scapular border',
              insertion: 'Greater and lesser tubercles of humerus',
              nerve: 'Suprascapular / Axillary / Subscapular nerves',
              action: 'Dynamically stabilizes the humeral head within the glenoid fossa; supraspinatus initiates the first 15° of abduction'
            }
          ]
        },
        {
          region: 'lower',
          regionEn: 'Lower Limb',
          muscles: [
            {
              nameEn: 'Gluteus maximus',
              latin: 'M. gluteus maximus',
              origin: 'Posterior gluteal surface of ilium, dorsal sacrum, and coccyx',
              insertion: 'Iliotibial tract and gluteal tuberosity of femur',
              nerve: 'Inferior gluteal nerve (L5–S2)',
              action: 'Powerfully extends and laterally rotates the hip; principal hip extensor for rising from a seat, stair climbing, and sprinting'
            },
            {
              nameEn: 'Iliopsoas',
              latin: 'M. iliopsoas',
              origin: 'Psoas major: T12–L5 vertebral bodies; Iliacus: iliac fossa',
              insertion: 'Lesser trochanter of femur',
              nerve: 'Lumbar plexus branches (L1–L3) and femoral nerve',
              action: 'Strongest flexor of the hip joint; flexes the trunk forward when the lower limbs are fixed'
            },
            {
              nameEn: 'Quadriceps femoris',
              latin: 'M. quadriceps femoris',
              origin: 'Rectus femoris: AIIS; Vasti: anterior, lateral, and medial femoral shaft',
              insertion: 'Tibial tuberosity via the patellar ligament',
              nerve: 'Femoral nerve (L2–L4)',
              action: 'Sole powerful extensor of the knee joint; rectus femoris also flexes the hip; effector of the patellar tendon reflex'
            },
            {
              nameEn: 'Hamstrings (Biceps femoris, Semitendinosus, Semimembranosus)',
              latin: 'Hamstrings',
              origin: 'Ischial tuberosity (short head of biceps femoris from linea aspera)',
              insertion: 'Head of fibula and proximal medial tibial condyle/shaft',
              nerve: 'Sciatic nerve (L5–S2)',
              action: 'Extend the hip and flex the knee; provide eccentric deceleration during running to protect the anterior cruciate ligament'
            },
            {
              nameEn: 'Triceps surae (Gastrocnemius & Soleus)',
              latin: 'M. triceps surae',
              origin: 'Medial/lateral femoral condyles (gastrocnemius); posterior tibia and fibula (soleus)',
              insertion: 'Calcaneal tuberosity via the Achilles (calcaneal) tendon',
              nerve: 'Tibial nerve (S1–S2)',
              action: 'Powerfully plantarflexes the ankle for gait push-off; soleus also serves as the peripheral venous calf pump'
            },
            {
              nameEn: 'Tibialis anterior',
              latin: 'M. tibialis anterior',
              origin: 'Lateral tibial condyle and superior interosseous membrane',
              insertion: 'Medial cuneiform and base of 1st metatarsal',
              nerve: 'Deep fibular (peroneal) nerve (L4–L5)',
              action: 'Dorsiflexes and inverts the foot; paralysis produces classic high-stepping gait (foot drop)'
            }
          ]
        }
      ],
      fiberTypes: [
        {
          type: 'Type I (Slow-Twitch Oxidative / Red)',
          speed: 'Slow (low myosin ATPase activity)',
          metabolism: 'Aerobic oxidative (rich in mitochondria and myoglobin)',
          fatigue: 'Highly fatigue-resistant',
          examples: 'Soleus, erector spinae, diaphragm (posture & endurance)'
        },
        {
          type: 'Type IIa (Fast-Twitch Oxidative–Glycolytic)',
          speed: 'Fast (moderate-to-high tension)',
          metabolism: 'Dual aerobic + glycolytic pathways',
          fatigue: 'Moderately fatigue-resistant',
          examples: 'Quadriceps femoris, gastrocnemius (middle-distance & repeated power)'
        },
        {
          type: 'Type IIx (Fast-Twitch Glycolytic / White)',
          speed: 'Very fast (peak explosive force)',
          metabolism: 'Anaerobic glycolysis (high glycogen stores)',
          fatigue: 'Rapidly fatigable (lactate accumulation)',
          examples: 'Extraocular muscles, explosive sprint fibers'
        }
      ],
      tissueCompare: [
        { name: 'Skeletal muscle', id: 'UBERON_0001134', striation: 'Prominent striations', control: 'Voluntary (somatic motor nerves)', cells: 'Multinucleated cylindrical syncytia', calcium: 'Troponin C' },
        { name: 'Cardiac muscle', id: 'UBERON_0000948', striation: 'Prominent striations + intercalated discs', control: 'Involuntary (intrinsic pacemaker + autonomic)', cells: 'Branched uni-/binucleated cells', calcium: 'Troponin C' },
        { name: 'Smooth muscle', id: 'UBERON_0001135', striation: 'Non-striated', control: 'Involuntary (autonomic / hormonal)', cells: 'Uninucleated spindle-shaped cells', calcium: 'Calmodulin (CaM)' }
      ]
    },

    UBERON_0001135: {
      smoothDistributions: [
        {
          site: 'Arteriolar tunica media',
          receptor: 'α1 (constriction) / β2 (relaxation) / NO–cGMP',
          role: 'Regulates total peripheral resistance (TPR) and diastolic arterial pressure',
          drugs: 'Amlodipine (CCB), nitroglycerin, prazosin'
        },
        {
          site: 'Bronchial & bronchiolar walls',
          receptor: 'β2 (bronchodilation) / M3 (bronchoconstriction) / H1',
          role: 'Governs airway resistance and ventilation–perfusion (V/Q) matching',
          drugs: 'Albuterol (β2 agonist), tiotropium (M3 antagonist)'
        },
        {
          site: 'GI longitudinal & circular muscle layers',
          receptor: 'M3 (pro-motility) / α2·β2 (inhibitory)',
          role: 'Drives segmentation, unidirectional peristalsis, and sphincteric gating',
          drugs: 'Anisodamine (antispasmodic), domperidone'
        },
        {
          site: 'Bladder detrusor & internal sphincter',
          receptor: 'M3 (detrusor contraction) / α1A (sphincter tone)',
          role: 'Coordinates compliant urine storage and complete voiding',
          drugs: 'Tamsulosin (α1A blocker), mirabegron (β3 agonist)'
        },
        {
          site: 'Iris sphincter & dilator pupillae',
          receptor: 'M3 (miosis) / α1 (mydriasis)',
          role: 'Precisely adjusts pupillary aperture and retinal illumination via the light reflex',
          drugs: 'Pilocarpine (miotic), phenylephrine (mydriatic)'
        }
      ]
    },

    UBERON_0001103: {
      hiatusTable: [
        { level: 'T8', name: 'Caval opening (Foramen venae cavae)', structures: 'Inferior vena cava, right phrenic nerve branches', phase: 'Dilates during inspiration as central tendon tautens, augmenting venous return' },
        { level: 'T10', name: 'Esophageal hiatus (Hiatus oesophageus)', structures: 'Esophagus, anterior/posterior vagal trunks, esophageal branches of left gastric artery', phase: 'Right crus contracts during inspiration to form an external anti-reflux pinchcock' },
        { level: 'T12', name: 'Aortic hiatus (Hiatus aorticus)', structures: 'Abdominal aorta, thoracic duct, azygos vein', phase: 'Lies posterior to the median arcuate ligament, unaffected by diaphragmatic contraction' }
      ],
      respiratorySynergy: [
        { phase: 'Quiet inspiration (active)', muscles: 'Diaphragm (70–80% of tidal volume) + external intercostals' },
        { phase: 'Forced deep inspiration (accessory)', muscles: 'Sternocleidomastoid, anterior/middle/posterior scalenes, pectoralis major & minor' },
        { phase: 'Quiet expiration (passive)', muscles: 'No muscular effort; driven by alveolar surface tension and elastic recoil of lung and chest wall' },
        { phase: 'Forced expiration / coughing', muscles: 'Rectus abdominis, external/internal obliques, transversus abdominis + internal intercostals' }
      ]
    }
  };

  const ANATOMY_EN_QUIZ = {
    q1: {
      kicker: 'NEUROANATOMY · MEMORY',
      prompt: 'Following resuscitation from cardiac arrest, a patient develops profound anterograde amnesia and cannot form new long-term episodic memories, while childhood memories and bicycle-riding skills remain intact. Which structure is most selectively vulnerable to hypoxic injury?',
      options: [
        { id: 'UBERON_0002421', label: 'Hippocampal formation (especially CA1 sector)' },
        { id: 'UBERON_0002037', label: 'Cerebellar hemispheres' },
        { id: 'UBERON_0001874', label: 'Putamen' },
        { id: 'UBERON_0002021', label: 'Primary visual cortex (occipital lobe)' }
      ],
      explanation: 'The hippocampal formation—specifically the CA1 (Sommer) sector—is exquisitely sensitive to hypoxia–ischemia and glutamate excitotoxicity. Bilateral damage produces severe anterograde declarative amnesia while sparing procedural memory mediated by the cerebellum and striatum.'
    },
    q2: {
      kicker: 'BASAL GANGLIA · MOVEMENT',
      prompt: 'A 68-year-old man presents with progressive right-sided resting "pill-rolling" tremor, cogwheel rigidity, and festinating gait. Gross brainstem pathology would most likely reveal marked depigmentation (loss of neuromelanin) in which nucleus?',
      options: [
        { id: 'UBERON_0002038', label: 'Substantia nigra pars compacta' },
        { id: 'UBERON_0001905', label: 'Pineal body' },
        { id: 'UBERON_0001898', label: 'Suprachiasmatic nucleus of hypothalamus' },
        { id: 'UBERON_0001882', label: 'Nucleus accumbens' }
      ],
      explanation: 'The hallmark pathology of Parkinson disease is degeneration of dopaminergic neurons in the midbrain substantia nigra pars compacta with intracellular Lewy bodies, depleting striatal dopamine (predominantly in the posterior putamen).'
    },
    q3: {
      kicker: 'CORTICAL LOCALIZATION',
      prompt: 'After an acute ischemic stroke, a patient places all clock numbers 12 through 6 on the right half of a clock face and eats only from the right half of the food tray. Which cerebral region is most likely infarcted?',
      options: [
        { id: 'UBERON_0001872', label: 'Non-dominant (right) parietal lobe' },
        { id: 'UBERON_0002021', label: 'Bilateral occipital lobes' },
        { id: 'UBERON_0001876', label: 'Left amygdala' },
        { id: 'UBERON_0001896', label: 'Medial medulla oblongata' }
      ],
      explanation: 'The right parietal lobe dominates bilateral 3D spatial attention networks; acute infarction classically produces contralateral (left) hemispatial neglect even when primary visual fields are preserved.'
    },
    q4: {
      kicker: 'BRAINSTEM · VASCULAR',
      prompt: 'A patient abruptly develops vertigo, hoarseness, and dysphagia. Examination reveals diminished pain and temperature sensation on the right face, right-sided Horner syndrome, and decreased pain/temperature sensation over the left trunk and limbs. Where is the lesion?',
      options: [
        { id: 'UBERON_0001896', label: 'Lateral medulla (Wallenberg syndrome)' },
        { id: 'UBERON_0001875', label: 'Globus pallidus internus' },
        { id: 'UBERON_0001870', label: 'Precentral gyrus of frontal lobe' },
        { id: 'UBERON_0001897', label: 'Anterior thalamic nucleus' }
      ],
      explanation: 'Occlusion of the posterior inferior cerebellar artery (PICA) or vertebral artery causes lateral medullary infarction involving the nucleus ambiguus, spinal trigeminal nucleus, descending sympathetic fibers, and spinothalamic tract—producing classic crossed sensory deficits and bulbar palsy.'
    },
    q5: {
      kicker: 'CARDIOLOGY · HEMODYNAMICS',
      prompt: 'The cardiac apex beat is best palpated at the left 5th intercostal space in the midclavicular line. A blowing holosystolic murmur loudest at the apex and radiating to the left axilla classically indicates regurgitation of which valve?',
      options: [
        { id: 'UBERON_0002135', label: 'Mitral valve' },
        { id: 'UBERON_0002146', label: 'Pulmonary valve' },
        { id: 'UBERON_0002134', label: 'Tricuspid valve' },
        { id: 'UBERON_0000947', label: 'Ascending aortic root' }
      ],
      explanation: 'The mitral valve lies between the left atrium and left ventricle and is auscultated best at the cardiac apex. In mitral regurgitation, high-pressure left ventricular systole drives regurgitant flow into the left atrium, generating a high-pitched blowing holosystolic murmur radiating to the left axilla.'
    },
    q6: {
      kicker: 'GASTROENTEROLOGY · ENDOCRINE',
      prompt: 'Which retroperitoneal organ combines both exocrine secretion (delivering trypsinogen and bicarbonate into the duodenum) and endocrine secretion (releasing insulin and glucagon from islets)?',
      options: [
        { id: 'UBERON_0001264', label: 'Pancreas' },
        { id: 'UBERON_0002106', label: 'Spleen' },
        { id: 'UBERON_0002110', label: 'Gallbladder' },
        { id: 'UBERON_0002369', label: 'Adrenal gland' }
      ],
      explanation: 'The pancreas lies transversely in the retroperitoneum anterior to L1–L2; roughly 98% consists of exocrine acini and ducts, while 1–2% comprises endocrine islets of Langerhans.'
    },
    q7: {
      kicker: 'HEPATOBILIARY · PORTAL SYSTEM',
      prompt: 'The liver possesses a unique dual blood supply. Approximately 70–75% of total hepatic blood flow—rich in nutrients absorbed from the gastrointestinal tract—arrives via which vascular system?',
      options: [
        { id: 'UBERON_0002107', label: 'Hepatic portal venous system (~75% of hepatic flow)' },
        { id: 'UBERON_0000947', label: 'Direct branches of the thoracic aorta alone' },
        { id: 'UBERON_0002106', label: 'Terminal branches of the splenic artery alone' },
        { id: 'UBERON_0002113', label: 'Renal venous collaterals' }
      ],
      explanation: 'The liver receives dual perfusion from the proper hepatic artery (~25% of flow, ~50% of oxygen) and the hepatic portal vein (~75% of flow, carrying nutrient-rich blood and first-pass metabolic substrates from the GI tract, spleen, and pancreas).'
    },
    q8: {
      kicker: 'NEPHROLOGY · PHYSIOLOGY',
      prompt: 'Which paired retroperitoneal parenchymal organs account for less than 0.5% of body weight yet receive 20–25% of cardiac output and filter roughly 180 L of plasma ultrafiltrate daily?',
      options: [
        { id: 'UBERON_0002113', label: 'Kidneys' },
        { id: 'UBERON_0002369', label: 'Adrenal glands' },
        { id: 'UBERON_0002046', label: 'Thyroid gland' },
        { id: 'UBERON_0002106', label: 'Spleen' }
      ],
      explanation: 'The kidneys receive ~1,100–1,200 mL/min of renal blood flow, executing ultrafiltration, reabsorption, and secretion across ~2 million nephrons while synthesizing erythropoietin (EPO) and renin.'
    },
    q9: {
      kicker: 'ENDOCRINOLOGY · NECK ANATOMY',
      prompt: 'Which H-shaped anterior neck endocrine gland lies over the 2nd–4th tracheal rings, where surgical resection requires meticulous preservation of an immediately posterior nerve to prevent postoperative hoarseness?',
      options: [
        { id: 'UBERON_0002046', label: 'Thyroid gland (adjacent to recurrent laryngeal nerve)' },
        { id: 'UBERON_0001831', label: 'Parotid gland (adjacent to facial nerve)' },
        { id: 'UBERON_0002369', label: 'Adrenal gland (adjacent to greater splanchnic nerve)' },
        { id: 'UBERON_0000007', label: 'Pituitary gland (adjacent to optic chiasm)' }
      ],
      explanation: 'The thyroid gland sits directly adjacent to the recurrent laryngeal nerve in the tracheoesophageal groove and the posterior parathyroid glands; safeguarding both the nerve and parathyroid blood supply is critical during thyroidectomy.'
    },
    q10: {
      kicker: 'NEUROENDOCRINOLOGY · HOMEOSTASIS',
      prompt: 'Following craniopharyngioma resection, a patient develops severe polydipsia, polyuria exceeding 6 L/day of dilute hypo-osmolar urine, and hypernatremia. Injury to which structure best explains this deficiency of antidiuretic hormone (ADH)?',
      options: [
        { id: 'UBERON_0001898', label: 'Hypothalamic supraoptic/paraventricular nuclei & pituitary stalk' },
        { id: 'UBERON_0001905', label: 'Pineal gland' },
        { id: 'UBERON_0002285', label: 'Choroid plexus of lateral ventricles' },
        { id: 'UBERON_0001873', label: 'Head of caudate nucleus' }
      ],
      explanation: 'Antidiuretic hormone (arginine vasopressin) is synthesized by neurons in the hypothalamic supraoptic and paraventricular nuclei and transported down the pituitary stalk to the neurohypophysis; disruption causes central diabetes insipidus.'
    },
    q11: {
      kicker: 'MYOLOGY · PERIPHERAL NERVE',
      prompt: 'After a fibular neck fracture, a patient exhibits a classic high-stepping gait (foot drop) with inability to dorsiflex the ankle. Which skeletal muscle and innervating nerve are primarily affected?',
      options: [
        { id: 'UBERON_0001134', label: 'Tibialis anterior (deep fibular nerve)' },
        { id: 'UBERON_0001103', label: 'Diaphragm (phrenic nerve)' },
        { id: 'UBERON_0001135', label: 'Vascular smooth muscle (autonomic nerves)' },
        { id: 'UBERON_00024818', label: 'Quadriceps femoris (femoral nerve)' }
      ],
      explanation: 'The common fibular nerve winds superficially around the fibular neck and is highly vulnerable to trauma; its deep fibular branch innervates the anterior crural compartment (led by tibialis anterior), whose paralysis causes foot drop.'
    },
    q12: {
      kicker: 'THORACIC ANATOMY · RESPIRATION',
      prompt: 'Which vertebral-level pairing correctly matches the three major apertures traversing the thoracic diaphragm?',
      options: [
        { id: 'UBERON_0001103', label: 'Caval opening T8 · Esophageal hiatus T10 · Aortic hiatus T12' },
        { id: 'UBERON_0002048', label: 'Caval opening T12 · Esophageal hiatus T10 · Aortic hiatus T8' },
        { id: 'UBERON_0001043', label: 'Caval opening T6 · Esophageal hiatus T8 · Aortic hiatus T10' },
        { id: 'UBERON_0000947', label: 'Caval opening T10 · Esophageal hiatus T12 · Aortic hiatus L2' }
      ],
      explanation: 'The classic mnemonic ("I 8 10 Eggs At 12") aligns T8 with the caval opening (IVC), T10 with the esophageal hiatus (esophagus and vagal trunks), and T12 with the aortic hiatus (abdominal aorta, thoracic duct, and azygos vein).'
    },
    q13: {
      kicker: 'GYNECOLOGY · EMERGENCY',
      prompt: 'A reproductive-age woman with 48 days of amenorrhea presents with sudden tearing unilateral lower abdominal pain, hemodynamic shock, a positive urine hCG, and dark non-clotting blood on culdocentesis. What is the most common ectopic implantation site?',
      options: [
        { id: 'UBERON_0003889', label: 'Ampulla of the fallopian tube' },
        { id: 'UBERON_0000992', label: 'Ovarian cortex' },
        { id: 'UBERON_0000002', label: 'Endocervical canal' },
        { id: 'UBERON_0000996', label: 'Posterior vaginal fornix' }
      ],
      explanation: 'Tubal pregnancies represent >95% of ectopic gestations, with the wide, heavily folded ampulla accounting for 70–80%; rupture produces massive hemoperitoneum pooling in the rectouterine pouch of Douglas.'
    },
    q14: {
      kicker: 'GYNECOLOGIC ONCOLOGY · SCREENING',
      prompt: 'Persistent infection with high-risk human papillomavirus (HPV 16/18) most frequently initiates cervical squamous intraepithelial lesions and invasive carcinoma in which specific anatomical zone?',
      options: [
        { id: 'UBERON_0000002', label: 'Cervical squamocolumnar transformation zone (TZ)' },
        { id: 'UBERON_0001295', label: 'Stratum functionalis of the uterine fundus' },
        { id: 'UBERON_0000992', label: 'Ovarian hilum and medulla' },
        { id: 'UBERON_0001987', label: 'Placental intervillous space' }
      ],
      explanation: 'The transformation zone between the original and functional squamocolumnar junctions undergoes active squamous metaplasia, leaving its immature metaplastic basal cells uniquely susceptible to high-risk HPV viral integration.'
    }
  };

  global.ANATOMY_EN_FEMALE = ANATOMY_EN_FEMALE;
  global.ANATOMY_EN_MUSCULAR = ANATOMY_EN_MUSCULAR;
  global.ANATOMY_EN_QUIZ = ANATOMY_EN_QUIZ;
})(window);
