'use client';

import { useState, type ReactNode } from 'react';
import {
  FaCss3,
  FaFigma,
  FaHtml5,
  FaJs,
  FaReact,
  FaWordpress,
} from 'react-icons/fa';
import {
  SiAdobephotoshop,
  SiAdobexd,
  SiFramer,
  SiNextdotjs,
} from 'react-icons/si';

interface AboutInfoItem {
  title: string;
  icons?: ReactNode[];
  stage?: string;
}

interface AboutSection {
  title: string;
  info: AboutInfoItem[];
}

const aboutData: AboutSection[] = [
  {
    title: 'skills',
    info: [
      {
        title: 'Web Development',
        icons: [
          <FaHtml5 key="html5" />,
          <FaCss3 key="css3" />,
          <FaJs key="js" />,
          <FaReact key="react" />,
          <SiNextdotjs key="nextjs" />,
          <SiFramer key="framer" />,
          <FaWordpress key="wordpress" />,
        ],
      },
      {
        title: 'UI/UX Design',
        icons: [
          <FaFigma key="figma" />,
          <SiAdobexd key="xd" />,
          <SiAdobephotoshop key="ps" />,
        ],
      },
    ],
  },
  {
    title: 'awards',
    info: [
      {
        title: 'Webby Awards - Honoree',
        stage: '2011 - 2012',
      },
      {
        title: 'Adobe Design Achievement Awards - Finalist',
        stage: '2009 - 2010',
      },
    ],
  },
  {
    title: 'experience',
    info: [
      {
        title: 'UX/UI Designer - XYZ Company',
        stage: '2012 - 2023',
      },
      {
        title: 'Web Developer - ABC Agency',
        stage: '2010 - 2012',
      },
      {
        title: 'Intern - DEF Corporation',
        stage: '2008 - 2010',
      },
    ],
  },
  {
    title: 'credentials',
    info: [
      {
        title: 'Web Development - ABC University, LA, CA',
        stage: '2011',
      },
      {
        title: 'Computer Science Diploma - AV Technical Institute',
        stage: '2009',
      },
      {
        title: 'Certified Graphic Designer - ABC Institute, Los Angeles, CA',
        stage: '2006',
      },
    ],
  },
];

/** Interactive Skills / Awards / Experience / Credentials tabs preserving starter aboutData. */
const AboutHighlights = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentTab = aboutData[activeIndex] ?? aboutData[0];

  if (!currentTab) return null;

  return (
    <div className="rounded-xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm">
      <div className="mb-6 flex flex-wrap gap-4 border-b border-white/10 pb-3">
        {aboutData.map((section, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={section.title}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`relative pb-1 text-sm font-medium capitalize transition-colors ${
                isActive
                  ? 'text-accent after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-accent'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              {section.title}
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        {currentTab.info.map((item) => (
          <div
            key={item.title}
            className="flex flex-wrap items-center justify-between gap-3 text-sm text-white/75"
          >
            <span className="font-medium text-white">{item.title}</span>
            {item.stage ? (
              <span className="font-mono text-xs text-white/50">
                {item.stage}
              </span>
            ) : null}
            {item.icons ? (
              <div className="flex flex-wrap items-center gap-3 text-xl text-white">
                {item.icons}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutHighlights;
