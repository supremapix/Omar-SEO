import React from "react";
import { Link } from "react-router-dom";
import { EnhancedSEO } from "../components/EnhancedSEO";
import { PortfolioImage } from "../components/PortfolioImage";
import projects from "../data/portfolioImages.json";
export default function Resultados() {
  return (
    <article className="reader-page wrap portfolio-index">
      <EnhancedSEO
        title="Portfólio: evidências de busca SEO, GEO e AIO | Omar SEO"
        description="Capturas reais de busca, contexto e limites de verificação dos projetos Omar SEO. Consulte também os registros que ainda aguardam comprovação original."
        canonical="/resultados"
        ogImage="https://www.omarseo.digital/og-default.jpg"
      />
      <header className="reader-header">
        <p className="eyebrow">PORTFÓLIO / EVIDÊNCIAS E CONTEXTO</p>
        <h1>Como os projetos aparecem nas buscas</h1>
        <p className="reader-lead">
          Capturas reais, consulta identificada e explicação do que cada
          registro permite observar.
        </p>
        <p>
          Este portfólio separa resultados orgânicos, resultados locais e
          respostas de IA. Fotos de sites e reconstruções de telas não são
          usadas como comprovação.
        </p>
      </header>
      <section id="comfort-divisorias" aria-labelledby="comfort-divisorias-titulo">
        <p className="eyebrow">PROJETO PUBLICADO · DIVISÓRIAS E FORROS</p>
        <h2 id="comfort-divisorias-titulo">Comfort Divisórias | Divisórias e forros em Curitiba</h2>
        <p>Site da Comfort Divisórias, com catálogo de Eucatex, drywall, naval, forros e sancas para Curitiba e região metropolitana. O link mostra o projeto publicado, não uma posição comprovada nas buscas.</p>
        <a href="https://www.comfortdivisorias.com.br/" target="_blank" rel="noopener noreferrer">Visitar o site Comfort Divisórias</a>
      </section>

      <section id="reformas-pizzoo" aria-labelledby="reformas-pizzoo-titulo">
        <p className="eyebrow">PROJETO PUBLICADO · CONSTRUÇÃO E REFORMAS</p>
        <h2 id="reformas-pizzoo-titulo">Reformas Pizzoo | Gerenciamento de obras</h2>
        <p>Site da Pizzo Empreiteira em Balneário Camboriú, com reformas, drywall, steel frame e gerenciamento de obras. O link mostra o projeto publicado, não uma posição comprovada nas buscas.</p>
        <a href="https://reformas.pizzoo.com.br/" target="_blank" rel="noopener noreferrer">Visitar o site Reformas Pizzoo</a>
      </section>

      <section id="bruno-pinturas" aria-labelledby="bruno-pinturas-titulo">
        <p className="eyebrow">PROJETO PUBLICADO · PINTURA PROFISSIONAL</p>
        <h2 id="bruno-pinturas-titulo">Bruno Pinturas | Pintura de alto padrão</h2>
        <p>Site da Bruno Pinturas com páginas de pintura residencial, comercial e predial, galeria ilustrativa e orçamento pelo WhatsApp.</p>
        <a href="https://bpinturas.site1.digital/" target="_blank" rel="noopener noreferrer">Visitar o site da Bruno Pinturas</a>
      </section>
      <section id="trivolt" aria-labelledby="trivolt-titulo">
        <p className="eyebrow">PROJETO PUBLICADO · MOBILIDADE ELÉTRICA</p>
        <h2 id="trivolt-titulo">Trivolt | Catálogo de mobilidade elétrica</h2>
        <p>Vitrine de scooters e triciclo elétricos com fotos ampliáveis e filtros por categoria. O link mostra o projeto publicado, não uma posição comprovada nas buscas.</p>
        <a href="https://trivolt.site1.digital/" target="_blank" rel="noopener noreferrer">Visitar o catálogo da Trivolt</a>
      </section>
      <section id="ps-pedrotti-pintura-curitiba" aria-labelledby="ps-pedrotti-pintura-curitiba-titulo">
        <p className="eyebrow">PROJETO PUBLICADO · PINTURA PROFISSIONAL EM CURITIBA</p>
        <h2 id="ps-pedrotti-pintura-curitiba-titulo">PS Pedrotti | Pintura Profissional em Curitiba</h2>
        <p>Site criado pela Suprema Sites Express para apresentar serviços de pintura residencial, comercial e predial, reunir fotos dos trabalhos e facilitar o pedido de orçamento pelo WhatsApp. O link mostra o projeto publicado, não uma posição comprovada nas buscas.</p>
        <a href="https://psp.site1.digital/" target="_blank" rel="noopener noreferrer">Visitar o site da PS Pedrotti</a>
      </section>
      <section id="tony-alves-fibra-colombo" aria-labelledby="tony-alves-fibra-colombo-titulo">
        <p className="eyebrow">PROJETO PUBLICADO · INTERNET FIBRA EM COLOMBO</p>
        <h2 id="tony-alves-fibra-colombo-titulo">Tony Alves | Internet fibra em Colombo</h2>
        <p>A página comercial reúne as opções de internet residencial da Ateky e orienta moradores de São Gabriel e Colombo a confirmar a disponibilidade pelo WhatsApp com Tony Alves. O link mostra o site publicado, não uma posição comprovada nas buscas.</p>
        <a href="https://tony.site1.digital/" target="_blank" rel="noopener noreferrer">Visitar a página comercial de Tony Alves</a>
      </section>
      <section id="euroinox" aria-labelledby="euroinox-titulo">
        <p className="eyebrow">PROJETO PUBLICADO · EQUIPAMENTOS PROFISSIONAIS</p>
        <h2 id="euroinox-titulo">Euroinox | Cozinhas profissionais em aço inox</h2>
        <p>Site com catálogo de equipamentos em aço inox para cozinhas industriais e profissionais e acesso ao pedido de orçamento. Este é um projeto publicado, não uma comprovação de posição nas buscas.</p>
        <a href="https://euroinox.digital/" target="_blank" rel="noopener noreferrer">Visitar o site da Euroinox</a>
      </section>
      <section id="academia-impacto" aria-labelledby="academia-impacto-titulo">
        <p className="eyebrow">PROJETO PUBLICADO · ACADEMIA EM CURITIBA</p>
        <h2 id="academia-impacto-titulo">Academia Impacto | Musculação no Sítio Cercado</h2>
        <p>Site da academia no Sítio Cercado, em Curitiba, com informações sobre musculação e acesso aos canais de atendimento. A publicação não comprova posição nas buscas.</p>
        <a href="https://academiaimpacto.shop/" target="_blank" rel="noopener noreferrer">Visitar o site da Academia Impacto</a>
      </section>
      <section id="jaj-decoracoes" aria-labelledby="jaj-decoracoes-titulo">
        <p className="eyebrow">PROJETO PUBLICADO · SERVIÇOS EM CURITIBA</p>
        <h2 id="jaj-decoracoes-titulo">J A J Decorações</h2>
        <p>Site de drywall, gesso e acabamentos em Curitiba, com galeria de referências, guias de serviços e orçamento pelo WhatsApp. A publicação não comprova posição nas buscas.</p>
        <a href="https://jajdecoracoes.com.br/" target="_blank" rel="noopener noreferrer">Visitar o site da J A J Decorações</a>
      </section>
      <section id="familia-flix" aria-labelledby="familia-flix-titulo">
        <p className="eyebrow">PROJETO PUBLICADO</p>
        <h2 id="familia-flix-titulo">Família Flix</h2>
        <p>Site de vendas criado pela Suprema Mídia, com identidade visual própria, conteúdo organizado por planos e diretório do Paraná. A publicação é um projeto de implementação; ainda não é uma evidência de posição nas buscas.</p>
        <a href="https://familiaflix.site1.digital/" target="_blank" rel="noopener noreferrer">Visitar o site da Família Flix</a>
      </section>
      <section id="carplus-autos-lp" aria-labelledby="carplus-autos-lp-title">
        <p className="eyebrow">PROJETO PUBLICADO · LANDING PAGE</p>
        <h2 id="carplus-autos-lp-title">Carplus Autos | Venda seu carro</h2>
        <p>Página para quem quer vender um carro em Curitiba, com explicação das etapas e pedido de avaliação pelo WhatsApp. O link mostra o projeto publicado, não uma comprovação de posição nas buscas.</p>
        <a href="https://lp.carplusautos.com.br/" target="_blank" rel="noopener noreferrer">Conhecer a landing page da Carplus Autos</a>
      </section>
      <section id="busca-organica" aria-labelledby="busca-organica-titulo">
        <h2 id="busca-organica-titulo">Resultados na busca orgânica do Google</h2>
        <p>Um resultado orgânico é um link não patrocinado exibido na pesquisa. Analise a consulta, a página que aparece e o contexto da captura, sem confundir o resultado com anúncio, Maps ou resposta de IA.</p>
        <ul>
          <li><Link className="text-link" to="/resultados/madeireira-de-pinus-curitiba">Madeireira Bairro Novo: madeira de pinus em Curitiba</Link></li>
          <li><Link className="text-link" to="/resultados/odontopediatria-no-cic-prodent">PROdent: odontopediatria no CIC</Link></li>
        </ul>
      </section>
      <section>
        <h2>Capturas disponíveis</h2>
        <p>
          O acervo reúne {projects.reduce((sum,p)=>sum+p.evidence.length,0)} capturas originais de {projects.filter(p=>p.evidence.length).length} projetos.
          Outros {projects.filter(p=>!p.evidence.length).length} registros aguardam imagens de busca verificáveis.
          As datas das capturas não estão confirmadas.
        </p>
        {projects
          .filter((p) => p.evidence.length)
          .map((p) => (
            <div className="portfolio-feature" key={p.id}>
              <PortfolioImage src={p.image} />
              <div>
                <h3>{p.name}</h3>
                <p>Consulta: “{p.query}”.</p>
                <p>
                  {p.evidenceSummary}
                </p>
                <Link className="solid-link" to={p.route}>
                  Ver {p.evidence.length===1?'a captura':'as capturas'} e o contexto
                </Link>
              </div>
            </div>
          ))}
      </section>
      <aside className="reader-limits">
        <h2>Uma captura é um registro, não uma garantia</h2>
        <p>
          A presença em uma busca não demonstra posição permanente, receita ou
          resultado futuro. Sem a imagem original, o projeto permanece
          identificado como pendente e não recebe alegações de visibilidade
          comprovada.
        </p>
      </aside>
      <section>
        <h2>Todos os projetos e o estado da comprovação</h2>
        <div className="portfolio-project-list">
          {projects.map((p) => (
            <section
              key={p.id}
              className="portfolio-project-summary"
              data-project-id={p.id}
            >
              <p className="eyebrow">
                {p.evidence.length
                  ? "CAPTURAS DISPONÍVEIS"
                  : "CAPTURA ORIGINAL PENDENTE"}
              </p>
              <h3>{p.name}</h3>
              <p>{p.subject}.</p>
              <p>
                <strong>
                  {p.evidence.length ? "Consulta visível" : "Tema do registro"}:
                </strong>{" "}
                {p.query}.
              </p>
              {!p.evidence.length && <p>{p.pendingReason}</p>}
              <Link className="text-link" to={p.route}>
                Consultar o registro de {p.name} →
              </Link>
            </section>
          ))}
        </div>
      </section>
      <section className="reader-next">
        <h2>Entenda o trabalho por trás da busca</h2>
        <Link className="solid-link" to="/seo-geo-aio">
          Ler o guia de SEO, GEO e AIO
        </Link>
        <Link className="text-link" to="/contato">
          Falar com Omar
        </Link>
      </section>
    </article>
  );
}
