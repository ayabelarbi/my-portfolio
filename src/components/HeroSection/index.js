import React from 'react'
import { HeroContainer, HeroLeftContainer, HeroInnerContainer, TextLoop, Title, Span, SubTitle, Tagline, ResumeButton, SocialLinks, SocialLink } from './HeroStyle'
import Typewriter from 'typewriter-effect';
import { Bio } from '../../data/constants';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';

const HeroSection = () => {
    return (
        <div id="about">
        <HeroContainer>
            <HeroInnerContainer>
                <HeroLeftContainer id="Left">
                    <Title>Hi, I am <br /> {Bio.name}</Title>
                    <TextLoop>
                        I am a
                        <Span>
                            <Typewriter
                                options={{
                                    strings: Bio.roles,
                                    autoStart: true,
                                    loop: true,
                                }}
                            />
                        </Span>
                    </TextLoop>
                    <SubTitle>{Bio.description}</SubTitle>
                    <ResumeButton href={Bio.resume} target='_blank'>Check Resume</ResumeButton>
                    <SocialLinks>
                        <SocialLink href={Bio.github} target="_blank" rel="noopener noreferrer">
                            <GitHubIcon fontSize="small" />
                        </SocialLink>
                        <SocialLink href={Bio.linkedin} target="_blank" rel="noopener noreferrer">
                            <LinkedInIcon fontSize="small" />
                        </SocialLink>
                        <SocialLink href="https://calendly.com/ayabelarbi/interview-meeting" target="_blank" rel="noopener noreferrer" title="Book a call ☕">
                            <CalendarMonthIcon fontSize="small" />
                        </SocialLink>
                    </SocialLinks>
                </HeroLeftContainer>
            </HeroInnerContainer>
        </HeroContainer>
    </div>
    );
};

export default HeroSection;
