import { useState } from 'react';
import type { ApexSlide } from '../modc/slideTypes';
import CaseStudyMedia from './CaseStudyMedia';
import { AnimatedNumber } from './ImpactStats';

function renderRichText(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith('**') && part.endsWith('**')
      ? <strong key={index}>{part.slice(2, -2)}</strong>
      : part,
  );
}

function ProductCarousel({ slide }: { slide: ApexSlide }) {
  const [selected, setSelected] = useState(0);
  const media = slide.bulletMedia ?? [];
  return <div className="case-study-carousel">{media[selected] && <CaseStudyMedia media={media[selected]} />}<div className="case-study-carousel-tabs" aria-label="Product demonstrations">{media.map((item, i) => <button type="button" key={item.src} aria-label={`Show demonstration ${i + 1}`} aria-pressed={selected === i} onClick={() => setSelected(i)} />)}</div><div className="case-study-carousel-caption"><p>{renderRichText(slide.bullets?.[selected] ?? '')}</p><div><button onClick={() => setSelected((selected + media.length - 1) % media.length)}>Previous</button><button onClick={() => setSelected((selected + 1) % media.length)}>Next</button></div></div></div>;
}
function EditorialSlide({ slide }: { slide: ApexSlide }) {
  const product = slide.layout === 'product-demos';
  return <section className="modc-chapter" id={slide.id} data-testid={`slide-card-${slide.id}`}>
    <h2>{slide.title}</h2>
    <div className="modc-chapter-content">
      {slide.primarySectionTitle && <h3>{slide.primarySectionTitle}</h3>}
      {slide.description && <p>{renderRichText(slide.description)}</p>}
      {slide.bodyBeforeBullets?.map((text, i) => <p key={i}>{renderRichText(text)}</p>)}
      {product ? slide.bullets?.map((text, i) => <article className="modc-product-item" key={i}><p>{renderRichText(text)}</p>{slide.bulletMedia?.[i] && <CaseStudyMedia media={slide.bulletMedia[i]} />}</article>) : <>
        {slide.bullets?.length ? <ul>{slide.bullets.map((text, i) => <li key={i}>{renderRichText(text)}</li>)}</ul> : null}
      </>}
      {slide.bodyAfterBullets?.map((text, i) => <p key={i}>{renderRichText(text)}</p>)}
      {slide.secondaryTitle && <h3>{slide.secondaryTitle}</h3>}
      {slide.secondaryDescription && <p>{renderRichText(slide.secondaryDescription)}</p>}
      {slide.secondaryBullets?.length ? <ul>{slide.secondaryBullets.map((text, i) => <li key={i}>{renderRichText(text)}</li>)}</ul> : null}
      {slide.secondaryBodyAfterBullets?.map((text, i) => <p key={i}>{renderRichText(text)}</p>)}
      {!product && slide.media?.map(item => <CaseStudyMedia key={item.src} media={item} />)}
      {!product && slide.bulletMedia?.map(item => <CaseStudyMedia key={item.src} media={item} />)}
      {slide.statValue && <div className="case-study-stats">{slide.statValue === 'Estimated $18.4M' ? <><AnimatedNumber value={18.4} decimals={1} prefix="Estimated $" suffix="M" /><p>Annual revenue opportunity from <AnimatedNumber value={1.4} decimals={1} suffix=" million" className="" /> paid subscriptions</p></> : <><span className="case-study-number">{slide.statValue}</span><p>{slide.statLabel}</p></>}</div>}
    </div>
  </section>;
}
export default function CaseStudySlides({ slides, carousel = false, editorial = false }: { slides: ApexSlide[]; carousel?: boolean; editorial?: boolean }) {
  if (editorial) return <>{slides.map(slide => <EditorialSlide key={slide.id} slide={slide} />)}</>;
  return <>{slides.map(slide => <section className="case-study-section" id={slide.id} key={slide.id} data-testid={`slide-card-${slide.id}`}>
    <p className="case-study-eyebrow">{slide.eyebrow}</p><h2>{slide.title}</h2>
    {slide.primarySectionTitle && <h3>{slide.primarySectionTitle}</h3>}{slide.description && <p>{renderRichText(slide.description)}</p>}
    {slide.bodyBeforeBullets?.map((text, i) => <p key={i}>{renderRichText(text)}</p>)}
    {slide.media?.map(item => <CaseStudyMedia key={item.src} media={item} />)}
    {slide.layout === 'product-demos' && carousel ? <ProductCarousel slide={slide} /> : slide.bullets?.map((bullet, i) => <div className="case-study-detail" key={i}><p>{renderRichText(bullet)}</p>{slide.bulletMedia?.[i] && <CaseStudyMedia media={slide.bulletMedia[i]} />}</div>)}
    {slide.bodyAfterBullets?.map((text, i) => <p key={i}>{renderRichText(text)}</p>)}{slide.secondaryTitle && <h3>{slide.secondaryTitle}</h3>}{slide.secondaryDescription && <p>{renderRichText(slide.secondaryDescription)}</p>}{slide.secondaryBullets?.map((text, i) => <p key={i}>{renderRichText(text)}</p>)}{slide.secondaryBodyAfterBullets?.map((text, i) => <p key={i}>{renderRichText(text)}</p>)}
    {slide.statValue && <div className="case-study-stats">{slide.id === 'opportunity' && slide.statValue === '~10min' ? <><AnimatedNumber value={10} prefix="~" suffix="min" /> vs <AnimatedNumber value={10} prefix="~" suffix=" hours" className="" /></> : <>{slide.id === 'impact' && slide.statValue === '1,800' ? <AnimatedNumber value={1800} /> : <span className="case-study-number">{slide.statValue}</span>} {slide.statLabel}</>}</div>}
  </section>)}</>;
}
