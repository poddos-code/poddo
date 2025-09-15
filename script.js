function showSubject(subject) {
    document.getElementById('selected-subject').innerText = "তুমি " + subject + " পড়তে চাও। 😄";

    let pdfDiv = document.getElementById('pdf-link');

    if(subject === 'বাংলা') {
        pdfDiv.innerHTML = '<a href="pdf/bangla.pdf" target="_blank">বাংলার PDF দেখো / ডাউনলোড করো</a>';
    } else if(subject === 'English') {
        pdfDiv.innerHTML = '<a href="pdf/english.pdf" target="_blank">English PDF দেখো / ডাউনলোড করো</a>';
    } else if(subject === 'ICT') {
        pdfDiv.innerHTML = '<a href="pdf/ict.pdf" target="_blank">ICT PDF দেখো / ডাউনলোড করো</a>';
    }
}
