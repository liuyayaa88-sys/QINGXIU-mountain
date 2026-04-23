import { motion } from "motion/react";
import { ArrowRight, Leaf, Map, Camera } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen relative selection:bg-flax/30 selection:text-burgundy text-ink font-serif">
      <div className="bg-grain"></div>

      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] w-full flex items-center justify-center overflow-hidden border-b border-ink/10">
        <div className="absolute inset-0 w-full h-full bg-cream-dark">
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2000"
            alt="青秀山远景"
            className="w-full h-full object-cover vintage-img object-center opacity-80"
          />
          {/* Immersive UI Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-burgundy/60 to-transparent"></div>
          <div className="absolute inset-0 bg-ink/10 mix-blend-overlay"></div>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-12 flex flex-col items-center text-center mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <span className="text-cream uppercase tracking-widest text-xs md:text-sm font-sans font-bold mb-4 block drop-shadow-md">
              Nan Ning · Guang Xi
            </span>
          </motion.div>

          <motion.h1
            className="text-6xl md:text-8xl lg:text-[10rem] text-cream mb-6 tracking-tighter leading-[0.85] drop-shadow-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          >
            青秀山<br/>
            <span className="italic text-5xl md:text-7xl lg:text-[8rem] text-cream/90 font-light">寻绿纪</span>
          </motion.h1>

          <motion.p
            className="text-sm md:text-base font-sans tracking-wide text-cream/90 max-w-xl font-light mt-8 mb-12 drop-shadow-md leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          >
            在喧嚣城市中，为你保留一片能够自由呼吸的绿洲。无需远行，此刻即达自然。
          </motion.p>

          <motion.button
            className="group relative flex items-center justify-center bg-burgundy text-cream px-10 py-5 overflow-hidden shadow-xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          >
            <div className="absolute top-0 left-0 w-full h-full bg-burgundy-dark translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            <span className="relative flex items-center gap-3 font-sans text-xs tracking-[0.2em] uppercase font-bold">
              立即预订 <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </motion.button>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <span className="text-cream text-[10px] uppercase tracking-[0.3em] font-sans font-bold opacity-80">Explore</span>
          <motion.div 
            className="w-[1px] h-12 bg-cream/50"
            animate={{ scaleY: [0, 1, 0], originY: [0, 0, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          />
        </motion.div>
      </section>

      {/* Value Propositions / core selling points */}
      <section className="py-24 md:py-32 container mx-auto px-6 md:px-12 relative z-10 bg-cream-dark">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24 flex flex-col items-center text-center md:items-start md:text-left"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] font-sans font-bold text-burgundy opacity-70 mb-4 block">Highlights</span>
          <h2 className="text-4xl md:text-6xl text-ink tracking-tighter mb-6">自然赋予的<br/><span className="italic text-burgundy">三个理由</span></h2>
          <div className="w-16 h-[1px] bg-ink/20"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Card 1 */}
          <motion.div
            className="relative group rounded-none overflow-hidden h-[500px]"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0 }}
          >
            <img
              src="https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=800&auto=format&fit=crop"
              alt="城市绿肺"
              className="absolute inset-0 w-full h-full object-cover vintage-img group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 border-t border-cream/20 bg-ink/40 backdrop-blur-sm">
              <div className="flex items-end justify-between border-b border-cream/20 pb-3 mb-4">
                <h3 className="text-3xl italic text-cream">01. 城市绿肺</h3>
                <span className="text-[10px] font-sans opacity-70 text-cream uppercase tracking-widest">Lush Garden</span>
              </div>
              <p className="font-sans text-cream/80 text-xs tracking-wider leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                深吸一口气，让千亩森林的负氧离子洗涤都市的疲倦，寻回内心的平静。
              </p>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            className="relative group rounded-none overflow-hidden h-[500px] md:mt-12"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img
              src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=800&auto=format&fit=crop"
              alt="花园景观"
              className="absolute inset-0 w-full h-full object-cover vintage-img group-hover:scale-105 transition-transform duration-1000 bg-flax/20"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 border-t border-cream/20 bg-ink/40 backdrop-blur-sm">
              <div className="flex items-end justify-between border-b border-cream/20 pb-3 mb-4">
                <h3 className="text-3xl italic text-cream">02. 花园景观</h3>
                <span className="text-[10px] font-sans opacity-70 text-cream uppercase tracking-widest">Aesthetics</span>
              </div>
              <p className="font-sans text-cream/80 text-xs tracking-wider leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                四季更迭，繁花似锦。在这里，每一个快门都是一幅浑然天成的油画。
              </p>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            className="relative group rounded-none overflow-hidden h-[500px]"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <img
              src="https://images.unsplash.com/photo-1519865885898-a54a6f2c7eea?q=80&w=800&auto=format&fit=crop"
              alt="文化与地标"
              className="absolute inset-0 w-full h-full object-cover vintage-img group-hover:scale-105 transition-transform duration-1000 bg-flax/20"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 border-t border-cream/20 bg-ink/40 backdrop-blur-sm">
              <div className="flex items-end justify-between border-b border-cream/20 pb-3 mb-4">
                <h3 className="text-3xl italic text-cream">03. 文化地标</h3>
                <span className="text-[10px] font-sans opacity-70 text-cream uppercase tracking-widest">Heritage</span>
              </div>
              <p className="font-sans text-cream/80 text-xs tracking-wider leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                龙象塔影，古刹晨钟。步履之间，既是自然风光，也是南宁的城市记忆。
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Immersive Day Section */}
      <section className="py-24 bg-cream text-ink border-y border-ink/10 relative z-10">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row items-stretch gap-16 lg:gap-24">
            <motion.div
              className="lg:w-1/2 relative w-full aspect-[4/5] bg-flax overflow-hidden shadow-2xl "
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <img
                src="https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=1200&auto=format&fit=crop"
                alt="在青秀山的一天体验"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 border border-ink/5 m-4 pointer-events-none"></div>
            </motion.div>

            <motion.div
              className="lg:w-1/2 flex flex-col justify-center py-12"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <span className="text-[10px] tracking-widest font-sans font-bold uppercase text-burgundy mb-8 block">
                A Day in Qingxiu
              </span>
              <h2 className="text-5xl md:text-6xl lg:text-7xl text-ink tracking-tighter mb-10 leading-[1.1]">
                将时间慢下来，<br />
                <span className="text-burgundy italic text-4xl md:text-5xl lg:text-6xl">刚刚好。</span>
              </h2>
              
              <div className="flex items-start gap-6 mb-12">
                <div className="w-[1px] h-32 bg-ink/20 mt-2 shrink-0"></div>
                <div className="font-sans text-ink-light text-sm tracking-wide font-light leading-loose space-y-6">
                  <p>
                    清晨，伴着鸟啼在绿叶丛中醒来，薄雾还未完全散去，阳光已将树影拉长。
                  </p>
                  <p>
                    午后，找一处开阔的草坪席地而坐，读两页闲书，或仅仅是发呆，任微风拂过面颊，感受这座城市独有的慢节奏。
                  </p>
                  <p>
                    傍晚，登上龙象塔，看夕阳余晖染红了江流，城市的霓虹初上，而你此刻正居于风景之中，独享这一份宁静。
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-center bg-cream-dark p-6 border border-ink/5">
                <div className="w-12 h-12 border border-burgundy/30 rounded-full flex items-center justify-center text-burgundy shrink-0">
                  <span className="font-serif italic text-xl">Q</span>
                </div>
                <div className="flex flex-col justify-center">
                  <span className="text-xs tracking-widest uppercase font-sans font-bold text-ink mb-1">轻松·自然·慢生活</span>
                  <span className="text-[10px] font-sans text-ink/50 uppercase tracking-widest">Relaxed & Natural</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Action CTA Section */}
      <section className="py-0 relative z-10">
        <div className="flex flex-col lg:flex-row h-auto lg:h-[600px]">
          {/* Left Side: Image */}
          <div className="lg:w-1/2 relative h-[400px] lg:h-full overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=2000"
              alt="森林步道"
              className="w-full h-full object-cover vintage-img border-r border-ink/10"
            />
            <div className="absolute inset-0 bg-burgundy/20 mix-blend-overlay"></div>
          </div>

          {/* Right Side: CTA Content */}
          <div className="lg:w-1/2 bg-cream-dark p-12 lg:p-24 flex flex-col justify-between">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl md:text-7xl text-ink tracking-tighter mb-8 leading-[0.9]">
                这个周末，<br />
                <span className="italic text-burgundy">给自己放个短假。</span>
              </h2>
              <p className="font-sans text-sm text-ink-light mb-12 tracking-wide leading-relaxed max-w-md">
                抛开繁杂的待办事项，去山里吹吹风。最好的风景，往往就在身边。
              </p>
            </motion.div>

            <motion.div
              className="bg-burgundy p-8 lg:p-10 text-cream relative group cursor-pointer overflow-hidden mt-auto shadow-2xl"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="absolute top-0 left-0 w-full h-full bg-burgundy-dark translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              <div className="relative flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] font-sans font-bold mb-2 opacity-70">Reservation</p>
                  <h4 className="text-3xl lg:text-4xl tracking-tighter">立即预订行程</h4>
                </div>
                <div className="w-16 h-16 border border-cream/30 rounded-full flex items-center justify-center group-hover:bg-cream group-hover:text-burgundy transition-all duration-300">
                  <ArrowRight className="w-6 h-6 transform -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-cream py-16 border-t border-ink/20 relative z-10">
        <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center md:items-end gap-10">
          <div className="flex flex-col items-center md:items-start gap-4">
            <span className="font-serif text-3xl italic text-burgundy tracking-tight">青秀山</span>
            <div className="flex gap-6 text-[10px] uppercase font-sans tracking-widest font-bold text-ink/70">
              <a href="#" className="hover:line-through transition-all">观景点</a>
              <a href="#" className="hover:line-through transition-all">文化季</a>
              <a href="#" className="hover:line-through transition-all">交通指南</a>
            </div>
          </div>
          
          <div className="text-[10px] font-sans tracking-widest uppercase text-ink/40 text-center md:text-right flex flex-col gap-2">
            <p>© {new Date().getFullYear()} QINGXIUSHAN NATURA</p>
            <p>南宁市青秀区凤岭南路6号</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
