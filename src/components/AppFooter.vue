<template>
  <v-footer class="footer">
    <span>
      More COVID-19 figures at
      <a href="https://covid19globalstatviewer.web.app" target="_blank" rel="noopener noreferrer">
        COVID-19 global stats
      </a>
    </span>
    <span>
      Data from
      <a href="https://disease.sh" target="_blank" rel="noopener noreferrer">disease.sh</a>
    </span>
  </v-footer>
</template>

<style scoped>
.footer {
  flex: none;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.9rem;
}

a {
  color: rgb(var(--v-theme-primary));
}
</style>
