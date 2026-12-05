<?php
require_once __DIR__ . '/includes/data.php';
$pageTitle = 'Katalog Buku';
$q = trim($_GET['q'] ?? '');
$category = $_GET['kategori'] ?? 'Semua';
$filtered = array_filter($books, function($book) use ($q, $category) {
    $matchesText = $q === '' || stripos($book['title'].' '.$book['author'], $q) !== false;
    $matchesCategory = $category === 'Semua' || $book['category'] === $category;
    return $matchesText && $matchesCategory;
});
require __DIR__ . '/includes/header.php';
?>
<main class="page-shell">
  <div class="page-intro"><span class="eyebrow">RAK PILIHAN</span><h1>Katalog <em>buku.</em></h1><p>Jelajahi cerita, pengetahuan, dan gagasan dari penulis pilihan.</p></div>
  <form class="filter-bar" method="get" action="katalog.php">
    <input type="search" name="q" value="<?= htmlspecialchars($q) ?>" placeholder="Cari judul atau penulis...">
    <select name="kategori" aria-label="Pilih kategori">
      <?php foreach ($categories as $cat): ?>
        <option value="<?= htmlspecialchars($cat) ?>" <?= $category === $cat ? 'selected' : '' ?>><?= htmlspecialchars($cat) ?></option>
      <?php endforeach; ?>
    </select>
    <button class="button button-dark" type="submit">Cari buku</button>
    <a class="text-link" href="katalog.php">Reset</a>
  </form>
  <p class="result-count"><?= count($filtered) ?> buku ditemukan</p>
  <div class="book-grid">
    <?php foreach ($filtered as $book): include __DIR__ . '/includes/book-card.php'; endforeach; ?>
  </div>
  <?php if (!$filtered): ?><div class="empty-state"><h2>Buku belum ditemukan.</h2><p>Coba kata kunci atau kategori lain.</p></div><?php endif; ?>
</main>
<?php require __DIR__ . '/includes/footer.php'; ?>
