<?php
// 1. Koneksi ke Database
$host = "localhost";
$user = "root";
$pass = "5november20061105"; // Jika tetap error, coba isi "root" atau cek password phpMyAdmin kamu
$db   = "king_store";

// Tambahkan pelaporan error agar kita tahu masalah pastinya
mysqli_report(MYSQLI_REPORT_STRICT);

try {
    $conn = mysqli_connect($host, $user, $pass, $db);
} catch (Exception $e) {
    // Jika akses ditolak, coba paksa tanpa password atau dengan password default
    die(json_encode(["error" => "Database Access Denied: " . $e->getMessage()]));
}

// ... sisa kode kamu ke bawah sudah benar ...
// 2. Logika Backend untuk Fitur "Buyers are King"
if (isset($_GET['action']) && $_GET['action'] == 'fetch') {
    header('Content-Type: application/json');
    
    // Ambil input dari chat dan bersihkan
    $q = isset($_GET['q']) ? mysqli_real_escape_string($conn, strtolower($_GET['q'])) : '';
    
    // Logika deteksi kategori (Simulasi AI sederhana sesuai poin 4)
    $category = 'default';
    if (strpos($q, 'padang') !== false || strpos($q, 'nasi') !== false) {
        $category = 'nasi padang';
    } elseif (strpos($q, 'sweet') !== false || strpos($q, 'manis') !== false || strpos($q, 'cake') !== false) {
        $category = 'sweet';
    } elseif (strpos($q, 'burger') !== false || strpos($q, 'fast') !== false) {
        $category = 'fast food';
    }

    // Mengambil data dan mengurutkan dari HARGA TERENDAH (Tender System)
    $sql = "SELECT * FROM offers WHERE category = '$category' ORDER BY price ASC";
    $result = mysqli_query($conn, $sql);
    
    $offers = [];
    while ($row = mysqli_fetch_assoc($result)) {
        // Mengubah tipe data price ke integer agar bisa diformat di JS
        $row['price'] = (int)$row['price'];
        $offers[] = $row;
    }
    
    // Kirim data kembali ke app.js dalam format JSON
    echo json_encode($offers);
    exit;
}
?>