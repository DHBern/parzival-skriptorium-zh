// Image sources for Willehalm-Fragment 77, keyed by the `img` stems in blattInfo.json.
// Values are UB Bern IIIF v3 image GUIDs (osdViewer.js builds the info.json URL).
//
// Source: sequence-01520d0c-0a79-4c03-8584-7a6f7074e36b-images.csv (sequence wh_frg77).
// - WhFrg77_1_* : Budapest (Fragm. K. 554), photographs.
// - WhFrg77_2_* : Berlin (Bibliothek 60,96), scans imported from the PDFs.
var blattInfoIIIF_WhFrg77 = {
	"WhFrg77_1_1r": "07195384-b1d3-4d21-8ad6-089b0f015399",
	"WhFrg77_1_1v": "a8421ee3-1311-4522-96f7-8bffd4ffb8ea",
	"WhFrg77_2_2r": "d1d2c649-d8e4-461a-b17e-a94d85f3bc96",
	"WhFrg77_2_2v": "058fbe58-de49-4b2b-b8c7-0355f49738e8",
	"WhFrg77_2_3r": "075808c1-048f-43c1-949e-dbfcf318ae93",
	"WhFrg77_2_3v_6r": "622b54ac-f1a3-4855-908d-4aec0ea1cfce",
	"WhFrg77_2_6v": "07e7f61a-18c1-49da-af23-6d72d4c2a224",
	"WhFrg77_2_7r": "d73a07bc-9331-482a-916a-f0462c65a13c",
	"WhFrg77_2_7v": "1dbb7d26-b9fa-48e6-8db0-c0a47a1cd969",
	"WhFrg77_1_8r": "96fb52b2-d33b-42f5-a443-653d9ef103ef",
	"WhFrg77_1_8v": "69c92af0-11bf-4786-8e1c-bd70b78e09bc",
};

// Show all leaves at one scale (see osdViewer.js). The Berlin scans carry a
// cm ruler: about 118 px/cm. The Budapest photos were taken from different
// distances and have no ruler; their px/cm is derived from the ruled line
// spacing, which is the same on every leaf (53 px on the Berlin scans).
// One viewport unit = 5 cm, about the height of a Berlin strip.
var osdPhysicalScale = {
	unitCm: 5,
	defaultPxPerCm: 118,
	pxPerCm: {
		"07195384-b1d3-4d21-8ad6-089b0f015399": 269, // 1r, 121 px line spacing
		"a8421ee3-1311-4522-96f7-8bffd4ffb8ea": 249, // 1v, 112 px
		"96fb52b2-d33b-42f5-a443-653d9ef103ef": 245, // 8r, 110 px
		"69c92af0-11bf-4786-8e1c-bd70b78e09bc": 345, // 8v, 155 px
	},
};

if (typeof module !== "undefined") module.exports = blattInfoIIIF_WhFrg77;
