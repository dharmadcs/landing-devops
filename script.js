// Mock Data
const skillsData = [
    {
        id: 1,
        category: "Container & Orchestration",
        skills: [
            { name: "Docker", level: 90 },
            { name: "Kubernetes", level: 85 },
            { name: "Helm", level: 80 }
        ]
    },
    {
        id: 2,
        category: "CI/CD",
        skills: [
            { name: "Jenkins", level: 90 },
            { name: "GitLab CI", level: 85 },
            { name: "GitHub Actions", level: 88 },
            { name: "ArgoCD", level: 75 }
        ]
    },
    {
        id: 3,
        category: "Cloud Platforms",
        skills: [
            { name: "AWS", level: 90 },
            { name: "Azure", level: 75 },
            { name: "GCP", level: 70 }
        ]
    },
    {
        id: 4,
        category: "Infrastructure as Code",
        skills: [
            { name: "Terraform", level: 90 },
            { name: "Ansible", level: 85 },
            { name: "CloudFormation", level: 75 }
        ]
    },
    {
        id: 5,
        category: "Monitoring & Logging",
        skills: [
            { name: "Prometheus", level: 85 },
            { name: "Grafana", level: 85 },
            { name: "ELK Stack", level: 80 },
            { name: "Datadog", level: 75 }
        ]
    },
    {
        id: 6,
        category: "Scripting & Programming",
        skills: [
            { name: "Python", level: 85 },
            { name: "Bash", level: 90 },
            { name: "Go", level: 70 }
        ]
    }
];

const projectsData = [
    {
        id: 1,
        title: "Microservices Infrastructure on AWS",
        description: "Designed and implemented a highly available Kubernetes cluster on AWS EKS with auto-scaling, load balancing, and multi-AZ deployment. Reduced deployment time by 70% through automated CI/CD pipelines.",
        technologies: ["AWS EKS", "Terraform", "Jenkins", "Docker", "Helm"],
        highlights: [
            "99.99% uptime achieved",
            "70% faster deployments",
            "Cost optimization - 40% reduction"
        ]
    },
    {
        id: 2,
        title: "CI/CD Pipeline Automation",
        description: "Built comprehensive CI/CD pipeline using GitLab CI and ArgoCD for a distributed application. Implemented automated testing, security scanning, and progressive deployment strategies.",
        technologies: ["GitLab CI", "ArgoCD", "SonarQube", "Trivy", "Kubernetes"],
        highlights: [
            "Zero-downtime deployments",
            "Automated security scanning",
            "Rollback capability in < 2 minutes"
        ]
    },
    {
        id: 3,
        title: "Infrastructure Monitoring System",
        description: "Implemented end-to-end monitoring and alerting solution using Prometheus and Grafana. Created custom dashboards and alert rules for proactive incident management.",
        technologies: ["Prometheus", "Grafana", "AlertManager", "ELK Stack", "FluentD"],
        highlights: [
            "Real-time metrics visualization",
            "MTTR reduced by 60%",
            "Centralized logging for 50+ services"
        ]
    },
    {
        id: 4,
        title: "Infrastructure as Code Migration",
        description: "Led migration from manual infrastructure management to full IaC using Terraform and Ansible. Standardized infrastructure provisioning across multiple environments.",
        technologies: ["Terraform", "Ansible", "AWS", "Vault", "Git"],
        highlights: [
            "100% infrastructure codified",
            "Environment parity achieved",
            "Provisioning time: 3 hours → 15 minutes"
        ]
    }
];

const certificationsData = [
    {
        id: 1,
        name: "AWS Certified Solutions Architect - Professional",
        issuer: "Amazon Web Services",
        year: "2024",
        badge: "AWS SAP"
    },
    {
        id: 2,
        name: "Certified Kubernetes Administrator (CKA)",
        issuer: "Cloud Native Computing Foundation",
        year: "2024",
        badge: "CKA"
    },
    {
        id: 3,
        name: "HashiCorp Certified: Terraform Associate",
        issuer: "HashiCorp",
        year: "2023",
        badge: "Terraform"
    },
    {
        id: 4,
        name: "AWS Certified DevOps Engineer - Professional",
        issuer: "Amazon Web Services",
        year: "2023",
        badge: "AWS DOP"
    }
];

// Header Scroll Effect
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Render Skills
function renderSkills() {
    const skillsGrid = document.getElementById('skillsGrid');
    
    skillsData.forEach((category, index) => {
        const card = document.createElement('div');
        card.className = 'skill-card';
        card.style.animationDelay = `${index * 0.1}s`;
        
        let skillsHTML = '';
        category.skills.forEach(skill => {
            skillsHTML += `
                <div class="skill-item">
                    <div class="skill-header">
                        <span class="skill-name">${skill.name}</span>
                        <span class="skill-level">${skill.level}%</span>
                    </div>
                    <div class="skill-bar">
                        <div class="skill-bar-fill" style="--skill-width: ${skill.level}%;"></div>
                    </div>
                </div>
            `;
        });
        
        card.innerHTML = `
            <h3 class="skill-category">${category.category}</h3>
            ${skillsHTML}
        `;
        
        skillsGrid.appendChild(card);
    });
}

// Render Projects
function renderProjects() {
    const projectsGrid = document.getElementById('projectsGrid');
    
    projectsData.forEach((project, index) => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.style.animationDelay = `${index * 0.2}s`;
        
        const techTagsHTML = project.technologies.map(tech => 
            `<span class="tech-tag">${tech}</span>`
        ).join('');
        
        const highlightsHTML = project.highlights.map(highlight => `
            <li class="project-highlight">
                <svg class="highlight-icon" width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>${highlight}</span>
            </li>
        `).join('');
        
        card.innerHTML = `
            <h3 class="project-title">${project.title}</h3>
            <p class="project-description">${project.description}</p>
            <div>
                <h4 class="project-section-title">Technologies Used</h4>
                <div class="tech-tags">${techTagsHTML}</div>
            </div>
            <div>
                <h4 class="project-section-title">Key Achievements</h4>
                <ul class="project-highlights">${highlightsHTML}</ul>
            </div>
        `;
        
        projectsGrid.appendChild(card);
    });
}

// Render Certifications
function renderCertifications() {
    const certsGrid = document.getElementById('certificationsGrid');
    
    certificationsData.forEach((cert, index) => {
        const card = document.createElement('div');
        card.className = 'cert-card';
        card.style.animationDelay = `${index * 0.1}s`;
        
        card.innerHTML = `
            <div class="cert-icon">
                <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
            </div>
            <div class="cert-badge">${cert.badge}</div>
            <h3 class="cert-name">${cert.name}</h3>
            <p class="cert-issuer">${cert.issuer}</p>
            <p class="cert-year">${cert.year}</p>
        `;
        
        certsGrid.appendChild(card);
    });
}

// Intersection Observer for Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            
            // Animate skill bars
            if (entry.target.classList.contains('skill-card')) {
                const bars = entry.target.querySelectorAll('.skill-bar-fill');
                bars.forEach(bar => {
                    const width = bar.style.getPropertyValue('--skill-width');
                    setTimeout(() => {
                        bar.style.width = width;
                    }, 100);
                });
            }
        }
    });
}, observerOptions);

// Initialize
function init() {
    renderSkills();
    renderProjects();
    renderCertifications();
    
    // Observe all cards for animation
    setTimeout(() => {
        document.querySelectorAll('.skill-card, .project-card, .cert-card').forEach(card => {
            observer.observe(card);
        });
    }, 100);
}

// Run when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}