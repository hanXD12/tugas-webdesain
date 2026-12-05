<?php
require_once __DIR__ . '/includes/data.php';
$id = (int)($_GET['id'] ?? 0);
$book = null;
foreach ($books as $item) { if ($item['id'] === $id) { $book = $item; break; } }
if (!$book) { http_response_code(404); $pageTitle = 'Buku tidak ditemukan'; require __DIR__.'/includes/header.php'; echo '<main class="page-shell empty-state"><h1>Buku tidak ditemukan.</h1><a href="katalog.php">Kembali ke katalog</a></main>'; require __DIR__.'/includes/footer.php'; exit; }
$pageTitle = $book['title'];
require __DIR__ . '/includes/header.php';
?>
<main class="page-shell">
  <a class="back-link" href="katalog.php">← Kembali ke katalog</a>
  <section class="detail-layout">
    <div class="detail-cover cover-<?= $book['color'] ?>"><span><?= htmlspecialchars($book['category']) ?></span><strong><?= htmlspecialchars($book['cover']) ?></strong><small>RUANGBACA • PILIHAN KURATOR</small></div>
    <div class="detail-copy">
      <span class="eyebrow"><?= htmlspecialchars($book['category']) ?> / PILIHAN KURATOR</span>
      <h1><?= htmlspecialchars($book['title']) ?></h1>
      <p class="book-author">oleh <?= htmlspecialchars($book['author']) ?></p>
      <div class="rating"><span>★★★★★</span> <?= number_format($book['rating'], 1) ?> <small>(<?= $book['reviews'] ?> ulasan)</small></div>
      <p class="detail-description"><?= htmlspecialchars($book['description']) ?></p>
      <p class="price">Rp <?= number_format($book['price'], 0, ',', '.') ?></p>
      <form action="wishlist.php" method="post" class="inline-form">
        <input type="hidden" name="id" value="<?= $book['id'] ?>">
        <input type="hidden" name="action" value="add">
        <button class="button button-dark" type="submit">♡ Simpan ke wishlist</button>
      </form>
      <div class="review-box"><span class="eyebrow">KUTIPAN PEMBACA</span><blockquote>“<?= htmlspecialchars($book['review']) ?>”</blockquote><small>— Pembaca RuangBaca</small></div>
    </div>
  </section>
</main>
<?php require __DIR__ . '/includes/footer.php'; ?>
