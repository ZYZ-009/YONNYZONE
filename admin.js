const contentUrl = '../data/content.json';
let currentPhoto = '';

async function loadContent() {
  try {
    const response = await fetch(contentUrl);
    const data = await response.json();
    populateForm(data);
  } catch (error) {
    console.error('Failed to load content:', error);
  }
}

function populateForm(data) {
  document.getElementById('seo-title').value = data.seo.title;
  document.getElementById('seo-description').value = data.seo.description;

  document.getElementById('hero-name').value = data.hero.name;
  document.getElementById('hero-title').value = data.hero.title;
  document.getElementById('hero-slogan').value = data.hero.slogan;
  document.getElementById('hero-status').value = data.hero.status;
  document.getElementById('resume-filename').value = data.resume.fileName;

  currentPhoto = data.hero.photo || '';
  updatePhotoPreview();

  document.getElementById('about-tags').value = data.about.tags.join(', ');
  document.getElementById('about-content').value = data.about.content;

  document.getElementById('metric-tax').value = data.competence.keyMetrics[0].value;
  document.getElementById('metric-efficiency').value = data.competence.keyMetrics[1].value;
  document.getElementById('metric-experience').value = data.competence.keyMetrics[2].value;
  document.getElementById('metric-companies').value = data.competence.keyMetrics[3].value;

  renderExperienceList(data.experience.currentJobs);
  renderProjectList(data.projects.items);

  document.getElementById('footer-phone').value = data.footer.phone;
  document.getElementById('footer-email').value = data.footer.email;
  document.getElementById('footer-wechat').value = data.footer.wechat;
  document.getElementById('footer-copyright').value = data.footer.copyright;
}

function updatePhotoPreview() {
  const previewImg = document.getElementById('hero-photo-preview');
  const noPhotoMsg = document.getElementById('no-photo-message');
  const removeBtn = document.getElementById('remove-photo-btn');

  if (currentPhoto && currentPhoto !== '') {
    previewImg.src = currentPhoto;
    previewImg.style.display = 'block';
    noPhotoMsg.style.display = 'none';
    removeBtn.style.display = 'inline-block';
  } else {
    previewImg.src = '';
    previewImg.style.display = 'none';
    noPhotoMsg.style.display = 'block';
    removeBtn.style.display = 'none';
  }
}

function handlePhotoUpload() {
  const fileInput = document.getElementById('photo-upload');
  fileInput.click();
}

function handleFileSelect(event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      currentPhoto = e.target.result;
      updatePhotoPreview();
    };
    reader.readAsDataURL(file);
  }
}

function handleRemovePhoto() {
  currentPhoto = '';
  updatePhotoPreview();
}

function renderExperienceList(jobs) {
  const container = document.getElementById('experience-list');
  container.innerHTML = '';
  
  jobs.forEach((job, index) => {
    const item = document.createElement('div');
    item.className = 'experience-item';
    item.dataset.index = index;
    item.innerHTML = `
      <div class="form-grid">
        <div class="form-group">
          <label>公司名称</label>
          <input type="text" class="exp-company" value="${job.company}">
        </div>
        <div class="form-group">
          <label>职位</label>
          <input type="text" class="exp-title" value="${job.title}">
        </div>
        <div class="form-group">
          <label>工作时间</label>
          <input type="text" class="exp-period" value="${job.period}">
        </div>
        <div class="form-group">
          <label>工作描述</label>
          <textarea class="exp-desc">${job.description}</textarea>
        </div>
      </div>
      <button class="remove-item-btn" onclick="removeExperienceItem(${index})">删除</button>
    `;
    container.appendChild(item);
  });
}

function renderProjectList(projects) {
  const container = document.getElementById('project-list');
  container.innerHTML = '';
  
  projects.forEach((project, index) => {
    const item = document.createElement('div');
    item.className = 'project-item';
    item.dataset.index = index;
    item.innerHTML = `
      <div class="form-grid">
        <div class="form-group">
          <label>项目名称</label>
          <input type="text" class="proj-title" value="${project.title}">
        </div>
        <div class="form-group">
          <label>项目描述</label>
          <textarea class="proj-desc">${project.description}</textarea>
        </div>
        <div class="form-group">
          <label>项目图片</label>
          <div style="margin-bottom: 10px;">
            <img class="proj-image-preview" src="${project.image || ''}" alt="项目图片" style="max-width: 150px; max-height: 150px; border-radius: 8px; display: ${project.image ? 'block' : 'none'};">
            <div style="color: #888; display: ${project.image ? 'none' : 'block'};">暂无图片</div>
          </div>
          <input type="file" class="proj-image-upload" accept="image/*" style="display: none;">
          <button class="proj-upload-btn" onclick="uploadProjectImage(${index})" style="background: var(--secondary-color); color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 14px; margin-right: 10px;">
            <i class="fas fa-upload"></i> 上传图片
          </button>
          <button class="proj-remove-btn" onclick="removeProjectImage(${index})" style="background: #e74c3c; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 14px; display: ${project.image ? 'inline-block' : 'none'};">
            <i class="fas fa-trash"></i> 删除图片
          </button>
        </div>
      </div>
      <button class="remove-item-btn" onclick="removeProjectItem(${index})">删除项目</button>
    `;
    container.appendChild(item);
  });
}

function uploadProjectImage(index) {
  const projectItems = document.querySelectorAll('.project-item');
  const item = projectItems[index];
  if (item) {
    const fileInput = item.querySelector('.proj-image-upload');
    fileInput.click();
    fileInput.onchange = function(event) {
      const file = event.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
          const preview = item.querySelector('.proj-image-preview');
          preview.src = e.target.result;
          preview.style.display = 'block';
          item.querySelector('div[style*="color: #888"]').style.display = 'none';
          item.querySelector('.proj-remove-btn').style.display = 'inline-block';
        };
        reader.readAsDataURL(file);
      }
    };
  }
}

function removeProjectImage(index) {
  const projectItems = document.querySelectorAll('.project-item');
  const item = projectItems[index];
  if (item) {
    const preview = item.querySelector('.proj-image-preview');
    preview.src = '';
    preview.style.display = 'none';
    item.querySelector('div[style*="color: #888"]').style.display = 'block';
    item.querySelector('.proj-remove-btn').style.display = 'none';
  }
}

function addExperienceItem() {
  const container = document.getElementById('experience-list');
  const index = container.children.length;
  const item = document.createElement('div');
  item.className = 'experience-item';
  item.dataset.index = index;
  item.innerHTML = `
    <div class="form-grid">
      <div class="form-group">
        <label>公司名称</label>
        <input type="text" class="exp-company" placeholder="请输入公司名称">
      </div>
      <div class="form-group">
        <label>职位</label>
        <input type="text" class="exp-title" placeholder="请输入职位">
      </div>
      <div class="form-group">
        <label>工作时间</label>
        <input type="text" class="exp-period" placeholder="例如：2020.07 - 至今">
      </div>
      <div class="form-group">
        <label>工作描述</label>
        <textarea class="exp-desc" placeholder="请输入工作描述"></textarea>
      </div>
    </div>
    <button class="remove-item-btn" onclick="removeExperienceItem(${index})">删除</button>
  `;
  container.appendChild(item);
}

function addProjectItem() {
  const container = document.getElementById('project-list');
  const index = container.children.length;
  const item = document.createElement('div');
  item.className = 'project-item';
  item.dataset.index = index;
  item.innerHTML = `
    <div class="form-grid">
      <div class="form-group">
        <label>项目名称</label>
        <input type="text" class="proj-title" placeholder="请输入项目名称">
      </div>
      <div class="form-group">
        <label>项目描述</label>
        <textarea class="proj-desc" placeholder="请输入项目描述"></textarea>
      </div>
      <div class="form-group">
        <label>项目图片</label>
        <div style="margin-bottom: 10px;">
          <img class="proj-image-preview" src="" alt="项目图片" style="max-width: 150px; max-height: 150px; border-radius: 8px; display: none;">
          <div style="color: #888;">暂无图片</div>
        </div>
        <input type="file" class="proj-image-upload" accept="image/*" style="display: none;">
        <button class="proj-upload-btn" onclick="uploadProjectImage(${index})" style="background: var(--secondary-color); color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 14px; margin-right: 10px;">
          <i class="fas fa-upload"></i> 上传图片
        </button>
        <button class="proj-remove-btn" onclick="removeProjectImage(${index})" style="background: #e74c3c; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 14px; display: none;">
          <i class="fas fa-trash"></i> 删除图片
        </button>
      </div>
    </div>
    <button class="remove-item-btn" onclick="removeProjectItem(${index})">删除项目</button>
  `;
  container.appendChild(item);
}

function removeExperienceItem(index) {
  const container = document.getElementById('experience-list');
  const items = container.querySelectorAll('.experience-item');
  if (items[index]) {
    items[index].remove();
    items.forEach((item, i) => {
      item.dataset.index = i;
      item.querySelector('.remove-item-btn').onclick = () => removeExperienceItem(i);
    });
  }
}

function removeProjectItem(index) {
  const container = document.getElementById('project-list');
  const items = container.querySelectorAll('.project-item');
  if (items[index]) {
    items[index].remove();
    items.forEach((item, i) => {
      item.dataset.index = i;
      item.querySelector('.remove-item-btn').onclick = () => removeProjectItem(i);
    });
  }
}

async function saveAllContent() {
  const experienceItems = document.querySelectorAll('.experience-item');
  const experienceList = Array.from(experienceItems).map(item => ({
    company: item.querySelector('.exp-company').value,
    title: item.querySelector('.exp-title').value,
    period: item.querySelector('.exp-period').value,
    description: item.querySelector('.exp-desc').value
  }));

  const projectItems = document.querySelectorAll('.project-item');
  const projectList = Array.from(projectItems).map(item => {
    const preview = item.querySelector('.proj-image-preview');
    const imageSrc = preview.src && preview.src !== '' ? preview.src : `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20business%20project%20achievement&image_size=landscape_16_9`;
    return {
      title: item.querySelector('.proj-title').value,
      description: item.querySelector('.proj-desc').value,
      image: imageSrc
    };
  });

  const newContent = {
    seo: {
      title: document.getElementById('seo-title').value,
      description: document.getElementById('seo-description').value
    },
    hero: {
      name: document.getElementById('hero-name').value,
      title: document.getElementById('hero-title').value,
      slogan: document.getElementById('hero-slogan').value,
      status: document.getElementById('hero-status').value,
      statusOptions: ["在职看机会", "离职随时到岗", "暂不考虑新机会"],
      photo: currentPhoto
    },
    about: {
      tags: document.getElementById('about-tags').value.split(',').map(t => t.trim()).filter(t => t),
      content: document.getElementById('about-content').value
    },
    competence: {
      title: '核心竞争力',
      items: [
        { category: '专业资质', items: ['CPA持证', '中级会计师', '英语六级'] },
        { category: '软件技能', items: ['精通Excel（VBA/透视表）', 'SAP', '用友NC/U8', '金蝶'] },
        { category: '业务能力', items: ['全盘账务', '税务筹划（曾节税120万）', '预算管理', '流程优化'] }
      ],
      keyMetrics: [
        { label: '节税金额', value: document.getElementById('metric-tax').value, unit: '万' },
        { label: '效率提升', value: document.getElementById('metric-efficiency').value, unit: '%' },
        { label: '央企经验', value: document.getElementById('metric-experience').value, unit: '年' },
        { label: '子公司负责', value: document.getElementById('metric-companies').value, unit: '家' }
      ]
    },
    experience: {
      title: '工作经历',
      currentJobs: experienceList,
      internships: [
        { company: '普华永道', title: '审计助理', period: '2019.07 - 2019.09' },
        { company: '华为', title: '财务实习生', period: '2019.03 - 2019.06' }
      ]
    },
    projects: {
      title: '项目与成就',
      items: projectList
    },
    footer: {
      phone: document.getElementById('footer-phone').value,
      email: document.getElementById('footer-email').value,
      wechat: document.getElementById('footer-wechat').value,
      copyright: document.getElementById('footer-copyright').value
    },
    resume: {
      fileName: document.getElementById('resume-filename').value,
      fileUrl: '#'
    }
  };

  try {
    const response = await fetch(contentUrl, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newContent, null, 2)
    });

    if (response.ok) {
      document.getElementById('save-success').style.display = 'block';
      setTimeout(() => {
        document.getElementById('save-success').style.display = 'none';
      }, 3000);
    } else {
      console.error('Failed to save content');
    }
  } catch (error) {
    console.error('Error saving content:', error);
  }
}

function logout() {
  localStorage.removeItem('admin_logged_in');
  window.location.href = 'login.html';
}

document.addEventListener('DOMContentLoaded', () => {
  if (!localStorage.getItem('admin_logged_in')) {
    window.location.href = 'login.html';
    return;
  }
  loadContent();

  document.getElementById('upload-photo-btn').addEventListener('click', handlePhotoUpload);
  document.getElementById('photo-upload').addEventListener('change', handleFileSelect);
  document.getElementById('remove-photo-btn').addEventListener('click', handleRemovePhoto);
});