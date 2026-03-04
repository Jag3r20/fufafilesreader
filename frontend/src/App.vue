<script setup>
import { ref, onMounted, computed } from 'vue'

const pdfFiles = ref([])
const selectedPdf = ref(null)
const isLoading = ref(true)
const error = ref(null)

// Fetching from static JSON generated at build time
const API_URL = '/pdf-list.json'
const PDF_BASE_URL = '/pdfs/'

const fetchPdfs = async () => {
  isLoading.value = true
  error.value = null
  try {
    const response = await fetch(API_URL)
    // Accept missing file or error nicely
    if (!response.ok) {
      if (response.status === 404) {
         pdfFiles.value = [];
         return;
      }
      throw new Error('Failed to fetch static PDFs array')
    }
    const data = await response.json()
    pdfFiles.value = data.files || []
  } catch (err) {
    console.error('Error fetching PDFs:', err)
    error.value = 'Nepodařilo se načíst seznam PDF souborů.'
  } finally {
    isLoading.value = false
  }
}

const selectPdf = (file) => {
  selectedPdf.value = file
}

const selectedPdfUrl = computed(() => {
  if (!selectedPdf.value) return null
  return `${PDF_BASE_URL}${encodeURIComponent(selectedPdf.value)}`
})

onMounted(() => {
  fetchPdfs()
})
</script>

<template>
  <div class="sidebar">
    <div class="sidebar-header">
      <h1>
        <svg xmlns="http://www.w3.org/-www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="16" y1="13" x2="8" y2="13"></line>
          <line x1="16" y1="17" x2="8" y2="17"></line>
          <polyline points="10 9 9 9 8 9"></polyline>
        </svg>
        Fufa files
      </h1>
    </div>
    
    <div class="sidebar-content">
      <div v-if="isLoading" class="loader"></div>
      
      <div v-else-if="error" class="empty-state">
        <p style="color: #ef4444;">{{ error }}</p>
      </div>
      
      <div v-else-if="pdfFiles.length === 0" class="empty-state">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="9" y1="3" x2="9" y2="21"></line>
        </svg>
        <p>Žádná PDF nebyla nalezena ve složce "pdfs".</p>
      </div>

      <ul v-else class="pdf-list">
        <li 
          v-for="file in pdfFiles" 
          :key="file"
          class="pdf-item"
          :class="{ active: selectedPdf === file }"
          @click="selectPdf(file)"
          :title="file"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
          </svg>
          <span>{{ file }}</span>
        </li>
      </ul>
    </div>
  </div>

  <main class="main-content">
    <div v-if="selectedPdf" class="viewer-header">
      <h2>{{ selectedPdf }}</h2>
    </div>

    <div class="viewer-body">
      <div v-if="!selectedPdf" class="viewer-empty">
        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" style="opacity: 0.2; color: var(--primary);">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
          <line x1="9" y1="9" x2="9.01" y2="9"></line>
          <line x1="15" y1="9" x2="15.01" y2="9"></line>
        </svg>
        <h3>Vyberte PDF k zobrazení</h3>
        <p>Kliknutím na dokument v postranním panelu jej otevřete zde.</p>
      </div>
      
      <!-- Using object tag for best PDF rendering compatibility -->
      <object 
        v-if="selectedPdfUrl" 
        :data="selectedPdfUrl" 
        type="application/pdf" 
        class="pdf-object"
      >
        <p>Váš prohlížeč nepodporuje zobrazení PDF. <a :href="selectedPdfUrl" target="_blank">Stáhněte si PDF zde</a>.</p>
      </object>
    </div>
  </main>
</template>
