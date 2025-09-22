// Data makanan
let ensiklopediaMakanan = [
    {
        id: 1,
        nama: "Rendang",
        region: "West Sumatera",
        flavor: "Spicy Hot",
        flavorClass: "bg-red-600 text-white",
        gambar: "img/rendang.jpg",
        deskripsi: "A rich meat dish slow-cooked in coconut milk and spices until tender and caramelized. Famously crowned as the world's most delicious food."
    },
    {
        id: 2,
        nama: "Gudeg",
        region: "Yogyakarta",
        flavor: "Not Spicy",
        flavorClass: "bg-white text-gray-800 border border-gray-400",
        gambar: "img/gudeg.jpg",
        deskripsi: "A Yogyakarta specialty made from young jackfruit slow-cooked in coconut milk and palm sugar, creating its signature sweet flavor."
    },
    {
        id: 3,
        nama: "Pempek",
        region: "South Sumatera",
        flavor: "Medium",
        flavorClass: "bg-blue-800 text-white",
        gambar: "img/pempek.jpg",
        deskripsi: "A traditional dish made from fish and sago, served with a signature cuko sauce that's delightfully tangy, sweet, and spicy all at once."
    },
    {
        id: 4,
        nama: "Sate Lilit",
        region: "Bali",
        flavor: "Medium",
        flavorClass: "bg-blue-800 text-white",
        gambar: "img/sate-lilit.jpg",
        deskripsi: "Authentic Balinese satay made from minced meat blended with grated coconut and aromatic spices, skillfully wrapped around lemongrass stalks for grilling."
    },
    {
        id: 5,
        nama: "Papeda",
        region: "Maluku",
        flavor: "Not Spicy",
        flavorClass: "bg-white text-gray-800 border border-gray-400",
        gambar: "img/papeda.jpg",
        deskripsi: "A food made from sago, with a delightfully chewy texture, typically served with fish in fragrant yellow turmeric broth."
    },
    {
        id: 6,
        nama: "Ayam Betutu",
        region: "Bali",
        flavor: "Spicy Hot",
        flavorClass: "bg-red-600 text-white",
        gambar: "img/ayam-betutu.jpg",
        deskripsi: "A whole chicken marinated in traditional Balinese spices, slow-cooked to tender perfection until the rich flavors fully infuse every bite."
    }
];

// Simpan data asli buat reset
const defaultData = [...ensiklopediaMakanan];

// Ambil elemen
const container = document.getElementById("container-makanan");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sortSelect");

// Menampilkan Array
function renderMakanan(data) {
    container.innerHTML = ""; // menghapus isi html dari container biar ga numpuk
    data.forEach(item => { // looping tampilan data makanan
        const card = document.createElement("div"); // membuat card kosong
        // styling tailwind
        card.className =
            "block max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition duration-300";
        // isi html
        card.innerHTML = `
        <img src="${item.gambar}" alt="${item.nama}" class="w-full h-60 object-cover rounded-t-lg">
        <div class="p-6">
          <div class="flex justify-between items-start mb-2">
            <h5 class="text-2xl font-semibold text-gray-800">${item.nama}</h5>
            <span class="bg-indigo-100 text-indigo-800 text-xs font-semibold px-4 py-1 rounded-full">${item.region}</span>
          </div>
          <span class="${item.flavorClass} text-xs px-4 py-1 rounded-full">${item.flavor}</span>
          <p class="mt-3 text-gray-600 text-sm">${item.deskripsi}</p>
        </div>
      `;

        // menambahkan card ke html
        container.appendChild(card);
    });
}

// Fungsi Searching
searchInput.addEventListener("input", function () {
    const keyword = this.value.toLowerCase();
    const filtered = ensiklopediaMakanan.filter(item =>
        item.nama.toLowerCase().includes(keyword) ||
        item.region.toLowerCase().includes(keyword) ||
        item.flavor.toLowerCase().includes(keyword)
    );
    renderMakanan(filtered);
});

// Fungsi Sorting
sortSelect.addEventListener("change", function () {
    let value = this.value;

    if (value === "region") {
        ensiklopediaMakanan.sort((a, b) => a.region.localeCompare(b.region));
    } else if (value === "flavor") {
        ensiklopediaMakanan.sort((a, b) => a.flavor.localeCompare(b.flavor));
    } else {
        ensiklopediaMakanan = [...defaultData]; // reset ke urutan awal
    }

    renderMakanan(ensiklopediaMakanan);
});

// Jalankan render pertama
renderMakanan(ensiklopediaMakanan);

// fungsi kalkulator BMI
function CalculateBMI() {
    var height = document.getElementById("h-input").value;
    var weight = document.getElementById("w-input").value;

    var result = parseFloat(weight) / (parseFloat(height) / 100) ** 2;

    if (!isNaN(result)) {
        document.getElementById("bmi-output").innerHTML = result;
        if (result < 18.5) {
            document.getElementById("bmi-status").innerHTML = "Underweight";
        }
        else if (result < 25) {
            document.getElementById("bmi-status").innerHTML = "Healthy";
        }
        else if (result < 30) {
            document.getElementById("bmi-status").innerHTML = "Overweight";
        }
        else {
            document.getElementById("bmi-status").innerHTML = "Obesity";
        }
    }
}

// Fungsi Konversi Suhu
function ConvertToF() {
    const c = parseFloat(document.getElementById("c-input").value);
    if (isNaN(c)) return;
    const f = (c * 9 / 5 + 32).toFixed(2);
    document.getElementById("temp-output").innerText = `${f} °F`;
}

function ConvertToK() {
    const c = parseFloat(document.getElementById("c-input").value);
    if (isNaN(c)) return;
    const k = (c + 273.15).toFixed(2);
    document.getElementById("temp-output").innerText = `${k} K`;
}

