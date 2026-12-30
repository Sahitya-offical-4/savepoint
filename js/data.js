const CATS=['All','Civil Services','SSC','Railway','Banking','Defence','Police','Teaching','Entrance','State and other'];
const EXAMS=[
['UPSC Civil Services (CSE)','Civil Services'],['UPSC CAPF (AC)','Civil Services'],['UPSC Engineering Services (ESE)','Civil Services'],['UPSC CMS','Civil Services'],['UPSC Indian Forest Service','Civil Services'],
['SSC CGL','SSC'],['SSC CHSL','SSC'],['SSC MTS','SSC'],['SSC GD Constable','SSC'],['SSC CPO','SSC'],['SSC JE','SSC'],['SSC Stenographer','SSC'],['SSC Selection Post','SSC'],
['RRB NTPC','Railway'],['RRB Group D','Railway'],['RRB ALP','Railway'],['RRB JE','Railway'],['RRB Paramedical','Railway'],['RPF Constable','Railway'],['RPF SI','Railway'],
['IBPS PO','Banking'],['IBPS Clerk','Banking'],['IBPS SO','Banking'],['IBPS RRB Officer Scale 1','Banking'],['IBPS RRB Office Assistant','Banking'],['SBI PO','Banking'],['SBI Clerk','Banking'],['RBI Grade B','Banking'],['RBI Assistant','Banking'],['NABARD Grade A','Banking'],['LIC AAO','Banking'],['LIC Assistant','Banking'],
['NDA','Defence'],['CDS','Defence'],['AFCAT','Defence'],['Agniveer Army','Defence'],['Agniveer Navy','Defence'],['Agniveer Air Force','Defence'],['Indian Coast Guard','Defence'],['Territorial Army','Defence'],
['UP Police Constable','Police'],['UP Police SI','Police'],['Bihar Police','Police'],['Delhi Police Constable','Police'],['Delhi Police SI','Police'],['MP Police','Police'],['Rajasthan Police','Police'],['Haryana Police','Police'],
['CTET','Teaching'],['UPTET','Teaching'],['REET','Teaching'],['Super TET','Teaching'],['KVS','Teaching'],['NVS','Teaching'],['DSSSB TGT','Teaching'],['State PRT and TGT','Teaching'],
['CUET UG','Entrance'],['CUET PG','Entrance'],['JEE Main','Entrance'],['JEE Advanced','Entrance'],['NEET UG','Entrance'],['NEET PG','Entrance'],['GATE','Entrance'],['UGC NET','Entrance'],['CAT','Entrance'],['CLAT','Entrance'],['NID DAT','Entrance'],['NIFT','Entrance'],['IPMAT','Entrance'],['NCHM JEE','Entrance'],['State polytechnic','Entrance'],
['UPPSC PCS','State and other'],['BPSC','State and other'],['MPPSC','State and other'],['RPSC RAS','State and other'],['HPSC','State and other'],['UKPSC','State and other'],['UPSSSC PET','State and other'],['Patwari','State and other'],['Lekhpal','State and other'],['Anganwadi','State and other'],['High Court clerk','State and other'],['Other exam','State and other']
];
const MOTIV={
en:{
silver:["Six days of effort. One miss is only a miss, so keep going.","Silver is yours. Add one more day next week and Gold is next.","You kept your word to yourself this week."],
gold:["Seven out of seven. Few people manage that in months.","Gold. You said you can do it, and this week you did.","Today's you is stronger than yesterday's you. Keep this chain going.","A full week, not one day off. That is a real CUET mindset."],
diamond:["The whole run, done. You are the person who said you can do it, and you did.","This Diamond was built from small daily steps. You took every one of them."]},
hi:{
silver:["छह दिन की मेहनत। एक दिन छूटना बस एक दिन छूटना है, आगे बढ़ते रहो।","सिल्वर तुम्हारा है। अगले हफ़्ते एक दिन और जोड़ो, फिर गोल्ड।","इस हफ़्ते तुमने ख़ुद से किया वादा निभाया।"],
gold:["सात में से सात। ऐसा कम लोग महीनों में कर पाते हैं।","गोल्ड। तुमने कहा था कि मैं कर सकता हूँ, और इस हफ़्ते करके दिखाया।","आज का तुम कल के तुम से मज़बूत है। ये लकीर मत तोड़ना।","पूरा हफ़्ता, एक भी छुट्टी नहीं। यही असली तैयारी है।"],
diamond:["पूरा सफ़र पूरा हुआ। तुमने कहा था कि कर सकता हूँ, और करके दिखाया।","ये डायमंड रोज़ के छोटे कदमों से बना है। हर कदम तुमने उठाया।"]}
};
