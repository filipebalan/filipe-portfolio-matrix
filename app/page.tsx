import { FaJava, FaAws, FaGithub, FaLinkedin, FaFileDownload, FaDocker, FaGitAlt, FaEnvelope } from 'react-icons/fa';
import { SiSpringboot, SiSpringsecurity, SiApachekafka, SiJsonwebtokens, SiJunit5, SiPostgresql, SiTypescript, SiJavascript } from 'react-icons/si';
import { TbSql } from 'react-icons/tb';

export default function Page() {
  return (
    <div className="flex flex-col gap-32 pb-32 max-w-4xl mx-auto mt-20 w-full relative z-10">
      
      {/* SEÇÃO: HOME */}
      <section id="home" className="min-h-[70vh] flex flex-col justify-center animate-in fade-in duration-1000 scroll-mt-24">
        <div className="flex items-center gap-2 mb-8 border border-[#00FF41]/30 w-fit px-4 py-2 rounded-sm bg-black/80 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00FF41] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00FF41]"></span>
          </span>
          <span className="text-xs tracking-widest uppercase text-[#00FF41]">System Ready // Open to Work</span>
        </div>

        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4 text-glow">
          Filipe<br/>Balan
        </h1>
        
        <h2 className="text-xl md:text-2xl text-zinc-400 mb-6 font-semibold tracking-wide">
          // BACKEND DEVELOPER | JAVA & EVENT-DRIVEN SYSTEMS
        </h2>
        
        <p className="text-zinc-400 mb-10 max-w-2xl leading-relaxed text-lg bg-black/70 p-5 border-l-2 border-[#00FF41] backdrop-blur-md rounded-r-lg shadow-lg">
          Transformando regras de negócio complexas em soluções seguras e escaláveis. 
          Foco absoluto em arquitetura limpa, resiliência de software e precisão técnica.
        </p>

        <div className="flex flex-wrap gap-4 font-mono text-sm">
          <a href="/Filipe_Balan_Curriculo.pdf" target="_blank" className="flex items-center gap-2 px-6 py-3 border border-[#00FF41] text-[#00FF41] hover:bg-[#00FF41] hover:text-black transition-all duration-300 font-bold bg-black/50 backdrop-blur-sm">
            <FaFileDownload size={18} /> Currículo
          </a>
          <a href="https://linkedin.com/in/filipebalan" target="_blank" className="flex items-center gap-2 px-6 py-3 border border-[#00FF41] text-[#00FF41] hover:bg-[#00FF41] hover:text-black transition-all duration-300 font-bold bg-black/50 backdrop-blur-sm">
            <FaLinkedin size={18} /> LinkedIn
          </a>
          <a href="https://github.com/filipebalan" target="_blank" className="flex items-center gap-2 px-6 py-3 border border-[#00FF41] text-[#00FF41] hover:bg-[#00FF41] hover:text-black transition-all duration-300 font-bold bg-black/50 backdrop-blur-sm">
            <FaGithub size={18} /> GitHub
          </a>
        </div>
      </section>

      {/* SEÇÃO: SOBRE MIM */}
      <section id="sobre" className="pt-24 scroll-mt-24">
        <h3 className="text-2xl md:text-3xl font-bold text-[#00FF41] mb-12 tracking-wider">SOBRE MIM</h3>
        
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center">
          <div className="md:w-[55%] flex flex-col gap-5 text-zinc-300 leading-relaxed text-[1.05rem] bg-zinc-900/40 backdrop-blur-xl p-8 rounded-xl border border-zinc-700/50 shadow-2xl relative z-20">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00FF41]/20 to-transparent"></div>
            
            <p>
              Direto de Teresina-PI para o mundo do código, sou um desenvolvedor backend que constrói a espinha dorsal de aplicações web — a parte que ninguém vê, mas que não pode falhar. Concilio minha graduação em Análise e Desenvolvimento de Sistemas pela Anhanguera com a imersão prática do Bootcamp Santander Backend Java.
            </p>
            <p>
              Não aprendi programação numa sala de empresa — aprendi discutindo código com outros devs num grupo de open source pelo Discord, e na teimosia de ir até o fim em cada projeto: não parar no tutorial, mas implementar de verdade, como o Transactional Outbox Pattern com Kafka que resolvi pra evitar inconsistência entre sistemas. Acredito que bom código é como boa música — os dois exigem ritmo, disciplina e prática repetida até sair certo.
            </p>
            <p>
              Meu objetivo não é só fazer o código compilar, mas arquitetar sistemas resilientes com boas práticas como DDD e Clean Code, prontos pra rodar sob pressão real. Falta a primeira chance de provar isso dentro de um time — o resto eu já mostrei sozinho.
            </p>
          </div>

          <div className="md:w-[45%] relative flex justify-center items-center w-full mt-10 md:mt-0">
            <img 
              src="/foto-perfil-vazada.png" 
              alt="Filipe Balan" 
              className="w-full max-w-[480px] object-contain grayscale opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-700 relative z-10 scale-110 origin-bottom"
              style={{ 
                maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)', 
                WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)' 
              }}
            />
          </div>
        </div>
      </section>

      {/* SEÇÃO: SKILLS */}
      <section id="skills" className="pt-24 scroll-mt-24">
        <h3 className="text-2xl md:text-3xl font-bold text-[#00FF41] mb-8 tracking-wider">TECNOLOGIAS</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="border border-zinc-800 p-6 bg-black/60 backdrop-blur-md rounded-lg hover:border-[#00FF41]/30 transition-colors shadow-xl">
            <h4 className="text-white font-bold mb-6 pb-2 border-b border-zinc-800">Linguagens</h4>
            <div className="flex flex-col gap-4 text-sm font-mono">
              <span className="flex items-center gap-3 text-zinc-300 hover:text-[#00FF41] transition-colors"><FaJava size={20} /> Java 21</span>
              <span className="flex items-center gap-3 text-zinc-300 hover:text-[#00FF41] transition-colors"><SiJavascript size={20} /> JavaScript</span>
              <span className="flex items-center gap-3 text-zinc-300 hover:text-[#00FF41] transition-colors"><SiTypescript size={20} /> TypeScript</span>
              <span className="flex items-center gap-3 text-zinc-300 hover:text-[#00FF41] transition-colors"><TbSql size={22} /> SQL</span>
            </div>
          </div>

          <div className="border border-zinc-800 p-6 bg-black/60 backdrop-blur-md rounded-lg hover:border-[#00FF41]/30 transition-colors shadow-xl">
            <h4 className="text-white font-bold mb-6 pb-2 border-b border-zinc-800">Frameworks</h4>
            <div className="flex flex-col gap-4 text-sm font-mono">
              <span className="flex items-center gap-3 text-zinc-300 hover:text-[#00FF41] transition-colors"><SiSpringboot size={20} /> Spring Boot</span>
              <span className="flex items-center gap-3 text-zinc-300 hover:text-[#00FF41] transition-colors"><SiSpringsecurity size={20} /> Spring Security</span>
              <span className="flex items-center gap-3 text-zinc-300 hover:text-[#00FF41] transition-colors"><FaJava size={20} /> Jakarta EE</span>
            </div>
          </div>

          <div className="border border-zinc-800 p-6 bg-black/60 backdrop-blur-md rounded-lg hover:border-[#00FF41]/30 transition-colors shadow-xl">
            <h4 className="text-white font-bold mb-6 pb-2 border-b border-zinc-800">Arquitetura & Testes</h4>
            <div className="flex flex-col gap-4 text-sm font-mono">
              <span className="flex items-center gap-3 text-zinc-300 hover:text-[#00FF41] transition-colors"><SiApachekafka size={20} /> Apache Kafka</span>
              <span className="flex items-center gap-3 text-zinc-300 hover:text-[#00FF41] transition-colors"><SiJsonwebtokens size={20} /> JWT</span>
              <span className="flex items-center gap-3 text-zinc-300 hover:text-[#00FF41] transition-colors"><SiJunit5 size={20} /> JUnit 5</span>
            </div>
          </div>

          <div className="border border-zinc-800 p-6 bg-black/60 backdrop-blur-md rounded-lg hover:border-[#00FF41]/30 transition-colors shadow-xl">
            <h4 className="text-white font-bold mb-6 pb-2 border-b border-zinc-800">Dados & Cloud</h4>
            <div className="flex flex-col gap-4 text-sm font-mono">
              <span className="flex items-center gap-3 text-zinc-300 hover:text-[#00FF41] transition-colors"><SiPostgresql size={20} /> PostgreSQL</span>
              <span className="flex items-center gap-3 text-zinc-300 hover:text-[#00FF41] transition-colors"><FaDocker size={20} /> Docker</span>
              <span className="flex items-center gap-3 text-zinc-300 hover:text-[#00FF41] transition-colors"><FaAws size={20} /> AWS</span>
              <span className="flex items-center gap-3 text-zinc-300 hover:text-[#00FF41] transition-colors"><FaGitAlt size={20} /> Git / GitHub</span>
            </div>
          </div>

        </div>
      </section>

      {/* SEÇÃO: PROJETOS (LIMPA) */}
      <section id="projetos" className="pt-24 scroll-mt-24">
        <h3 className="text-2xl md:text-3xl font-bold text-[#00FF41] mb-8 tracking-wider">PROJETOS</h3>
        
        <div className="grid md:grid-cols-2 gap-8">

          <div className="group border border-zinc-800 bg-black/60 backdrop-blur-md p-6 rounded-lg hover:border-[#00FF41]/50 transition-all duration-300 relative overflow-hidden shadow-xl flex flex-col justify-between">
            <div>
              <div className="absolute top-0 left-0 w-full h-1 bg-[#00FF41] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
              
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-xl font-bold text-white group-hover:text-[#00FF41] transition-colors">Motor de Pagamentos — Alta Concorrência</h4>
                <a href="https://github.com/filipebalan/motor-pagamentos-api" target="_blank" className="flex items-center gap-1 text-zinc-500 hover:text-[#00FF41] text-sm font-mono"><FaGithub /> Repo</a>
              </div>
              <p className="text-xs font-mono text-[#00FF41] mb-6 border border-[#00FF41]/30 inline-block px-2 py-1 bg-[#00FF41]/10 rounded">Java 21 | Spring Boot 4.1 | DDD | Docker</p>
              <ul className="space-y-3 text-sm text-zinc-400 leading-relaxed mb-6">
                <li className="flex gap-2"><span className="text-[#00FF41] mt-0.5">{">"}</span> Microsserviço financeiro Event-Driven: valida via filtro de API Key, emite evento e retorna 202 Accepted, processando a transferência de forma assíncrona (@Async).</li>
                <li className="flex gap-2"><span className="text-[#00FF41] mt-0.5">{">"}</span> Value Object Cpf blindado na instância e Pessimistic Locking (FOR UPDATE) para eliminar Race Conditions.</li>
                <li className="flex gap-2"><span className="text-[#00FF41] mt-0.5">{">"}</span> Tratamento global de erros no padrão RFC 7807 e testes de integração ponta a ponta com JUnit 5 e MockMvc.</li>
              </ul>
            </div>
          </div>

          <div className="group border border-zinc-800 bg-black/60 backdrop-blur-md p-6 rounded-lg hover:border-[#00FF41]/50 transition-all duration-300 relative overflow-hidden shadow-xl flex flex-col justify-between">
            <div>
              <div className="absolute top-0 left-0 w-full h-1 bg-[#00FF41] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
              
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-xl font-bold text-white group-hover:text-[#00FF41] transition-colors">Estoque API — Mensageria Orientada a Eventos</h4>
                <a href="https://github.com/filipebalan/estoque-api" target="_blank" className="flex items-center gap-1 text-zinc-500 hover:text-[#00FF41] text-sm font-mono"><FaGithub /> Repo</a>
              </div>
              <p className="text-xs font-mono text-[#00FF41] mb-6 border border-[#00FF41]/30 inline-block px-2 py-1 bg-[#00FF41]/10 rounded">Java 21 | Spring Boot 4.1 | Apache Kafka | Docker Compose</p>
              <ul className="space-y-3 text-sm text-zinc-400 leading-relaxed mb-6">
                <li className="flex gap-2"><span className="text-[#00FF41] mt-0.5">{">"}</span> Transactional Outbox Pattern para eliminar o Dual Write entre PostgreSQL e Kafka: evento de domínio e atualização de saldo na mesma transação atômica.</li>
                <li className="flex gap-2"><span className="text-[#00FF41] mt-0.5">{">"}</span> Worker de polling (OutboxRelayProcessor) garantindo entrega confiável mesmo com falha temporária do broker.</li>
                <li className="flex gap-2"><span className="text-[#00FF41] mt-0.5">{">"}</span> Infraestrutura via Docker Compose, Kafka em modo KRaft (sem Zookeeper) e observabilidade via Kafka UI.</li>
              </ul>
            </div>
          </div>

          <div className="group border border-zinc-800 bg-black/60 backdrop-blur-md p-6 rounded-lg hover:border-[#00FF41]/50 transition-all duration-300 relative overflow-hidden shadow-xl flex flex-col justify-between md:col-span-2 md:max-w-[calc(50%-1rem)] md:mx-auto">
            <div>
              <div className="absolute top-0 left-0 w-full h-1 bg-[#00FF41] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
              
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-xl font-bold text-white group-hover:text-[#00FF41] transition-colors">Motor Financeiro e Tributário</h4>
                <a href="https://github.com/filipebalan/api-imposto-renda" target="_blank" className="flex items-center gap-1 text-zinc-500 hover:text-[#00FF41] text-sm font-mono"><FaGithub /> Repo</a>
              </div>
              <p className="text-xs font-mono text-[#00FF41] mb-6 border border-[#00FF41]/30 inline-block px-2 py-1 bg-[#00FF41]/10 rounded">Java 21 | Spring Boot | JWT | PostgreSQL</p>
              <ul className="space-y-3 text-sm text-zinc-400 leading-relaxed mb-6">
                <li className="flex gap-2"><span className="text-[#00FF41] mt-0.5">{">"}</span> API RESTful em produção para automação do cálculo de IRPF com regras tributárias progressivas.</li>
                <li className="flex gap-2"><span className="text-[#00FF41] mt-0.5">{">"}</span> Autenticação stateless com Spring Security e JWT, precisão monetária absoluta via BigDecimal (HALF_UP).</li>
                <li className="flex gap-2"><span className="text-[#00FF41] mt-0.5">{">"}</span> Documentação interativa via Swagger/OpenAPI, disponível 24/7 em cloud com monitoramento contínuo.</li>
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* SEÇÃO: CONTATO */}
      <section id="contato" className="pt-24 pb-12 scroll-mt-24">
        <div className="bg-zinc-900/40 backdrop-blur-xl p-10 rounded-xl border border-zinc-700/50 shadow-2xl text-center flex flex-col items-center gap-6 relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#00FF41] to-transparent opacity-50"></div>
          
          <h3 className="text-3xl font-bold text-white mt-4">Pronto para otimizar o seu backend?</h3>
          <p className="text-zinc-400 max-w-xl text-lg">
            Estou focado em novos desafios. Se a sua equipe precisa de um desenvolvedor guiado por resiliência de software e código estruturado, vamos conversar.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mt-6 w-full md:w-auto">
            <a href="mailto:filipebalan@gmail.com" className="flex items-center justify-center gap-3 px-8 py-4 bg-[#00FF41] text-black font-bold hover:bg-white transition-colors duration-300 w-full md:w-auto rounded-sm">
              <FaEnvelope size={20} /> filipebalan@gmail.com
            </a>
            <a href="https://linkedin.com/in/filipebalan" target="_blank" className="flex items-center justify-center gap-3 px-8 py-4 border border-zinc-700 text-zinc-300 hover:border-[#00FF41] hover:text-[#00FF41] transition-colors duration-300 bg-black/50 w-full md:w-auto rounded-sm">
              <FaLinkedin size={20} /> Conectar
            </a>
          </div>
        </div>
      </section>

    </div>
  )
}
