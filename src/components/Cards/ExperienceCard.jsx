import React from "react";

import logoW from "../../assets/logo-white.png";
import logoB from "../../assets/logo-black.png";

import {
  Document,
  Description,
  Span,
  Card,
  Image,
  Body,
  Role,
  Company,
  Top,
  Date,
  Skills,
  Skill,
  ItemWrapper,
} from "./ExperienceCardStyle";

const ExperienceCard = ({ experience, darkMode, setDarkMode }) => {
  const image = experience.img === logoB || experience.img === logoW
    ? (darkMode ? logoW : logoB)
    : experience.img;

  return (
    <Card>
      <Top>
        <Image src={image} />
        <Body>
          <Role>{experience.role}</Role>
          <Company
            as={experience.link ? "a" : "div"}
            href={experience.link}
            target={experience.link?.startsWith("#") ? undefined : "_blank"}
            rel={experience.link?.startsWith("#") ? undefined : "noopener noreferrer"}
          >
            {experience.company}
          </Company>
          <Date>{experience.date}</Date>
        </Body>
      </Top>
      <Description>
        {experience?.desc && <Span>{experience?.desc}</Span>}
        {experience?.skills && (
          <>
            <br />
            <Skills>
              <b>Skills:</b>
              <ItemWrapper>
                {experience?.skills?.map((skill, index) => (
                  <Skill>• {skill}</Skill>
                ))}
              </ItemWrapper>
            </Skills>
          </>
        )}
      </Description>
      {experience.doc && (
        <a href={experience.doc} target="new">
          <Document src={experience.doc} />
        </a>
      )}
    </Card>
  );
};

export default ExperienceCard;
