// // let abcd=document.getElementsByClassName("abcd");
// // console.log(abcd);
// // let abcd=document.querySelector("h1");
// // let h1=document.querySelector("h1");
// // console.log(h1);
// // h1.innerHTML="<>hey</>";
// // console.dir(h1);

// // let a=document.querySelector("a");

// //set Attribute
// // a.setAttribute("href","https://www.google.com");

// //get Attribute
// // let a=document.querySelector("a");
// // console.log(a.getAttribute("href"));

// //create element-append-baad,prepend-pehle aayega
// // let h1=document.createElement("h1");
// // h1.textContent="I aam here";
// // document.querySelector("body").prepend(h1);


// // let h1=document.createElement("h1");
// // h1.textContent="I aam here";
// // document.querySelector("div").prepend(h1);
// // h1.style.color="red"
// // // h1.classList.remove("huck");
// // h1.classList.add("huck")
// // h1.classList.toggle("huck")


// //event->kutch action hua site pae
// //event-listener->action ka reaction hona

// //element.addEventListener("event name",function() {})
// // let p=document.querySelector("p");
// // p.addEventListener("click",function(){
// //     p.style.color="green";
// // });

// // let p=document.querySelector("p");
// // function click(){
// //     p.style.color="green";
// // }
// // p.addEventListener("click",click);
// // p.removeEventListener("click",click);


// // let inp=document.querySelector("input");
// // inp.addEventListener("input",function(dets){
// //     if(dets.data != null){
// //         console.log(dets.data);
// //     }
// // });


// // let sel=document.querySelector("select");
// // let device=document.querySelector("#device");
// // sel.addEventListener("change",function(dets){
// //     device.textContent=`${dets.target.value} Device Selected`;
// //     // console.log(dets.target.value);
// // });


// // let btn=document.querySelector("#btn");
// // let fileinp=document.querySelector("#fileinp");
// // btn.addEventListener("click", function(){
// //     fileinp.click();
// // });
// // fileinp.addEventListener("change",function(dets){
// //     const file=dets.target.files[0];
// //     if(file){
// //         btn.textContent=file.name;
// //     }
// // });




// let form=document.querySelector("form");
// form.addEventListener("submit", function(dets){
//     dets.preventDefault();
// });

























/* ==========================================================================
   BHARATOS INTEGRATED STATE CORE & OMNICHANNEL DISPATCH LOGIC
   ========================================================================== */

// Polymorphic Multi-Vertical Database Matrix (Combines 3 Different Industries)
const hyperAppDatabase = [
    // Vertical 1: Quick Commerce (E-Commerce Order Logic)
    { id: "QC-101", name: "Organic Basmati Grain Supply (5KG)", category: "qcommerce", desc: "Premium instant grocery supply node dispatched via hyper-local hubs.", price: 499, metaLabel: "Stock: 42 units" },
    { id: "QC-102", name: "Gourmet Espresso Roast Bean", category: "qcommerce", desc: "Freshly roasted single origin beans available for 10-minute transit.", price: 750, metaLabel: "Stock: 18 units" },
    
    // Vertical 2: Mobility Engine (Cab Booking Route Logics)
    { id: "MB-201", name: "Premium Sedan EV Cab [City Core]", category: "mobility", desc: "Top-rated electric vehicle dispatch for instant urban transport routing.", price: 320, metaLabel: "ETA: 3 Mins" },
    { id: "MB-202", name: "Intercity High-Speed SUV Cruiser", category: "mobility", desc: "Highway optimized larger cabins mapped for outstation processing routes.", price: 2450, metaLabel: "ETA: 12 Mins" },
    
    // Vertical 3: Public Utilities (Bill Contracts Execution Logics)
    { id: "UT-301", name: "National Grid Power Bill Settlement", category: "utilities", desc: "Link, fetch, and clear current consumer contract power grid liabilities instantly.", price: 1840, metaLabel: "Due: 4 Days" },
    { id: "UT-302", name: "Municipal Aqua-Supply Clearance", category: "utilities", desc: "Execute payment ledger for localized clean water pipeline distributions.", price: 450, metaLabel: "Due: Tomorrow" }
];

// Reactive Core State Registers
let universalStateCart = [];
let moduleCategoryActiveFilter = "all";
let engineSearchQuery = "";

// Selector Matrix Links
const masterGridContainer = document.querySelector("#masterGridContainer");
const compiledQueueContainer = document.querySelector("#compiledQueueContainer");
const globalBadgeCount = document.querySelector("#globalBadgeCount");
const handshakeCount = document.querySelector("#handshakeCount");
const aggregatedPrice = document.querySelector("#aggregatedPrice");
const omniSearchEngine = document.querySelector("#omniSearchEngine");
const navButtons = document.querySelectorAll(".nav-btn");
const moduleTitle = document.querySelector("#moduleTitle");
const masterDispatchBtn = document.querySelector("#masterDispatchBtn");

/* --------------------------------------------------------------------------
   APPLICATION CORE: Polymorphic UI Component Matrix Compiler
   -------------------------------------------------------------------------- */
function renderUniversalEcosystem() {
    masterGridContainer.innerHTML = "";

    // Comprehensive filter calculation matching text strings AND sidebar state categories
    const processedNodes = hyperAppDatabase.filter(node => {
        const categoryMatch = moduleCategoryActiveFilter === "all" || node.category === moduleCategoryActiveFilter;
        const searchMatch = node.name.toLowerCase().includes(engineSearchQuery.toLowerCase()) || 
                            node.desc.toLowerCase().includes(engineSearchQuery.toLowerCase());
        return categoryMatch && searchMatch;
    });

    if (processedNodes.length === 0) {
        masterGridContainer.innerHTML = `<div style="grid-column: 1/-1; color: var(--text-dim); text-align: center; padding: 40px;">No operational modules matching current criteria are registered.</div>`;
        return;
    }

    // Iterative compilation engine generating variant-optimized visual elements
    processedNodes.forEach(item => {
        const card = document.createElement("div");
        card.className = `poly-card ${item.category}`;
        
        // Define clean context button values dynamically based on data vertical type
        let actionTriggerString = "Add Item";
        if (item.category === "mobility") actionTriggerString = "Request Ride";
        if (item.category === "utilities") actionTriggerString = "Pay Invoice";

        card.innerHTML = `
            <div>
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span class="badge">${item.category === "qcommerce" ? "Grocery" : item.category === "mobility" ? "Cab" : "Utility"}</span>
                    <span style="font-size:0.75rem; font-family:monospace; color:var(--text-dim);">${item.metaLabel}</span>
                </div>
                <h3>${item.name}</h3>
                <p>${item.desc}</p>
            </div>
            <div class="action-container">
                <span style="font-size: 1.3rem; font-weight: 800; color: #fff;">₹${item.price.toLocaleString('en-IN')}</span>
                <button class="interactive-trigger-btn" onclick="mapModuleToUniversalCart('${item.id}')">${actionTriggerString}</button>
            </div>
        `;
        masterGridContainer.appendChild(card);
    });
}

/* --------------------------------------------------------------------------
   STATE CONTROLLER: Integrated Multiclass Data Aggregator Engine
   -------------------------------------------------------------------------- */
function mapModuleToUniversalCart(itemId) {
    const coreNodeReference = hyperAppDatabase.find(node => node.id === itemId);
    const cartPositionIndex = universalStateCart.findIndex(row => row.item.id === itemId);

    if (cartPositionIndex > -1) {
        // Quantize increment rule mutation logic
        universalStateCart[cartPositionIndex].quantity += 1;
    } else {
        universalStateCart.push({ item: coreNodeReference, quantity: 1 });
    }

    syncSuperAppStateAndRebuildUI();
}

function purgeModuleFromUniversalCart(itemId) {
    universalStateCart = universalStateCart.filter(row => row.item.id !== itemId);
    syncSuperAppStateAndRebuildUI();
}

function syncSuperAppStateAndRebuildUI() {
    compiledQueueContainer.innerHTML = "";
    let systemGrossAggatedValue = 0;
    let badgeMetricCounter = 0;
    
    // Unique Category Tracking Sets (To check distinct industry interactions)
    const distinctIndustrySet = new Set();

    universalStateCart.forEach(cartRow => {
        systemGrossAggatedValue += (cartRow.item.price * cartRow.quantity);
        badgeMetricCounter += cartRow.quantity;
        distinctIndustrySet.add(cartRow.item.category);

        const nodeRow = document.createElement("div");
        nodeRow.className = "queue-node-item";
        nodeRow.innerHTML = `
            <div>
                <h5>${cartRow.item.name}</h5>
                <span>₹${cartRow.item.price.toLocaleString('en-IN')} × ${cartRow.quantity}</span>
            </div>
            <button class="purge-node-btn" onclick="purgeModuleFromUniversalCart('${cartRow.item.id}')">Remove</button>
        `;
        compiledQueueContainer.appendChild(nodeRow);
    });

    // Write Computed Array Values back out to active elements strings
    globalBadgeCount.textContent = badgeMetricCounter;
    handshakeCount.textContent = `${distinctIndustrySet.size} Distinct Domain Hubs`;
    aggregatedPrice.textContent = `₹${systemGrossAggatedValue.toLocaleString('en-IN')}`;
}

/* --------------------------------------------------------------------------
   ROUTING TRIGGERS: Omnichannel Listeners & Search Processors
   -------------------------------------------------------------------------- */
navButtons.forEach(btn => {
    btn.addEventListener("click", function() {
        navButtons.forEach(b => b.classList.remove("active"));
        this.classList.add("active");

        moduleCategoryActiveFilter = this.getAttribute("data-core");
        moduleTitle.textContent = this.textContent;
        renderUniversalEcosystem();
    });
});

omniSearchEngine.addEventListener("input", (e) => {
    engineSearchQuery = e.target.value;
    renderUniversalEcosystem();
});

/* --------------------------------------------------------------------------
   COMPILATION EXECUTOR: Universal Manifest Dispatch Trigger
   -------------------------------------------------------------------------- */
masterDispatchBtn.addEventListener("click", () => {
    if (universalStateCart.length === 0) {
        alert("System Exception Error: Cannot process an empty universal state array manifest.");
        return;
    }

    // Heavy Complex Multi-Categorized Payload Mapping Architecture
    const centralizedPayloadPackage = {
        globalTransactionId: "BHRT-OS-" + crypto.randomUUID().slice(0, 8).toUpperCase(),
        systemTimestamp: new Date().toISOString(),
        compiledLedgerRows: universalStateCart.map(row => ({
            productIdCode: row.item.id,
            verticalMarketSegment: row.item.category,
            unitFinancialRate: row.item.price,
            quantityAssigned: row.quantity
        })),
        calculatedGrossValue: aggregatedPrice.textContent
    };

    console.log("=== BHARATOS SYSTEM OPERATIONAL MANIFEST PAYLOAD DISPATCHED ===");
    console.log(centralizedPayloadPackage);

    alert(`Universal Execution Successful!\nTransaction ID: ${centralizedPayloadPackage.globalTransactionId}\nCompiled bundle pushed to centralized state channels.`);
    
    // Clear State Memory and reload interface
    universalStateCart = [];
    syncSuperAppStateAndRebuildUI();
    renderUniversalEcosystem();
});

// App Initial Bootstrap Pipeline Trigger Hook
window.addEventListener("DOMContentLoaded", () => {
    renderUniversalEcosystem();
});