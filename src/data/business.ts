export const business={name:'Sri Venkateshwara Borewells',phone:'+91 9916373437',tel:'tel:+919916373437',address:'KVR Building, Samethanahalli, Bangalore – 560067, Karnataka, India',maps:'https://www.google.com/maps/search/?api=1&query=XQMP%2B2R5%20Samethanahalli%20Karnataka'};
export const whatsapp=(message='Hello Sri Venkateshwara Borewells, I would like to enquire about your services.')=>'https://wa.me/919916373437?text='+encodeURIComponent(message);
export const services=[
['borewell-drilling','Borewell Drilling','Reliable drilling for homes, businesses and agricultural sites.','site-drilling'],
['robotic-borewell-drilling','Robotic Borewell Drilling','Precision drilling solutions for restricted access and demanding sites.','night-drilling'],
['borewell-drilling-cost','Borewell Cost Estimate','A clear estimate based on your location, depth and site conditions.','water-strike'],
['borewell-pipe-installation','Pipe & Casing Installation','PVC and MS casing support to protect and develop your borewell.','site-drilling'],
['borewell-point-checking','Groundwater Point Checking','Site assessment and guidance before your drilling work begins.','water-strike'],
['geologist-survey','Geologist Survey','Understand local formations with professional groundwater survey guidance.','site-drilling'],
['borewell-motor-removal','Borewell Motor Removal','Speak with our team about motor removal and site access requirements.','night-drilling'],
['borewell-drilling-permission','Drilling Permission Guidance','Guidance on contractor requirements and applicable drilling permissions.','site-drilling'],
['deep-borewell-drilling','Deep Borewell Drilling','Discuss 1,000–1,500 ft drilling requirements, subject to site assessment.','water-strike']
].map(([slug,title,description])=>({slug,title,description,image:slug}));
export const works=[['Water, borewell & tube well drilling','Residential, commercial and agricultural water well requirements.'],['Short-length & robotic drilling','Discuss compact site access and short-length drilling works.'],['DTH & hydraulic rig services','Drilling methods selected for your soil and rock conditions.'],['Deep drilling enquiries','Site assessment for 1,000 ft and deeper borewell requirements.'],['Per-foot cost guidance','Understand depth, casing and rig charges before starting.'],['Complete drilling process','Point guidance, drilling, casing and flushing support.']];