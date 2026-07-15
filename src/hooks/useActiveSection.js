import { useEffect, useState } from "react";

export default function useActiveSection(sectionIds) {
    const [active, setActive] = useState(sectionIds[0]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActive(entry.target.id);
                    }
                });
            },
            {
                threshold: 0.4,
            }
        );

        sectionIds.forEach((id) => {
            const section = document.getElementById(id);

            if (section) observer.observe(section);
        });

        return () => observer.disconnect();
    }, [sectionIds]);

    return active;
}