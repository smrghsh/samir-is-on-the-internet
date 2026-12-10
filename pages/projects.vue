<template>
  <div class="projects-page">
    <header class="intro">
      <h1 class="name">All Projects</h1>
    </header>

    <ProjectsContainer label="" />
  </div>
</template>

<script setup lang="ts">
// The full newest-first archive; the homepage keeps only the three featured cards.
</script>

<style scoped>
.projects-page { padding-bottom: 10vh; }
/* this page keeps a left-aligned heading (the other pages centre theirs) */
.intro { padding-bottom: 3vh; text-align: left; }
@media (max-width: 600px) {
  .projects-page { padding-bottom: 6vh; }
  .intro { padding: 1.5vh 0 1.5vh; }
  .intro .name { font-size: 2rem; }
}
</style>
