<script>
  document.querySelectorAll('.arcade-screen').forEach(screen => {
    screen.addEventListener('mouseenter', () => {
      screen.classList.add('active');
    });
    screen.addEventListener('mouseleave', () => {
      screen.classList.remove('active');
    });
  });
</script>
