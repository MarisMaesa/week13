const name = document.querySelector('.profile-info h1');
const profession = document.querySelector('.profile-info h2');
const image = document.querySelector('.profile img');

const contactInfo = document.querySelector('.contact');
const experienceInfo = document.querySelector('.experiences');
const educationInfo = document.querySelector('.educations');
const skillsInfo = document.querySelector('.skills');


window.onload = () => {
  fetch('profile.json')
    .then(response => response.json())
    .then(data => {

    document.title = data.title;
      
    // Profile
    name.textContent = `${data.firstName} ${data.lastName}, ${data.age}`;
    profession.textContent = data.profession;
    image.src = data.image;

    // Contact
    contactInfo.insertAdjacentHTML('beforebegin','<h2>Kontaktandmed</h2>');
    
    data.contact.forEach(contactMethod => {
    contactInfo.innerHTML += `
        <div class="contact-method">
            <i class="fa-solid fa-${contactMethod.icon}"></i>${contactMethod.info}
        </div>
    `;
    });

    // Experience
    if (data.experience) {
        experienceInfo.insertAdjacentHTML('beforebegin','<h2>Töökogemus</h2>');

        data.experience.forEach(experience => {
        experienceInfo.innerHTML += `
            <div class="experience">
            <h3>${experience.company} - ${experience.position}</h3>
            <div class="period">${experience.period}</div>
            <p>${experience.description}</p>
            </div>
        `;
        });
    }

    // Education
    if (data.education) {
        educationInfo.insertAdjacentHTML('beforebegin','<h2>Haridus</h2>');
        
        data.education.forEach(education => {
        educationInfo.innerHTML += `
            <div class="education">
            <h3>${education.school}</h3>
            <p>${education.course}</p>
            <p>${education.period}</p>
            </div>
        `;
        });
    }

    // Skills
    if (data.education) {
        skillsInfo.insertAdjacentHTML('beforebegin','<h2>Oskused</h2>');

        data.skills.forEach(skill => {
        skillsInfo.innerHTML += `
            <div class="skill">
            <p>${skill.type}: ${skill.list.join(', ')}</p>
            </div>
        `;
        });
    }
    
    
    })
    .catch(err => console.error('Failed to load data from profile.json:', err));
};