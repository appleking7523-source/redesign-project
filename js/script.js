<script>
  const swiper = new Swiper('.trip-list', {
    slidesPerView: 3,
    spaceBetween: 30,
    loop: true,

    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },

    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
  });
</script>