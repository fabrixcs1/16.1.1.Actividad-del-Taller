const btnBuscar = document.getElementById("btnBuscar");
const contenedor = document.getElementById("contenedor");

btnBuscar.addEventListener("click", cargarGatos);

async function cargarGatos() {
  // Spinner Bootstrap
  contenedor.innerHTML = `
    <div class="d-flex justify-content-center py-5">
      <div class="spinner-border text-primary" role="status"></div>
    </div>
  `;

  try {
    const response = await fetch(
      "https://api.thecatapi.com/v1/images/search?limit=9"
    );

    if (!response.ok) throw new Error("No se pudieron obtener las imágenes");

    const data = await response.json();

    let html = "";
    data.forEach((gato) => {
      html += `
        <div class="col-12 col-sm-6 col-md-4 col-lg-3 mb-4 aparecer">
          <div class="card h-100 shadow-sm">
            <img 
              src="${gato.url}" 
              class="card-img-top" 
              alt="Gato aleatorio"
              loading="lazy"
            >
            <div class="card-body">
              <h5 class="card-title">
                ${gato.breeds?.[0]?.name || "Un gato adorable 🐾"}
              </h5>
              <p class="card-text">
                Imagen tomada de 
                <a href="https://thecatapi.com" target="_blank">The Cat API</a>
              </p>
            </div>
          </div>
        </div>
      `;
    });

    contenedor.innerHTML = `
      <div class="row justify-content-center">
        ${html}
      </div>
    `;

  } catch (error) {
    contenedor.innerHTML = `
      <p class="text-danger text-center py-4">
        ❌ Ocurrió un error: ${error.message}
      </p>
    `;
  }
}
