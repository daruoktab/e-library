import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/detailBuku.css";

const mockBook = {
  id: 1,
  title: 'Hujan',
  author: 'Tere Liye',
  publisher: 'Gramedia Pustaka Utama',
  category: 'Fiksi / Novel',
  year: 2016,
  pages: 320,
  isbn: '978-602-03-2478-2',
  synopsis: 'Novel Hujan menceritakan kisah Lail dan Esok yang kehilangan orang tua akibat letusan gunung berapi dahsyat. Dalam perjalanan hidup yang penuh perjuangan, keduanya tumbuh bersama dan menghadapi pilihan sulit antara cinta, pengorbanan, dan pengharapan. Cerita ini mengajarkan arti kehilangan, waktu, dan kekuatan hati manusia.',
  stock: { available: 2, borrowed: 3 },
  cover: new URL("../asset/hujancover.png", import.meta.url).href,
};

const DetailBuku = () => {
  const [book, setBook] = useState(null);
  const { id } = useParams(); // In a real app, you would use this id to fetch the book details
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate fetching book details
    setBook(mockBook);
  }, [id]);

  const handlePinjamClick = () => {
    navigate(`/pinjamBuku/${book.id}`);
  };

  if (!book) {
    return <div>Loading...</div>;
  }

  return (
    <div className="detailbuku-container">
      <div className="detailbuku-header">
        <p className="back-text" onClick={() => navigate(-1)}>&larr; Back</p>
        <h2>Detail Buku</h2>
      </div>

      <div className="detailbuku-content">
        <img src={book.cover} alt={book.title} className="cover-buku" />
        <h3 className="judul-buku">{book.title}</h3>
        <p className="penulis">{book.author}</p>

        <div className="detail-card">
          <p>
            <strong>Judul Buku dan Penulis</strong>
            <br />
            {book.title} – {book.author}
          </p>
          <p>
            <strong>Penerbit</strong>
            <br />
            {book.publisher}
          </p>
          <p>
            <strong>Kategori</strong>
            <br />
            {book.category}
          </p>
          <p>
            <strong>Tahun Terbit</strong>
            <br />
            {book.year}
          </p>
          <p>
            <strong>Jumlah Halaman</strong>
            <br />
            {book.pages} Halaman
          </p>
          <p>
            <strong>ISBN</strong>
            <br />
            {book.isbn}
          </p>
          <p>
            <strong>Sinopsis</strong>
            <br />
            {book.synopsis}
          </p>
          <p>
            <strong>Stok Buku</strong>
            <br />
            <span className="stok tersedia">Tersedia: {book.stock.available}</span>
            <br />
            <span className="stok dipinjam">Dipinjam: {book.stock.borrowed}</span>
          </p>
        </div>

        <button className="btn-pinjam" onClick={handlePinjamClick}>
          Pinjam Buku
        </button>
      </div>
    </div>
  );
};

export default DetailBuku;
