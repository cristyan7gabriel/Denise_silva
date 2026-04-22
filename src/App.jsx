import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, X, Instagram, Mail, MapPin, ArrowRight, ChevronDown, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [openFaq, setOpenFaq] = React.useState(null);

  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const specialtiesRef = useRef(null);
  const testimonialsRef = useRef(null);
  const faqRef = useRef(null);
  const locationRef = useRef(null);
  const contactRef = useRef(null);

  const WHATSAPP_URL = "https://wa.me/5531991616109?text=Olá,%20Dra.%20Denise!%20Gostaria%20de%20agendar%20uma%20consulta.";

  const faqs = [
    {
      question: "Como eu entro em contato?",
      answer: "Você pode clicar em qualquer botão 'Agendar' nesta página para ser direcionado ao meu WhatsApp. Lá agendamos o melhor horário para você."
    },
    {
      question: "Em quanto tempo tenho resultados?",
      answer: "Os primeiros resultados na disposição e qualidade do sono costumam aparecer nas primeiras semanas. Resultados de composição corporal variam de paciente para paciente, mas são consistentes quando há adesão ao plano."
    },
    {
      question: "Funciona para quem tem problemas de saúde?",
      answer: "Sim! Como nutricionista clínica, atendo diversas patologias como diabetes, hipertensão, síndrome do intestino irritável, entre outras."
    },
    {
      question: "O que é um transtorno alimentar?",
      answer: "São condições psicológicas e comportamentais severas associadas à alimentação, como anorexia, bulimia e compulsão alimentar. Requerem acompanhamento nutricional humanizado e multidisciplinar."
    },
    {
      question: "Funciona pra quem treina?",
      answer: "Com certeza. O plano é totalmente ajustado à sua rotina de treinos para otimizar a performance, recuperação muscular e alcance da hipertrofia/definição."
    }
  ];

  const testimonials = [
    {
      name: "Mariana C.",
      text: "A Denise mudou completamente minha relação com a comida. Consegui emagrecer sem aquelas restrições absurdas que eu fazia antes. Maravilhosa!"
    },
    {
      name: "Rafael S.",
      text: "Profissional excelente. Ajustou minha dieta para os treinos e finalmente consegui os resultados de hipertrofia que buscava."
    },
    {
      name: "Luiza M.",
      text: "Acolhimento define. Em nenhum momento me senti julgada. As orientações são super fáceis de seguir no dia a dia. Recomendo de olhos fechados."
    }
  ];

  useEffect(() => {
    // Animação inicial Hero
    gsap.fromTo(".hero-text > *", 
      { y: 50, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power3.out", delay: 0.2 }
    );
    gsap.fromTo(".hero-img", 
      { scale: 0.95, opacity: 0 }, 
      { scale: 1, opacity: 1, duration: 1.5, ease: "power2.out", delay: 0.5 }
    );

    // Scroll Animado para Seções
    const sections = ['.about-section', '.specialty-card', '.testimonial-card', '.faq-section', '.location-section', '.contact-section'];
    sections.forEach(selector => {
      gsap.utils.toArray(selector).forEach(item => {
        gsap.fromTo(item, 
          { y: 40, opacity: 0 },
          { 
            y: 0, 
            opacity: 1, 
            duration: 0.8, 
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 90%",
              toggleActions: "play none none none"
            }
          }
        );
      });
    });
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="min-h-screen bg-cream text-charcoal selection:bg-sage selection:text-white overflow-x-hidden pt-20">
      
      {/* Navbar Minimalista */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-cream/90 backdrop-blur-md border-b border-sage-light/30">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="font-serif text-2xl md:text-3xl font-medium tracking-wide text-charcoal">
            Denise Silva
          </a>
          
          <div className="hidden md:flex space-x-8 items-center text-sm uppercase tracking-widest font-medium text-charcoal-light">
            <a href="#sobre" className="hover:text-coral transition-colors duration-300">Sobre</a>
            <a href="#especialidades" className="hover:text-coral transition-colors duration-300">Especialidades</a>
            <a href="#duvidas" className="hover:text-coral transition-colors duration-300">Dúvidas</a>
            <a href="#clinica" className="hover:text-coral transition-colors duration-300">Clínica</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="bg-sage text-white px-6 py-2 rounded-full hover:bg-sage-dark transition-colors duration-300">
              Agendar
            </a>
          </div>

          <button className="md:hidden text-charcoal" onClick={toggleMenu}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-cream border-t border-sage-light/30 shadow-lg py-6 px-6 flex flex-col space-y-6 text-center">
            <a href="#sobre" onClick={toggleMenu} className="font-serif text-xl text-charcoal">Sobre Mim</a>
            <a href="#especialidades" onClick={toggleMenu} className="font-serif text-xl text-charcoal">Especialidades</a>
            <a href="#duvidas" onClick={toggleMenu} className="font-serif text-xl text-charcoal">Dúvidas Frequentes</a>
            <a href="#clinica" onClick={toggleMenu} className="font-serif text-xl text-charcoal">Clínica</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-block bg-sage text-white px-6 py-3 rounded-full hover:bg-sage-dark mt-4">
              Agendar Consulta
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section Editorial */}
      <section className="relative max-w-7xl mx-auto px-6 pt-12 pb-24 md:pt-24 lg:pb-32 flex flex-col-reverse md:flex-row items-center justify-between gap-12" ref={heroRef}>
        <div className="w-full md:w-1/2 hero-text flex flex-col items-start space-y-6 z-10">
          <span className="uppercase tracking-widest text-xs md:text-sm font-semibold text-coral">Nutricionista Clínica & Esportiva</span>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.1] font-medium text-charcoal">
            Sua saúde, <br />
            <span className="italic text-sage-dark">Equilíbrio</span> e <br />
            Performance.
          </h1>
          <p className="text-charcoal-light font-sans text-base md:text-lg max-w-md leading-relaxed mt-4">
            Acompanhamento nutricional individualizado e humanizado para emagrecimento, hipertrofia e qualidade de vida.
          </p>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="mt-8 flex items-center space-x-3 bg-charcoal text-cream px-8 py-4 rounded-full hover:bg-coral transition-colors duration-500 group">
            <span className="text-sm uppercase tracking-wide font-medium">Marcarmos uma Consulta</span>
            <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
        
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <div className="hero-img relative w-[90%] md:w-[85%] lg:w-[480px] aspect-[4/5] rounded-[30px] overflow-hidden shadow-2xl">
            <img 
              src="/fotos/denise.png" 
              alt="Dra. Denise Silva" 
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 border border-cream/20 rounded-[30px]"></div>
          </div>
        </div>
      </section>

      {/* Quem sou eu - Editorial */}
      <section id="sobre" className="bg-cream-dark py-24" ref={aboutRef}>
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16 lg:gap-24 about-section">
          <div className="w-full lg:w-5/12">
            <div className="aspect-[3/4] w-full rounded-tl-full rounded-tr-full overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 shadow-xl border-8 border-cream">
              <img src="/fotos/denise.png" alt="Denise Silva no consultório" className="w-full h-full object-cover" />
            </div>
          </div>
          
          <div className="w-full lg:w-7/12 flex flex-col space-y-6">
            <div className="flex items-center space-x-4 mb-4">
              <div className="h-px w-12 bg-sage"></div>
              <span className="text-sage-dark uppercase tracking-widest text-sm">CRN: 12345/MG</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal">
              Conheça a <span className="italic text-coral">Nutri</span>
            </h2>
            <div className="font-sans text-charcoal-light space-y-4 text-base md:text-lg leading-relaxed">
              <p>
                Sou apaixonada por nutrição e por como os alimentos podem transform o nosso corpo e a nossa mente. Diferente das dietas restritivas, acredito que uma boa nutrição precisa ser sustentável, respeitando suas individualidades e sua rotina.
              </p>
              <p>
                Focada em nutrição clínica e esportiva, meu objetivo não é apenas prescrever planos, mas sim te ensinar a se nutrir melhor, tratando questões como emagrecimento e obesidade através do acolhimento.
              </p>
              <p>
                A reeducação alimentar pode ser leve, prazerosa e, principalmente, duradoura. Se você busca performance, cura ou simplesmente aprender a comer melhor, estou aqui para trilhar esse caminho com você!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Especialidades - Cards Minimalistas */}
      <section id="especialidades" className="py-24 max-w-7xl mx-auto px-6 overflow-hidden" ref={specialtiesRef}>
        <div className="text-center mb-16 specialty-card">
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-4">Especialidades</h2>
          <p className="text-charcoal-light max-w-2xl mx-auto text-lg">Abordagens adaptadas às suas reais necessidades biológicas e emocionais.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Emagrecimento",
              desc: "Acompanhamento sem radicalismos, focando em melhorar a composição corporal e ensinar hábitos duradouros sem excluir seus alimentos favoritos."
            },
            {
              title: "Hipertrofia",
              desc: "Nutrição esportiva voltada para o ganho de massa muscular, aliando estratégias pontuais para otimizar os seus resultados nos treinos."
            },
            {
              title: "Transtornos Alimentares",
              desc: "Uma abordagem gentil e humanizada para reconstruir um relacionamento saudável e equilibrado com a comida e o próprio corpo."
            }
          ].map((spec, i) => (
            <div key={i} className="specialty-card bg-white p-10 rounded-2xl hover:shadow-2xl transition-shadow duration-500 border border-sage-light/20 flex flex-col group">
              <span className="text-5xl font-serif text-sage-light mb-6 opacity-30 group-hover:opacity-60 group-hover:text-coral transition-colors block">0{i + 1}.</span>
              <h3 className="font-serif text-2xl lg:text-3xl text-charcoal mb-4 group-hover:text-sage-dark transition-colors">{spec.title}</h3>
              <p className="font-sans text-charcoal-light leading-relaxed mb-8 flex-grow">{spec.desc}</p>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="flex items-center text-sm font-semibold uppercase tracking-wider text-coral hover:text-charcoal transition-colors">
                Agendar
                <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-2 transition-transform" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-24 bg-cream-dark" ref={testimonialsRef}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 testimonial-card">
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal">Avaliações <span className="italic text-sage-dark">dos Pacientes</span></h2>
            <p className="text-charcoal-light mt-4">O que dizem os pacientes que já transformaram suas vidas com a nossa metodologia.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testi, i) => (
              <div key={i} className="testimonial-card bg-cream p-10 rounded-2xl shadow-sm border border-sage-light/10">
                <div className="flex text-coral mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} size={20} fill="#E07A5F" />)}
                </div>
                <p className="font-sans text-charcoal-light text-lg italic mb-6 leading-relaxed">"{testi.text}"</p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-sage rounded-full flex items-center justify-center text-white font-serif text-xl border-2 border-white shadow-sm">
                    {testi.name.charAt(0)}
                  </div>
                  <span className="font-medium text-charcoal">{testi.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dúvidas Frequentes FAQ */}
      <section id="duvidas" className="py-24 max-w-3xl mx-auto px-6" ref={faqRef}>
        <div className="faq-section text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal">
            Perguntas mais <span className="italic text-sage-dark">frequentes</span><br/>
            feitas por meus pacientes
          </h2>
        </div>
        <div className="space-y-4 faq-section">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-sage-light/20 pb-4">
              <button 
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex justify-between items-center py-4 text-left font-sans text-lg md:text-xl font-medium text-charcoal hover:text-coral transition-colors"
                aria-expanded={openFaq === i}
              >
                <span>{faq.question}</span>
                <ChevronDown className={`transform transition-transform duration-300 text-sage-dark ${openFaq === i ? 'rotate-180' : ''}`} />
              </button>
              <div 
                className={`overflow-hidden transition-all duration-500 ease-in-out ${openFaq === i ? 'max-h-64 opacity-100 mb-4' : 'max-h-0 opacity-0'}`}
              >
                <p className="text-charcoal-light leading-relaxed pr-8">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Minha Clínica (Endereço) */}
      <section id="clinica" className="py-24 bg-cream-dark" ref={locationRef}>
        <div className="max-w-5xl mx-auto px-6 text-center location-section">
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-4">Minha <span className="italic text-sage-dark">Clínica</span></h2>
          <p className="text-charcoal-light text-lg mb-12">Estou localizada no bairro <strong>Cidade Nova</strong>. Ofereço consultas presenciais e virtuais para sua conveniência.</p>
          
          <div className="w-full h-[400px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white mb-10">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3751.2727196395277!2d-43.935824523910385!3d-19.891823937105263!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa69a039d91fbad%3A0xe67db50ac56bb67f!2sR.%20Dr.%20Pl%C3%ADnio%20de%20Morais%2C%20565%20-%20Cidade%20Nova%2C%20Belo%20Horizonte%20-%20MG%2C%2031170-170!5e0!3m2!1spt-BR!2sbr!4v1713809228512!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Endereço Consultório Dra. Denise Silva"
            ></iframe>
          </div>
          
          <div className="flex flex-col items-center justify-center space-y-4">
            <h3 className="font-serif text-3xl text-charcoal">Belo Horizonte, MG</h3>
            <div className="flex items-center space-x-2 text-charcoal-light">
              <MapPin size={20} className="text-coral" />
              <span>Rua Dr. Plínio de Morais, 565 - Cidade Nova</span>
            </div>
            <a 
              href="https://maps.app.goo.gl/L2yS3BuAogkcvfXt6" 
              target="_blank" 
              rel="noreferrer"
              className="text-sage-dark font-medium hover:text-coral transition-colors"
            >
              Abrir no Mapa
            </a>
          </div>
        </div>
      </section>

      {/* Contato Footer */}
      <footer id="contato" className="bg-charcoal text-cream pt-24 pb-12" ref={contactRef}>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 contact-section">
          
          <div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6">
              Vamos começar <br /> <span className="italic text-sage-light">juntos?</span>
            </h2>
            <p className="text-cream/80 max-w-sm mb-10 text-lg">
              Estou pronta para te receber e montarmos um plano para a sua melhor versão.
            </p>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-block bg-sage hover:bg-white hover:text-charcoal text-cream font-medium px-8 py-4 rounded-full transition-all duration-300">
              Chamar no WhatsApp
            </a>
          </div>

          <div className="flex flex-col space-y-8 md:pl-16 border-l border-cream/10 md:border-cream/10">
            <div>
              <h4 className="text-sm uppercase tracking-widest text-sage mb-4">Contato</h4>
              <p className="text-xl font-serif mb-1">(31) 99161-6109</p>
              <p className="text-cream/60">contato@dradenisesilva.ficticio.com.br</p>
            </div>
            
            <div>
              <h4 className="text-sm uppercase tracking-widest text-sage mb-4">Endereço</h4>
              <p className="flex flex-col text-cream/80">
                <span>Rua Dr. Plínio de Morais, 565</span>
                <span>Cidade Nova - Belo Horizonte, MG</span>
              </p>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-widest text-sage mb-4">Redes Sociais</h4>
              <div className="flex items-center space-x-4">
                <a href="https://instagram.com/dra.denisesilva_ficticio" target="_blank" rel="noreferrer" className="bg-white/5 p-3 rounded-full hover:bg-coral transition-colors">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-cream/10 flex flex-col md:flex-row justify-between items-center text-sm text-cream/50">
          <p>© {new Date().getFullYear()} Dra. Denise Silva. Todos os direitos reservados.</p>
          <p className="mt-2 md:mt-0">Criado com foco em alta performance visual.</p>
        </div>
      </footer>
      
    </div>
  );
};

export default App;
