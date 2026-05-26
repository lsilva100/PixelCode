import { projectDataL1, projectDataL2, aboutLMateus, aboutLSilva, AuthorAbout } from "./projectsData";
import { applyObfuscationPolicy } from "./obfuscationPolicy";
import { ProjectProps } from "../../components/ProjectCard";

/**
 * ProjectDTO represents the Data Transfer Object for the Portfolio context.
 * It carries the display logic state (isBlurred) required by the UI.
 */
export interface ProjectDTO extends ProjectProps {
    isBlurred: boolean;
}

export const getAuthorByName = (authorName: string): AuthorAbout => {
    return authorName === "Lucas das Neves Matheus"
        ? aboutLMateus
        : aboutLSilva;
}

/**
 * Repository for managing and retrieving developer portfolio projects.
 * Orchestrates domain data and applies business policies before delivery.
 */
export const getPortfolioByAuthor = (authorName: string): ProjectDTO[] => {
    const rawData = authorName === "Lucas das Neves Matheus" ? projectDataL1 : projectDataL2;
    
    return rawData.map(project => {
        const processed = applyObfuscationPolicy(project);
        return {
            ...processed,
            isBlurred: !!project.Info.isPremium
        };
    });
};
