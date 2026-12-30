'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { SITE, GRADE_DATA } from '@/lib/siteData';
import { useSite } from '@/components/SiteProvider';
import { PageHeroCrest, SubjectsStrip, QuotaRibbon } from '@/components/SharedBlocks';

export default function ProgramlarClient() {
  const { openRegisterModal } = useSite();
  const [stage, setStage] = useState('ilkokul');
  const [activeGrade, setActiveGrade] = useState('1');

  useEffect(() => {
    const hash = (window.location.hash || '').replace('#', '').toLowerCase();
    if (hash === 'lgs' || hash === '8') {
      setStage('ortaokul');
      setActiveGrade('8');
    } else if (hash === 'ortaokul' || ['5', '6', '7'].includes(hash)) {
      setStage('ortaokul');
      setActiveGrade(['5', '6', '7'].includes(hash) ? hash : '5');
    } else if (['1', '2', '3', '4'].includes(hash)) {
      setStage('ilkokul');
      setActiveGrade(hash);
    }
  }, []);

  const grades = stage === 'ilkokul' ? ['1', '2', '3', '4'] : ['5', '6', '7', '8'];
  const tabIdx = Math.max(0, grades.indexOf(activeGrade));
  const data = GRADE_DATA[activeGrade] || GRADE_DATA[1];
  const circ = 282.7;
  const offset = circ - (circ * data.rate) / 100;
  const presetVal = activeGrade === '8' ? '8. Sınıf (LGS)' : `${activeGrade}. Sınıf`;

  const switchStage = (nextStage) => {
    setStage(nextStage);
    setActiveGrade(nextStage === 'ortaokul' ? '5' : '1');
  };

  return (
    <main>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <PageHeroCrest text="1–8. SINIF İLKOKUL · ORTAOKUL · LGS" />
          <div className="breadcrumb"><Link href="/">Ana Sayfa</Link> <span>/</span> <span>Programlar</span></div>
          <h1>1’den 8. Sınıfa <span className="text-gold">Planlı Başarı Programı</span></h1>
          <p>İlkokulun ilk gününden 8. sınıf LGS maratonuna kadar her öğrencimizin hızına ve hedefine uygun sınıf, etüt ve deneme planı.</p>
        </div>
      </section>

      <section className="grades-section" id="program">
        <div className="container">
          <div className="stage-switch reveal-on-scroll" role="tablist">
            <div className="stage-glider" style={{ transform: stage === 'ortaokul' ? 'translateX(100%)' : 'translateX(0%)' }} aria-hidden="true" />
            <button
              type="button"
              className={`stage-btn${stage === 'ilkokul' ? ' is-active' : ''}`}
              role="tab"
              aria-selected={stage === 'ilkokul'}
              onClick={() => switchStage('ilkokul')}
            >
              İlkokul (1–4. Sınıf)
            </button>
            <button
              type="button"
              className={`stage-btn${stage === 'ortaokul' ? ' is-active' : ''}`}
              role="tab"
              aria-selected={stage === 'ortaokul'}
              onClick={() => switchStage('ortaokul')}
            >
              Ortaokul &amp; LGS (5–8. Sınıf)
            </button>
          </div>

          <div className="grade-tabs" role="tablist">
            <div className="tab-glider" style={{ transform: `translateX(${tabIdx * 100}%)` }} aria-hidden="true" />
            {grades.map((g) => (
              <button
                key={g}
                type="button"
                className={`grade-tab${g === activeGrade ? ' is-active' : ''}`}
                role="tab"
                aria-selected={g === activeGrade}
                onClick={() => setActiveGrade(g)}
              >
                {g === '8' ? '8. Sınıf (LGS)' : `${g}. Sınıf`}
              </button>
            ))}
          </div>

          <div className="grade-panel reveal-on-scroll" role="tabpanel" key={activeGrade}>
            <div className="grade-panel-content">
              <span className="grade-badge">{data.badge}</span>
              <h3>{data.title}</h3>
              <p>{data.description}</p>
              <ul className="grade-features">
                {data.features.map((f, i) => (
                  <li key={f} style={{ '--item-i': i }}>{f}</li>
                ))}
              </ul>
              <div className="schedule-chips">
                {data.chips.map((c) => <span key={c} className="schedule-chip">{c}</span>)}
              </div>
            </div>

            <div className="grade-stat-card grade-panel-content">
              <div className="ring-wrap">
                <svg viewBox="0 0 112 112">
                  <circle className="ring-bg" cx="56" cy="56" r="45" />
                  <circle className="ring-progress" cx="56" cy="56" r="45" style={{ strokeDashoffset: offset }} />
                </svg>
                <div className="ring-label">%{data.rate}</div>
              </div>
              <strong>{data.statTitle}</strong>
              <span>{data.statSub}</span>
              <button type="button" className="btn btn-grade-ask" onClick={() => openRegisterModal(presetVal)}>
                Bu Sınıf İçin Kontenjan Sor →
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="subjects-section" id="branslar">
        <div className="container">
          <div className="section-head reveal-on-scroll">
            <span className="eyebrow">5 ANA BRANŞ</span>
            <h2>Her Derste <span className="text-gold">Derinlemesine Destek</span></h2>
            <p>Detayları görmek için branş kartlarına tıklayın.</p>
          </div>
          <SubjectsStrip />
        </div>
      </section>

      <QuotaRibbon
        title="ÖĞRENCİNİZ İÇİN EN UYGUN GRUBU"
        subtitle={`BİRLİKTE BELİRLEYELİM — ${SITE.phoneDisplay}`}
        buttonText="Ücretsiz Görüşme Al"
      />
    </main>
  );
}
