const TEAM_META = {"team": "Post Sale - Inbound", "month": "December 2026", "params": ["ss", "etq", "prob", "sol", "fu", "tag"]};
const AGENTS = {
 "raghuvanshr": {
  "name": "Raghuvansh_R",
  "initials": "RR",
  "color": "#c2410c",
  "cq": 93,
  "audits": 25,
  "ncf": 0,
  "totalErrors": 15,
  "params": {
   "ss": 9,
   "etq": 2,
   "prob": 0,
   "sol": 1,
   "fu": 0,
   "tag": 3
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Flagged in 9 of 25 audits: missed empathy (3), tone not inviting (2), grammar or addressing errors (1). Apologise when an order or refund is delayed, and keep the tone soft even when a transferred call is confusing."
   },
   {
    "cat": "tag",
    "label": "Tagging",
    "text": "Flagged in 3 of 25 audits: tagging missed or wrap timeout (2), incorrect disposition (1). Tag every call before the wrap time ends, and use the refund disposition, not 15 days MB, for refund queries."
   },
   {
    "cat": "etq",
    "label": "Etiquette",
    "text": "Flagged in 2 of 25 audits: long hold or delayed reply (2). Keep holds under 45 seconds and chat replies prompt, and update the customer if you need longer."
   }
  ],
  "cases": [
   {
    "query": "Refund Status / Delay",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx was looking for refund and JC checked and informed that already exchange Order has bene used so the refund cant been doen and post QC the amount will be credited to profile and Cx was not happy with the samd and if in case the Cx needs the amount to be credited to the Cx profile on the same day which cant been done since the order isn in trasit. Cx has used exchamge amount in the Order and teh refund wont be processed . Hold on chat needs to be worked on ."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx needs the Order delivery status , probing on call done . Basic apology needed on call foir the delay in delivery . TAT for the delivery informed to Cx."
   },
   {
    "query": "Order Cancellation",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Due to delay in delivery Cx wish to have the Order cancelled . Cx wants to have the Order cancelled and JC tried for the Retention . RTO Marked and process informed . TAT for refund . Basic apology needed on call ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 80,
    "ncf": false,
    "date": "Call",
    "comment": "Cx said that the product is to delicate and 9 KT since she wish to return the product . Need more Retention effort on call and Hard copy Certificate will be given for Solitaire but based on diamonds. BOD. Need apology on call ."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Order delivery issue . Cx has postponded the Order delivery due to unavailability of the Cx . JC checked and informed the details . JC checked informed the details ."
   },
   {
    "query": "Repair Status / Logistics",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Repair Status , Cx said that the Store has informed the TAT for repair will be 3-4 working days and JC informed the TAT and status of the repair . Over all the call handeling was good ."
   },
   {
    "query": "Shaya Product Quality Issue",
    "score": 81,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has placed SHAYA product and the same has been delivered but the broken is broken . Long Hold and call was disconnected and later JC called the Cx back . FVE informed but Cx was looking for the refund and raised , TAT informed . Delivery details also infomed for an other Order . Apology Missed . Tagging needs to be done in SHAYA QUALITY ISSUE OR PRODUCT QUALITY ISSUE not in 15 Day MB ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx wish to return the product since she dont like the clarity of the Diamonds. Cx not received any calls for the pick up . Retention needs to be tried even more better."
   },
   {
    "query": "Refund Status / Delay",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx said that his Order has been picked up and refund is not yet processed . JC checked and informed the update to the Cx . Tagging needs to be done in refund / Others ad not in 15 days MB ."
   },
   {
    "query": "Order Tracking / Status",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Order Status and its getting delayed since Cx is worried and needs the update on the Order delivery . SR raised and its confoirmed hat the Order ha sbeen delivered to the store . Need more empathy on call since its an Gift and the Order was delayed and Cx needs the delivery of the Order to be done asap ."
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good work"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good work"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good work"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good work"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good work"
   },
   {
    "query": "Delivery related",
    "score": 100,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "EDD revised"
   },
   {
    "query": "15-Day Exchange",
    "score": 100,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "cx missed delivery wanted to connect to logestic for delivery"
   },
   {
    "query": "15-Day Exchange",
    "score": 100,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "store pick up"
   },
   {
    "query": "15-Day Exchange",
    "score": 100,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "delayed delivery wanted update on this"
   },
   {
    "query": "General Policy Query",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "failed to dispose the lead"
   },
   {
    "query": "Random Audit",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "there was no use in souting at the store team cx called by himself it was not store team"
   },
   {
    "query": "Failed delivery",
    "score": 81,
    "ncf": false,
    "date": "Call",
    "comment": "Failed to properly dispose of the interaction; pronunciation and grammar/phrasing need improvement"
   },
   {
    "query": "Order Cancellation",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Customer wanted to cancel due to delayed delivery; JC assisted with RTO and MB. AOI:- Explain the complete RTO process clearly when setting it up to reduce repeat callbacks."
   },
   {
    "query": "Order Cancellation",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Order could not be delivered due to an incorrect pincode, and JC advised reordering. Avoid making the customer repeat information—improve active listening."
   },
   {
    "query": "Order Cancellation",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Customer wanted to cancel and reorder using a birthday coupon. JC arranged a store callback to assist, needs to be crisp & clear while communicating."
   }
  ],
  "paramCaseMap": {
   "ss": [
    2,
    3,
    6,
    9,
    20,
    21,
    22,
    23,
    24
   ],
   "etq": [
    0,
    6
   ],
   "prob": [],
   "sol": [
    3
   ],
   "fu": [],
   "tag": [
    8,
    19,
    21
   ]
  }
 },
 "mazian": {
  "name": "Mazia_N",
  "initials": "MN",
  "color": "#0891b2",
  "cq": 92,
  "audits": 25,
  "ncf": 0,
  "totalErrors": 13,
  "params": {
   "ss": 5,
   "etq": 0,
   "prob": 3,
   "sol": 4,
   "fu": 1,
   "tag": 0
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Flagged in 5 of 25 audits: missed empathy (3). Acknowledge the inconvenience and apologise in your first line, before giving the status or process."
   },
   {
    "cat": "sol",
    "label": "Solution & Rec.",
    "text": "Flagged in 4 of 25 audits: missed retention (2), ownership missing on resolution (1), incomplete information (1). Try harder on retention for returns, and tell the customer upfront when an exchanged order cannot be exchanged again."
   },
   {
    "cat": "prob",
    "label": "Probing",
    "text": "Flagged in 3 of 25 audits: lack of probing (3). Listen closely on reverse pickup calls so the customer does not have to repeat the issue."
   }
  ],
  "cases": [
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "15 Days MB call . Cx needs refund only . JC tried for the Retention but Cx needs only . Cx said that product is having the issue with the size and its too delicate . TAT informed for the refund ."
   },
   {
    "query": "Repair Status / Logistics",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx needs the repair update and JC informed that she has arranged an call back from the store team and Cx was irate on the delay in delivery and not receiving any update . Cx wants the delivery to different location . Need to seek apology for the mess happened."
   },
   {
    "query": "Order Cancellation",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Order delivery status and due to dela in delivery Cx wants the same to be cancelled . RTO Raised . Amount will be added to Cx profile . Need apologydue to delay in delivery the Cx wish to have the Order cancelled ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 63,
    "ncf": false,
    "date": "Call",
    "comment": "Return pick up is not done and CX is irate on the same . Cx was calling repeately since the pick is nt done and she is not getting any calls for the pick up . Cx was extreme irate . Store visit was to be checked with the Cx but missed ."
   },
   {
    "query": "Refund Status / Delay",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Refund related issue and Cx is kept on call for the same anmd Order is yet to complete QC and JC informed the TAT . Need a little more apology on call ."
   },
   {
    "query": "Order Cancellation",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Due to delay in Order delivery Cx wants to have the Order cancelled and proceed with refund and JC trie dto convience the Cx but Cx was not fine and needs cancellation only . Refund raised and TAT informed ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx said that the Order is not picked up and the same is happening for an longer time . JC checked the details . Request was cancelled and JC raised for the new one and informe dthe process and TAT ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 80,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has called us to know the update on the refund delay and as per the tracking and the ticket update the Order has been delivered to MUMBAI FC and confirmation given on 01st Dec abd JC has raised the New pick up also . JC informed that she has raised the New pick up KF and tried reaching the Cx but no response and SMS dropped but needs to update the status of the pick up and refund."
   },
   {
    "query": "15-Day Exchange",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx needs to have the pcik up of the Order to be done . JC tried for Retention and pick up details informed . Over all the call was fine ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx received an Broken product and Cx was looking for refund . JC needs to Retention more and return raised and KF raissed for 15 days MB . Pick up TAT informed . JC was facing issue in raiisng the pick up and informed that she will raise the pick up asap ."
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good"
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "cx order was not delivered Still the cx received text for the product to be picked up"
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "cx order was not delivered Still the cx received text for the product to be picked up"
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Refund was delayed cx wanted assistance abt the same"
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Reverse pick up policy was explined to Cx"
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Order was not processed due to payment failure"
   },
   {
    "query": "Order Tracking / Status",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Since the customer wanted to exchange a store order and purchase online, the JC should have clearly informed the customer that the new order cannot be exchanged again. AOI: Proactive policy communication regarding no second exchange on store-to-online exchanges."
   },
   {
    "query": "Order Tracking / Status",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Customer's order was delayed and sent back to the factory, with a delay in reverse pickup confirmation causing a refund delay; the JC took the initiative to get the refund completed the very same day. Overall a good call, though the JC needs to stay more active and avoid making the customer repeat information already shared."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Customer called for assistance because an app technical issue affected the ID proof upload and kept the order from clearing. The agent collected the ID proof via WhatsApp and ensured the order was processed"
   },
   {
    "query": "Reverse pick up / delay",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Customer wanted an exchange due to a longer profile timeline and requested the refund to the source account. Offering assurance to look into it and get the amount added to credit soon could have aided retention, alongside addressing probing gaps when cx is looking to buy & how long is the offer ....."
   },
   {
    "query": "Reverse pick up / delay",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Customer reported that reverse pickup wasn't completed after repeating the issue to other agents; the JC showed a lack of understanding that made the customer repeat themselves, lacked probing for the refund reason, and gave an ineffective exchange pitch. AOI: Effective probing for the refund reason, stronger exchange pitch, and better comprehension to avoid repeat questions."
   }
  ],
  "paramCaseMap": {
   "ss": [
    1,
    2,
    4,
    7,
    21
   ],
   "etq": [],
   "prob": [
    3,
    23,
    24
   ],
   "sol": [
    3,
    9,
    20,
    24
   ],
   "fu": [
    7
   ],
   "tag": []
  }
 },
 "ayeshat": {
  "name": "Ayesha_T",
  "initials": "AT",
  "color": "#db2777",
  "cq": 91,
  "audits": 25,
  "ncf": 0,
  "totalErrors": 15,
  "params": {
   "ss": 7,
   "etq": 0,
   "prob": 1,
   "sol": 6,
   "fu": 0,
   "tag": 1
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Flagged in 7 of 25 audits: missed empathy (3), missing positive or ownership phrases (1), tone not inviting (1). Show more empathy when an order was cancelled because of our delay, and repeat the request back to confirm you understood it."
   },
   {
    "cat": "sol",
    "label": "Solution & Rec.",
    "text": "Flagged in 6 of 25 audits: incomplete information (3), missed retention (2), ownership missing on resolution (1). Share the refund timeline every time, and make a stronger retention pitch with current offers before processing a return."
   },
   {
    "cat": "prob",
    "label": "Probing",
    "text": "Flagged in 1 of 25 audits: lack of probing (1). Ask the right questions at the start so you understand the full issue before giving a solution."
   }
  ],
  "cases": [
   {
    "query": "Shaya Order Status / Tracking",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx needs the delivery of the Order on or before 7 Pm and the CP agreed later he spoked rude and delivery date was postponded to 22nd Dec. Cx was extremely irate and needs the delivery on the same day. Order was delivered on the same days and its was an SHAYA PRODUCT . JC tried reaching the CX but no response , SMS missed to share."
   },
   {
    "query": "Order Cancellation",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Due to delay in delivery Cx wish to have the Order cancelled and CP was rude with the Cx . Cx has placed an Order and gifted the Order since the product was an Gift . Need more apology and empathy on call for the mess happened ."
   },
   {
    "query": "Order Cancellation",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has cancelled the Order due to delay in delivery and Cx is looking for placing an New Order . Need empathy on call for the Cancellation and later Cx placed an New Order ."
   },
   {
    "query": "Order Cancellation",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx wish to have the Order cancelled and proceed with the refun to Profile Balance and will make the purchase from Store . Jc cancelled nd added the amount to the profile ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx wish to return the product and wants to know on the pick up part. Cx sid that the product is not looking good and not willing to have the same exchanged. Retention tried ."
   },
   {
    "query": "Order Cancellation",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has placed an Order but due to wrong size the Order needs to be cancelled and Cx has placed an New order too with the correct size . She needs the refun dto source and its CC TAT will be 10 -12 working days and the same will be viewable by the Cx her next bill cycle. JC was supose to inform all the details ."
   },
   {
    "query": "Shaya Order Status / Tracking",
    "score": 100,
    "ncf": false,
    "date": "",
    "comment": "Order delivery issue and Cx needs the update on the same . JC informed the Order will be delayed in delivery and later uodated in the SR ticket that the Order will be delivered soon ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Order has been picked up and the same is not updated in the app . Cx needs to know regarding the refund update . JC checked and informed the EDD for the refund and updated status of the pick up also."
   },
   {
    "query": "15-Day Exchange",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Cx needs to have the pick up of the product and the pick u8p has been cancelled by the Cx and Cx claimed that the product over coating is peeled off and JC checked for the images for the same over the WA ad Cx shared the same and JC has raised another 15 days exchange . No empathy on call . POst the amount is getting added to the CX Profile JC was suppose to inform the process . BOD ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 63,
    "ncf": false,
    "date": "Call",
    "comment": "Cancellation Call # MFE84864 Order needs to be marked as RTO and Cx needs refund so that he will be placing an New Order . Cx was looking for refund and KF raised informed Cx no Retention found and its an RTO Marked Order . TAT needs to geiven more clear and its takes 7-10 workong atleast for refund . Need more retention efforts on call and no apology for Cancellation ."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "good work"
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "good work"
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "good work"
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "good work"
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good call"
   },
   {
    "query": "Order Tracking / Status",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Need to improve retention pitch need to be more polished while trying to retain cx. pitch offers."
   },
   {
    "query": "Order Tracking / Status",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Listening and understanding skills. The customer requested a cancellation and did not receive assistance for it, as the agent missed the intent on the first attempt. Confirm the customer's core request early, paraphrase to verify understanding, and provide clear next steps."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "cx wanted to change the adress as he have selected wrong adress by mistake."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx requested to cancel cancellation request which JC JC assisted her with"
   },
   {
    "query": "Payment Reversal / General Refund",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Avoid Grammatical mistakes."
   },
   {
    "query": "Repair Status / Logistics",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Failed to check on the tickets"
   },
   {
    "query": "Repair Status / Logistics",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "repair status call JC assisted the cx with the required details."
   },
   {
    "query": "Digi Gold",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "No comment added by the auditor."
   },
   {
    "query": "Return Initiation / Request",
    "score": 88,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "Customer wanted to cancel, reorder, and mark RTO; the JC explained the process, but it wasn't crisp and clear and showed a gap in listening/understanding skills. AOI: Listening/understanding skills and crisp, clear communication."
   },
   {
    "query": "Return Initiation / Request",
    "score": 70,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "Customer wanted to return an order to buy from the store after her online order auto-cancelled due to a tech issue. The JC helped place a new order (which was delivered), attempted a callback, and assisted with the refund—noting the JC couldn't raise it since the customer had already initiated it and only needed to approve it. AOI: Check for reverse pick up & approve hrere cx was worried as her pick was not approved."
   }
  ],
  "paramCaseMap": {
   "ss": [
    1,
    2,
    8,
    9,
    16,
    23,
    24
   ],
   "etq": [],
   "prob": [
    9
   ],
   "sol": [
    5,
    8,
    9,
    15,
    20,
    24
   ],
   "fu": [],
   "tag": [
    22
   ]
  }
 },
 "thejab": {
  "name": "Theja_B",
  "initials": "TB",
  "color": "#0d9488",
  "cq": 90,
  "audits": 25,
  "ncf": 0,
  "totalErrors": 15,
  "params": {
   "ss": 11,
   "etq": 0,
   "prob": 0,
   "sol": 2,
   "fu": 0,
   "tag": 2
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Flagged in 11 of 25 audits: tone not inviting (8), missed empathy (3), dead air (1). Tone is your one big gap. Let the customer finish, keep some energy in your voice, and avoid sounding sarcastic or flat."
   },
   {
    "cat": "sol",
    "label": "Solution & Rec.",
    "text": "Flagged in 2 of 25 audits: ownership missing on resolution (1), missed retention (1). Raise the ticket or request yourself, and stay on it until the customer has a clear answer."
   },
   {
    "cat": "tag",
    "label": "Tagging",
    "text": "Flagged in 2 of 25 audits: tagging missed or wrap timeout (2). Tag every call before the wrap time ends."
   }
  ],
  "cases": [
   {
    "query": "Lifetime Buyback (LTB)",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx wish to have the product returned back since Cx didnt liked the product and its an exchange Order already . JC informed on LTE & LTB process since its an exchange Order already . Approx value informed . Language switching needs to be avoided. Tagging Missed ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx needs the Pick up to be done at the earlist and wish to have the product dropped in the store but the same cant been done since Online pick up kF has been raised and the same needs to be cancelled and JC informed the details and Cx agreed to wait for the pick up. Over all the call was fine and need an little more empathy on call ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Cx was not able to place the New Order using the Profile Balance , Cx wants to have an another product to be returned and post that planning for the New Purchase but the Order is purchased in the month of August and the same cant been returned and JC informed the same . Tagging Missed ."
   },
   {
    "query": "Refund Status / Delay",
    "score": 63,
    "ncf": false,
    "date": "Call",
    "comment": "Cx was looking for refund and JC checked and informed that already exchange Order has bene used so the refund cant been doen and post QC the amount will be credited to profile and Cx was not happy with the samd and if in case the Cx needs the amount to be credited to the Cx profile on the same day which cant been done since the order isn in trasit. JC tone and modulation needs to be worked on ."
   },
   {
    "query": "Order Tracking / Status",
    "score": 71,
    "ncf": false,
    "date": "Call",
    "comment": "Cx is irate and needs the call to be transfered to SENIOR . JC informed the details of the Order delivery to the Cx and Order was delivered on the same day. Cx was absuive on cal since the call was disconnected ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Pick up is getting delayed and Cx needs to know the status of the same . SV informed and Cx was not fine withe same it seems and TAT informed for refund also . Tone needs to be more improved. Reason needs to be checked for return and no Retention effort on call . Need apology on call for the mess."
   },
   {
    "query": "Shaya Product Quality Issue",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Order has bene placed and one was failed and other was on process Cx needs to status of the same . JC chcked and infomed the Order status ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx said that product is not looking goo with her and wish to return the product and JC tried for Retention but Cx needs refund only . Return KF raised and TAT informed . Refund TAT needs to be informed ."
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has returned the product and due to size issue the product Cx was looking for another size but the price is a little high and Cx needs refund to source and jC tried for Retetntion. Refund not yet raised. Serice Team was suppose to convert the 15 days exchange to MB but instead did the wrong conversuon . Later SR raised and refund raised ."
   },
   {
    "query": "General Policy Query",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "SHAYA order placed an Cx needs to make the corrections in the Order message updated . JC shared the WA ad asked the Cx to share the message and the same was upated ."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "good"
   },
   {
    "query": "Order Tracking / Status",
    "score": 83,
    "ncf": false,
    "date": "Call",
    "comment": "Good call, please try to use better phrases while communicating and be happy a bit. The call sounded like JC needed a break."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good call"
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good call"
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good call"
   },
   {
    "query": "Delivery related",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "repair charges"
   },
   {
    "query": "Delivery related",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "store pick up"
   },
   {
    "query": "Delivery related",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "store pick up"
   },
   {
    "query": "Refund Status / Delay",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Lack of probing do not be very solution orianted hear out the cx, sounded monotonus on the call."
   },
   {
    "query": "Refund Status / Delay",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "provide clear information to cx do not disconnect the call in the end give clear & polished info to cx."
   },
   {
    "query": "Delivery related",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Let the customer finish speaking without interrupting or overlapping, avoid sarcasm, and keep your tone inviting for queries."
   },
   {
    "query": "Refund Status / Delay",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Sounded low-energy and flat on the call with a lack of enthusiasm; keep your tone and manner more inviting for queries."
   },
   {
    "query": "Delivery related",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Customer's order was delayed and showed \"out for delivery\" for a long time without being delivered, leaving the customer irate; the JC handled it well"
   },
   {
    "query": "Delivery related",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Customer's order was not delivered, leaving the customer highly irate while sharing an alternate number, fake update was shared by blue dart"
   },
   {
    "query": "Delivery related",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Order faced a logistics delay; the JC suggested alternative delivery options, convinced the customer regarding the delay, and arranged delivery within 2 days"
   }
  ],
  "paramCaseMap": {
   "ss": [
    1,
    2,
    3,
    4,
    5,
    11,
    15,
    18,
    19,
    20,
    21
   ],
   "etq": [],
   "prob": [],
   "sol": [
    3,
    7
   ],
   "fu": [],
   "tag": [
    0,
    2
   ]
  }
 },
 "shoaibs": {
  "name": "Shoaib_S",
  "initials": "SS",
  "color": "#4f46e5",
  "cq": 90,
  "audits": 20,
  "ncf": 0,
  "totalErrors": 16,
  "params": {
   "ss": 7,
   "etq": 2,
   "prob": 1,
   "sol": 3,
   "fu": 0,
   "tag": 3
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Flagged in 7 of 20 audits: missed empathy (4), monotonous delivery (2), tone not inviting (1). A very strong recovery month. Next step: apologise for delivery delays early in the call and keep your explanation crisp."
   },
   {
    "cat": "sol",
    "label": "Solution & Rec.",
    "text": "Flagged in 3 of 20 audits: missed retention (2), ownership missing on resolution (1). Find out why the customer is cancelling or returning, then pitch an exchange or a suitable offer before processing it."
   },
   {
    "cat": "tag",
    "label": "Tagging",
    "text": "Flagged in 3 of 20 audits: tagging missed or wrap timeout (3). Tag every call before the wrap time ends."
   }
  ],
  "cases": [
   {
    "query": "Order Tracking / Status",
    "score": 81,
    "ncf": false,
    "date": "Call",
    "comment": "Delay in delivery of the Order . Cx said that he will be viisting the FC for the Order delivery but the JC was suppose to denie the same the same cant been done . Hold needs to be worked on . Need apology on call . Ordrer was delivered on the ame day ."
   },
   {
    "query": "Order Cancellation",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx wants to know the Order status and the same is already delayed in delivery. JC infomed the details and Cx shared the updated PINCODE and the same was updated . Need apology for the delay happened in redispatch and delivery.."
   },
   {
    "query": "Refund Status / Delay",
    "score": 81,
    "ncf": false,
    "date": "Call",
    "comment": "Cx said that 4 Products has been picked up and the refund is nt received , Cx needs the refund update and jC checked and raised the KF and informed the upfate with the CX . Hold on call to be worked on and TAT needs to be informed o be credited to Cx profile since POP has been used in the Order ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has raised an return and the same is not happening and Cx visited the store but the same is getting delayed . New Pick up KF ha sbeen raiised and informed Cx . Need to check tne reason for the return and no Retention effort on call ."
   },
   {
    "query": "Order Tracking / Status",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Order is getting delivered to Cx office no and its an Cx Office address and the Courier Partner is not getting delivered and Cx has received the SMS for the same but finally the Order was delivered on the same day . Cx was looking for Cancellation and JC informed the RTO Process but the JC was suppose to check for the delivery status and assist the Cx . No apology or empathy on call . Cx needs Sernior call back and call was transfered to Mr. Asrar."
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "good"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "No comment added by the auditor."
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good call, but avoid interrupting. BOD since the call was very good"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good call"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good call"
   },
   {
    "query": "Delivery related",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "failed to dispose the lead"
   },
   {
    "query": "Delivery related",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Exchange policy shared."
   },
   {
    "query": "Delivery related",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Exchange"
   },
   {
    "query": "Refund Status / Delay",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Be crisp & clear"
   },
   {
    "query": "Refund Status / Delay",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Aim for more polished, clear communication when sharing details, and avoid overlooking customer clarity."
   },
   {
    "query": "Refund Status / Delay",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Aim for more polished, clear communication when sharing details, and avoid overlooking customer clarity."
   },
   {
    "query": "Credit Balance",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "cx wanted to know abt the credit bal JC assisted the cx with the details."
   },
   {
    "query": "General Policy Query",
    "score": 81,
    "ncf": false,
    "date": "Call",
    "comment": "failed to dispose & need to improve retention pitch"
   },
   {
    "query": "General Policy Query",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "new refund request was not raised"
   },
   {
    "query": "General Policy Query",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "all info shared"
   }
  ],
  "paramCaseMap": {
   "ss": [
    0,
    1,
    2,
    4,
    13,
    14,
    15
   ],
   "etq": [
    0,
    2
   ],
   "prob": [
    3
   ],
   "sol": [
    3,
    17,
    18
   ],
   "fu": [],
   "tag": [
    10,
    14,
    17
   ]
  }
 },
 "preetys": {
  "name": "Preety_S",
  "initials": "PS",
  "color": "#65a30d",
  "cq": 89,
  "audits": 25,
  "ncf": 0,
  "totalErrors": 19,
  "params": {
   "ss": 7,
   "etq": 1,
   "prob": 3,
   "sol": 6,
   "fu": 0,
   "tag": 2
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Flagged in 7 of 25 audits: missed empathy (5), monotonous delivery (2). Apologise first on returns and delayed refunds, and avoid a flat tone."
   },
   {
    "cat": "sol",
    "label": "Solution & Rec.",
    "text": "Flagged in 6 of 25 audits: ownership missing on resolution (4), incomplete information (2). Log the ticket and complete the callback you promised, as both were missed on refund and Shaya order cases."
   },
   {
    "cat": "prob",
    "label": "Probing",
    "text": "Flagged in 3 of 25 audits: lack of probing (2), OneView not checked (1). Ask the right questions at the start so you understand the full issue before giving a solution."
   }
  ],
  "cases": [
   {
    "query": "Order Tracking / Status",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has placed an Order and the same was cancelled due to QC issue (SHAYA) and Cx was looking for the same SKU nd JC informed that teh same SKU is not available right ow and if the Cx is okay with she ca go a head and place the Order and call was transfered to Pre same . Need apology on call since the CX was looking for an product and the sane is facing issue and cant be delivered . Later on Adeeb has spoken with the Cx and New Order has been placed . Checked on the same and the SKU was not available in the WS, BOD."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx is not able to raise the return for 15 days MB , Due to size issue and Retention tried but Cx reufnd only. TAT informed ."
   },
   {
    "query": "Order Cancellation",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has placed an Order and now the same SKU price is getting lower and due to price drop Cx wants to have the same cancelled and place an New Order . Order has been dispatched and needs to be RTO JC informed the details with the Cx and TAT informed ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx wish to have the Order returned and JC checked the details . JC checked for the return reason and Cx didnt liked with the product . Retention picked up but Cx needs refund . Need apology on call ."
   },
   {
    "query": "Digi Gold Sell-back (Withdrawal)",
    "score": 63,
    "ncf": false,
    "date": "Call",
    "comment": "Cx said that from his Bnak Account Rs. 500 / - is getting debited and its for E GOLD . Checked for the source of the Payment . Need basic apology on call since Cx was not aware of the same . Need to share info like the Cx might be activated the auto pay in YONO App that why the Payment is getting deboted . Tagging to be done in Void Spam."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx wants to know the Order status . # X-UC8949D8 . Fake update by the Courier person . Cx is irrate and needs the Order delivery asap . Cx needs the AWB for the same and JC checked nd informed the details and later the call was disconnected JC called the Cx but no response. SR raised and finally the Order was delivered on 08th Dec."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx said that she has raised an return but the same product has been delivered and wish to retur the same and she has placed an New order where as she needs the Order delivery to be done . Over all the JC handeled the call well ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 63,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "Cx said that the pick up for the Order has been done already and the refund has not received yet . JC was suppose ti check the details correctly because the refund was not processed since the KF was closed and later Cx called us and Mr. Sadiq raised the request and refund on process . Lack of probing on One View , lack of ownership and need apology on call ."
   },
   {
    "query": "Order Tracking / Status",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has raised an issue bec the Delivery of the Order for GC and SC and JC checked and informed the update on the Order delivery . JC was suppose to mention in the ticket and need to check with teh Cx on Premises restrictions if any since teh same was updated in the last SR . B0D ."
   },
   {
    "query": "Refund Status / Delay",
    "score": 71,
    "ncf": false,
    "date": "Call",
    "comment": "Cx needs to know the Order status . Courier Issue and JC checked fornthe phone no but the same was wrongly updated and OTP was shared and JC raised teh back end ticket for the same . JC was suppose to raise RTO a nd redispatch but instead JC raised for 15 days exchange which is wrong . BOD."
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good"
   },
   {
    "query": "15-Day Exchange",
    "score": 100,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "points query"
   },
   {
    "query": "15-Day Exchange",
    "score": 100,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "points query"
   },
   {
    "query": "15-Day Exchange",
    "score": 100,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "all info shared"
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "refund completed from caratlane But not reflecting in cx A/c"
   },
   {
    "query": "Refund Status / Delay",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "No comment added by the auditor."
   },
   {
    "query": "Random Audit",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Failed to probe early on whether the product was picked up—forcing the customer to mention it near the end—and missed taking ownership or doing following up."
   },
   {
    "query": "Refund Status / Delay",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Customer's refund was initiated and credited to the wrong account. JC committed to checking the issue and calling back within 24 hours, which was not done. Needs stronger ownership and resolution as a senior JC."
   },
   {
    "query": "Order Cancellation",
    "score": 94,
    "ncf": false,
    "date": "Call",
    "comment": "Customer placed an order by mistake and requested assistance. JC informed the customer that the order would be auto-cancelled as no payment done Failed to dispose the call"
   },
   {
    "query": "Shaya Order Status / Tracking",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "AOI: No support tickets were logged as promised\nOrder delivery failed due to a product mismatch and returned to origin (RTO). JC advised the customer that a replacement/new order will be placed once the item reaches the factory."
   },
   {
    "query": "Tresure chest / POP",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Customer tried making a payment on CTC, but the JC stated payment wasn't received despite the customer believing it was deducted; initially told to check with the bank later, and on a follow-up call was asked to share a bank statement to check. no timeline to get back to cx was shared nor oneview communication was found."
   }
  ],
  "paramCaseMap": {
   "ss": [
    0,
    3,
    4,
    7,
    8,
    21,
    23
   ],
   "etq": [
    19
   ],
   "prob": [
    4,
    7,
    8
   ],
   "sol": [
    7,
    9,
    20,
    21,
    23,
    24
   ],
   "fu": [],
   "tag": [
    4,
    22
   ]
  }
 },
 "sadiqbashai": {
  "name": "Sadiqbasha_I",
  "initials": "SI",
  "color": "#7c3aed",
  "cq": 89,
  "audits": 25,
  "ncf": 0,
  "totalErrors": 17,
  "params": {
   "ss": 10,
   "etq": 0,
   "prob": 1,
   "sol": 6,
   "fu": 0,
   "tag": 0
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Flagged in 10 of 25 audits: missed empathy (5), tone not inviting (3), monotonous delivery (1). Lead with an apology for delays, and avoid fillers so you sound more confident."
   },
   {
    "cat": "sol",
    "label": "Solution & Rec.",
    "text": "Flagged in 6 of 25 audits: ownership missing on resolution (2), missed retention (2), incomplete information (1). Try retention on every return, and check the request details early so a wrong request is not missed."
   },
   {
    "cat": "prob",
    "label": "Probing",
    "text": "Flagged in 1 of 25 audits: lack of probing (1). Ask the right questions at the start so you understand the full issue before giving a solution."
   }
  ],
  "cases": [
   {
    "query": "Order Tracking / Status",
    "score": 67,
    "ncf": false,
    "date": "Call",
    "comment": "Cx is irate and needs the call to be transfered to SENIOR . JC infomed to Sadiq to call the Cx but the Cx called back to IB and Mr. Theja spoke with the Cx.."
   },
   {
    "query": "Return Initiation / Request",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "SHAYA Product and Cx didnt liked the product and Cx needs 15 days MB . # JDCF94BB , need more Listening skills. No Retention effort on call BOD , Cx said that she is not looking for any purchases now. Refund TAT needs to be informed , BOD ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Cx is not fine with the product that is delivered and she needs to have the product returned . Lock issue. Need positive phrases on call . JC raised the pick up and need more Retention effort on call ."
   },
   {
    "query": "Digi Gold Sell-back (Withdrawal)",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Over all a fine call ."
   },
   {
    "query": "Order Tracking / Status",
    "score": 43,
    "ncf": false,
    "date": "Call",
    "comment": "Cx wants to know the Order status and he has raised an 15 days exchange and the same has to be cancelled and JC informed the process of RTO and the sane has been dispatched and now the sane needs to be RTO . Internal words to be avoided . Need vaoid probing Cx has used POP and MB cant been done . Cx said that if the Order is not getting delivered then he will go with 15 days JC said tyat the same ca n been done but POP is used in the Payment and Cx said that he is getting married wishes needs to be done . Need apolohy an dpositive phrases on call and BOD Order delivered ."
   },
   {
    "query": "Repair Status / Logistics",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Repair status , JC checked and informed the TAT for the Product delivery post repair ."
   },
   {
    "query": "Order Cancellation",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx said that there is an price difference in the product and the same has been placed from Store . Cx needs to get the product for the Current rate price since the price ofthe product is reduced . 15 days exchange infomred . JC needs to owe an empathy on call ."
   },
   {
    "query": "Order Tracking / Status",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has updated the wrong phone no in the Order and the same is updated Cancelled in the CL app . Cx needs to know the upate on the same. Cx was asking for the refund or redisapch and the JC has initiated refund of the same . RTO has been initiated JC was suppose to infrorm the reason if in case we are not able to raise the redispatch and also needs to inform the TAT for the refund. Need more probing and Rention needs to be checked ."
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx have the issue iwth the return pick up . Cx said that the pick has neen done nd the refund is not yet processed and Cx is extreme irrate and needs the refund to be processed asap. Call was disconnected and JC called the Cx again but the CX said that proceed with the refund and disconnected the call ."
   },
   {
    "query": "Refund Status / Delay",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Refund delayed . RTO order and pending for QC . Need apology on call and rest details informed the Cx ."
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good work, ss could be better."
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good work"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good work"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good work"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good work"
   },
   {
    "query": "Delivery related",
    "score": 100,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "Exchange request"
   },
   {
    "query": "Delivery related",
    "score": 100,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "EDD revised"
   },
   {
    "query": "Payment Reversal / General Refund",
    "score": 50,
    "ncf": false,
    "date": "Call",
    "comment": "Refund was delayed due to a QC lag and an incorrect request that the agent initially missed; they later checked, spoke with the customer, and resolved the query"
   },
   {
    "query": "Payment Reversal / General Refund",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx ICICI A/c bank refund was failed, & cx reched out to us months later, The refund was reversed back to caratlane Cx was very I rate."
   },
   {
    "query": "Random Audit",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx order did not get through so cx was worried & wanted to get the refund quickly. \navoid fillers need to be more confident"
   },
   {
    "query": "Payment Reversal / General Refund",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx order did not get through so cx was worried & wanted to get the refund quickly. \navoid fillers need to be more confident"
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "failed to dispose the lead"
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "assisted well"
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "cx amount was not refunded while JC was communicating things Cx disconnected the call."
   },
   {
    "query": "Refund Status / Delay",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "cx amount was not refunded while JC was communicating things Cx disconnected the call."
   }
  ],
  "paramCaseMap": {
   "ss": [
    1,
    2,
    4,
    6,
    7,
    9,
    17,
    19,
    20,
    24
   ],
   "etq": [],
   "prob": [
    4
   ],
   "sol": [
    0,
    1,
    2,
    4,
    7,
    17
   ],
   "fu": [],
   "tag": []
  }
 },
 "mohammadsalmans": {
  "name": "Mohammadsalman_S",
  "initials": "MS",
  "color": "#b8860b",
  "cq": 89,
  "audits": 25,
  "ncf": 1,
  "totalErrors": 14,
  "params": {
   "ss": 6,
   "etq": 0,
   "prob": 1,
   "sol": 5,
   "fu": 1,
   "tag": 1
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Flagged in 6 of 25 audits: missed empathy (4), tone not inviting (1). Acknowledge the inconvenience and apologise in your first line, before giving the status or process."
   },
   {
    "cat": "sol",
    "label": "Solution & Rec.",
    "text": "Flagged in 5 of 25 audits: ownership missing on resolution (4), missed retention (2). Check quality complaints such as tarnish fully, and give a clear answer on pending requests."
   },
   {
    "cat": "prob",
    "label": "Probing",
    "text": "Flagged in 1 of 25 audits: lack of probing (1). Ask the right questions at the start so you understand the full issue before giving a solution."
   },
   {
    "cat": "fu",
    "label": "Follow Up",
    "text": "Flagged in 1 of 25 audits: promised message not sent (1). This was the NCF: the customer asked for an email confirmation on a Shaya order and it was not sent. Send every promised email before you close the case."
   }
  ],
  "cases": [
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx was looking for refund and JC checked and informed that already exchange Order has bene used so the refund cant been doen and post QC the amount will be credited to profile and Cx was not happy with the samd and if in case the Cx needs the amount to be credited to the Cx profile on the same day which cant been done since the order isn in trasit. Cx has used exchamge amount in the Order and teh refund wont be processed . JC informed the Cx that the refund can be proceesed to Cx profile only."
   },
   {
    "query": "Return Initiation / Request",
    "score": 70,
    "ncf": false,
    "date": "Call",
    "comment": "Cx saod that she has not received any call for the return pick up for SHAYA product . Cx dont liked the product . SV informed . Need more retention effort on call . Pick up time line not to be informed its based on the CP availability."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Pick up related issue and the same is not getting picked up . Store visit informed . Cx said that she will viist the store and no one was informed and Cx might go with refund or exchange . Need a little more Retention effort . BOD."
   },
   {
    "query": "Shaya Order Status / Tracking",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx wish to have the Order cancelled and proceed with the refund and product , Cx said that the product is not suiting her and Retention tried by the JC but Cx needs refund only . Process and TAT informed ."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Order Status call ., Cx was asking for the CP ph no but teh same is nt with us and JC informed the CP iwll be calling the Cx before delivery ."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has placed an Order in November and the same is cancelled now needs update on the refund . On checking the details the Order ha sben marked RTO , JC checked and informed the upate . JC informed redispatch but the Cx needs refund ont and Retention tried butt Cx was irate and refund raised . TAT informed ."
   },
   {
    "query": "Shaya Product Quality Issue",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Order was suppose to be delivered but the same is gettin cancelled as update but Cx claims that he has not initiated any cancellation ad needs the Order to be delivered asap . An apology needed for the mess happened."
   },
   {
    "query": "Shaya Order Status / Tracking",
    "score": 0,
    "ncf": true,
    "date": "Call",
    "comment": "Cx wants Order del;ivery status on her SHAYA products. One SKU ha sbene marked RTO and for other its was cancelled due to QC issue with the product and Cx wish to have the refund to be processed to her Bank account . Need apology on call . CX needs an email confirmation for the same and shared by JC . Need more poalogy on call bec one of the ordr was cancelled and one has been marked RTO . Mail not shared."
   },
   {
    "query": "Return Initiation / Request",
    "score": 63,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has raised an 15 days MB and the same was rejceted due to System glitch and the Cx has visited the store and wish to have the Order dropped the product . JC raised an exception and spoke with the store team and informed that teh same needs to be taken inward in 15 days MB . JC was suppose to raise the exception ad not to inform the store team to do the same.Information was suppose to be informed to Cx also since Cx was available on call , because of the same Cx called us back twice. Need apology and empathy on call and ownership. No Retention and reason for the return checked , BOD."
   },
   {
    "query": "Return Initiation / Request",
    "score": 63,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has raised pick up and the same is not getting done . # I4BA5341 Cx said that she has received he product in an Tranished condition and the JC missed to check and assit the CX and thats the reason for the return . Picm up shared and pick up and refund completed . Need more pology and empathy on call ."
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good"
   },
   {
    "query": "15-Day Exchange",
    "score": 100,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "credit balance"
   },
   {
    "query": "15-Day Exchange",
    "score": 100,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "store pick up"
   },
   {
    "query": "15-Day Exchange",
    "score": 100,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "Good Job"
   },
   {
    "query": "15-Day Exchange",
    "score": 100,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "Good Job"
   },
   {
    "query": "15-Day Exchange",
    "score": 75,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "no clarity was given in 24 hrs & profile balance is also less"
   },
   {
    "query": "15-Day Exchange",
    "score": 88,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "Cx said she was connected in mng there was no connect back"
   },
   {
    "query": "Credit Balance",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "complete assistance provided"
   },
   {
    "query": "Credit Balance",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "complete assistance provided"
   },
   {
    "query": "Credit Balance",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "failed to dispose the lead"
   },
   {
    "query": "Credit Balance",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "rate of speech needs improvement, while sharing info need to be calm & composed."
   }
  ],
  "paramCaseMap": {
   "ss": [
    6,
    7,
    8,
    9,
    20,
    24
   ],
   "etq": [],
   "prob": [
    1
   ],
   "sol": [
    1,
    7,
    8,
    9,
    19
   ],
   "fu": [
    7
   ],
   "tag": [
    23
   ]
  }
 },
 "karthikn": {
  "name": "Karthik_N",
  "initials": "KN",
  "color": "#1d4ed8",
  "cq": 89,
  "audits": 25,
  "ncf": 0,
  "totalErrors": 17,
  "params": {
   "ss": 8,
   "etq": 1,
   "prob": 3,
   "sol": 3,
   "fu": 0,
   "tag": 2
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Flagged in 8 of 25 audits: missed empathy (3), tone not inviting (2), dead air (1). Let the customer finish, and apologise early when a delivery is delayed."
   },
   {
    "cat": "prob",
    "label": "Probing",
    "text": "Flagged in 3 of 25 audits: OneView not checked (1), lack of probing (1). Check OneView before responding so your update is based on the latest status."
   },
   {
    "cat": "sol",
    "label": "Solution & Rec.",
    "text": "Flagged in 3 of 25 audits: ownership missing on resolution (3). Offer the store visit option when a pickup is delayed, and own the refund until it is confirmed."
   }
  ],
  "cases": [
   {
    "query": "Order Tracking / Status",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has not received the delivery of the Order but the same has been marked delivered to the store where as the CX has update the address for the delivery is his residence address . Cx needs the delivery to his address biut the Order was marked returned in 15 days MB. No apology or empathy on call ."
   },
   {
    "query": "Refund Status / Delay",
    "score": 50,
    "ncf": false,
    "date": "Call",
    "comment": "Cx wants the Order to be cancelled and place an New order from store but now he wants the refund to source only . Retention tried and but Cx needs refund only and refund raised from profile . C SAT Missed and WOW pitched. BOD ."
   },
   {
    "query": "Order Tracking / Status",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx needs the delivery person contact no who is delivering the Order . JC checked the details and informed details including the delay in delivery . Need apology for the same. Cx was asking formthe delay in dleivery of the one Order and JC informed the details ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 50,
    "ncf": false,
    "date": "Call",
    "comment": "Pick up is getting delayed and the pick up is nt happening . Cx was calling us back to back for the same issue . SV needs to be informed , missed . Need valid probing on call ."
   },
   {
    "query": "Order Tracking / Status",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx wants the Order delivery status . Dead air to be avoided . JC checked and informed the update ."
   },
   {
    "query": "Digi Gold Sell-back (Withdrawal)",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx is not able to seel the DG and JC checked and informed the Cx that the 1 of the Payment ha sbeen done via CL and rest all are done via PP so the same ca been sold from PP only. Need to seek apology for the mess ."
   },
   {
    "query": "Shaya Order Status / Tracking",
    "score": 100,
    "ncf": false,
    "date": "",
    "comment": "Order delivery issue and Cx needs the update on the same . JC informed that he will maks sure the order will be delivered soon and he will take the measures from his end ."
   },
   {
    "query": "General Policy Query",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Cx wants to know regarding the POP Redemption . JC checked and informed the details like when the Cx will be able to make the purchase using POP . Tagging Missed . Need to give a little more clarity on the POP puurchase ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has raised the return the product due to size issue , Retention tried by JC but CX is not interested and needs refund to source . Pick up TAT needs to be informed is 4-5 days post TP delivered . BOD."
   },
   {
    "query": "Repair Request",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx is facing issue with the size of the ring and needs to know whether she needs the product with repair or 15 days exchange . Process informed by JC and Cx needs to know regarding the repair charges . JC needs to inform that once te product is tacken for repair and post QC only the charges can been confirmed . Need a little more clarity on probing ."
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good work"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good work"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good work"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good work"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good work"
   },
   {
    "query": "Payment Reversal / General Refund",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "payment was not processed so JC informed cx to re order the same, allow the cx to finish"
   },
   {
    "query": "Payment Reversal / General Refund",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "payment was not processed so JC informed cx to re order the same, allow the cx to finish & cx query was the same offer or points not getting applied."
   },
   {
    "query": "Payment Reversal / General Refund",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "payment was not processed so JC informed cx to re order the same"
   },
   {
    "query": "Refund Status / Delay",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Lead disposition and process knowledge. The lead was not disposed properly, indicating gaps in process familiarity that affected delivery confidence of the issue ."
   },
   {
    "query": "Credit Balance",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Repair charges were well explined"
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx received a cancellation mail for one of her product However the same was not canceled & the order was processed"
   },
   {
    "query": "Product Broken / Damaged",
    "score": 69,
    "ncf": false,
    "date": "Call",
    "comment": "need to do crisp & clear information, sounded very monotous lack of assurance over the call"
   },
   {
    "query": "Order Tracking / Status",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Customer wanted quicker delivery for a birthday gift, and the JC informed that it would be delivered by the 12th; should have probed better on changing the design or buying an item readily available in-store, avoided silence while communicating, and noted the ticket raised AOI: Better probing on design change/ready in-store options and staying vocal/active during communication."
   },
   {
    "query": "Delivery related",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Customer was highly irate and disappointed because a delayed order was meant as a special gift and left them with nothing to present"
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Customer wanted to return an item because it was too small; the JC pitched an exchange, which the customer declined since she purchased it on a better offer, and requested MB instead."
   }
  ],
  "paramCaseMap": {
   "ss": [
    0,
    2,
    3,
    4,
    15,
    16,
    18,
    21
   ],
   "etq": [
    1
   ],
   "prob": [
    3,
    7,
    9
   ],
   "sol": [
    1,
    3,
    22
   ],
   "fu": [],
   "tag": [
    7,
    21
   ]
  }
 },
 "muzakirn": {
  "name": "Muzakir_N",
  "initials": "MN",
  "color": "#16a34a",
  "cq": 88,
  "audits": 26,
  "ncf": 0,
  "totalErrors": 18,
  "params": {
   "ss": 10,
   "etq": 0,
   "prob": 3,
   "sol": 4,
   "fu": 0,
   "tag": 1
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Flagged in 10 of 26 audits: missed empathy (5), tone not inviting (2), grammar or addressing errors (1). Apologise first on return and quality complaints. Empathy was missed on 5 of these calls."
   },
   {
    "cat": "sol",
    "label": "Solution & Rec.",
    "text": "Flagged in 4 of 26 audits: ownership missing on resolution (3), incorrect information (1). Check the process before you commit. For example, Shaya pickups do not come with a TP."
   },
   {
    "cat": "prob",
    "label": "Probing",
    "text": "Flagged in 3 of 26 audits: lack of probing (3). Ask the right questions at the start so you understand the full issue before giving a solution."
   }
  ],
  "cases": [
   {
    "query": "Return Initiation / Request",
    "score": 50,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has raised an return and the same is not picked up yet Cx is irate on the same needs the pick up yo be done asap . Need more apology on call . Cx didnt liked the design and Retention tried bur Cx needs refund only and Cx needs the call recording of the call . Cx was asking that SV can been possible and JC missed to address the same . JC needs to work on tone and modulation ."
   },
   {
    "query": "Repair Request",
    "score": 63,
    "ncf": false,
    "date": "Call",
    "comment": "Cx needs to resize the product and needs to know the update on the same . SV informed for the same . TAT informed . Infor shared . Cx needs an call back for the repair charges , Appox charges informed . JC needs to be a little more polite an dinform the details ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx is looking for the 15 days MB since the Cx didnt liked the product and its so thin. Retention tried but Cx needs refund ."
   },
   {
    "query": "Order Cancellation",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has placed an Order return and she has not received any update . Cx was irate and needs the amopunt to the source ony ans the Order placed was an Exchange Order and JC informed that if the Order is not an exchange , POP amount then the same can been credited back to the Source and requested the CX to wait till the pick up is done post that the wallet amount can been transfered to SOURCE , Cx agreed . Apologise for the mess needs to be there ."
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx needs to know te status of teh same # WA588F18 the same has bene cancelled not yet delivered and Retention tried but the Order was cancelled due to the systen glitch . Need apology for the mess happened and Cx needs refund only . Refund raised . TAT informed."
   },
   {
    "query": "Shaya Product Quality Issue",
    "score": 50,
    "ncf": false,
    "date": "Call",
    "comment": "Cx is facing issue with the Quality of the SHAYA product the product coating is getting plead off with in a month . Need apology on call for the same happened . JC asked the Cx to sent the Image of the product to WA so that he can check and do the needful . Later Cx was connected onm WA team and Ms. Shruthi has raised for the CE and pick up initaited for FVE . Need to have basic probing on call for SHAYA Product gettung faed or coating gets pealed off. Cx shared the vidoe of the product over the WA and JC informed that the prodict looks fine and only polishng is needed but now the same cant been since SHAYA repair is on hold . But the same was returned in FVE, Later ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx needs the Order to be picked up asap and no one has visited the Cx for the Order pick up . Store drop suggested by the JC . Cx was looking for some oter designs and Cx said that she will viist the store ."
   },
   {
    "query": "Refund Status / Delay",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Due to wrong request the refund was nit done and the amount has been added to teh Cx profile . JC checked and raised for refund . Need to seek apology for the same on behalf of the Store ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 63,
    "ncf": false,
    "date": "Call",
    "comment": "Due to size issue the Cx wish to have the product returned and its an SHAYA Product . Dead air on call to be avoided . Return tried but Cx has laready placed the Order . No TP will be delivered for SHAYA Wrong info and pick up done and refund processed . Empathy needs to there on call ."
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Due to the product quality issue of the SHAYA product Cx needs refund . Retention tried but Cx needs MB only . TAT informed . Cx was extrelly irate . Refund raised and on process."
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good"
   },
   {
    "query": "15-Day Exchange",
    "score": 100,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "all info shared"
   },
   {
    "query": "15-Day Exchange",
    "score": 100,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "all info shared"
   },
   {
    "query": "15-Day Exchange",
    "score": 88,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "failed to dispose the lead"
   },
   {
    "query": "15-Day Exchange",
    "score": 88,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "credit balance"
   },
   {
    "query": "Document required",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Customer's uploaded documents were not linked in the app, so the customer called for help and the JC assisted with expediting the delivery."
   },
   {
    "query": "Return Initiation / Request",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Misspelled the product name during the interaction"
   },
   {
    "query": "Delivery related",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "cx wanted to check if he can collect the gold coin from the store very same day. irrelevent probing, need to work on better choice of words."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "cx requested cancellation by mistake wanted to cancel the same & add gift text JC assited the cx with the required details."
   },
   {
    "query": "Reverse pick up / delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Customer initiated a pickup on November 10 that was delayed/not getting picked up and visited the store for help; the JC assisted with the exchange exception request and resolved the query."
   },
   {
    "query": "Reverse pick up / delay",
    "score": 50,
    "ncf": false,
    "date": "Call",
    "comment": "Customer had a size issue, placed a new order in a different size, and requested a refund on the older order since the exchange option wasn't available on the app; the JC made the customer repeat the issue, with \"Listening/Understanding skills\" and \"Irrelevant probing done or Lack of probin. AOI: Listening/understanding skills and relevant probing so the customer doesn't have to repeat themselves."
   }
  ],
  "paramCaseMap": {
   "ss": [
    0,
    1,
    3,
    5,
    7,
    8,
    19,
    21,
    22,
    25
   ],
   "etq": [],
   "prob": [
    5,
    22,
    25
   ],
   "sol": [
    0,
    1,
    5,
    8
   ],
   "fu": [],
   "tag": [
    18
   ]
  }
 },
 "nitheeshr": {
  "name": "Nitheesh_R",
  "initials": "NR",
  "color": "#2563eb",
  "cq": 88,
  "audits": 25,
  "ncf": 1,
  "totalErrors": 14,
  "params": {
   "ss": 8,
   "etq": 2,
   "prob": 1,
   "sol": 2,
   "fu": 0,
   "tag": 1
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Flagged in 8 of 25 audits: missed empathy (4), interrupting the customer (3), tone not inviting (1). This includes the NCF: the customer asked not to be interrupted, and it kept happening. Stay patient, let the customer finish and never talk over them."
   },
   {
    "cat": "etq",
    "label": "Etiquette",
    "text": "Flagged in 2 of 25 audits: CSAT not pitched (2). CSAT was missed on 2 calls, including the NCF call. Pitch CSAT on every conversation, as a miss will now be given as an NCF."
   },
   {
    "cat": "sol",
    "label": "Solution & Rec.",
    "text": "Flagged in 2 of 25 audits: ownership missing on resolution (2). Raise the ticket or request yourself, and stay on it until the customer has a clear answer."
   }
  ],
  "cases": [
   {
    "query": "Repair Status / Logistics",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx needs the update on the repair order ad JC informed that the Order has been delivered to the store and Cx can collect the product and mean while he will arrange an call back from the store . Cx agreed ."
   },
   {
    "query": "Digi Gold Sell-back (Withdrawal)",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx was not able to sell teh DG and over all the JC assisted the Cx and asked the Cx to add the different Bank account details and seel the DG so the same will be refuned back to his Bank account . Need empathy on call since the same was causing delay and TAT for refund iwll be 48-72 hrs not excat 48 hrrs, BOD."
   },
   {
    "query": "Order Cancellation",
    "score": 63,
    "ncf": false,
    "date": "Call",
    "comment": "Cx wants the Order to be cancelled and place an New order from store but now he wants the refund to source only . Retention tried and Cx agreed for the same . C SAT Missed . BOD ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 50,
    "ncf": false,
    "date": "Call",
    "comment": "Return pick up is not done and CX is irate on the same . Cx was calling repeately since the pick is nt done and she is not getting any calls for the pick up . Cx said she asked for the email confirmation but not received. TP is not marked delivered and JC informed the TAT . Interption needs to be avoided or controlled . Need to pitch for Store Visit. JC shared the email to the Cx."
   },
   {
    "query": "Order Tracking / Status",
    "score": 0,
    "ncf": true,
    "date": "Call",
    "comment": "Cx needs the Order status . Cx wants to know the Order dispatch status and why the same is getting dispatched fro different places JC informed the details . Over all the Cx query was address by the JC but need to have a little more patience on call . JC was iInterrupting the customer and Cx asked the JC to not to Interrupt her and the same was getting repeated . Sounded a little rude on call . CSAT Missed."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has raised for an Return of the Product and process informed . Retention tried but CX needs MB only ."
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx needs to know regarding the 15 days days exchange amount and the same needs to be transfered toi his profile and JC checked ad informed the details on the call and later Cx said raised for an return and its processed ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx said that Wrong Product has been picked up instead of CL Product . JC informed that we will be dispatching the product back to the same address and willm have the Correct Order picked up . Cx was fine with that . Hold on call to be worked on , BOD."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx wish to have the produt to be exchanged due to size issue . Retention tried ad Cx needs refund only . Cx wish to return the product in 15 days MB from exchange and JC informed the Cx to reject the same and raise an New pick up request . New pick up KF ha sbene raised . Retention needs to be tried even mpore better . BOD."
   },
   {
    "query": "Lifetime Exchange (LTE) Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has purchased an product and its getting some issue and Cx wish to have the product to go with exchange . LTE value details but need to check the details before informing to the Cx .BOD. Over all the JC assistsed the Cx well and informed regardin the reoair process than LTE Cx was happy with the update and she is living in aborad and iwll plan once she is India."
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good call"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good call"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good call"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good work"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good work"
   },
   {
    "query": "15-Day Exchange",
    "score": 100,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "all info shared"
   },
   {
    "query": "15-Day Exchange",
    "score": 100,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "all info shared"
   },
   {
    "query": "15-Day Exchange",
    "score": 100,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "all info shared"
   },
   {
    "query": "Payment Reversal / General Refund",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Customer's payment failed; the JC checked and informed that the order would be cancelled and could be reordered, however, the JC overpowered the customer , it was found in 2 instances on diff calls"
   },
   {
    "query": "Delivery related",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "do not interrupt or over power cx"
   },
   {
    "query": "Document required",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Customer tried placing an order for an earring, which failed; when attempting to reorder later, the amount had increased, and the JC explained this was due to a barcode change and assisted the customer accordingly. lack of empathy"
   },
   {
    "query": "Repair Status / Logistics",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "cx order was delayed so cx wanted update delivery J C explined well to the cx"
   },
   {
    "query": "Repair Status / Logistics",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Customer requested a delivery status update and the JC aimed to get the order delivered soon, but the JC must avoid a sarcastic tone with the customer do not over power"
   },
   {
    "query": "General Policy Query",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "failed to understand the cx query made the cx repet the query."
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "[number removed]"
   }
  ],
  "paramCaseMap": {
   "ss": [
    1,
    3,
    4,
    18,
    19,
    20,
    22,
    23
   ],
   "etq": [
    2,
    4
   ],
   "prob": [
    3
   ],
   "sol": [
    2,
    3
   ],
   "fu": [],
   "tag": [
    4
   ]
  }
 },
 "umraf": {
  "name": "Umra_F",
  "initials": "UF",
  "color": "#0f766e",
  "cq": 87,
  "audits": 25,
  "ncf": 0,
  "totalErrors": 21,
  "params": {
   "ss": 8,
   "etq": 3,
   "prob": 3,
   "sol": 5,
   "fu": 1,
   "tag": 1
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Flagged in 8 of 25 audits: tone not inviting (3), monotonous delivery (2), missed empathy (1). Keep the tone warm and polite, and avoid short or blunt replies, especially when the customer is upset."
   },
   {
    "cat": "sol",
    "label": "Solution & Rec.",
    "text": "Flagged in 5 of 25 audits: ownership missing on resolution (2), incomplete information (2). Give complete information, such as our in house certification details, and check order details yourself instead of asking the customer."
   },
   {
    "cat": "etq",
    "label": "Etiquette",
    "text": "Flagged in 3 of 25 audits: preferred language not used (2), further assistance not offered (1), CSAT not pitched (1). Speak in Hindi when the customer does, and always close with further assistance and the CSAT pitch."
   }
  ],
  "cases": [
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has raised an 15 days MB due to the size issue with the product. , Retention tried but Cx needs refund only . TAT for the refund informed ."
   },
   {
    "query": "Order Cancellation",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Due to delay in delivery Cx wish to have the Order cancelled and process the refund to PB . Order no needs to be confirmed by JC and not to ask the Cx . Cx already said that Cx needs the amount to profile . One Order cancelled and amoumt added to profile and 2nd Order RTO raised."
   },
   {
    "query": "Refund Status / Delay",
    "score": 40,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has placed an Order and the same is not delivered and not received the refund . Order is marked RTO and process informed and TAT informed . Cx was irate due to the delay in refund . JC was suppose to check with the Logistics team ad SR raise for the refund . BOD. Pick up confirmation not provided yet and needs to be checked with Logistics . Need more apology on call and tone needs to be wprked on ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx was irate due to the return of the product and CX is in the store . There CE was raised and its showing some error and JC spoken to the Cx and informed the Store team to have the same re raised and Cx was looking for refund for the same ."
   },
   {
    "query": "Order Cancellation",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Due to price drop the Cx wish to have the Order cancelled and she is will be placing an New Order . RTO informed . Need a little more poite on call Internal process like RTO needs to be avoided . Cx said that she will think and call us back . JC needs to inform the complete process a little clearly."
   },
   {
    "query": "Return Initiation / Request",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Return issue and Cx has visited the store for the same , JC made the Cx to repeat the issue . JC informed to raised an CE and have the pick up done . JC informed the details but needs to informed the Cx that the Store will received the receive the product for 15 days MB and refund will be processed and TAT missed to inform . Sounded sleeply on call ."
   },
   {
    "query": "Refund Status / Delay",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Refund is getting delayed and Cx need sthe refund to be processed asap and its an EMERGENCY and JC checked ad informed the TAT for the same . Tagging needs to be done in REFUN D/ OTHERS not in 15 days MB ."
   },
   {
    "query": "Repair Quality / Process Issue",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Repait Charges related and Cx is having issue with the product weight post weight . jC informed the details . JC needs to inform the depreciation of the product and during repair also the wastage will be there on the product ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Cx needs to have the product returned and reason for the return needs to be checked and Retention needs to be done even more better . Need empathy on call ."
   },
   {
    "query": "Shaya Product Quality Issue",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx wants to have the Order returned and needs to know the update . Quality issue SHAYA Product . Retention tried but Cx needs MB only . KF raised for pick up .Tecj issue the pick up KF is not able to raise and JC informed that she will raise the same ad will call back with in 24hrs ."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good call"
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good call"
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good call avoid interupption. (was not intentional hence BOD)"
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good call."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Order ID is F5 not 45. Avoid these basic markdowns. Good work on the rest. Ensure you follow up once delivered."
   },
   {
    "query": "Delivery related",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "allow the cx to finish let the cx went out"
   },
   {
    "query": "Delivery related",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "EDD delay"
   },
   {
    "query": "Delivery related",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good Job"
   },
   {
    "query": "Delivery related",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "No comment added by the auditor."
   },
   {
    "query": "Delivery related",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx had query abt the HUID, should have given polished info for CL we do inhouse certifacatae for diamonds etc"
   },
   {
    "query": "General Policy Query",
    "score": 63,
    "ncf": false,
    "date": "Call",
    "comment": "Customer asked about LTE value, what happens if not purchased, and whether a refund applies; clear, polished information wasn't shared, call closing was incomplete, and the call did not go well"
   },
   {
    "query": "Order Tracking / Status",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Customer wanted an exchange due to high making charges; should have explained clearly that exchanging allows getting the making charges back to place an order for a lower-making-charge product, while addressing AOI: Clearer, more polished explanation of exchange/making-charge benefits, active call engagement, and preferred language communication."
   },
   {
    "query": "Order Cancellation",
    "score": 81,
    "ncf": false,
    "date": "Call",
    "comment": "Be active on the call without making the customer seek a response, and communicate in Hindi when the customer speaks in Hindi"
   },
   {
    "query": "Order Cancellation",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Customer accidentally placed an order while checking offers online; the JC noted it would be auto-cancelled because payment wasn't processed Same was communicated to cx."
   },
   {
    "query": "Credit Balance",
    "score": 63,
    "ncf": false,
    "date": "Call",
    "comment": "probe to understand the cx issue & then provide solution as incorrect info will irate the cx more."
   }
  ],
  "paramCaseMap": {
   "ss": [
    2,
    4,
    5,
    15,
    20,
    21,
    22,
    24
   ],
   "etq": [
    20,
    21,
    22
   ],
   "prob": [
    4,
    8,
    24
   ],
   "sol": [
    1,
    2,
    8,
    18,
    19
   ],
   "fu": [
    2
   ],
   "tag": [
    6
   ]
  }
 },
 "shazunnisas": {
  "name": "Shazunnisa_S",
  "initials": "SS",
  "color": "#0369a1",
  "cq": 81,
  "audits": 22,
  "ncf": 0,
  "totalErrors": 26,
  "params": {
   "ss": 10,
   "etq": 3,
   "prob": 5,
   "sol": 8,
   "fu": 0,
   "tag": 0
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Flagged in 10 of 22 audits: missed empathy (5), tone not inviting (3), grammar or addressing errors (2). Keep communication clear and polished, avoid slang, and apologise when we caused the delay."
   },
   {
    "cat": "sol",
    "label": "Solution & Rec.",
    "text": "Flagged in 8 of 22 audits: missed retention (3), ownership missing on resolution (2), incorrect information (2). Look for a real solution before saying no to a refund, and try retention on every cancellation and return."
   },
   {
    "cat": "prob",
    "label": "Probing",
    "text": "Flagged in 5 of 22 audits: lack of probing (5). Check what is already updated before asking. In one case bank details were asked for after the refund was completed."
   }
  ],
  "cases": [
   {
    "query": "Order Tracking / Status",
    "score": 67,
    "ncf": false,
    "date": "Call",
    "comment": "Cx is irate and needs the call to be transfered to SENIOR . JC infomed to Sadiq to call the Cx but the Cx called back to IB and Mr. Theja spoke with the Cx.."
   },
   {
    "query": "Order Cancellation",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has placed an Order for 9 KT and now the CX wish to go with some other product and its an Store Order . Cx wish to go with 14 KT product . HC informed the details and arranged an call back from store for Cancellation of 9 KT Order ad placing the New Order."
   },
   {
    "query": "Return Initiation / Request",
    "score": 63,
    "ncf": false,
    "date": "Call",
    "comment": "Cx wants to have the Order returned and JC needs to check for the return reason . JC checked for the exchange. Since exchange amount has been used the same cant be refunded as informed by JC but the refund has been processed . Long hold to be avoided . Refund done since BOD."
   },
   {
    "query": "Order Tracking / Status",
    "score": 94,
    "ncf": false,
    "date": "Call",
    "comment": "Cx Order is not delivered and its marked as Cx phone no was not reachable and not able to deliver. Order delivered on the same day. Anniversary wishes needs to be done but missed ."
   },
   {
    "query": "Digi Gold Sell-back (Withdrawal)",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has sold the E GOLD and the same is not credited to his Bank Account , TC was converedted to EGOLD . TAT informed by the JC - 72 hrs ."
   },
   {
    "query": "Order Cancellation",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Cx wants to have the Order cancelled and refund raised . Cx was asking for the profile balance usage in Stores and JC informed the details but need more retention effort on call and TAT for the CC refund will be 10-12 Bank Working days and the same will be visible in Next CC bill of the Cx ."
   },
   {
    "query": "Order Cancellation",
    "score": 63,
    "ncf": false,
    "date": "Call",
    "comment": "Cx wish to have the Order cancelled due to delay in delivery . Internal process like \"RTO\" needs to be avoided and need to check for the reason for the cancellation and no Retention effort on call . Cx said that she is planning for SV . JC needs to be a littile more avtive on call ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 56,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has raised an return for the product and the same is not happening . TP details informed and Store has rejected the store drop since teh date has been crossed . Need to check for the Retention . New KF has been raised . No Apology on call and Retention needs to be checked and CSAT can been pitched but missed . BOD."
   },
   {
    "query": "15-Day Exchange",
    "score": 50,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has the issue with the pick up of the Order and and exchange Order has been placed and Cx is yet to pay the balance amount and cx needs the Payment like but the Old Order is not yet picked up . JC was suppose to make the arrangement for the pick up but instead she has raised the call back from Per Sale for the balance payment. BOD ."
   },
   {
    "query": "Shaya Product Quality Issue",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has some issue with the product and needs replacement or MB for the Order. Repair and replacement details informed and JC promised an call back to the CX with an update . No apology / empathy on call ."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good"
   },
   {
    "query": "Order Tracking / Status",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "good work, shared ARN but asked if bank details are updated. It was already updated hence the ARN got generated. Slight incorrect info."
   },
   {
    "query": "Delivery related",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "delivery related"
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Customer was confused due to a pending gift-card refund; the agent checked on it and updated the customer, which resolved the issue."
   },
   {
    "query": "General Policy Query",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Price match was completed on the customer's previous order, so they requested that the excess amount added to their profile balance be transferred back to the source. irrelevent probing if the cx want to purchase or not"
   },
   {
    "query": "General Policy Query",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "All info shared"
   },
   {
    "query": "General Policy Query",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Missed the call opening; work on phrasing so responses are clear and accurate."
   },
   {
    "query": "General Policy Query",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Customer received a 22kt item instead of the 24kt product ordered, causing high frustration and urgency for a resolution; keep tone and manner more inviting for queries."
   },
   {
    "query": "General Policy Query",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Focus on keeping your tone and communication clear, polished, and well-structured. this was more question & answer."
   },
   {
    "query": "Tresure chest / POP",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Customer's order was not processed due to a sync issue and lacked confirmation; the JC informed the customer it was processed and would arrive soon. avoid slang."
   },
   {
    "query": "Tresure chest / POP",
    "score": 85,
    "ncf": false,
    "date": "Call",
    "comment": "Communicate in Hindi and avoid other slang while speaking with the customer; the products involved were anklets and katori, which were mispronounced . AOI: Speaking in Hindi without slang and pronouncing product names accurately."
   },
   {
    "query": "Return Initiation / Request",
    "score": 50,
    "ncf": false,
    "date": "Call",
    "comment": "Customer had a ring size issue, exchanged it for a smaller size that also didn't fit, and called for help/a refund; the JC said a refund wasn't possible and suggested future repair, which wasn't the right solution—the JC should have checked for a better option AOI: Listening/understanding skills and exploring better resolution options rather than defaulting to future repair."
   }
  ],
  "paramCaseMap": {
   "ss": [
    2,
    6,
    7,
    8,
    9,
    16,
    18,
    19,
    20,
    21
   ],
   "etq": [
    3,
    7,
    20
   ],
   "prob": [
    2,
    6,
    8,
    11,
    14
   ],
   "sol": [
    0,
    2,
    5,
    6,
    7,
    8,
    11,
    21
   ],
   "fu": [],
   "tag": []
  }
 },
 "asrarahmedp": {
  "name": "Asrarahmed_P",
  "initials": "AP",
  "color": "#ea580c",
  "cq": 81,
  "audits": 25,
  "ncf": 1,
  "totalErrors": 23,
  "params": {
   "ss": 14,
   "etq": 2,
   "prob": 2,
   "sol": 4,
   "fu": 0,
   "tag": 1
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Flagged in 14 of 25 audits: missed empathy (6), tone not inviting (5), missing positive or ownership phrases (3). Use warmer phrases, especially when the customer talks about quality or delay, and avoid sounding abrupt."
   },
   {
    "cat": "sol",
    "label": "Solution & Rec.",
    "text": "Flagged in 4 of 25 audits: unnecessary redirection (1), incorrect information (1), ownership missing on resolution (1). This includes the NCF: a customer who only wanted a phone number changed was guided to cancel. RTO and redispatch to the correct details was the right option."
   },
   {
    "cat": "etq",
    "label": "Etiquette",
    "text": "Flagged in 2 of 25 audits: rushed closure (1), preferred language not used (1). Let the customer finish before you move to closing."
   }
  ],
  "cases": [
   {
    "query": "Order Tracking / Status",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx said that he has updated the Phone no wrongly for the Order and he wants the same to corrected . JC informed that same cant bene done but we can have the Order delivered via ID Proof and Cx was okay with the same ."
   },
   {
    "query": "Order Cancellation",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has placed an Order cancelled sue to price change and needs the refund . Cx is looking for New Order placement and JC informed the TAT for the refund since its an CC payment . New Order placed ."
   },
   {
    "query": "Order Cancellation",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has placed the Order in the wrong address and now the Cx wants to have the Order cancelled , JC informed teh same is connected ad asked the to rejcet the Order delivery so that the same can been delivered back to us and we can or Cx can place a New order and the same will be delivered. Cx agreed ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx said that the product is not fitting her and wish to have the same retrurned and its very small. Retention tried and Cx said that she will plan for the purchase later with the store . TAT informed for the pick up . Pick up done and refund completed ."
   },
   {
    "query": "Shaya Product Quality Issue",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx Order was suppose to delivered and the same was delayed and now its showing as cancelled Cx said tha she has not raised the cancellation for the same and worrired since she needs to carry the product with her since she is travelling . Due to the product quality issue the same was cancelled and we need to place a New order , Cx is irate bec of the same . Cx wants to go with the same product by placing an New Order ."
   },
   {
    "query": "Order Tracking / Status",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Cx needs the Order delivery update . # V3D56B98 Order was delivered . Cx was looking for the delivery asap and she was irate . Need to owe empathy for the delay happened ."
   },
   {
    "query": "Shaya Product Quality Issue",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Due to the issue with the Product and now Cx needs to have the refund for the same where as the JC suggested for replacement and policies informed by the JC. Cx was irate and infomeed that she was aborad . CS meil shared as asked by the Cx . Need more apology on call ."
   },
   {
    "query": "Order Tracking / Status",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx wants to know the Order pick up and New Order delivery status and JC checked nd informed the details . JC checked nd informed the Cx that the pick u8p for the Cx Location is not possible since the pic code is not servicable and Cx needs to courier us the product to us via himself . Order has been delivered via SPEED POST . Need apology on call ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Due to the Quality issue of the Product Cx is facing issue and not able to return the product . Pick is getting cancelled . Store drop details . Cx said that the quality of the product is very poor and looks like an local product . Need apology on call and empathy missed ."
   },
   {
    "query": "Order Cancellation",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has cancelled an Order due to delay in delivery and Cx wish to have to place a New Order by using the amount from Profile Balance . New Order placed . Tagging Missed . Need to owe an basic apology sincex CX cancelled the Order due to delay in delivery."
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good"
   },
   {
    "query": "Random Audit",
    "score": 0,
    "ncf": true,
    "date": "Call",
    "comment": "Cx just wanted to update number - No need to cancel the order, RTO and redispatch can be done to the right address and contact details."
   },
   {
    "query": "Random Audit",
    "score": 83,
    "ncf": false,
    "date": "Call",
    "comment": "need to work on markdowns given."
   },
   {
    "query": "Random Audit",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "need to work on markdowns given."
   },
   {
    "query": "Random Audit",
    "score": 56,
    "ncf": false,
    "date": "Call",
    "comment": "Keep the mic away, breathing noise is affecting the call."
   },
   {
    "query": "Random Audit",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "cx had payment issue, He thinks that he was charged twice for the same AMT"
   },
   {
    "query": "GWD (Gold Weight Difference) Refund",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "GWD was explined to cx"
   },
   {
    "query": "Order Cancellation",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Need to be cousious what we speak to cx"
   },
   {
    "query": "Order Cancellation",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Need to work on tone & manner was too upfront or cut to cut, Use warmer phrasing,"
   },
   {
    "query": "Refund Status / Delay",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "due to delay in delivery cx wanted to cancel the order ...... cx needs to cancel the order. JC tone was not cx centric"
   },
   {
    "query": "Refund Status / Delay",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "positive words &ownership statement"
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Well assisted"
   },
   {
    "query": "General Policy Query",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "lack of positive phrases / ownership statement"
   },
   {
    "query": "Refund Status / Delay",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Customer wanted to cancel an order; since it was already in transit, cancellation wasn't possible and the JC informed them about the 15-day MB. However, the JC missed communicating in the preferred language and showed a lack of/irrelevant probing. AOI: Communicating in the customer's preferred language and effective probing. Failed to inform the MB process & TAT to cx."
   },
   {
    "query": "Refund Status / Delay",
    "score": 56,
    "ncf": false,
    "date": "Call",
    "comment": "Customer requested RTO/return on a delivered order; the JC assisted with reverse pickup, but missed communicating in the customer's preferred language and should have probed for the reason and pitched an exchange. AOI: Communicating in the customer's preferred language, probing for the return reason, and pitching an exchange."
   }
  ],
  "paramCaseMap": {
   "ss": [
    0,
    5,
    6,
    7,
    8,
    12,
    13,
    14,
    15,
    17,
    18,
    19,
    20,
    22
   ],
   "etq": [
    14,
    24
   ],
   "prob": [
    14,
    24
   ],
   "sol": [
    11,
    14,
    23,
    24
   ],
   "fu": [],
   "tag": [
    9
   ]
  }
 },
 "shameems": {
  "name": "Shameem_S",
  "initials": "SS",
  "color": "#a16207",
  "cq": 81,
  "audits": 25,
  "ncf": 1,
  "totalErrors": 25,
  "params": {
   "ss": 7,
   "etq": 4,
   "prob": 2,
   "sol": 5,
   "fu": 2,
   "tag": 5
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Flagged in 7 of 25 audits: missed empathy (4), dead air (1), tone not inviting (1). Acknowledge the inconvenience and apologise in your first line, before giving the status or process."
   },
   {
    "cat": "sol",
    "label": "Solution & Rec.",
    "text": "Flagged in 5 of 25 audits: ownership missing on resolution (4), missed retention (1). Own repair status calls until the customer has an update, instead of leaving them to call back."
   },
   {
    "cat": "tag",
    "label": "Tagging",
    "text": "Flagged in 5 of 25 audits: tagging missed or wrap timeout (3), incorrect request in Bridge (1), incorrect disposition (1). Tag every call before the wrap time ends, and pick the disposition that matches the query."
   },
   {
    "cat": "etq",
    "label": "Etiquette",
    "text": "Flagged in 4 of 25 audits: CSAT not pitched (4). CSAT was missed on all 4 of these calls, and one was given as an NCF. Pitch CSAT on every conversation, without exception."
   }
  ],
  "cases": [
   {
    "query": "Shaya Order Status / Tracking",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx needs the Order delivery details and the same is getting delayed. SHAYA Product . Order delivery TAT informed ."
   },
   {
    "query": "Repair Status / Logistics",
    "score": 60,
    "ncf": false,
    "date": "Call",
    "comment": "Cx was having issue with the Order delivery post repair and the call was disconnceted and JC was calle dthe Cx back but no response and Cx called us back and spoken with Shaikh . JC needs to be a active and cal the Cx immediately. Cx was irate since the call was discnnected nd the issue is not getting resolved ."
   },
   {
    "query": "Order Tracking / Status",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Order delivery update and the same is getting delayed . Dead Air to be avoided on call ."
   },
   {
    "query": "Repair Status / Logistics",
    "score": 50,
    "ncf": false,
    "date": "Call",
    "comment": "Cx needs the update on the repair product and Cx said that she is not getting any update on the same. JC rasied an call back and its laready informed that details or an short note to be mentioned in SMS if the call is not anaswered . Need empthy on call and for the mess happened ."
   },
   {
    "query": "Order Tracking / Status",
    "score": 0,
    "ncf": true,
    "date": "Call",
    "comment": "Order dellivery status and JC checked and informed the update to the CX . CSAT Missed on call ."
   },
   {
    "query": "Repair Status / Logistics",
    "score": 50,
    "ncf": false,
    "date": "Call",
    "comment": "Repair Status call , dead air needs to be avoided and JC informed the TAT for redispatch post repair . ETA is 1 week but there is not update in One View regarding the dispatch and C SAT Missed on call ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Failed Pick up call and Cx needs the pick up to be done asap and JC checked and details shared . Need to seek apology for the delay in TP delivering ."
   },
   {
    "query": "Repair Status / Logistics",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has given an product for repair and needs to know the status and he is not receiving the update on the repair . JC needs to check the details in One View and probe accordingly . JC said that she will inform the store team to get the pick up raised and get the repair done asap . Need valid probing and apology on call ."
   },
   {
    "query": "Order Cancellation",
    "score": 63,
    "ncf": false,
    "date": "Call",
    "comment": "Cx said that she has placed and Cancelled the Order but the same has been shipped and JC checked and raised an return for the same . RTO Raised and TAT for refund informed . CSAT Missed , BOD. No Retention feffort ound on call ."
   },
   {
    "query": "Repair Status / Logistics",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx needs the repair status . Order was done with repair and the dispatch is getting delayed and JC raised an SR for the same but missed to raise the same . Need empathy on call ."
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good call"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good call"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good call"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good call"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good call"
   },
   {
    "query": "Delivery related",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Refund delay, incorrect method selected by previous agent"
   },
   {
    "query": "Delivery related",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "No comment added by the auditor."
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "all info shared"
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "all info shared"
   },
   {
    "query": "Random Audit",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "cx wanted to excghange how ever the store collected full payment. later the payment was incomplete for cx"
   },
   {
    "query": "Reverse pick up / delay",
    "score": 81,
    "ncf": false,
    "date": "Call",
    "comment": "Failed to transfer IVR"
   },
   {
    "query": "Random Audit",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "No comment added by the auditor."
   },
   {
    "query": "Delivery related",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Customer was highly upset about a delayed order; the JC checked and confirmed delivery by the 5th, leaving the customer satisfied. AOI: None noted—clear status check and delivery confirmation resolved the concern smooth taging was incorrect shold have marked deliver status"
   },
   {
    "query": "Delivery related",
    "score": 63,
    "ncf": false,
    "date": "Call",
    "comment": "Cx received defective product & later multiple order was canceled so cx was irate as she was facing delay from 2 months.JC Need to be more frindly while communicating things."
   },
   {
    "query": "Delivery related",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Cx received defective product & later multiple order was canceled so cx was irate as she was facing delay from 2 months.JC Need to be more frindly while communicating things."
   }
  ],
  "paramCaseMap": {
   "ss": [
    2,
    3,
    6,
    7,
    9,
    23,
    24
   ],
   "etq": [
    4,
    5,
    8,
    20
   ],
   "prob": [
    5,
    7
   ],
   "sol": [
    1,
    3,
    4,
    5,
    8
   ],
   "fu": [
    1,
    3
   ],
   "tag": [
    19,
    20,
    21,
    22,
    23
   ]
  }
 },
 "noorjahanr": {
  "name": "Noorjahan_R",
  "initials": "NR",
  "color": "#15803d",
  "cq": 79,
  "audits": 25,
  "ncf": 1,
  "totalErrors": 25,
  "params": {
   "ss": 14,
   "etq": 0,
   "prob": 0,
   "sol": 6,
   "fu": 3,
   "tag": 2
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Flagged in 14 of 25 audits: tone not inviting (5), missing positive or ownership phrases (4), missed empathy (3). Sound more assuring and less scripted. Use ownership lines so the customer does not feel it is not our problem."
   },
   {
    "cat": "sol",
    "label": "Solution & Rec.",
    "text": "Flagged in 6 of 25 audits: ownership missing on resolution (3), missed retention (1), incomplete information (1). This includes the NCF: the customer asked for a senior callback, and the call was neither transferred nor a callback arranged. Arrange it before the call ends."
   },
   {
    "cat": "fu",
    "label": "Follow Up",
    "text": "Flagged in 3 of 25 audits: promised message not sent (1), follow up not done (1). Call back when a call drops, and make sure any callback you promise actually happens."
   }
  ],
  "cases": [
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Delay in Order delivery and Cx is worried due to the same and she needs the Order delivery asap . Need apology for the mess happned . MTO Product and SR Needs to b e raised Request a Service >> Service Support >> Order status not in forward delivery . JC informed the same will be done , later JC followed up and Barcode assigned and Order is gettin dispatched."
   },
   {
    "query": "GWD (Gold Weight Difference) Refund",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has reedemed the E GOLD but he has not received the refund yet . Unnecessary call hold needs to be avoided . JC informed the details how Cx can sell the DG ."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Over all a fine call ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Return pick up is not done and CX is irate on the same . Cx was calling repeately since the pick is nt done and she is not getting any calls for the pick up . Apology for the delay in pick up needs to be there."
   },
   {
    "query": "Order Tracking / Status",
    "score": 0,
    "ncf": true,
    "date": "Call",
    "comment": "Order status call . JC was not abe to understand the Cx query and Cx was asking for the Senior call back where as the call was not transfered or call back arranged ."
   },
   {
    "query": "Order Cancellation",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has placed an Order with wrong KT and she wants the Order to be cancelled and proceed with the refund . Call was discooncted and JC called the Cx back but NR / SMS shared."
   },
   {
    "query": "Return Initiation / Request",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Failed Pick up call and Cx needs the pick up to be done asap and JC checked and details shared . Need to seek apology for the delay in TP delivering ."
   },
   {
    "query": "Refund Status / Delay",
    "score": 71,
    "ncf": false,
    "date": "Call",
    "comment": "Order was not received by the Cx and amount has been added to CL Profile balance and Cx needs the same to source. JC informed that she will make sure the refund will be processed to the store account. JC needs to owe empathy for the mess happened and need to empathy on call and a little polite too ."
   },
   {
    "query": "Shaya Order Status / Tracking",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Order delivery issue . # EZCHNHO6260I-AM Order is OFD and its an Gift for some one . Cx was looking for Store Pick but the process needs to be more clear and no commitment on delivery needs to be given before the Order EDD. BOD."
   },
   {
    "query": "Return Initiation / Request",
    "score": 70,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has raised for return but the same was cancelled and Cx wish to return the product but the same is not getting picked up . Cx was fine in dropping to the store and she is fine in travelling JC was checking the details but call was disconnected and JC called back but missed to share SMS . Need apology on call ."
   },
   {
    "query": "Random Audit",
    "score": 30,
    "ncf": false,
    "date": "Call",
    "comment": "Should tag the call, no senior callback found on oneview despite affirming the customer call will be arranged in 5 minutes."
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "good"
   },
   {
    "query": "Random Audit",
    "score": 83,
    "ncf": false,
    "date": "Call",
    "comment": "Please work on the markdowns"
   },
   {
    "query": "Random Audit",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Please work on the markdowns, good improvement in softskills on this call."
   },
   {
    "query": "Random Audit",
    "score": 67,
    "ncf": false,
    "date": "Call",
    "comment": "Please work on the markdowns"
   },
   {
    "query": "15-Day Exchange",
    "score": 100,
    "ncf": false,
    "date": "Whatsapp",
    "comment": "all info shared"
   },
   {
    "query": "Refund Status / Delay",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Keep information crisp and clear for the customer, and include ownership statements on calls."
   },
   {
    "query": "Random Audit",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Keep information crisp and clear for the customer, and include ownership statements on calls."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Customer wanted to cancel the online order—after finding the same design, wanting the amount transferred to the wallet, and facing a delay due to a making offer—and preferred to collect the item from the store instead."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "The product was delayed due to a product mismatch, leaving the customer very upset"
   },
   {
    "query": "Reverse pick up / delay",
    "score": 63,
    "ncf": false,
    "date": "Call",
    "comment": "Customer's reverse pickup was not completed and the money-back request had not been cancelled; since the customer was considering an exchange, the JC needs to use more positive and customer-centric language during the interaction"
   },
   {
    "query": "Reverse pick up / delay",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Cx was alredy wanting to place order hence wanted the QC confirmation soon."
   },
   {
    "query": "Reverse pick up / delay",
    "score": 50,
    "ncf": false,
    "date": "Call",
    "comment": "failed to dispose the lead & monotonus tone sounded not my problem type on the call. need to work on tone & manner as feedback shared need to be mpore assuring. no tickets not any inicitive done."
   },
   {
    "query": "Reverse pick up / delay",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "failed to dispose the lead & monotonus tone sounded not my problem type on the call. need to work on tone & manner as feedback shared need to be mpore assuring."
   },
   {
    "query": "Reverse pick up / delay",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Reverse pickup failed due to an address issue, and JC arranged a new reverse pickup. Missed sharing the refund turnaround time"
   }
  ],
  "paramCaseMap": {
   "ss": [
    3,
    4,
    6,
    7,
    9,
    10,
    12,
    14,
    16,
    17,
    20,
    21,
    22,
    23
   ],
   "etq": [],
   "prob": [],
   "sol": [
    4,
    8,
    9,
    20,
    22,
    24
   ],
   "fu": [
    4,
    9,
    10
   ],
   "tag": [
    10,
    13
   ]
  }
 },
 "adeebh": {
  "name": "Adeeb_H",
  "initials": "AH",
  "color": "#9333ea",
  "cq": 77,
  "audits": 25,
  "ncf": 2,
  "totalErrors": 31,
  "params": {
   "ss": 16,
   "etq": 1,
   "prob": 1,
   "sol": 5,
   "fu": 1,
   "tag": 7
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Flagged in 16 of 25 audits: missed empathy (11), missing positive or ownership phrases (5), tone not inviting (3). This includes one NCF, where the customer was kept on a long hold, interrupted and not called back. Empathy was missed on 11 calls, so start every complaint with an apology."
   },
   {
    "cat": "tag",
    "label": "Tagging",
    "text": "Flagged in 7 of 25 audits: tagging missed or wrap timeout (7). Tag every call before the wrap time ends."
   },
   {
    "cat": "sol",
    "label": "Solution & Rec.",
    "text": "Flagged in 5 of 25 audits: incomplete information (3), ownership missing on resolution (1), not aware of latest update (1). This includes the second NCF: money back was raised on an exchange order and the refund timeline shared was wrong. Confirm the order type before raising any exception."
   }
  ],
  "cases": [
   {
    "query": "Order Tracking / Status",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has not received the delivery of the Order but the same has been marked delivered to the store where as the CX has update the address for the delivery is his residence address . No apology or empathy on call ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx is not able to raise the return for 15 days MB , Due to size issue and Retention tried but Cx reufnd only , TAT for the pick up and refund needs to be informed missed."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Cx needs to know the delivery status and the same has not been dispatched yet and Cx was irate on the same and Cx needs the delivery asap . JC informed the TAT for delivery ."
   },
   {
    "query": "Refund Status / Delay",
    "score": 0,
    "ncf": true,
    "date": "Call",
    "comment": "Due to non availability CX needs the Order to be cancelled and its an Exchange Order and the same is an exchange Order and Cx wish to exchange an place an New Order . JC said no forst and later checked for CE and approved and informed that product will be marked RTO and will with in 24 hrs the refund will be added to Cx profile , TAT was wrongly shared . Internal terms needs to avoided. CE has been raised for MB not for exchange where as the MB cant been done ."
   },
   {
    "query": "General Policy Query",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx wants to know whether she can make the purchase using the profile balance and make the purchase from the store . JC informed the details . Tagging Missed."
   },
   {
    "query": "Return Initiation / Request",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has raised an return for this Order and the same is not getting picked up and Cx said that once she receives the amount she will be visiting the store and will make the purchase . JC needs to check with the CX on the Store drop and missed to check the reason for the return and Retention needs to be tried . Need more paology on call for the delay happened."
   },
   {
    "query": "Shaya Order Status / Tracking",
    "score": 80,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has placed an Order and the same was cancelled due to QC issue (SHAYA) and Cx was looking for the same SKU nd JC informed that teh same SKU is not available right now and the Cx wants to have the Order placed . JC informed that he will check and call back and later JC informed the Order will be placed and Informed Cx too . Need mnore pology bec Cx was not happy with last exp and Tagging Missed."
   },
   {
    "query": "Order Tracking / Status",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx needs to know the Order details , JC informed that due to delay in transt the Order is getting delayed and will have the same delivered soon . Need apology on call for the delay in delivery happening ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx need MB nd JC tried for Retention but Cx needs refund only and pick up raised and TAT informed . Call was transfered to CSAT post informing the Cx ."
   },
   {
    "query": "Points / Loyalty Redemption (Xclusive / Encircle)",
    "score": 63,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has issue with the Xclusive points for the purchased done from Store , Hold needs to be worked on and Dead air on call to be avoided . JC raised SR for the same and on going ."
   },
   {
    "query": "Random Audit",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "Good work"
   },
   {
    "query": "Order Tracking / Status",
    "score": 63,
    "ncf": false,
    "date": "Call",
    "comment": "Cx purchased an order just 2 days ago, there's an engraving missing and finishing issues. Adeeb straight up went for repair resolutions, no empathy, no exchange pitched."
   },
   {
    "query": "Order Tracking / Status",
    "score": 83,
    "ncf": false,
    "date": "Call",
    "comment": "When cx said product broke within 15 days, JC should apologise."
   },
   {
    "query": "Order Tracking / Status",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Adeeb should enhance the tone and manner. Refrain from saying \" how do i say\" and use positive phrases."
   },
   {
    "query": "Order Tracking / Status",
    "score": 0,
    "ncf": true,
    "date": "Call",
    "comment": "cx wanted to clairfy the giftcard min purchase details. Failed to understand customer query, made the cx repeat the same info. interrupted the customer, please let them finish. Jc realised in the end to probe for store details, Jc informed the cx to visit the store and then call back, cx said aap baat karo fir mujhe bolo mai jaata hu. No callback found to the cx to notify this mistake."
   },
   {
    "query": "General Policy Query",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "failed to tag the lead"
   },
   {
    "query": "General Policy Query",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "should have given the info that the cx will get the bill in the email he or she can collect it from there"
   },
   {
    "query": "Order Cancellation",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "all info shared"
   },
   {
    "query": "Order Cancellation",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "failed to dispose the lead"
   },
   {
    "query": "Order Cancellation",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Customer wanted to cancel due to a revised discount/better offer; note that the audit reason is listed as Failed delivery, so verify the primary call context if needed. moneyback options should have been more clearer as cx had to ask if money will go to a/c or cl profile."
   },
   {
    "query": "General Policy Query",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "cx wanted clarifications for the refunded amount"
   },
   {
    "query": "Delivery related",
    "score": 81,
    "ncf": false,
    "date": "Call",
    "comment": "Customer's delivery date was missed by logistics, and the customer wanted same-day delivery for gifting; a ticket was raised and the customer was assisted"
   },
   {
    "query": "Credit Balance",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx order payment got failed JC informed the same was processed & the EDD will be same as per the timeline shared."
   },
   {
    "query": "Credit Balance",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Need to work on positive phrases, & empathy was missing"
   },
   {
    "query": "Refund Status / Delay",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Customer wanted the exchange amount refunded to the source account; the JC stated it was refunded to the customer even though it was still pending MB approval, leading to repeat calls over incorrect info. AOI: Verifying actual refund/approval status before updating the customer to prevent repeat calls."
   }
  ],
  "paramCaseMap": {
   "ss": [
    0,
    3,
    5,
    6,
    7,
    8,
    9,
    11,
    12,
    13,
    14,
    19,
    20,
    21,
    22,
    23
   ],
   "etq": [
    14
   ],
   "prob": [
    3
   ],
   "sol": [
    1,
    3,
    14,
    19,
    24
   ],
   "fu": [
    14
   ],
   "tag": [
    4,
    6,
    9,
    11,
    15,
    18,
    21
   ]
  }
 },
 "hudaa": {
  "name": "Huda_A",
  "initials": "HA",
  "color": "#9333ea",
  "cq": 69,
  "audits": 20,
  "ncf": 0,
  "totalErrors": 37,
  "params": {
   "ss": 15,
   "etq": 1,
   "prob": 3,
   "sol": 8,
   "fu": 3,
   "tag": 7
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Flagged in 15 of 20 audits: missed empathy (7), tone not inviting (5), missing positive or ownership phrases (1). Speak clearly and with confidence, and apologise first on delays and returns."
   },
   {
    "cat": "sol",
    "label": "Solution & Rec.",
    "text": "Flagged in 8 of 20 audits: ownership missing on resolution (4), not aware of latest update (2), missed retention (1). Refresh your process knowledge on POP, gift cards and refunds, and raise the request yourself while the customer is on the line."
   },
   {
    "cat": "tag",
    "label": "Tagging",
    "text": "Flagged in 7 of 20 audits: tagging missed or wrap timeout (7). Make tagging the last step of every call before the wrap time ends."
   }
  ],
  "cases": [
   {
    "query": "General Policy Query",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx said that she has enrolled for 2 POPs by mistake and she needs to cancel the one that she has enrolled today . 21st Dec . JC informed he Cx that she will check and call back . Where as the JC was suppose to inform that once POP is enrolled the same cant been cancelled . Tagging Missed ."
   },
   {
    "query": "Order Tracking / Status",
    "score": 50,
    "ncf": false,
    "date": "Call",
    "comment": "Order status is on 02nd Jan but the Cx needs the Order delivered on 28th Dec since its an Bday gift and Cx needs the delivery asap . It an MTO Order and the TAT for the Order dispatch will be 15 days and mostly Order cant be dispatched before that ."
   },
   {
    "query": "Return Initiation / Request",
    "score": 56,
    "ncf": false,
    "date": "Call",
    "comment": "Cx wish to have the product returned and the TP delivered but the same has bene damaged by the Cx by mistake and needs to know what can been done . Cx was asking for the Video for the TP packing , Cx asked for the Store drop instead of the same JC was suppose to inform the same to the Cx . Rush on call to be avoided. No reason checked for the retutrn and no Retention effort on call ."
   },
   {
    "query": "Repair Status / Logistics",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Cx needs the repair update on the Order # EZJPRMLN15C8K-JM and its getting delayed . JC checked and informed the TAT . Need apologise for the delayed happened and SR raised by JC . Repair has bene completed on 17th Dec. Tagging Missed."
   },
   {
    "query": "Order Tracking / Status",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Cx needs to know regarding the Order delivery status . SR raised and cx has received an fake update from the Courier Partner. Call was disconnected and JC called the Cx and informed the update and WA connectivity informed . Need to use more positive phrases on call ."
   },
   {
    "query": "Shaya Order Status / Tracking",
    "score": 38,
    "ncf": false,
    "date": "Call",
    "comment": "Cx said that post placing the Order the delivery date ha sbeen changed , SHAYA product . JC said that i possible will have the same delivered if not on the next day and no empathy and ownership on call and JC needs to work on rushing on call . Tagging Missed."
   },
   {
    "query": "Order Tracking / Status",
    "score": 80,
    "ncf": false,
    "date": "Call",
    "comment": "Due to the delay in delivery Cx was irate and Order was delivered on the same day evening . Need to owe empathy on call for the delay happened . Call back done by JC but missed by Cx and JC missed to share the SMS for with the reason for the call back ."
   },
   {
    "query": "Order Tracking / Status",
    "score": 60,
    "ncf": false,
    "date": "Call",
    "comment": "Cx needs to know the status of the Order delivery for the Gold Coin and JC checked and informed that the same will be delivered soon and informed that will call back but due to no response SMS was to be sent but missed to share . BOD. Order delivered on the same day.."
   },
   {
    "query": "15-Day Exchange",
    "score": 50,
    "ncf": false,
    "date": "Call",
    "comment": "Cx has the issue with the pick up of the Order and and exchange Order has been placed and Cx is yet to pay the balance amount and cx needs the Payment like but the Old Order is not yet picked up . JC was confused on the Order pick up with the Order delivery ."
   },
   {
    "query": "Refund Status / Delay",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Product has been picked up but the refund has not beenm processed . Cx Bank Account has not added in the profile since the refund was not processed and informed to the Cx to added the same . Need apology for the delay happened ."
   },
   {
    "query": "Refund Status / Delay",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Lead disposition and process knowledge. The lead was not disposed properly, indicating gaps in process familiarity that affected delivery confidence of the issue ."
   },
   {
    "query": "Refund Status / Delay",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Need to be crisp & clea,r Sounded feeble."
   },
   {
    "query": "Random Audit",
    "score": 88,
    "ncf": false,
    "date": "Call",
    "comment": "Need to be crisp & clea,r Sounded feeble."
   },
   {
    "query": "Random Audit",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "tone & manner needs improvement also failed to dispose the lead"
   },
   {
    "query": "15-Day Exchange",
    "score": 40,
    "ncf": false,
    "date": "Call",
    "comment": "cx exchanged one earring & the money was not credited to cx. JC connected cx for WA assistance & no proof was shared until 51 min in hang out."
   },
   {
    "query": "General Policy Query",
    "score": 38,
    "ncf": false,
    "date": "Call",
    "comment": "probe to understand in the initial of the call what gift card is it, what is writtern it it Or ask for SS to assist cx accordingly also failed to dispose the call. did not sound confident on the call lack of process knowledge."
   },
   {
    "query": "Refund Status / Delay",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Lack of empathy, conversations needs to be more polished,"
   },
   {
    "query": "Delivery related",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "cx was not aware that Cx will not be able to buy 22 kt with CTC,"
   },
   {
    "query": "Delivery related",
    "score": 75,
    "ncf": false,
    "date": "Call",
    "comment": "Dot say let me check if it is possible or not Insted just say I will check & update u"
   },
   {
    "query": "Delivery related",
    "score": 100,
    "ncf": false,
    "date": "Call",
    "comment": "shaya order showed a revised DD for 23 dec, JC assisted the cx woith the assurance the order will be delivered by 5th"
   }
  ],
  "paramCaseMap": {
   "ss": [
    2,
    4,
    5,
    6,
    7,
    8,
    9,
    11,
    12,
    13,
    14,
    15,
    16,
    17,
    18
   ],
   "etq": [
    2
   ],
   "prob": [
    1,
    2,
    8
   ],
   "sol": [
    1,
    2,
    5,
    7,
    8,
    10,
    14,
    15
   ],
   "fu": [
    6,
    7,
    14
   ],
   "tag": [
    0,
    1,
    3,
    5,
    10,
    13,
    15
   ]
  }
 }
};
const PARAM_LABELS = {"ss": "Soft Skills", "etq": "Etiquette", "prob": "Probing", "sol": "Solution & Rec.", "fu": "Follow Up", "tag": "Tagging"};
const PARAM_SHORT = {"ss": "Soft Skills", "etq": "Etiquette", "prob": "Probing", "sol": "Solution", "fu": "Follow Up", "tag": "Tagging"};
const PARAM_COLORS = {"ss": "#ea580c", "etq": "#db2777", "prob": "#2563eb", "sol": "#dc2626", "fu": "#16a34a", "tag": "#7c3aed"};
