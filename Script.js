function showSection(sectionId, button) {
  // Hide all sections
  document.querySelectorAll('.cntnt').forEach(section => {
    section.classList.remove('active');
  });

  // Show the selected section
  const selectedSection = document.getElementById(sectionId);
  if (selectedSection) {
    selectedSection.classList.add('active');
  }

  // Remove active class from all buttons
  document.querySelectorAll('.btn-con button').forEach(btn => {
    btn.classList.remove('active');
  });

  // Add active class to the clicked button
  button.classList.add('active');
}
