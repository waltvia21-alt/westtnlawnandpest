/*Blog post content for tools/build_blog.mjs.

Each post: slug (URL), title (<title> tag, ~60 chars), description (meta, ~150 chars),
h1, sub (hero line), tag, summary (blog index card), date (YYYY-MM-DD), optional image
(path from site root, for schema), body (HTML; links to site pages start with ../),
faq (list of (question, answer)), cta_title, cta_text.
*/

export const POSTS = [
    // ------------------------------------------------------------------
    {
        "slug": "when-to-apply-pre-emergent-west-tennessee",
        "title": "When to Apply Pre-Emergent in West Tennessee | Jackson, TN",
        "description": "The right pre-emergent timing for Jackson and West Tennessee lawns: soil temperatures, spring and fall windows, and the mistakes that let crabgrass through.",
        "h1": "When to Apply Pre-Emergent in West Tennessee",
        "sub": "Timing is everything. Here's when Jackson-area lawns need it, and why the calendar alone gets it wrong.",
        "tag": "Weed Control",
        "summary": "Soil temperature, not the calendar, decides when crabgrass sprouts. Here are the spring and fall windows for Jackson-area lawns and the mistakes that waste a treatment.",
        "date": "2026-12-11",
        "body": `
      <p>One of the most common lawn complaints in spring: <em>"I put down weed preventer and still got crabgrass."</em> Usually the product was fine. The timing was off. Pre-emergent herbicide only works if it's in the soil <strong>before</strong> weed seeds sprout, and in West Tennessee that window opens earlier than most people think.</p>

      <h2>What Pre-Emergent Actually Does</h2>
      <p>A pre-emergent forms a thin chemical barrier in the top layer of soil. When a weed seed germinates, the tiny root hits that barrier and the seedling dies before you ever see it. That means two things:</p>
      <ul>
        <li><strong>It does nothing to weeds you can already see.</strong> Those need a post-emergent treatment.</li>
        <li><strong>Too late is the same as never.</strong> Once crabgrass has sprouted, the barrier can't stop it.</li>
      </ul>

      <h2>Spring Timing: Watch the Soil, Not the Calendar</h2>
      <p>Crabgrass starts germinating when soil temperatures at about a 2-inch depth average around <strong>55&deg;F for several days in a row</strong>. University of Tennessee Extension puts the target timing for West Tennessee at <strong>late February to early March</strong>, and it shifts a little from year to year.</p>
      <p>A warm February can push that window two or three weeks earlier. A cold, wet one can push it later. That's why we time our first application to soil temperatures instead of a fixed date.</p>
      <div class="callout">
        <p><strong>Rule of thumb for West Tennessee:</strong> UT Extension's cue is to get your spring pre-emergent down <strong>before the last forsythia blooms fall</strong>. When those yellow forsythia bushes start blooming, soil temperatures are climbing and it's time.</p>
      </div>

      <h3>Why One Spring Application Usually Isn't Enough</h3>
      <p>Most pre-emergents give roughly 12 to 16 weeks of control, depending on the product and rate. But our summers are long, and crabgrass and goosegrass keep germinating into early summer. UT Extension's recommended approach is a <strong>split application</strong>: a first round at a lower labeled rate, then a <strong>second round 6 to 8 weeks later</strong>, which stretches the barrier further into the season.</p>

      <h2>Fall Timing: The Application Most People Skip</h2>
      <p>The weeds that make a Bermuda lawn look patchy and green-and-brown all winter, like annual bluegrass (Poa annua), henbit, chickweed, and lawn burweed, <strong>sprout in the fall</strong>, not the spring. These weeds start germinating once soil temperatures drop below about 70&deg;F, so in West Tennessee a fall pre-emergent should go down in <strong>late August to mid-September</strong>, before that happens.</p>
      <p>Skip it, and you'll spend the winter and next spring fighting weeds that could have been stopped before they started. (We wrote more about those in our guide to <a href="winter-weeds-dormant-bermuda-lawn-west-tennessee">winter weeds in dormant Bermuda lawns</a>.)</p>

      <h2>Quick Timing Chart for Jackson-Area Lawns</h2>
      <div class="table-wrap">
        <table>
          <tr><th>Application</th><th>Typical window</th><th>Main targets</th></tr>
          <tr><td>Spring, first round</td><td>Late Feb &ndash; early March</td><td>Crabgrass, goosegrass, summer annual broadleaf weeds</td></tr>
          <tr><td>Spring, follow-up</td><td>6 to 8 weeks after the first (about April)</td><td>Late crabgrass and goosegrass flushes</td></tr>
          <tr><td>Fall</td><td>Late Aug &ndash; mid-Sept</td><td>Poa annua, henbit, chickweed, lawn burweed</td></tr>
        </table>
      </div>

      <h2>5 Mistakes That Let Weeds Through</h2>
      <ol>
        <li><strong>Waiting until you see weeds.</strong> By then, it's too late for pre-emergent to help.</li>
        <li><strong>Not watering it in.</strong> Most products need rain or irrigation soon after application to move into the soil. Follow the label for how much and how soon.</li>
        <li><strong>Skipping the edges.</strong> Crabgrass loves the hot strip along driveways, sidewalks, and curbs. Those spots need full coverage.</li>
        <li><strong>Seeding at the same time.</strong> Most pre-emergents stop grass seed from sprouting too. If you plan to seed bare spots, talk to us first about timing.</li>
        <li><strong>Only doing spring.</strong> Without a fall application, winter weeds get a free pass.</li>
      </ol>

      <h2>Do It Yourself or Hire It Out?</h2>
      <p>You can absolutely buy pre-emergent at a farm store and spread it yourself. The hard parts are hitting the timing, using the right rate for your grass type, and getting even coverage. If you'd rather not think about it, pre-emergent is built into every one of our <a href="../services/jackson-tn-weed-control">weed control programs</a>, timed to local soil temperatures and paired with spot treatments for anything that slips through.</p>
`,
        "faq": [
            ["Is it too late to put down pre-emergent in April?",
             "For the first round, usually yes. UT Extension's target for West Tennessee is late February to early March, and crabgrass often starts sprouting by April. A late application can still stop later flushes, but crabgrass that's already up will need a post-emergent treatment."],
            ["Can I apply pre-emergent on a dormant Bermuda lawn?",
             "Yes. Late winter, while Bermuda is still brown, is exactly when the spring application should go down."],
            ["Does pre-emergent kill existing weeds?",
             "No. It only stops seeds from sprouting. Weeds you can already see need a post-emergent herbicide."],
        ],
        "cta_title": "Want It Timed Right This Spring?",
        "cta_text": "We schedule pre-emergent by soil temperature across Jackson and West Tennessee. Get a free quote before the window opens.",
    },
    // ------------------------------------------------------------------
    {
        "slug": "winter-weeds-dormant-bermuda-lawn-west-tennessee",
        "title": "Winter Weeds in Dormant Bermuda Lawns | West Tennessee Guide",
        "description": "Why your brown Bermuda lawn has green weeds in winter, how to identify Poa annua, henbit, chickweed and burweed, and the best time to treat in West Tennessee.",
        "h1": "Green Weeds in a Brown Bermuda Lawn: A West Tennessee Winter Guide",
        "sub": "If your lawn is brown but dotted with bright green clumps, those aren't grass. Here's what they are and how to stop them.",
        "tag": "Weed Control",
        "summary": "Your Bermuda is supposed to be brown in winter. The bright green clumps aren't. How to identify the common winter weeds in Jackson-area lawns and when to treat them.",
        "date": "2026-12-11",
        "image": "images/result-dormant-vs-weeds.jpg",
        "body": `
      <p>From about November through March, Bermuda grass across Jackson and West Tennessee goes dormant and turns tan. That's normal and healthy. What isn't normal is a lawn that's brown with <strong>patches of bright green weeds</strong> scattered through it. Those are winter annual weeds, and the dormant season is actually the best time to deal with them.</p>

      <figure>
        <img src="../images/result-dormant-vs-weeds.jpg" alt="Dormant Bermuda lawn in West Tennessee treated with fall pre-emergent in the foreground, with a green, weedy untreated area behind it" width="1000" height="1333" loading="lazy" />
        <figcaption>A West Tennessee yard in winter. The clean, tan dormant Bermuda up front got our fall pre-emergent. The green area in the back didn't, and that green is winter weeds, not grass.</figcaption>
      </figure>

      <h2>The Usual Suspects</h2>
      <h3>Annual Bluegrass (Poa annua)</h3>
      <p>Light green, soft clumps that stand out sharply against brown Bermuda. In early spring it pushes up small whitish seed heads, even when mowed short. It drops thousands of seeds, so a little Poa this year means a lot more next year.</p>

      <h3>Henbit and Purple Deadnettle</h3>
      <p>Square stems, scalloped leaves, and small purple or pink flowers in late winter. If a lawn or field near you turns purple in February and March, it's usually one of these two.</p>

      <h3>Common Chickweed</h3>
      <p>Low, mat-forming weed with small, smooth, bright green leaves and tiny white star-shaped flowers. It thrives in shady, moist spots.</p>

      <h3>Lawn Burweed (Spurweed)</h3>
      <p>Low and feathery, looking a bit like parsley. It's easy to ignore in winter, but in late spring it forms <strong>sharp, spiny burs</strong> that hurt bare feet and stick to pets. Once those spines harden, the damage is done. Extension services across the South recommend treating burweed in <strong>winter, roughly December through February</strong>, while it's small and before the spines form.</p>

      <h3>Wild Onion and Wild Garlic</h3>
      <p>Thin, grass-like leaves growing in clumps, often taller than the lawn, with a strong onion smell when mowed. Their waxy leaves make them harder to control, so they usually take more than one treatment.</p>

      <h2>Why Winter Is the Best Time to Treat</h2>
      <ul>
        <li><strong>The weeds are small and actively growing</strong>, so they take up treatment well.</li>
        <li><strong>The Bermuda is asleep.</strong> Treating weeds while the turf is dormant lets us clean up the lawn without stressing your grass, so it greens up into open space instead of competing with weeds.</li>
        <li><strong>You stop next year's seeds.</strong> Killing winter weeds before they flower and seed in March means fewer of them next fall.</li>
      </ul>
      <p>Treatment needs a reasonably mild day. Many weed control products work best when it's above about 50&deg;F, so we watch for mild stretches, and West Tennessee usually has plenty of them even in January.</p>

      <figure>
        <img src="../images/result-dormant-spray.jpg" alt="Clean, evenly dormant Bermuda lawn with no winter weeds in front of a brick home in the Jackson, Tennessee area" width="1000" height="1333" loading="lazy" />
        <figcaption>What you want in winter: an even, tan dormant lawn with no green weed patches.</figcaption>
      </figure>

      <h2>What About Weed-and-Feed in Winter?</h2>
      <p>Skip it. Fertilizing dormant Bermuda doesn't help the grass, since it isn't growing, and it mostly feeds the weeds. Bermuda shouldn't get nitrogen until it greens up in spring. We break that timing down in our <a href="bermuda-grass-fertilizer-schedule-west-tennessee">Bermuda fertilizer schedule for West Tennessee</a>.</p>

      <h2>Stop Them Before They Start Next Year</h2>
      <p>The cheapest winter weed is the one that never sprouts. A <a href="when-to-apply-pre-emergent-west-tennessee">fall pre-emergent application</a> in late August to mid-September stops most of these weeds before they ever show up. Combine that with winter spot treatment and the lawn stays clean and even all season.</p>
      <p>Both are part of our <a href="../services/jackson-tn-weed-control">weed control programs</a> for lawns in Jackson, Medina, Humboldt, Milan, Three Way, and across West Tennessee.</p>
`,
        "faq": [
            ["Is my Bermuda grass dead or just dormant?",
             "If it went brown evenly after the first hard frosts in fall, it's almost certainly dormant. It will start greening up in spring as the soil warms, usually from late April into May in West Tennessee. If patches stay brown well after the rest of the lawn is green, give us a call and we'll take a look."],
            ["Can I just mow the winter weeds down?",
             "Mowing keeps them shorter but won't kill them, and Poa annua and burweed can still seed at mowing height. Treatment is the only way to really get rid of them."],
            ["Should I overseed my Bermuda with ryegrass for winter color?",
             "You can, but it competes with the Bermuda as it tries to green up in spring, and it rules out the fall pre-emergent that keeps winter weeds out. For most homeowners we recommend a clean, dormant lawn instead."],
        ],
        "cta_title": "Green Clumps in a Brown Lawn?",
        "cta_text": "We treat winter weeds across Jackson and West Tennessee. Call or request a free quote and we'll take a look.",
    },
    // ------------------------------------------------------------------
    {
        "slug": "bermuda-grass-fertilizer-schedule-west-tennessee",
        "title": "Bermuda Grass Fertilizer Schedule for West Tennessee Lawns",
        "description": "When to fertilize Bermuda grass in Jackson and West Tennessee, month by month: green-up timing, summer feeding, when to stop, and why a soil test matters.",
        "h1": "Bermuda Grass Fertilizer Schedule for West Tennessee",
        "sub": "Feed it when it's growing, stop before it sleeps. A month-by-month plan for Jackson-area lawns.",
        "tag": "Lawn Fertilization",
        "summary": "Feeding Bermuda too early is one of the most common lawn mistakes we see. A month-by-month schedule for Jackson-area Bermuda, plus when lime comes in.",
        "date": "2026-12-11",
        "body": `
      <p>Bermuda grass is the most common lawn grass in Jackson and across West Tennessee, and for good reason: it loves our hot summers and handles heavy traffic. But it has one rule that a lot of homeowners (and big-box store fertilizer bags) get wrong: <strong>Bermuda should only be fed while it's actively growing.</strong></p>

      <h2>The Big Mistake: Fertilizing Too Early</h2>
      <p>The first warm weekend in March, everyone wants to "wake up" the lawn. But nitrogen applied while Bermuda is still mostly brown doesn't help the grass. It feeds the cool-season weeds that are already growing, and it can push tender growth right before a late frost.</p>
      <div class="callout">
        <p><strong>Wait for green-up.</strong> In West Tennessee, Bermuda usually greens up from <strong>late April into May</strong> as the soil warms. Give it its first real feeding once the lawn has mostly greened up and you've mowed it a time or two.</p>
      </div>

      <h2>Month-by-Month Schedule</h2>
      <div class="table-wrap">
        <table>
          <tr><th>When</th><th>What to do</th></tr>
          <tr><td><strong>Late Feb &ndash; March</strong></td><td>Pre-emergent weed control. <strong>No nitrogen yet.</strong> Good time for a soil test.</td></tr>
          <tr><td><strong>Late April &ndash; May</strong></td><td>First feeding after green-up. This is when Bermuda starts growing hard.</td></tr>
          <tr><td><strong>June</strong></td><td>Feed again. Bermuda is in peak growth. Water deeply during dry spells.</td></tr>
          <tr><td><strong>July</strong></td><td>Feed again if the lawn is watered or rain is steady. Slow-release nitrogen helps prevent burn in the heat.</td></tr>
          <tr><td><strong>August</strong></td><td>Last nitrogen feeding of the year, by mid-August.</td></tr>
          <tr><td><strong>Late Aug &ndash; Oct</strong></td><td>Fall pre-emergent (late Aug &ndash; mid-Sept). No more nitrogen. Potassium if a soil test calls for it, to help the grass harden off for winter.</td></tr>
          <tr><td><strong>Nov &ndash; Feb</strong></td><td>Dormant. Treat winter weeds; no fertilizer. Lime, if needed, can go down any time.</td></tr>
        </table>
      </div>

      <h2>How Much Nitrogen Does Bermuda Need?</h2>
      <p>University of Tennessee Extension lists Bermuda as a high-nitrogen grass, needing about <strong>&frac12; to 1&frac12; pounds of actual nitrogen per 1,000 square feet per month of active growth</strong>. UT's example calendar for a well-kept, irrigated Bermuda lawn uses <strong>four feedings a year</strong>, like the schedule above. Lower-maintenance lawns can get by on less.</p>
      <p>"Actual nitrogen" isn't the same as pounds of product. A 50-pound bag of 16-4-8 contains 8 pounds of nitrogen (16%). That's enough for about 8,000 square feet at 1 pound per 1,000.</p>

      <h2>Why Stop in Late Summer?</h2>
      <p>Nitrogen late in the season keeps Bermuda pushing soft, leafy growth when it should be storing energy for winter. That can make it more prone to winter injury and to diseases like spring dead spot, which shows up as dead circles in the lawn each spring. Cutting off nitrogen by mid-August lets it go into dormancy strong.</p>

      <h2>Don't Skip the Soil Test (and Lime)</h2>
      <p>Most soils around Jackson trend <strong>acidic</strong> over time. Bermuda does best in slightly acidic to neutral soil, roughly pH 6.0 to 7.0. When pH drops too low, the grass can't use the fertilizer you're paying for, so the lawn stays thin no matter how much you feed it.</p>
      <p>A soil test tells you your pH and whether you need lime, phosphorus, or potassium. You can get one through your county UT Extension office (Madison County's is in Jackson), or we include soil testing in all of our annual <a href="../services/jackson-tn-lawn-fertilization">lawn fertilization programs</a>.</p>

      <h2>What About Zoysia and Fescue?</h2>
      <ul>
        <li><strong>Zoysia</strong> follows a similar calendar to Bermuda but generally needs less nitrogen.</li>
        <li><strong>Tall fescue</strong> is the opposite: it's a cool-season grass that should be fed mainly in <strong>fall</strong>, with little or no nitrogen in summer.</li>
      </ul>
      <p>Not sure what you have? We'll identify it for free during a lawn inspection.</p>
`,
        "faq": [
            ["Should I fertilize my Bermuda lawn in March?",
             "Generally no. In West Tennessee, Bermuda is still mostly dormant in March. Put down pre-emergent then, and wait until the lawn has greened up in late April or May to fertilize."],
            ["What's the best fertilizer for Bermuda grass in Tennessee?",
             "One that matches your soil test. UT Extension suggests that during active growth, Bermuda gets a fertilizer with more nitrogen than phosphorus or potassium (a ratio like 3-1-2 or 4-1-3), with at least 30% slow-release nitrogen."],
            ["Does Bermuda grass need lime?",
             "Often, in West Tennessee. Many local soils are acidic enough that lime improves how well the grass uses fertilizer. A soil test will tell you for sure and how much to apply."],
        ],
        "cta_title": "Want a Plan Built for Your Soil?",
        "cta_text": "Our fertilization programs start with a soil test and follow the Bermuda calendar above. Free quotes for Jackson and West Tennessee.",
    },
    // ------------------------------------------------------------------
    {
        "slug": "mole-control-west-tennessee",
        "title": "Moles in Your Lawn? West Tennessee Mole Control Guide",
        "description": "How to tell if you have moles, why they show up in Jackson-area lawns, which home remedies don't work, and why trapping is the reliable fix.",
        "h1": "Moles in Your West Tennessee Lawn: What Works and What Doesn't",
        "sub": "Raised tunnels, dirt mounds, squishy ground. Here's what's going on underground and how to actually fix it.",
        "tag": "Mole Control",
        "summary": "Castor oil, vibrating stakes, chewing gum: we hear about them all. Here's how to confirm you have moles, why they picked your yard, and what actually gets rid of them.",
        "date": "2026-12-11",
        "body": `
      <p>Moles are one of the most frustrating lawn problems in West Tennessee. You can go to bed with a nice lawn and wake up to raised ridges running across the yard. Moist soil full of earthworms and grubs is ideal mole habitat, and plenty of yards around Jackson and Madison County have exactly that.</p>

      <h2>Is It Moles, Voles, or Something Else?</h2>
      <div class="table-wrap">
        <table>
          <tr><th>Sign</th><th>Moles</th><th>Voles</th></tr>
          <tr><td>Raised ridges in the lawn</td><td>Yes, the classic sign</td><td>No; they make surface runways</td></tr>
          <tr><td>Volcano-shaped dirt mounds</td><td>Yes, with no open hole</td><td>No</td></tr>
          <tr><td>Small open holes, about golf-ball size</td><td>No</td><td>Yes</td></tr>
          <tr><td>Chewed plant roots and bulbs</td><td>No; moles eat insects and worms</td><td>Yes</td></tr>
          <tr><td>Narrow surface trails through grass</td><td>No</td><td>Yes</td></tr>
        </table>
      </div>
      <p>If you see raised tunnels and soft, spongy spots underfoot, you almost certainly have the eastern mole, the species common across Tennessee.</p>

      <h2>Why Did Moles Pick My Yard?</h2>
      <p><strong>Food.</strong> Moles eat earthworms, grubs, and other soil insects, and they eat a lot of them. Healthy, well-watered lawns with good soil are full of food, so a mole problem often means your soil is doing well.</p>
      <p>Moles are most active near the surface when the soil is moist: <strong>spring and fall</strong> are the busiest seasons in West Tennessee. In summer heat and winter cold they move deeper, but on mild, wet winter days like we often get here, fresh tunnels can pop up any time.</p>

      <h2>Home Remedies That Rarely Work</h2>
      <ul>
        <li><strong>Castor oil granules and sprays.</strong> They may move a mole a few feet for a while, but they don't remove it.</li>
        <li><strong>Vibrating or sonic stakes.</strong> Moles live with lawn mowers, traffic, and footsteps, and these devices haven't been shown to work reliably.</li>
        <li><strong>Chewing gum, mothballs, or a hose in the tunnel.</strong> Old tricks that don't solve the problem, and mothballs aren't labeled or safe for lawn use.</li>
        <li><strong>Grub control alone.</strong> It helps long-term by reducing food, but moles mainly eat earthworms, so killing grubs by itself won't make an active mole leave.</li>
      </ul>

      <h2>What Actually Works: Trapping</h2>
      <p>Moles are territorial, and a single mole can tunnel through a big part of a yard. The reliable way to fix the problem is to <strong>remove the mole</strong>, and the most effective way to do that is trapping in an active tunnel.</p>
      <p>The key word is <em>active</em>. Many tunnels are used once and abandoned. To find the main runways:</p>
      <ol>
        <li>Step down lightly on a few sections of tunnel to flatten them.</li>
        <li>Mark them with a flag or stick.</li>
        <li>Check them 24 to 48 hours later. The ones that are raised again are active runways. Those are where traps go.</li>
      </ol>
      <p>Tunnels that run along fences, driveways, sidewalks, and the edge of flower beds are often main travel routes and good trap spots.</p>

      <h2>Why New Moles Show Up Later</h2>
      <p>When one mole is removed, its territory eventually opens up to the neighbors' moles. That's why we include follow-up monitoring visits in our mole program, so new activity gets caught early instead of after the yard is torn up again.</p>

      <h2>Getting Help in Jackson and West Tennessee</h2>
      <p>Our <a href="../services/jackson-tn-mole-control">mole control program</a> maps the active runways on your property, sets professional traps in the right spots, and includes follow-up visits. Most yards are cleared in one to three visits, and if activity comes back within 30 days, we come back at no charge.</p>
`,
        "faq": [
            ["What time of year are moles worst in Tennessee?",
             "Spring and fall, when the soil is moist and moles feed close to the surface. In West Tennessee they can show up on mild, wet days any time of year."],
            ["Do moles eat grass roots?",
             "No. Moles eat earthworms, grubs, and insects. The damage comes from tunneling, which lifts and dries out the grass roots. If plant roots and bulbs are being chewed, that's more likely voles."],
            ["How many moles are in my yard?",
             "Usually fewer than people expect. One or two moles can create a surprising amount of tunneling across an average yard."],
        ],
        "cta_title": "Tired of Stepping in Mole Tunnels?",
        "cta_text": "We trap moles across Jackson and West Tennessee, with follow-up visits included. Call or get a free quote.",
    },
    // ------------------------------------------------------------------
    {
        "slug": "fleas-and-ticks-in-winter-west-tennessee",
        "title": "Do Fleas and Ticks Die in Winter? West Tennessee Answer",
        "description": "Why fleas and ticks stay active through West Tennessee winters, where they hide in your yard, and how to cut down on them before spring.",
        "h1": "Do Fleas and Ticks Die in Winter in West Tennessee?",
        "sub": "Short answer: not really. Our mild winters let both stick around. Here's what that means for your yard, pets, and family.",
        "tag": "Flea & Tick Control",
        "summary": "A few cold snaps don't wipe out fleas and ticks here. Where they survive in your yard, when they come back strong, and what you can do about it now.",
        "date": "2026-12-11",
        "body": `
      <p>A lot of people assume the first hard freeze takes care of fleas and ticks until spring. In places with long, deep winters, that's closer to true. In West Tennessee, it isn't. Our winters swing between short cold snaps and stretches of 50- and 60-degree days, and both pests are built to ride that out.</p>

      <h2>Ticks: Active on Any Mild Day</h2>
      <p>Ticks don't die off in winter. They shelter in leaf litter, tall grass, and brush, and come out looking for a host whenever temperatures warm up. The Tennessee Department of Health notes that the <strong>blacklegged tick (deer tick)</strong> can bite any time of year when temperatures are above freezing.</p>
      <p>Other common West Tennessee ticks, like the <strong>lone star tick</strong> and <strong>American dog tick</strong>, are quieter in winter but come back fast as things warm up in March and April. The ticks you see in spring didn't move in for the season; they spent the winter in your yard and the woods around it.</p>

      <h2>Fleas: Hiding Out, Not Gone</h2>
      <p>Adult fleas don't handle a hard freeze well outdoors, but the immature stages survive in protected spots: under decks, in crawl spaces, in shaded leaf litter, and anywhere pets or wildlife bed down. Fleas also ride indoors on pets, where they're perfectly comfortable all winter.</p>
      <p>Wildlife keeps the cycle going. <strong>Raccoons, opossums, stray cats, and deer</strong> all carry fleas and ticks, and they're moving through Jackson-area yards all winter long.</p>

      <h2>Where Fleas and Ticks Hide in Your Yard</h2>
      <ul>
        <li>Leaf piles and leaf litter along fences and tree lines</li>
        <li>Tall grass and brush at the edge of the lawn</li>
        <li>Under decks, porches, and outbuildings</li>
        <li>Shady, damp areas under shrubs</li>
        <li>Wherever your dog likes to lie down outside</li>
      </ul>

      <h2>What You Can Do This Winter</h2>
      <ol>
        <li><strong>Ask your vet about year-round flea and tick prevention.</strong> Many veterinarians recommend not taking winters off in a mild climate like ours.</li>
        <li><strong>Clean up leaf litter</strong> along fences and beds, especially where your yard meets woods.</li>
        <li><strong>Keep the lawn edges trimmed</strong> and cut back overgrown brush. Ticks wait on tall vegetation for something to brush past.</li>
        <li><strong>Block off crawl spaces and under-deck areas</strong> where wildlife may be bedding down.</li>
        <li><strong>Check yourself, your kids, and your pets</strong> after time in wooded or brushy areas, even in winter.</li>
      </ol>

      <h2>Get Ahead of Spring</h2>
      <p>Flea and tick numbers build quickly once spring warms up, and it's much easier to keep them down from the start than to knock back a full outbreak in June. A yard treatment program that starts in early spring targets the lawn edges, shady areas, and pet zones where they live.</p>
      <p>Our <a href="../services/jackson-tn-flea-tick-control">flea and tick control</a> service covers yards in Jackson, Medina, Humboldt, Milan, Bells, Alamo, and the surrounding area. If you'd also like fewer spiders and crawling insects around the house, ask about pairing it with <a href="../services/jackson-tn-perimeter-pest-control">perimeter pest control</a>.</p>
`,
        "faq": [
            ["How cold does it have to be to kill ticks?",
             "There isn't a single number. Ticks shelter in leaf litter and soil, which protects them from cold snaps, and blacklegged ticks can be active on any winter day that's above freezing, which is common in West Tennessee."],
            ["Should I keep my dog on flea and tick medicine in winter?",
             "Many veterinarians recommend year-round prevention in places with mild winters like West Tennessee. Check with your vet for your pet's specific needs."],
            ["When should yard flea and tick treatments start?",
             "In West Tennessee, early spring, around March, before populations start building. Starting early is easier than catching up later in the season."],
        ],
        "cta_title": "Want a Yard You Don't Have to Worry About?",
        "cta_text": "Flea and tick yard treatments across Jackson and West Tennessee. Call or get a free quote.",
    },
]
