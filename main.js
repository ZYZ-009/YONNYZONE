const contentUrl = 'data/content.json';

async function loadContent() {
  try {
    const response = await fetch(contentUrl);
    const data = await response.json();
    renderContent(data);
  } catch (error) {
    console.error('Failed to load content:', error);
  }
}

function renderContent(data) {
  document.getElementById('page-title').textContent = data.seo.title;
  document.getElementById('meta-description').textContent = data.seo.description;

  document.getElementById('hero-name').textContent = data.hero.name;
  document.getElementById('hero-title').textContent = data.hero.title;
  document.getElementById('hero-slogan').textContent = data.hero.slogan;
  document.getElementById('status-badge').textContent = data.hero.status;
  
  const heroPhoto = document.getElementById('hero-photo');
  if (data.hero.photo && data.hero.photo !== '') {
    heroPhoto.src = data.hero.photo;
    document.getElementById('hero-image').style.display = 'block';
  } else {
    document.getElementById('hero-image').style.display = 'none';
  }

  const resumeBtn = document.getElementById('download-resume');
  if (data.resume.fileUrl && data.resume.fileUrl !== '#') {
    resumeBtn.href = data.resume.fileUrl;
  }
  resumeBtn.download = data.resume.fileName;

  const tagsContainer = document.getElementById('about-tags');
  data.about.tags.forEach(tag => {
    const span = document.createElement('span');
    span.textContent = tag;
    tagsContainer.appendChild(span);
  });

  const aboutContent = document.getElementById('about-content');
  const paragraphs = data.about.content.split('\n\n');
  paragraphs.forEach(p => {
    const para = document.createElement('p');
    para.textContent = p;
    aboutContent.appendChild(para);
  });

  document.getElementById('competence-title').textContent = data.competence.title;

  const metricsGrid = document.getElementById('metrics-grid');
  data.competence.keyMetrics.forEach(metric => {
    const card = document.createElement('div');
    card.className = 'metric-card';
    card.innerHTML = `
      <div class="metric-value">${metric.value}<span class="metric-unit">${metric.unit}</span></div>
      <div class="metric-label">${metric.label}</div>
    `;
    metricsGrid.appendChild(card);
  });

  const competenceGrid = document.getElementById('competence-grid');
  data.competence.items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'competence-card';
    card.innerHTML = `
      <h3>${item.category}</h3>
      <ul>
        ${item.items.map(i => `<li>${i}</li>`).join('')}
      </ul>
    `;
    competenceGrid.appendChild(card);
  });

  document.getElementById('experience-title').textContent = data.experience.title;

  const timeline = document.getElementById('timeline');
  data.experience.currentJobs.forEach(job => {
    const item = document.createElement('div');
    item.className = 'timeline-item';
    const descParagraphs = job.description.split('\n\n');
    item.innerHTML = `
      <div class="timeline-content">
        <div class="timeline-period">${job.period}</div>
        <div class="timeline-company">${job.company}</div>
        <div class="timeline-title">${job.title}</div>
        <div class="timeline-desc">
          ${descParagraphs.map(p => `<p>${p}</p>`).join('')}
        </div>
      </div>
    `;
    timeline.appendChild(item);
  });

  const internshipsContent = document.getElementById('internships-content');
  data.experience.internships.forEach(internship => {
    const item = document.createElement('div');
    item.className = 'internship-item';
    item.innerHTML = `
      <div class="internship-info">
        <span class="internship-company">${internship.company}</span>
        <span class="internship-title">${internship.title}</span>
      </div>
      <span class="internship-period">${internship.period}</span>
    `;
    internshipsContent.appendChild(item);
  });

  document.getElementById('projects-title').textContent = data.projects.title;

  const projectsGrid = document.getElementById('projects-grid');
  data.projects.items.forEach(project => {
    const item = document.createElement('div');
    item.className = 'project-item';
    item.innerHTML = `
      <div class="project-image">
        <img src="${project.image}" alt="${project.title}">
      </div>
      <div class="project-content">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-desc">${project.description}</p>
      </div>
    `;
    projectsGrid.appendChild(item);
  });

  const footerPhone = document.getElementById('footer-phone');
  footerPhone.href = `tel:${data.footer.phone}`;
  footerPhone.querySelector('span').textContent = data.footer.phone;

  const footerEmail = document.getElementById('footer-email');
  footerEmail.href = `mailto:${data.footer.email}`;
  footerEmail.querySelector('span').textContent = data.footer.email;

  document.getElementById('footer-wechat').textContent = data.footer.wechat;
  document.getElementById('footer-copyright').textContent = data.footer.copyright;
}

document.addEventListener('DOMContentLoaded', () => {
  loadContent();

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  
  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  const toggleInternships = document.getElementById('toggle-internships');
  const internshipsContent = document.getElementById('internships-content');
  
  toggleInternships.addEventListener('click', () => {
    internshipsContent.classList.toggle('active');
    toggleInternships.textContent = internshipsContent.classList.contains('active') 
      ? '收起实习经历' 
      : '展开实习经历';
  });

  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
      navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
    }
  });
});