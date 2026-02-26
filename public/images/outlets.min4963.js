var map, zoom = 11,
	mapStyles, styledMap, params = {}, locations = [],
	infoWindow, service, pos, curPos, desPos, markers = [],
	dirRenderer, dirService, autocomplete, geocoder,
	dirContainer = document.getElementById('dir-container'),
	fromInput = document.getElementById('from-input'),
	toInput = document.getElementById('to-input'),
	travelModeInput = document.getElementById('travel-mode-input'),
	unitInput = document.getElementById('unit-input');
	
locations = 
[/*{"id":"99f033d26bde36cfddf03d0301676729c2b05887","place_id":"ChIJQer92_9lUjoR-Yz6476FDgc","pos":{lat :13.082666,lng :80.27496599999995},"title":"Central","vicinity":"Inside Central Railway Station,|Chennai - 600003,|Tamil Nadu |India","phone":"044 4204 7668","spare":"044 4204 7667","pano":true},*/
{"id":"9302bad7404de46f60b665e2d43734dde314c894","place_id":"ChIJn3C1_1FvUjoRCmcikHz2wL0","pos":{lat :13.088695,lng :80.28780800000004},"title":"Chennai - Parrys","vicinity":"New No. 229, Old No. 372,375 | N.S.C. Bose Road, George Town | Parrys | Chennai - 600001 |Tamil Nadu  |India","phone":"044-42160406","spare":"9840557917","pano":true},
{"id":"017adaded07bb14bd8e695e996919d4e9fdb2806","place_id":"ChIJ5wzmMxpmUjoRxGXr662RRzo","pos":{lat :13.065965,lng :80.26808099999994},"title":"Chennai - Mount Road","vicinity":"87/3, Varna Towers,| Anna Salai,|Chennai - 600002|Tamil Nadu |India","phone":"044-42026638","spare":"9840990195","pano":true},
{"id":"5ddc234c6b093de9055c0caa1bf5a506e4852d48","place_id":"ChIJp2etOEFmUjoRmv0gVOXwHIs","pos":{lat :13.0539943,lng :80.25034319999997},"title":"Chennai - Nungambakkam","vicinity":"142, Ground Floor,| Mahatma Gandhi Road,|Nungambakkam,|Chennai - 600034,|Tamil Nadu India","phone":"044-43090683","spare":"9940149980","pano":true},
{"id":"165b2f9a15eb5782bfe4c4a0bb7e637da8a6f11d","place_id":"ChIJF_TcmaxnUjoRlO3WpTBznYc","pos":{lat :13.0336368,lng :80.23821020000003},"title":"Chennai - T.Nagar","vicinity":"27, Venkatanarayana Road,|T.Nagar,|Chennai - 600017,|Tamil Nadu |India","phone":"9940432654","spare":"9940432654","pano":true},

{"id":"694ecb3890cabcd403d4bc9dfc87b68ce4c48670","place_id":"ChIJq-fMhh9kUjoR1Sc3rU1T-zg","pos":{lat :13.0823099,lng :80.20959300000004},"title":"Chennai - Shanthi Colony","vicinity":"No.AJ-213, 4th Avenue ,Shanthi Colony,Anna Nagar West | Chennai - 600040,|Tamil Nadu |India","phone":"9940630100","spare":"9940630100","pano":true},
{"id":"07b4fad6270994cf951c188f0492500f43cf919d","place_id":"ChIJPVOAUx1nUjoRRzwZBeTETJ8","pos":{lat :13.0310571,lng :80.21630019999998},"title":"Chennai - Ashok Nagar","vicinity":"B211, 11th Avenue | Ashok Nagar, Chennai - 600083,|Tamil Nadu |India","phone":"044-4314 7781","spare":"9940468511","pano":true},
{"id":"427a87b594aec8f4dc4566c4b1eec05d5d493c13","place_id":"ChIJgeWvS-NnUjoRj_97aFAZSvY","pos":{lat :13.002733,lng :80.27239600000007},"title":"Chennai - Besant Nagar","vicinity":"No.36, II Main Road, No.35N, 5th Avenue, | Thiruvalluvar Nagar, Besant Nagar | Chennai - 600090|Tamil Nadu |India","phone":"044-42016640","spare":"8056013304","pano":true},
{"id":"c6FRFcbea49d3c02b89dG67866a3160656f81357","place_id":"ChIJNddqff5iUjoRGp1EYRRgsZc","pos":{lat :13.127828,lng :80.140160},"title":"Chennai - Ambattur","vicinity":"No.12, LUR Towers, MTH Road, | Opp. to Vivekananda School, Thirumullaivoyal High Road | Chennai - 600062","phone":"044-26583501","spare":"+91 7823900041","pano":true},
{"id":"c608cbea49d3c02b89d6466a3160656f8135b033","place_id":"ChIJG5HNfONjUjoRkY-nRNuVKOU","pos":{lat :13.083829,lng :80.17386099999999},"title":"Chennai - Mogappair","vicinity":"NO.3/701, 1st Avenue, |Mogappair West Main Road, Mogappair West | Chennai - 600037,|Tamil Nadu |India","phone":"044- 42605375","spare":"9840115629","pano":true},
{"id":"9334321bf25569602a05ed19d90b88759eb0a543","place_id":"ChIJS3WLCUFnUjoR7Yn2J6J1HMY","pos":{lat :13.007497,lng :80.20693499999993},"title":"Chennai - Guindy","vicinity":"New No.2, Old No.1, Venu Reddy Street,|Guindy,|Chennai - 600032,|Tamil Nadu |India","phone":"044-43518244","spare":"9600555130","pano":true},
{"id":"ce5590f75759975bac5e4509fffd68c8d7c7a2c0","place_id":"ChIJP5D9BtJgUjoR07Lpng6NON8","pos":{lat :13.021962,lng :80.18245000000002},"title":"Chennai - Ramapuram","vicinity":"No. 55, Mount Poonamalle High Road,|Manapakkam, Ramapuram,|Chennai - 600089,|Tamil Nadu |India","phone":"9500054624", "spare": "9500054624", "pano":true},
{"id":"03129ee9f4ed168b561659651235934258624a29","place_id":"ChIJS91OdJBdUjoRzaFm4zYCBiw","pos":{lat :12.977411,lng :80.21926400000007},"title":"Chennai - Velachery","vicinity":"38/1, 100 Feet by Pass Road,|Velachery,|Chennai - 600042,|Tamil Nadu |India","phone":"044-42824112","spare":"9600134504","pano":true},
{"id":"03129ee9f4ed168b561659651235934258624a29","place_id":"ChIJW2JSZb1RUjoRpUIq3XnUVW8","pos":{lat :12.794656,lng :80.222930},"title":"Chennai - Padur","vicinity":"No.1/364, Tasana Tower | Old Mahabalipuram Road, Opp. to Chettinad Hospital, Padur | Chennai - 603103|Tamil Nadu |India","phone":"9384662802","spare":"9384662803","pano":true},
/*{"id":"887c4a89df3492d04efeafd0fca18eda7b5d9d6c","place_id":"ChIJAc25Lh9hUjoReVfw1_eVFmo","pos":{lat :13.0377511,lng :80.1627906},"title":"Porur","vicinity":"New No. 21A, Arcot Road,|Porur,|Chennai - 600116,|Tamil Nadu |India","phone":"044 4204 0251","spare":"044 4204 0261","pano":true},*/
{"id":"ChIJeQNhCFNdUjoRpr6QwuxYjm4","place_id":"ChIJPbcFB-dcUjoRflActYQjJDo","pos":{lat :12.9679455,lng :80.257354},"title":"Chennai - Kottivakkam","vicinity":"No.1/74,East Coast Road|SH 49, Venkateswara Nagar| Kottivakkam, Chennai - 600041| Tamil Nadu |India","phone":"044-48524440","spare":"7305079720","pano":true},
{"id":"c987f5564dc993dfbb7c1044ac9f0fe50f39191f","place_id":"ChIJx6PwP19cUjoRm_6hgp2pDdQ","pos":{lat :12.9257857,lng :80.23042379999993},"title":"Chennai - OMR","vicinity":"Plot No.18,19 & 20, Vinayak Avenue | OMR Road, Okkiyam Thuraippakkam | OMR, Chennai - 600097|Tamil Nadu |India","phone":"9500127131","spare":"9500127131","pano":true},
{"id":"ag7ji5564bh9789fblj7c1po9ac9p09fe5lin39g","place_id":"ChIJd7Qa9FVaUjoR3koZLvxUJlg","pos":{lat :12.849532,lng :80.226802},"title":"Chennai - Navalur","vicinity":"Survey No.22, Shop No.3&4 | Old Mahabalipuram Rd, Opp. OMR Food Street, Navalur, Chennai - 603103|Tamil Nadu |India","phone":"7823900042","spare":"7823900042","pano":true}, 
{"id":"af21b77b6ed2b0324ee4a327042aa9b07aefbcd9","place_id":"ChIJmZfbNW3CUjoRJovOiUtfUv8","pos":{lat :12.8729584,lng :79.73012240000003},"title":"Chennai - Kanchipuram","vicinity":"610 & 610A, JJ Nagar in Bangalore - Chennai National Highways | Enathur,Kancheepuram | Chennai - 631561|Tamil Nadu |India","phone":"9566888462","spare":"9952989600","pano":true},
{"id":"a547e29ed283b9e6984d18c4a744b2fe115b819e","place_id":"ChIJr6R8k59eUjoRJ2ADvT8PIKg","pos":{lat :12.920727,lng :80.18604200000004},"title":"Chennai - Medavakkam","vicinity":"Old No.26, New No.24|Velacherry Main Road, Medavakkam|Medavakkam | Chennai - 600100|Tamil Nadu |India","phone":"044-45506532","spare":"9790780021","pano":true},
{"id":"12f4cbfb4fa1f30083f426fc1445c5d53e3fd5ae","place_id":"ChIJ7yJZJkKKUjoR21-qWWP-64s","pos":{lat :13.0459327,lng :80.0739413},"title":"Chennai - Poonamalee","vicinity":"No.479, Bengaluru Highway|Nazarathpet|Poonamallee|Chennai - 600123|Tamil Nadu |India","phone":"044-26496474","spare":"9500015261","pano":true},
{"id":"a75eb18816b5277b359c2587c6e6b56f8577d6ff","place_id":"ChIJc11s-wtfUjoRv225UXSGTfM","pos":{lat :12.9349312,lng :80.12578680000001},"title":"Chennai - Tambaram","vicinity":"Ground & First Floor, Old No.104, New No.26, GST Road|Kadaperi, Tambaram, Kanchipuram|Tambaram, Chennai - 600045|Tamil Nadu |India","phone":"044-49524487","spare":"9500127128","pano":true},
{"id":"db02345d2a0a7001e506ceed2531c81ec76ac62f","place_id":"ChIJD7lO1bJfUjoRAb7obSUoV98","pos":{lat :12.954834,lng :80.142832},"title":"Chennai - Chromepet","vicinity":"Door No.165, Old No.135, GST Road | Chrompet, Chennai| Chrompet, Chennai - 600044|Tamil Nadu |India","phone":"044 48509250","spare":"8056013314","pano":true},
{"id":"47e9e7bfa1e60fa353224639590d1b214d22e53d","place_id":"ChIJO61rS1JkUjoR-6XE6r9NHYk","pos":{lat :13.1173878,lng :80.2282364},"title":"Chennai - Perambur","vicinity":"No.4/8, 70 Feet Road|Siva Elango Salai, Jawahar Nagar|Perambur,Chennai - 600082| Tamil Nadu, | India", "phone":"044-48590146", "spare":"9840551035", "pano":true},
{"id":"47e9e7bfa1e60fa353224639590d1b214d22e53d","place_id":"ChIJbd44vJpdUjoRI12KWc5cOUA","pos":{lat :12.972142,lng :80.250230},"title":"Chennai - Perungudi","vicinity":"Block - A, No.4/303, Rajiv Gandhi Salai|Near IGB, Bus Stop,Old Mahabalipuram Rd, Anand Nagar, VGP Avenue | Perungudi, Chennai - 600041 | Tamil Nadu, | India", "phone":"044-48689401", "spare":"9566127776", "pano":true},
{"id":"efaea04c512ea200a1b9369f72caaea4a17c1f9b","place_id":"ChIJa1UVuhP2UjoRfkZv2Yl-fmY","pos":{lat :12.878181,lng :80.07996129999999},"title":"Chennai - Vandalur","vicinity":"Plot No.2 & 3 (Part), Bharathidasan Street|G.S.T.Road, Near Vandalur Zoological  Park, Kelambakkam|Vandalur, Chennai - 600048| Tamil Nadu, | India","phone":"044-22750025","spare":"8056013309","pano":true},
{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJJbw94uFeUjoRurq0LjIFoy0","pos":{lat :12.9228185,lng :80.1409587},"title":"Chennai - Camp Road","vicinity":"No.208A, Velachery Main Road | Camp Road Junction, Selaiyur | Camp Road, Chennai - 600073","phone":"044-42876422","spare":"9840336877","pano":true},
{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJAc25Lh9hUjoReVfw1_eVFmo","pos":{lat :13.0378013,lng :80.1595705},"title":"Chennai - Valasaravakkam","vicinity":"New Door No.21A, Plot No.C2A | Arcot Road | Valasaravakkam, Chennai - 600116","phone":"8056013312","spare":"8056013312","pano":true},
{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJrzvdLx5dUjoR29CdDwHeggw","pos":{lat :12.932813485478544,lng :80.20377422129222},"title":"Chennai - Pallikaranai","vicinity":"Door No.53, 2 | Velachery Main Rd | Pallikaranai, Chennai - 600100","phone":"7305079722","spare":"7305079722","pano":true},

{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJQXheZwBbUjoRIIMDdyo7tDw","pos":{lat :12.829232066892914,lng :80.23033151034416},"title":"Chennai - Siruseri","vicinity":"Door No. 99/2B2 | OMR, Kazhipattur | Siruseri, Chennai - 603103","phone":"9150020034","spare":"9150020034","pano":true},

/*{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJA0HUx8tjUjoR7oCVhHCjkuE","pos":{lat :13.123383462664542,lng :80.10996142393388},"title":"Chennai - Avadi","vicinity":"Door No. 25 | Chennai - Tiruvallur High Rd, Bhaktavatsala Puram, Paruthipattu Village | Avadi, Chennai - 600054","phone":"9150008602","spare":"9150008602","pano":true},*/

{"id":"af21b77b6ed2b0324ee4a327042aa9b07aefbcd9","place_id":"ChIJzyJ7dJMTBDsRsY--Q4ItVWI","pos":{lat :8.7013452,lng :77.72917},"title":"Tirunelveli","vicinity":"No 1/1,Trivandrum Road, | Opp New Bus Stand, Venkadeswara Lodge, Ground Floor | Palayamkottai, Tirunelveli - 627005|Tamil Nadu |India","phone":"0462-2907549","spare":"9894991901","pano":true},

/*{"id":"fe8987810c08f9e3f4d0c4bf11ae5f36059a5d8f","place_id":"ChIJJbw94uFeUjoRurq0LjIFoy0","pos":{lat :12.9228244,lng :80.14312429999995},"title":"Selaiyur","vicinity":"No.208, Velachery Main Road,|Selaiyur Junction,|Selaiyur,|Chennai -600073,|Tamil Nadu |India","phone":"044 4380 5922","spare":"044 4287 6422","pano":true},*/

{"id":"27c7276f20df5daad61952447b5e7bdecca4b0ks","place_id":"ChIJfdwQhbv1qjsRgLZL_SqRlPE","pos":{lat :10.8346584,lng :78.6878123},"title":"Trichy","vicinity":"Near Ravi Mini Hall | Chatram Bus Stand, Karur Road | Trichy, Dindigul - 620002|Tamil Nadu |India","phone":"0431-2415548","spare":"7708555120","pano":true},

/*{"id":"54t7276f20htgdaad61952nhyb5e7bdenhy4b0nt","place_id":"ChIJO2R6crsHqTsRUOFcICiFFqg","pos":{lat :11.102918,lng :77.346885},"title":"Tiruppur","vicinity":"No.5E, Municipal Office Street | Near Valarmathi Bus Stop | Tiruppur - 641604 |Tamil Nadu |India","phone":"0421-4956251","spare":"9952111081","pano":true},*/

{"id":"27c7276f20df5daad61952447b5e7bdecca4b079","place_id":"ChIJJ4nSRaUvqjsRw2dpnZ8SrfI","pos":{lat :10.9590421,lng :78.07572219999997},"title":"Karur","vicinity":"Old no 966 New  No.174 & 176, Kovai Road | Karur, Dindigul - 639001|Tamil Nadu |India","phone":"04324-248895","spare":"9600006529","pano":true},

{"id":"c95f56580cc473742870ea61f7c64750dd50c246","place_id":"ChIJV4Pky12qADsRtZU0yE5lCkM","pos":{lat :10.3599773,lng :77.97419519999994},"title":"Dindigul - RS Road","vicinity":"Old No.31, New No.26, Railway Station Road|RS Road, Dindigul - 624001|Tamil Nadu |India","phone":"0451-2424895","spare":"9791741512","pano":true},

{"id":"c95f56580cc473742870ea61f7c64750dd50c246","place_id":"ChIJI_9nSPaqADsRJXQjQJwO_qc","pos":{lat :10.3616283,lng :77.9701639},"title":"Dindigul - Manikoondu","vicinity":"Door No.11 & 12, St.Joseph's Church Campus| Manikoondu, Dindigul - 624001|Tamil Nadu |India","phone":"0451-2424892","spare":"9790038818","pano":true},

{"id":"c95f56580cc473742870ea61f7c64750dd50c246","place_id":"ChIJoeOMAYBFBzsRxaLgnbKqlU0","pos":{lat :10.3616283,lng :77.9701639},"title":"Dindigul - Bathalagundu","vicinity":"Meenakshi Nursery Garden | Kodaikanal Main Road, SH 36, | Bathalagundu, Dindigul - 624202|Tamil Nadu|India","phone":"8870477073","spare":"8870477073","pano":true},

{"id":"15f812520b5c5912921a20f7e75b31aff69fcd15","place_id":"ChIJrUqpi4SqADsRywv8HT3L3WQ","pos":{lat :10.3846837,lng :77.96509279999998},"title":"Dindigul - Palaniappa Nagar Bypass","vicinity":"No.643/2A, Near Anjali Roundana | Thadikombu Road, Chettinaickenpatti | Palaniappa Nagar,Bypass | Dindigul - 624001|Tamil Nadu |India","phone":"0451-2461131","spare":"9566629119","pano":true},

{"id":"5603ff368ba89fb26e8b6e5f53d3ff46562788a9","place_id":"ChIJY_HSFUT7qTsRcFCfZuWmJfE","pos":{lat :10.487493,lng :77.76000999999997},"title":"Dindigul - Oddanchatram","vicinity":"D.No.1025.C.1/4, V.S.R Building, Society Colony | Oddanchatram, Dindigul - 624619|Tamil Nadu |India","phone":"04553-242890","spare":"9443317853","pano":true},

{"id":"gtyhgft567jfer39590d1b2loimjyjunht678509","place_id":"ChIJv2q0j7ffqTsRyH0qCB8Mivo","pos":{lat :10.4483364,lng :77.5219308},"title":"Palani","vicinity":"No:106, Lakshmi Complex | Near HDFC Bank, Dindigul Road | Palani, Dingidul - 624601|Tamil Nadu,","phone":"04545-242540","spare":"9790099157","pano":true},

{"id":"gtyhgft567jfer39590d1b2loimjyjunht678509","place_id":"ChIJ5b8JYCe_qTsRuYoZ_J7k57A","pos":{lat :13.089190,lng :80.190530},"title":"Dharapuram","vicinity":"K.P.K.Building, No.155/A, R.P.S.Nagar, Dharapuram, Tamil Nadu 638656,","phone":"9677726479","spare":"9677725462","pano":true},
{"id":"02deb3865f7508d1973540d4c98c3839fdc32b4c","place_id":"ChIJSdLu8sfFADsR1LKgPREo4Aw","pos":{lat :9.9362704,lng :78.14373290000003},"title":"Madurai - KK Nagar","vicinity":"No.1, Vinayagar Nagar | Melur Main Road, Near IDBI Bank | KK Nagar, Madurai - 625020 |Tamil Nadu |India","phone":"0452-2677079","spare":"8870477079","pano":true},
{"id":"gtyhgft567jfer39590d1b2loimjyjunht678509","place_id":"ChIJRXCfXqHFADsRQl3JTZ55mBI","pos":{lat :10.834259,lng :78.690408},"title":"Madurai - Chinthamani","vicinity":"Thoothukudi Hwy, next to Velammal Hospital and Medical College, Chinthamani, Madurai, Tamil Nadu 625009,","phone":"7823900019 | 0452-2697761 ","spare":"7823900019","pano":true},
{"id":"47e9e7bfa1e60Gr653224639590d1b214d22e51d","place_id":"ChIJH8F6v27PADsR1QYP4DVNcAE","pos":{lat :9.927397,lng :78.095091},"title":"Madurai - Kalavasal","vicinity":"No.22A, Jayasakthi Hotel|By Pass Road, Kalavasal|Kalavasal, Madurai - 625016","phone":"0452-2697764","spare":"8870009580","pano":true}, 

/*{"id":"47e9e7bfa1e60fa353224639590d1b214d55e52d","place_id":"ChIJxUQHYQLSqzsRgQftyiNwIZI","pos":{lat :11.193470,lng :78.102600},"title":"Namakkal","vicinity":"235/2B 1B, Main Road, |Keerambur,|Near Toll Gate,|Namakkal - 637207,| Tamil Nadu, |India","phone":"96296 85111","spare":"96297 54111","pano":true},*/
/*{"id":"47e9e7bfa1e60fa353224639590d1b214d55e52d","place_id":"ChIJsexrOVJrBzsRmNhfjGdOgg0","pos":{lat :10.025345,lng :77.479565},"title":"Allinagaram","vicinity":"No.38, ES Residency Building|Near Aravind Eye Hospital, Periyakulam Road|Allinagaram, Theni - 625531| Tamil Nadu, |India","phone":"0456-253581","spare":"8870777683","pano":true},*/

{"id":"47e9e7bfa1e60fa353224639590d1b214d55e52d","place_id":"ChIJ_9YhwlVYqDsRnkNN2rQm9wM","pos":{lat :11.0177126,lng :76.96635425},"title":"Coimbatore - Gandhipuram","vicinity":"No.350, 7th Street | Cross-Cut Road  | Gandhipuram, Coimbatore - 641012| Tamil Nadu, |India","phone":"7708070999","spare":"7708070999","pano":true},

{"id":"47e9e7bfa1e60fa353224639590d1b214d55e52d","place_id":"ChIJl-6e_DBaqDsROx-WGpqlQ4E","pos":{lat :10.9552969312557,lng :76.9728790368739},"title":"Coimbatore - Sundarapuram","vicinity":"212, Pollachi Main Rd | Sundarapuram  |, Coimbatore - 641024| Tamil Nadu, |India","phone":"7305692333","spare":"7305692333","pano":true},


{"id":"47e9e7bfa1e60fa353224639590d1b214d55e52d","place_id":"ChIJpyhHnFdXqDsRvSq4iT7Rwuw","pos":{lat :11.06152038,lng :77.08657052},"title":"Coimbatore - Neelambur, Coimbatore","vicinity":"No.145/1A, 1B,1C,1D, Avinashi Road | Sulur Taluk | Neelambur, Coimbatore - 641062 | Tamil Nadu, |India","phone":"8056013315","spare":"8056013315","pano":true},
{"id":"47e9e7bfa1e60fa353224639590d1b214d55e52d","place_id":"ChIJ0VIUwltXqDsRAnWw0241jlY","pos":{lat :11.00304495,lng :77.02831568},"title":"Coimbatore - Singanallur","vicinity":"Door No. 609, Kamarajar Road| Near Kamala Mills Compound|Singanallur|Coimbatore - 641005","phone":"9150007911","spare":"9150007911","pano":true},

{"id":"47e9e7bfa1e60fa353224639590d1b214d55e52d","place_id":"ChIJnYk59JFZqDsR0MEbwHadeJw","pos":{lat :11.001220,lng :76.961130},"title":"Coimbatore - R.S. Puram","vicinity":"10-118, E Arokiasamy Rd|R.S. Puram|Coimbatore - 641002","phone":"7823900031","spare":"7823900031","pano":true},

{"id":"47e9e7bfa1e60fa353224639590d1b214d55e52d","place_id":"ChIJXdAUnZgHqTsRXWWcxcJqqJk","pos":{lat :23.285420,lng :77.396010},"title":"Tiruppur","vicinity":"S.F, Bus Stop, 5D, Municipal Office Rd| Near Valarmathi, Noyyal|Tiruppur|Coimbatore - 641604","phone":"0421-4956251","spare":"9952111081","pano":true},

{"id":"53F6THr653224639590d1b214d22ejunht67851d","place_id":"ChIJaSKDSD9vqTsRj2RE9cV9wrc","pos":{lat :10.7300237,lng :77.5193405},"title":"Erode","vicinity":"NO. 249, Brough Road, Near Radha ghee store | Erode - 638001","phone":"0424-4973981","spare":"9150007907","pano":true}, 

{"id":"53F6THr653224639590d1b214d22ejunht67851d","place_id":"ChIJS1y2LwDxqzsRFQ0rCxKxlH8","pos":{lat :11.679050,lng :78.128650},"title":"Salem","vicinity":"58/2, Omalur Main Rd, Swarnapuri Annexe, Narasothipatti | Salem - 636004","phone":"7823900058","spare":"7823900058","pano":true},


{"id":"64F6THh67u22463hygfb214d22e5jugdsehyn71d","place_id":"ChIJ2yFiZj3xBDsRyIpaSMCEInk","pos":{lat :8.176895,lng :77.427191},"title":"Nagercoil","vicinity":"NO:14,A  K P Road | Nagercoil | NAGERCOIL, Dindigul - 629001","phone":"0465-2224335","spare":"8754695333","pano":true}, 

{"id":"56F6yuh67kki463hygfb2khd22hbbh65th67u41d","place_id":"ChIJUaGzSW1TqzsRg6m3E6Ahy08","pos":{lat :11.7042305,lng :79.3183024},"title":"Ulundurpet Toll Gate","vicinity":"No .2A,Sengurichi-Nagar By Pass	Near Vasanthabhavan Hotel|Ulundurpet Toll Gate|Puducherry - 606107","phone":"739774702","spare":"7397747702","pano":true},

{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJL9S0A2-fVDoRQ9h-DBYu4FA","pos":{lat :11.8098954,lng :79.7081139},"title":"Pillaiyarkuppam","vicinity":"No.3 & 4, First Floor,| ECR, Bahour Commune | Pillaiyarkuppam, Puducherry - 607402","phone":"0413-2611294","spare":"8056013303","pano":true},

{"id":"47e9e7bfa1e60fa353224639590d1b214d55e52d","place_id":"ChIJbfQahnlhUzoRf8UY8avFRPM","pos":{lat :11.937516,lng :79.820937},"title":"Puducherry","vicinity":"No.108, Kamaraj Salai|Near Balaji Theatre | Puducherry - 605011|India","phone":"0413-4900995","spare":"7397747701","pano":true},

{"id":"47e9e7bfa1e60fa353224639590d1b214d55e52d","place_id":"ChIJSVkLsoNXUzoRmNJsWA-wgBY","pos":{lat :11.929960,lng :79.483380},"title":"Viluppuram","vicinity":"Trichy Main Rd, Moovendar Nagar | Viluppuram - 605602","phone":"7823900017","spare":"7823900017","pano":true},

{"id":"47e9e7bfa1e60fa353224639590d1b214d55e52d","place_id":"ChIJL9pbKanfVDoRn-X8q4LmxKw","pos":{lat :11.767900,lng :79.762840},"title":"Cuddalore New","vicinity":"83/6, NH32, Hotel Theertha Park Campus | No.83/6,Bharathi Road Pondy, Cuddalore Main Rd | Manjakuppam, Cuddalore - 607001","phone":"7823900030","spare":"7823900030","pano":true},

{"id":"47e9e7bfa1e60fa353224639590d1b214d55e52d","place_id":"ChIJ5wbFN2pRUzoRndGRaYlIfoU","pos":{lat :17.347660,lng :78.408380},"title":"Vikravandi","vicinity":"SF No- 1/1, NH45, near Vikravandi Toll Plaza | MKT Nagar | Vikravandi, Kurinchipadi - 605652","phone":"9150007902","spare":"9150007902","pano":true},

{"id":"47e9e7bfa1e60fa353224639590d1b214d55e52d","place_id":"ChIJr95iEeNRUzoRduoL2cs-p9g","pos":{lat :12.0084094,lng :79.527195},"title":"Vikravandi 2 - Mundiyambakkam","vicinity":"Door no.5, Trichy-Chennai Highway Mundiyampakkam cross road | Situated at Jeevan Park campus | Mundiyampakkam , Villupuram - 605601","phone":"7823900074","spare":"7823900074","pano":true},

{"id":"47e9e7bfa1e60fa353224639590d1b214d55e52d","place_id":"ChIJUZuooQ5kUzoRwEPmPDK9TKk","pos":{lat :11.9852009,lng :79.8462631},"title":"Puducherry","vicinity":"No.115/14A E C R | Periyamuthaliayar Chavadi,Kottakuppam | Pondichery, Puducherry - 605105","phone":"9150007903","spare":"9150007904","pano":true},

{"id":"47e9e7bfa1e60fa353224639590d1b214d55e52d","place_id":"ChIJ69vfLvsrATsRsagoe_ag8ug","pos":{lat :9.612524,lng :77.956946},"title":"Virudhunagar","vicinity":"D.No.6/16, Survey No.25/1, | Pelampatti Village	First & Second, Thenvadal Madurai Road, Gangai Street | NGO Colony, Virudhunagar - 626001 |India","phone":"04562-290935","spare":"9629340111","pano":true},
/*{"id":"47e9e7bfa1e60fa353224639590d1b214d55e52d","place_id":"ChIJL9S0A2-fVDoRQ9h-DBYu4FA","pos":{lat :11.810049,lng :79.778191},"title":"Kattukuppam, Pondicherry","vicinity":"Kattukuppam,| Puducherry - 607402 |India","phone":"0413 4900995","spare":"0413 4900995","pano":true},*/
{"id":"ChIJM0JYfmBxrjsRJre0frsFD7I","place_id":"ChIJM0JYfmBxrjsRJre0frsFD7I","pos":{lat :12.7249838,lng :77.8212955},"title":"Bengaluru - Hosur","vicinity":"Pandit Complex, Ward B,Block-71 | Denkanikottai Main road | Hosur, Bengaluru - 635109","phone":"04344-292991","spare":"7825890041","pano":true},
{"id":"af21b77b6ed2b0324ee4a327042aa9b07aefbcd9","place_id":"ChIJoTRuTTsXrjsRPJGdJ7uYRNw","pos":{lat :13.0258943,lng :77.6349903},"title":"Bengaluru - Kalyan Nagar","vicinity":"First Floor, Lamcy Plaza|No.5AC, 402, HRBR Layout 2nd Block|Kalyan Nagar|Bengaluru - 560043 |India","phone":"7825890026","spare":"7825890026","pano":true},

{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJzW7cv5EUrjsRecj7OYRxMvI","pos":{lat :12.912133,lng :77.637947},"title":"Bengaluru - HSR Layout","vicinity":"No. 1, 14th Main Road | 17th Cross Road ,HSR Layout, | HSR Layout, Bengaluru - 560102| Karnataka","phone":"080-43781500","spare":"7825890008","pano":true},
{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJJyhqtUoSrjsRdzkUS3UAEJA","pos":{lat :12.948432,lng :77.699515},"title":"Bengaluru - Marathahalli","vicinity":"No. 88, Opp. More Mega Store | Outer Ring Road | Marathahalli, Bengaluru - 560037| Karnataka","phone":"080-43759041","spare":"7825890022","pano":true},
{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJz2mar4MXrjsRCwGjZYVdndo","pos":{lat :12.9724956,lng :77.6162839},"title":"Bengaluru - MG Road","vicinity":"No.18,Kids kamp building | 1st floor, | MG Road, Bengaluru - 560001 | Karnataka","phone":"080-43774001","spare":"7825890007","pano":true},
{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJi_QwV8oVrjsRgTbxV5uN0dQ","pos":{lat :12.9447136,lng :77.5845542},"title":"Bengaluru - Jaya Nagar","vicinity":"Ground Floor, No 641 | 11th Main 46th Cross, 5th Block | Jaya Nagar, Bengaluru - 560041 | Karnataka","phone":"080-41277793","spare":"7825890015","pano":true},
{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJU9fx96cWrjsR9qFTlq2p78M","pos":{lat :12.965584,lng :77.641568},"title":"Bengaluru - Indranagar","vicinity":"Palladium 1st Floor, 100 Feet Rd | HAL 2nd Stage | Indira Nagar, Bengaluru - 560038 |India","phone":"080-43775939","spare":"7825890005","pano":true},


{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJv-QyCE5rrjsRcDtLBJ8KAY4","pos":{lat :12.8403218,lng :77.6183088},"title":"Bengaluru - Electronic City","vicinity":"Neeladri Road, Opposite to Ajmera Infinity Apartments | Electronics City Phase 1 | Electronic City, Bengaluru - 560034","phone":"080-43717957","spare":"7825890023","pano":true},

{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJh93CWv0VrjsRXlkiHnbqMuY","pos":{lat :12.878060,lng :77.595440},"title":"Bengaluru - Arekere","vicinity":"3, Bannerghatta Main Road Arekere Main Road | Bilekahalli, Arakere Gate, Omkar Nagar | Arekere, Bengaluru - 560076","phone":"7825890016","spare":"7825890016","pano":true},

{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJh0sOaFg9rjsRkgIacPe1Isc","pos":{lat :12.997490,lng :77.548670},"title":"Bengaluru - Basaveshwar Nagar","vicinity":"No 729, First Floor, Modi hospital Junction, Dr MC Modi Hospital Rd | Manjunath Nagar, Basaveshwar Nagar | Bengaluru, Karnataka - 560086","phone":"7825890003","spare":"7825890003","pano":true},


{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJY452-fEXrjsRM_Vgxkg-PJc","pos":{lat :13.034430,lng :77.568310},"title":"Bengaluru - BEL ROAD","vicinity":"16, First Floor, New BEL Rd | Jaladarsini Layout, Mathikere | Bengaluru - 560054","phone":"080-40836006","spare":"7825890039","pano":true},

{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJkYy8Gu0VrjsRUlFsI5pX6nU","pos":{lat :12.941498,lng :77.608787},"title":"Bengaluru - The Nexus Forum Mall, Food court","vicinity":"21-22, Adugodi Main Road Chikku Lakshmaiah Layout | Adugodi, Chikku Lakshmaiah Layout | Koramangala, Bengaluru - 560095","phone":"7825890036","spare":"7825890036","pano":true},

{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJh3UEYoUZrjsRyjM539e5VFo","pos":{lat :13.054850,lng :77.646790},"title":"Bengaluru - HENNUR","vicinity":"88, Hennur Bagalur Main Rd | Geddalahalli, Rammana Layout | Kothanur, Bengaluru - 560077","phone":"080-23475555","spare":"7825890042","pano":true},

{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJ0Tr0eD4ZrjsRToaAV_RR74g","pos":{lat :53.2734,lng :-7.77832031},"title":"Bengaluru - RMZ MALL","vicinity":"Police Station, SH 9, opposite Yelahanka | Ambedkar Colony | Yelahanka, Bengaluru - 560064","phone":"7825890021","spare":"7825890021","pano":true},

{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"EmlTS1MgQ29tcG91bmQgUmQsIEt1ZGx1IEdhdGUsIFNyaW5pdmFzYSBOYWdhciwgSGFsIExheW91dCwgU2luZ2FzYW5kcmEsIEJlbmdhbHVydSwgS2FybmF0YWthIDU2MDA2OCwgSW5kaWEiLiosChQKEglHh6k0sBSuOxHjJN5RTEpooxIUChIJpQRpNrAUrjsRbPTciDvs-pc","pos":{lat :12.8403218,lng :77.5832899},"title":"Bengaluru - Kudlu Gate","vicinity":"No. 48/2, SKS Compound | Kudlu gate, Housur Road | Kudlu Gate, Bengaluru - 560068","phone":"7825890031","spare":"7825890031","pano":true},
{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJ7Uw1tnURrjsRYB1XG4Hcbug","pos":{lat :12.9941065,lng :77.6970724},"title":"Bengaluru - Mahadevapura","vicinity":"No 66/2,67/1 | Whitefiled main road, Garudacharpalya | Mahadevapura, Bengaluru - 560034","phone":"7825890034","spare":"7825890034","pano":true},
{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJj5kJ5SsTrjsRZB1vRVRO5WU","pos":{lat :12.9056568,lng :77.6977221},"title":"Bengaluru - Sarjapur","vicinity":"No.53/2, S.No.319,Doddakanneli Village | Varthur Hobli, Sarjapur Road | Sarjapur, Bengaluru - 560035","phone":"7825890035","spare":"7825890035","pano":true},
{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJBWjW8vkRrjsR0Vz6aw0aZTw","pos":{lat :12.9561844,lng :77.7193362},"title":"Bengaluru - White Field","vicinity":"No.710, Varthur Main Road | Thubarahalli | White Field, Bengaluru - 560037","phone":"7825890028","spare":"7825890028","pano":true},
{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJQZ7nY5O7BTsRDIQxjOGxdqw","pos":{lat :8.52417789387203,lng :76.9400191974527},"title":"Kerala - Thiruvananthapuram - Pattom","vicinity":"No.1556/1,& 157/8, ground Floor | 1st and 2nd floor Road, Pattom | Thiruvananthapuram, Kerala - 695004","phone":"7823900012","spare":"7823900012","pano":true},
{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJaes9UM8PCDsRx1n-mcjGwOM","pos":{lat :10.0655890269611,lng :76.3254899893254},"title":"Kerala - Kalamassery","vicinity":"NH966A, North Kalamassery, Kalamassery, Ernakulam | Kochi, Kerala - 683104","phone":"7823900065","spare":"7823900065","pano":true},
{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJRf6ndZgNCDsRnhX8VLgcxa0","pos":{lat :10.0277440071639,lng :76.3078216913991},"title":"Kerala - Edapally","vicinity":"Lulu Mall, 34/1000, Old NH 47, Edappally,| Kochi, Kerala - 682024","phone":"7823900059","spare":"7823900059","pano":true},

{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJ-wXnJT69BTsRDkz2jAIKd3o","pos":{lat :8.51537152556857,lng :76.8980352974526},"title":"Kerala - Thiruvananthapuram - LuLu Mall","vicinity":"LuLu Mall, 91, 270, Akkulam Bridge, Anayara Post,| Thiruvananthapuram, Kerala - 695029","phone":"7823900094","spare":"7823900094","pano":true},

{"id":"47e9en6famr60fa35367863959nju1b214d55e52","place_id":"ChIJ-xBxXSVzCDsRCnlPhCefiT4","pos":{lat :76.296242,lng :76.296242},"title":"Kerala - Panampilly Nagar Ave","vicinity":"KV Nagar, Panampilly Nagar, Ernakulam | Kochi, Kerala - 682036","phone":"7823900096","spare":"7823900096","pano":true}
];




/*{"id":"b76439dbdbb3672fa6b423d9db7eafcb86f2a6c8","place_id":"ChIJpR0s1NZCXz4R0rPboI6XIeo","pos":{lat :25.2415123,lng :55.30624899999998},"title":"Dubai","vicinity":"Shop  No.9, Al Sherouq Building,|20 B Street,|AL Karama,|Dubai,UAE","phone":"971 4357 3666","spare":"971 4357 3666","pano":true},
{"id":"5d10fcb420fb095b3150781ac16d5bab0ce647cd","place_id":"ChIJq6qOCXJu5kcRGtSpEa9f1vg","pos":{lat :48.88020780000001,lng :2.3578024999999343},"title":"Paris","vicinity":"#176, Rue Du Faubourg,|Saint Denis,|Paris - 75010,|France","phone":"0014 2038 696","spare":"0014 2038 696","pano":true},*/
/*{"id":"47e9e7bfa1e60fa353224639590d1b214d22e51d","place_id":"ChIJtwzx08FJzDERSNe8HRoR2h8","pos":{lat :3.1322191,lng :101.68719970000006},"title":"Kuala Lumpur, Malaysia","vicinity":"130, Jalan Tun Sambanthan, |Brickfields,|50470 Kuala Lumpur,|Wilayah Persekutuan Kuala Lumpur,|Kuala Lumpur,|Malaysia","phone":"060 3227 21500","spare":"060 3227 21500","pano":true},*/
/*{"id":"47e9e7bfa1e60fa353224639590d1b214d22e51d","place_id":"ChIJu7W_M9_Ij4ARzBk5nwn2yiY","pos":{lat :37.4282127,lng :-121.9191225},"title":"California, USA","vicinity":"McCarthy Ranch Plaza, |252, Ranch Drive, Milpitas, |California- 95035, |USA","phone":"+1 (408) 942 8425","spare":"+1 (408) 945 8425","pano":true},*/
/*{"id":"47e9e7bfa1e60fa353224639590d1b214d22e51d","place_id":"ChIJLdnAIsYZ2jER2Kd7xO__nmA","pos":{lat :1.311395,lng :103.855679},"title":"Singapore","vicinity":"195, Kitchener Road, |Singapore - 208535, |Singapore","phone":"065 - 69098694 / 95","spare":"065 - 69098694 / 95","pano":true},*/
/*{"id":"47e9e7bfa1e60fa353224639590d1b214d22e51d","place_id":"ElNMZWJvaCBBbXBhbmcsIENpdHkgQ2VudHJlLCBLdWFsYSBMdW1wdXIsIFdpbGF5YWggUGVyc2VrdXR1YW4gS3VhbGEgTHVtcHVyLCBNYWxheXNpYSIuKiwKFAoSCfOZ9l7SScwxEcD8aFNTaKCWEhQKEgnXiAnj00nMMRGawCPaf0tKRg","pos":{lat :3.149061,lng :101.697477},"title":"Malaysia","vicinity":"No.59, Leboh Ampang, City Center, |Kuala Lumpur - 50100, |Malaysia","phone":"0320224578 / 0320224568","spare":"0320224578 / 0320224568","pano":true},*/
/*{"id":"47e9e7bfa1e60fa353224639590d1b214d22e51d","place_id":"EkZBaXJwb3J0IFRlcm1pbmFsIExpbmssIE1lZW5hbWJha2thbSwgQ2hlbm5haSwgVGFtaWwgTmFkdSA2MDAwMTYsIEluZGlhIi4qLAoUChIJXx5k9SFeUjoRDvV7CFV1_5oSFAoSCTfIWfCeYFI6EVuGZnOmkNE8","pos":{lat :12.981867,lng :80.162994},"title":"Chennai International Airport - Arrival","vicinity":"Airport Terminal Link, Meenambakkam, |Chennai, Tamil Nadu 600016","phone":"8939817440","spare":"8939817440","pano":true},
{"id":"47e9e7bfa1e60fa353224639590d1b214d22e51d","place_id":"ChIJl2OoXR9eUjoRR27ibiEvCSE","pos":{lat :12.980965,lng :80.160675},"title":"Chennai International Airport - Departure","vicinity":"Chennai International Airport, Meenambakkam, Meenambakkam, |Chennai, Tamil Nadu 600016","phone":"8939817412","spare":"8939817412","pano":true},*/
/*{"id":"47e9e7bfa1e60fa353224639590d1b214d22e51d","place_id":"EidEZSBGb25zZWthIFBsLCBDb2xvbWJvIDAwNTAwLCBTcmkgTGFua2EiLiosChQKEgkRLlg521viOhHWogUHbVFFfRIUChIJA3B6D9FT4joRjYPTMk0uCzI","pos":{lat :6.888386,lng :79.858522},"title":"Sri Lanka","vicinity":"No. 8, De Fonseka Place, Bambala Pitty, | Colombo - 4, | Sri Lanka","phone":"011 4878787","spare":"011 4878787","pano":true}];*/


function initMap() {
	pos = {
		lat: 13.0823353,
		lng: 80.2754473
	};

	if (location.search) {
		var parts = location.search.substring(1).split('&');

		for (var i = 0; i < parts.length; i++) {
			var nv = parts[i].split('=');
			if (!nv[0]) {
				continue;
			}
			params[nv[0]] = nv[1] || true;
		}
	}

	mapStyles = [{
		"featureType": "poi",
		"stylers": [{
			"visibility": "off"
		}]
	}, {
		"elementType": "geometry",
		"stylers": [{
			"color": "#f5f5f5"
		}]
	}, {
		"elementType": "labels.icon",
		"stylers": [{
			"visibility": "off"
		}]
	}, {
		"elementType": "labels.text.fill",
		"stylers": [{
			"color": "#616161"
		}]
	}, {
		"elementType": "labels.text.stroke",
		"stylers": [{
			"color": "#f5f5f5"
		}]
	}, {
		"featureType": "administrative.land_parcel",
		"elementType": "labels.text.fill",
		"stylers": [{
			"color": "#bdbdbd"
		}]
	}, {
		"featureType": "poi",
		"elementType": "geometry",
		"stylers": [{
			"color": "#eeeeee"
		}]
	}, {
		"featureType": "poi",
		"elementType": "labels.text.fill",
		"stylers": [{
			"color": "#757575"
		}]
	}, {
		"featureType": "poi.park",
		"elementType": "geometry",
		"stylers": [{
			"color": "#e5e5e5"
		}]
	}, {
		"featureType": "poi.park",
		"elementType": "labels.text.fill",
		"stylers": [{
			"color": "#9e9e9e"
		}]
	}, {
		"featureType": "road",
		"elementType": "geometry",
		"stylers": [{
			"color": "#ffffff"
		}]
	}, {
		"featureType": "road.arterial",
		"elementType": "labels.text.fill",
		"stylers": [{
			"color": "#757575"
		}]
	}, {
		"featureType": "road.highway",
		"elementType": "geometry",
		"stylers": [{
			"color": "#dadada"
		}]
	}, {
		"featureType": "road.highway",
		"elementType": "labels.text.fill",
		"stylers": [{
			"color": "#616161"
		}]
	}, {
		"featureType": "road.local",
		"elementType": "labels.text.fill",
		"stylers": [{
			"color": "#9e9e9e"
		}]
	}, {
		"featureType": "transit.line",
		"elementType": "geometry",
		"stylers": [{
			"color": "#e5e5e5"
		}]
	}, {
		"featureType": "transit.station",
		"elementType": "geometry",
		"stylers": [{
			"color": "#eeeeee"
		}]
	}, {
		"featureType": "water",
		"elementType": "geometry",
		"stylers": [{
			"color": "#c9c9c9"
		}]
	}, {
		"featureType": "water",
		"elementType": "labels.text.fill",
		"stylers": [{
			"color": "#9e9e9e"
		}]
	}];

	dirRenderer = new google.maps.DirectionsRenderer();
	dirService = new google.maps.DirectionsService();
	styledMap = new google.maps.StyledMapType(mapStyles);
	map = new google.maps.Map(document.getElementById('map-canvas'), {
		center: pos,
		zoom: zoom,
		mapTypeId: google.maps.MapTypeId.ROADMAP,
		mapTypeControl: false,
		zoomControl: true,
		zoomControlOptions: {
			style: google.maps.ZoomControlStyle.SMALL
		}
	});
	map.mapTypes.set('map_style', styledMap);
	map.setMapTypeId('map_style');
	dirRenderer.setMap(map);
	infoWindow = new google.maps.InfoWindow({
		maxWidth: 250
	});

	geocoder = new google.maps.Geocoder;
	geocoder.geocode({
		'location': pos
	}, function(results, status) {
		if (status === google.maps.GeocoderStatus.OK) {
			if (results[0] && results[0].formatted_address != "") {
				fromInput.value = results[0].formatted_address;
			}
		}
	});
	service = new google.maps.places.PlacesService(map);
	infoWindow.setPosition(pos);
	infoWindow.setContent('Location found.');
	map.setCenter(pos);
	performSearch();
	if (navigator.geolocation) {
		navigator.geolocation.getCurrentPosition(function(position) {
			pos = {
				lat: position.coords.latitude,
				lng: position.coords.longitude
			};
			curPos = pos;

			infoWindow.setPosition(pos);
			infoWindow.setContent('Location found.');
			map.setCenter(pos);
			performSearch();

			geocoder.geocode({
				'location': pos
			}, function(results, status) {
				if (status === google.maps.GeocoderStatus.OK) {
					if (results[0] && results[0].formatted_address != "") {
						fromInput.value = results[0].formatted_address;
					}
				}
			});
		}, function() {
			handleLocationError(true, infoWindow, map.getCenter());
		});
	} else {
		handleLocationError(false, infoWindow, map.getCenter());
	}



	autocomplete = new google.maps.places.Autocomplete(
		fromInput);
	autocomplete.addListener('place_changed', onPlaceChanged);

	jQuery('.open-list').click(function() {
		if (jQuery('.outlet-list-wrapper').hasClass('outlet-list-wrapper-open')) {
			jQuery('.outlet-list-wrapper').removeClass('outlet-list-wrapper-open');
		} else {
			jQuery('.outlet-list-wrapper').addClass('outlet-list-wrapper-open');
		}
	})
}

function performSearch() {
	sortByDistance(locations, "pos", true);
	dirContainer.innerHTML = "";
	dirRenderer.setMap(null);
	map.setZoom(zoom);
	jQuery('.outlet-list').show();
	jQuery('.map-route').removeClass('map-routeopen');
	markers = [];
	jQuery('#outlet-list').html("");
	jQuery('.outlets-info').html(locations.length + " outlet" + ((locations.length > 1) ? "s" : "") + " found from your current location");
	for (var i = 0, place; place = locations[i]; i++) {
		place['distance'] = round(getDistanceFromLatLon(place.pos), 2);
		addMarker(place);
	}
}

function addMarker(place) {
	var marker = new google.maps.Marker({
		map: map,
		position: place.pos,
		icon: {
			url: baseURL + '/wp-content/uploads/2017/01/mapicon.png',
			anchor: new google.maps.Point(15, 33),
			scaledSize: new google.maps.Size(30, 33)
		}
	});
	markers.push(marker);

	var li = jQuery("<li>").attr("data-distance", place.distance);
	var a = jQuery("<a>");
	var p = jQuery("<p>");
	var h5 = jQuery('<h5>');
	//var location = getLocName(place);
	var location = place.title;
	a.text(place.vicinity.replace(/\|/g, '')).attr("href", "javascript://").attr("id", place.place_id).attr("data-loc", markers.length);
	p.text('Distance: ' + place.distance + ' km');
	h5.text(location);
	li.append(h5).append(a).append(p);
	jQuery('#outlet-list').append(li);

	a.click(function() {
		jQuery('#outlet-list li').removeClass('active');
		if (a.attr('data-cs') && a.attr('data-cs') == 'true') {

		} else {
			a.parent().addClass('active');
			moveToLoc(a.attr('data-loc'), place.pos);
		}
	});

	google.maps.event.addListener(marker, 'click', function() {
		getLocationDetails(place.place_id, marker);
	});

	if (params.id && params.id == place.place_id) {
		jQuery('#outlet-list li a#' + params.id).parent().addClass('active');
		google.maps.event.trigger(markers[markers.length - 1], 'click');
	}

	google.maps.event.addListener(map, 'click', function() {
		jQuery('#outlet-list li').removeClass('active');
		infoWindow.close();
	});

	google.maps.event.addListener(infoWindow, 'closeclick', function() {
		jQuery('#outlet-list li').removeClass('active');
	});

	google.maps.event.addListener(infoWindow, 'domready', function() {
		var iwOuter = jQuery('.gm-style-iw');
		var iwBackground = iwOuter.prev();

		iwBackground.children(':nth-child(2)').css({
			'display': 'none'
		});
		iwBackground.children(':nth-child(4)').css({
			'display': 'none'
		});
		iwOuter.parent().parent().css({
			left: '88px'
		});
		iwBackground.children(':nth-child(1)').attr('style', function(i, s) {
			return s + 'left: 52px !important;';
		});
		iwBackground.children(':nth-child(3)').attr('style', function(i, s) {
			return s + 'left: 52px !important;';
		});
		iwBackground.children(':nth-child(3)').find('div').children().css({
			'box-shadow': 'rgba(100, 100, 100, 0.6) 0px 1px 6px',
			'z-index': '1'
		});
		var iwCloseBtn = iwOuter.next();
		iwCloseBtn.css({
			opacity: '1',
			right: '54px',
			top: '18px',
			width: '20px',
			height: '20px'
		}).attr({
			class: 'gm-style-iw-cls'
		});
		if (jQuery('.iw-content').height() < 140) {
			jQuery('.iw-bottom-gradient').css({
				display: 'none'
			});
		}
		iwCloseBtn.mouseout(function() {
			jQuery(this).css({
				opacity: '1'
			});
		});
	});

	// jQuery("#outlet-list").each(function(){
	// 	jQuery(this).html(jQuery(this).children('li').sort(function(a, b){
	// 		return (jQuery(b).data('distance')) < (jQuery(a).data('distance')) ? 1 : -1;
	// 	}));
	// });
}

function removeMarkers() {
	for (var i = 0; i < markers.length; i++) {
		markers[i].setMap(null);
	}
	markers = [];
}

function getLocationDetails(id, marker) {
	service.getDetails({
		placeId: id
	}, function(place, status) {
		if (status === google.maps.places.PlacesServiceStatus.OK) {
			var pano=false;
			for(i=0; i<locations.length; i++){
				if(locations[i].place_id==place.place_id){
					//var location = getLocName(place);
					if(typeof place.opening_hours == 'undefined'){
						place.name="Dindigul Thalapakatti";
						place.opening_hours={};
						place.opening_hours.weekday_text=["Monday: 11:00 AM – 11:00 PM", "Tuesday: 11:00 AM – 11:00 PM", "Wednesday: 11:00 AM – 11:00 PM", "Thursday: 11:00 AM – 11:00 PM", "Friday: 11:00 AM – 11:00 PM", "Saturday: 11:00 AM – 11:00 PM", "Sunday: 11:00 AM – 11:00 PM"];				
					}
					var location=locations[i].title;
					var content = '<div id="iw-container">' +
						'<div class="iw-pano"><div id="iw-pano"></div></div>' +
						'<div class="iw-title">' + location + ' - <span>' + round(getDistanceFromLatLon(place.geometry.location, true), 2) + ' km</span><br>' +
						'<a class="dir-link" href="javascript://" onclick="getDirections()">Get Directions</a></div>' +
						'<div class="iw-content">' +
						'<ul class="contactInfo"><li class="address">' + place.name + '<br>' + locations[i].vicinity.replace(/\|/g, '<br>') + '</li>' +
						'<li class="phone"><a href="tel:' +  locations[i].phone +  '">' + locations[i].phone + ' / '+ locations[i].spare + '</a></li>' +
						/*'<li class="whatsapp"><i class="fa  fa-whatsapp"></i><a class="whatsapp" href="https://api.whatsapp.com/send?phone=919940066825" target="_blank"><span>WhatsApp</span></a></li>' +*/
						'<li class="time">' + place.opening_hours.weekday_text.join("<br>") + '</li></ul>' +
						'</div>' +
						'</div>';
					pano = locations[i].pano;
				}
				
			}
			infoWindow.setContent(content);
			infoWindow.open(map, marker);
			desPos = place.geometry.location;

			if (params.id != "") {
				params.id = "";
			}

			if(pano){
				var gstService = new google.maps.StreetViewService();

				gstService.getPanorama({
					location: place.geometry.location,
					source: google.maps.StreetViewSource.INDOOR
				}, function(data, status) {
					if (status === google.maps.StreetViewStatus.OK) {
						jQuery('.iw-pano').show();
						jQuery('.gm-style-iw-cls').addClass('gm-style-iw-cls-blw');
						var panorama = new google.maps.StreetViewPanorama(
							document.getElementById('iw-pano'), {
								position: {
									lat: place.geometry.location.lat(),
									lng: place.geometry.location.lng()
								},
								pov: {
									heading: 165,
									pitch: 0
								},
								addressControl: false,
								enableCloseButton: false
							});
						google.maps.event.addListener(panorama, 'resize', function() {
							if (panorama.getVisible()) {

							} else {
								panorama.setOptions({
									addressControl: true,
									linksControl: true
								})
							}
						});
					} else {
						jQuery('.iw-pano').hide();
						jQuery('.gm-style-iw-cls').removeClass('gm-style-iw-cls-blw');
					}
				});
			}else{
				jQuery('.iw-pano').hide();
				jQuery('.gm-style-iw-cls').removeClass('gm-style-iw-cls-blw');
			}
		}
	});
}

function getLocName(place) {
	var address = place.vicinity;
	var addressComp = address.split(",");
	var location = addressComp[addressComp.length - 2];
	if (address.search("DLF") != -1) {
		location = "DLF I.T. Park";
	}
	if (address.search("Near Valliammal College") != -1) {
		location = "Anna Nagar";
	}
	if (address.search("Shanthi Colony") != -1) {
		location = "Shanthi Colony";
	}
	if (address.search("Central Railway Station") != -1) {
		location = "Central";
	}
	if (address.search("Anna Salai") != -1) {
		location = "Mount Road";
	}
	if (address.search("KK Nagar") != -1 && address.search("Madurai") != -1) {
		location = "Madurai";
	}
	if (address.search("George Town") != -1) {
		location = "Parrys";
	}
	if (address.search("Vettuvankeni") != -1) {
		location = "ECR";
	}
	if (address.search("Thoraipakkam") != -1) {
		location = "OMR";
	}
	if (address.search("selaiyur") != -1) {
		location = "Selaiyur";
	}
	if (address.search("Kanchipuram") != -1) {
		location = "Kanchipuram";
	}
	if (address.search("Karur") != -1) {
		location = "Karur";
	}
	if (address.search("Batlagundu") != -1) {
		location = "Bathlagundu";
	}
	if (address.search("Begambur") != -1) {
		location = "Dindigul R.S. Road";
	}
	if (address.search("Ottanchathiram") != -1) {
		location = "Ottanchathiram";
	}
	if (address.search("Dubai") != -1) {
		location = "Dubai";
	}
	if (address.search("Paris") != -1) {
		location = "Paris";
	}
	if (address.search("Brickfields - 50470") != -1) {
		location = "Kuala Lumpur, Malaysia";
	}
	return location;
}

function moveToLoc(loc, mPos) {
	console.log(loc)
	var location, darwin, content;
	if (loc > 0) {
		if (map.getZoom() < 20) {
			map.setZoom(14);
		}
		map.panTo(new google.maps.LatLng(mPos.lat,mPos.lng));
		google.maps.event.trigger(markers[parseInt(loc) - 1], 'click');
	} else {

	}
}

function getSelectedTravelMode() {
	var value = travelModeInput.options[travelModeInput.selectedIndex].value;
	if (value == 'driving') {
		value = google.maps.DirectionsTravelMode.DRIVING;
	} else if (value == 'bicycling') {
		value = google.maps.DirectionsTravelMode.BICYCLING;
	} else if (value == 'traveling') {
		value = google.maps.DirectionsTravelMode.TRANSIT;
	} else if (value == 'walking') {
		value = google.maps.DirectionsTravelMode.WALKING;
	} else {
		alert('Unsupported travel mode.');
	}
	return value;
}

function getSelectedUnitSystem() {
	return unitInput.options[unitInput.selectedIndex].value == 'metric' ? google.maps.DirectionsUnitSystem.METRIC : google.maps.DirectionsUnitSystem.IMPERIAL;
}

function showDirections(dirResult, dirStatus) {
	var leg, route;
	if (dirStatus != google.maps.DirectionsStatus.OK) {
		alert('Sorry! This service currently not available from this location.');
		return;
	}

	dirRenderer.setMap(map);
	dirRenderer.setPanel(dirContainer);
	dirRenderer.setDirections(dirResult);
	route = dirResult.routes[0];

	google.maps.event.addListener(dirRenderer, 'directions_changed', function() {
		if (jQuery('#travel-mode-input').val() == 'traveling') {

		}
	});
}

function getDirections() {
	var fromStr, toStr, dirRequest;
	removeMarkers();

	if (jQuery('#dir-container').html() == "") {
		jQuery('.outlet-list').hide();
		jQuery('.map-route').addClass('map-routeopen');
		jQuery('.outlet-list-wrapper').addClass('outlet-list-wrapper-open');
	} else {
		dirContainer.innerHTML = "";
	}

	fromStr = (fromInput.value != "") ? fromInput.value : pos;
	toInput.value = desPos.lat() + ', ' + desPos.lng();
	toStr = toInput.value;

	if (fromInput.value == "") {
		fromInput.value = "Chennai Central, Tamil Nadu, IN";
	}

	dirRequest = {
		origin: fromStr,
		destination: toStr,
		travelMode: getSelectedTravelMode(),
		unitSystem: getSelectedUnitSystem(),
		provideRouteAlternatives: true
	};
	dirService.route(dirRequest, showDirections);

	jQuery('.outlet-list-wrapper').addClass('outlet-list-wrapper-open');
}

function onPlaceChanged() {
	var place = autocomplete.getPlace();
	pos = {
		lat: place.geometry.location.lat(),
		lng: place.geometry.location.lng()
	};
	if (place.geometry) {
		if (jQuery('.map-route').hasClass('map-routeopen')) {
			map.panTo(place.geometry.location);
			map.setZoom(15);
			getDirections();
		} else {
			jQuery('#outlet-list,.outlets-info').html("");
			removeMarkers();
			map.setCenter(pos);
			performSearch();
		}
	} else {
		fromInput.placeholder = 'Enter your location';
	}
}

function getDistanceFromLatLon(location,f) {
	var R = 6371;
	var dLat = (f)?deg2rad(location.lat() - pos.lat):deg2rad(location.lat - pos.lat);
	var dLon = (f)?deg2rad(location.lng() - pos.lng):deg2rad(location.lng - pos.lng);
	var a =
		Math.sin(dLat / 2) * Math.sin(dLat / 2) +
		Math.cos(deg2rad(pos.lat)) * Math.cos((f)?deg2rad(location.lat()):deg2rad(location.lat)) *
		Math.sin(dLon / 2) * Math.sin(dLon / 2);
	var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
	var d = R * c;
	return d;
}

function deg2rad(deg) {
	return deg * (Math.PI / 180);
}

function round(value, decimals) {
	return Number(Math.round(value + 'e' + decimals) + 'e-' + decimals);
}

function sortByDistance(obj, prop, asc) {
	obj = obj.sort(function(a, b) {
		if (asc) {
			return (getDistanceFromLatLon(a[prop]) > getDistanceFromLatLon(b[prop])) ? 1 : ((getDistanceFromLatLon(a[prop]) < getDistanceFromLatLon(b[prop])) ? -1 : 0);
		} else {
			return (getDistanceFromLatLon(b[prop]) > getDistanceFromLatLon(a[prop])) ? 1 : ((getDistanceFromLatLon(b[prop]) < getDistanceFromLatLon(a[prop])) ? -1 : 0);
		}
	});
}

function handleLocationError(browserHasGeolocation, infoWindow, pos) {
	infoWindow.setPosition(pos);
	infoWindow.setContent(browserHasGeolocation ?
		'Error: The Geolocation service failed.' :
		'Error: Your browser doesn\'t support geolocation.');
}

if(jQuery('#map-canvas').length!=-1) {
	google.maps.event.addDomListener(window, 'load', initMap);

	jQuery('.map-canvas-wrapper').on( 'mousewheel DOMMouseScroll', function (e) { 
		var e0 = e.originalEvent;
		var delta = e0.wheelDelta || -e0.detail;
		this.scrollTop += ( delta < 0 ? 1 : -1 ) * 30;
		e.preventDefault();  
	});

	jQuery('#outlet-list').on( 'mousewheel DOMMouseScroll', function (e) { 
		var e0 = e.originalEvent;
		var delta = e0.wheelDelta || -e0.detail;
		this.scrollTop += ( delta < 0 ? 1 : -1 ) * 30;
		e.preventDefault();  
	});
}