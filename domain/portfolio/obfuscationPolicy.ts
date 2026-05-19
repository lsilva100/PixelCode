import React from "react";
import { ProjectProps } from "../../components/ProjectCard";
import { PremiumHidePreview } from "./previews";

const LOREM_IPSUM_TITLE = "Projetos de Próxima Geração";
const LOREM_IPSUM_DESC = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

/**
 * Business Rule: Premium projects must be masked for non-authenticated users
 * to protect IP while maintaining visual portfolio appeal.
 */
export const applyObfuscationPolicy = (project: ProjectProps): ProjectProps => {
    if (!project.Info.isPremium) {
        return project;
    }

    return {
        ...project,
        Preview: React.createElement(PremiumHidePreview),
        Info: {
            ...project.Info,
            title: LOREM_IPSUM_TITLE,
            description: [LOREM_IPSUM_DESC],
            link: "#",
        },
    };
};
