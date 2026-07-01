import { Heart } from "lucide-react";

const STORY = [
  { title: "The Day We Met", caption: "26 June... woh din jab hum pehli baar mile the. Aaj bhi us din ko yaad karta hu toh face par smile aa jaati hai. Hum dono Rockstar movie dekhne gaye the, aur sach kahu toh mai bahut zyada nervous tha. Dil itni tez dhadak raha tha jaise koi race chal rahi ho. Mujhe samajh hi nahi aa raha tha ki kya bolu aur kaise behave karu. Lekin jitna nervous tha, utna hi khush bhi tha kyunki mai aapke sath tha. Movie toh bas ek bahana tha, asli yaad toh aapke saath bitaye hue woh moments hai. Us din mujhe bas itna pata tha ki aapke saath rehna accha lag raha hai. Ab jab bhi 26 June aata hai, mujhe woh pehli mulaqat, woh nervousness aur aapki woh presence yaad aa jaati hai. Shayad us din mujhe nhi pata tha, lekin wahi din meri sabse khoobsurat memories ki shuruaat ban gaya. ❤️✨", date: "Chapter One" },
  { title: "Our First Long Conversation", caption: "Mujhe aaj bhi hamari pehli long conversation yaad hai. Pata hi nahi chala ki waqt kaise nikal gaya. Jab mai aapse baat kar raha tha, to mai apne aas-paas ki har cheez bhool gaya tha. Bas aapki baatein aur aapki awaaz hi meri duniya ban gayi thi us waqt. ❤️Aapki awaaz itni pyaari aur sukoon dene wali thi ki dil kar raha tha bas sunta hi rahu. Har baar jab aap kuch bolti thi, main aur zyada aapki baato mein kho jaata tha. Mujhe yaad hai ki us conversation ke baad bhi main kaafi der tak sirf aapke baare mein sochta raha tha. Shayad usi din mujhe ehsaas hua tha ki aap sirf ek normal person nahi ho, aap meri smile ki wajah banne lagi ho.Woh pehli lambi baat mere liye sirf ek conversation nhi thi, balki ek aisi memory thi jise mai kabhi nhi bhool sakta. Agar mujhe us moment ko dobara jeene ka mauka mile, toh main bina soche phir se wahi baatein aapke saath karna chahunga. ❤️✨🥀.", date: "Chapter Two" },
  { title: "Our Favorite Memory", caption: "Wese toh hamari bohot saari favorite memories hai, or shayad isi liye kisi ek ko choose karna mushkil hai. Kabhi Bansera mein baarish ke waqt saath bheegna aur bachhon ki tarah khelna yaad aata hai, toh kabhi woh pehli kiss yaad aati hai jisme romance se zyada hasi thi. 😂❤️Aur phir woh moments bhi yaad aate hain jab hum mazaak-mazaak mein ladte the, ek dusre ko chaate maarte the aur phir khud hi hansne lag jaate the. Shayad kisi aur ko yeh sab normal lage, lekin mere liye yeh sab memories bahut special hai. Kyunki in moments mei sirf pyaar hi nhi tha, balki dosti, pagalpan, hasi aur woh comfort bhi tha jo sirf tumhare saath milta hai.Jab bhi mai hamare saath bitaye hue pal yaad karta hu, mujhe ehsaas hota hai ki meri favorite memory koi ek moment nhi hai. Meri favorite memory har woh pal hai jo maine aapke saath jiya hai. Baarish mein bheegna, saath hansna, chhoti-chhoti baaton par ladna aur phir maan jaana — yeh sab milkar meri sabse khoobsurat yaade ban gayi hai. ❤️✨🥀. Meri favorite memory koi ek din nhi, balki aapke saath bitaya hua har woh pal hai jisme mai dil se khush tha.❤️‍🩹", date: "Chapter Three" },
  { title: "Our First Kiss", caption: "Hamari first kiss bilkul unexpected thi. Na humne usse plan kiya tha, na hi socha tha ki woh moment itna special ban jayega. Sab kuch itna naturally hua ki aaj bhi uske baare mein soch kar smile aa jaati hai. ❤️Mujhe yaad hai us waqt hum dono thode nervous bhi the aur thodi hasi bhi aa rahi thi. Shayad isi wajah se woh moment aur bhi zyada cute ban gaya tha. Woh koi perfect movie scene jaisa nhi tha, lekin mere liye usse zyada perfect kuch ho hi nhi sakta tha. Hum dono ki hasi, woh sharmana, aur phir woh ek pal... sab kuch itna genuine aur real tha.Sabse khaas baat yeh thi ki us kiss mein sirf attraction nhi tha, usmein pyaar, trust aur ek dusre ke liye care thi. Woh bhut pure aur innocent moment tha, jise mai hamesha apne dil ke kareeb rakhunga. Jab bhi us din ko yaad karta hu, mujhe sirf ek hi cheez yaad aati hai — kitna khush tha main us waqt, aur kitna special tha woh pal hamare liye. ❤️", date: "Chapter Four" },
  { title: "Every Beautiful Moment After That", caption: "Main jaanta hu ki maine aapko bohot baar hurt kiya hai. Kai baar meri galtiya, meri baate ya mere actions ki wajah se aapko dukh pohocha, aur us baat ka mujhe hamesha regret rahega. Mai perfect nhi hu, maine mistakes ki hai, lekin ek cheez jo kabhi nhi badli, woh hai tumhare liye mera pyaar. ❤️Shayad mai hamesha sahi tareeke se apne emotions express nai kar paaya, lekin jitna pyaar mai apkse karta hu, utna shayad mai kabhi kisi or se nhi kar paunga. Aap meri zindagi ka woh hissa ho jise mai kabhi khona nhi chahta.Mai bas itna chahta hu ki aane wale har din mein aap mere saath raho. Mai aapke saath hasna chahta hu, aapke saath ladna chahta hu, aapko manana chahta hu, aur aapke saath naye memories banana chahta hu. Mai aapke haath pakad kar poori zindagi apke saath chalna chahta hu. ❤️Chahe kitni bhi mushkile aaye, meri ek hi khwahish hai  ki har khushi aur har takleef mein hum saath rahe. Kyunki mere liye home koi jagah nhi hai, aap ho. ❤️✨🥀I love you, and I always will. ❤️‍🩹🥺✨.", date: "Forever" },
];

export function OurStory() {
  return (
    <section id="story" className="relative py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-20">
          <p className="font-script text-2xl text-gradient-romantic mb-3">our journey</p>
          <h2 className="font-display text-5xl md:text-6xl font-light">Our <em className="shimmer-gold">Story</em></h2>
        </header>

        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-pink to-transparent hidden md:block" />

          <div className="space-y-16">
            {STORY.map((item, i) => (
              <div
                key={item.title}
                className={`relative grid md:grid-cols-2 gap-8 items-center ${i % 2 ? "md:[direction:rtl]" : ""}`}
              >
                <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 top-1/2 hidden md:flex">
                  <div className="w-4 h-4 rounded-full bg-pink glow-pink" />
                </div>

                <div className="[direction:ltr]">
                  {/* <div className="glass rounded-2xl aspect-[4/3] flex items-center justify-center overflow-hidden group hover:glow-pink transition-all duration-500">
                    <div className="text-center p-8">
                      <Heart className="w-10 h-10 mx-auto mb-3 text-pink fill-pink/30" />
                      <p className="text-sm text-muted-foreground">Add your photo here</p>
                    </div>
                  </div>  */}
                  <div className="glass rounded-2xl aspect-[4/3] overflow-hidden group hover:glow-pink transition-all duration-500">
                    <img
                      src={`/photos/${i + 21}.jpg`}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                </div>

                <div className="[direction:ltr]">
                  <p className="font-script text-xl text-accent mb-2">{item.date}</p>
                  <h3 className="font-display text-3xl md:text-4xl mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
