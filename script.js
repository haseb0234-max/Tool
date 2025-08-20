document.addEventListener('DOMContentLoaded', function() {
    // Theme toggle functionality
    const themeToggle = document.getElementById('themeToggle');
    let darkMode = false;
    
    // Check for saved theme preference
    if (localStorage.getItem('theme') === 'dark') {
        enableDarkMode();
    }
    
    themeToggle.addEventListener('click', function() {
        if (darkMode) {
            disableDarkMode();
        } else {
            enableDarkMode();
        }
    });
    
    function enableDarkMode() {
        document.body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        darkMode = true;
        localStorage.setItem('theme', 'dark');
    }
    
    function disableDarkMode() {
        document.body.classList.remove('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        darkMode = false;
        localStorage.setItem('theme', 'light');
    }
    
    // Tool selection functionality
    const toolButtons = document.querySelectorAll('.use-tool-btn');
    const toolContents = document.querySelectorAll('.tool-content');
    const clearButtons = document.querySelectorAll('.clear-tool-btn');
    
    toolButtons.forEach(button => {
        button.addEventListener('click', function() {
            const toolId = this.getAttribute('data-tool');
            
            // Hide all tool contents
            toolContents.forEach(content => {
                content.classList.remove('active-tool');
            });
            
            // Show selected tool content
            document.getElementById(`${toolId}-tool`).classList.add('active-tool');
            
            // Scroll to the tool
            document.getElementById(`${toolId}-tool`).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    
    clearButtons.forEach(button => {
        button.addEventListener('click', function() {
            // This would clear the tool inputs in a real implementation
            alert('Selection cleared. In a real application, this would reset the tool.');
        });
    });
    
    // Simulate file upload functionality
    const uploadAreas = document.querySelectorAll('.upload-area');
    
    uploadAreas.forEach(area => {
        area.addEventListener('click', function() {
            alert('In a real application, this would open a file selection dialog.');
        });
        
        // Drag and drop simulation
        area.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.borderColor = 'var(--primary)';
            this.style.backgroundColor = 'rgba(67, 97, 238, 0.1)';
        });
        
        area.addEventListener('dragleave', function() {
            this.style.borderColor = 'var(--border)';
            this.style.backgroundColor = 'rgba(67, 97, 238, 0.05)';
        });
        
        area.addEventListener('drop', function(e) {
            e.preventDefault();
            this.style.borderColor = 'var(--border)';
            this.style.backgroundColor = 'rgba(67, 97, 238, 0.05)';
            alert('File dropped! In a real application, this would process the file.');
        });
    });
});