
function renderizarPropiedades(propiedades, elementoId, limite = null) {
  const elemento = document.getElementById(elementoId);
  let html = '';
  
  
  const propiedadesMostrar = limite ? propiedades.slice(0, limite) : propiedades;
  
  for (let i = 0; i < propiedadesMostrar.length; i++) {
    const propiedad = propiedadesMostrar[i];
    
    
    let smokeHtml = '';
    if (propiedad.smoke) {
      smokeHtml = `
        <p class="text-success">
          <i class="fas fa-smoking"></i> Permitido fumar
        </p>
      `;
    } else {
      smokeHtml = `
        <p class="text-danger">
          <i class="fas fa-smoking-ban"></i> No se permite fumar
        </p>
      `;
    }
    
    
    let petsHtml = '';
    if (propiedad.pets) {
      petsHtml = `
        <p class="text-success">
          <i class="fas fa-paw"></i> Mascotas permitidas
        </p>
      `;
    } else {
      petsHtml = `
        <p class="text-danger">
          <i class="fa-solid fa-ban"></i> No se permiten mascotas
        </p>
      `;
    }
    
    
    html += `
      <div class="col-md-4 mb-4">
        <div class="card">
          <img
            src="${propiedad.src}"
            class="card-img-top"
            alt="Imagen de la propiedad"
          />
          <div class="card-body">
            <h5 class="card-title">${propiedad.nombre}</h5>
            <p class="card-text">${propiedad.descripcion}</p>
            <p>
              <i class="fas fa-map-marker-alt"></i> ${propiedad.ubicacion}
            </p>
            <p>
              <i class="fas fa-bed"></i> ${propiedad.habitaciones} Habitaciones |
              <i class="fas fa-bath"></i> ${propiedad.baños} Baños
            </p>
            <p><i class="fas fa-dollar-sign"></i> ${propiedad.costo.toLocaleString()}</p>
            ${smokeHtml}
            ${petsHtml}
          </div>
        </div>
      </div>
    `;
  }
  
  elemento.innerHTML = html;
}


renderizarPropiedades(propiedades_venta, 'propiedades-venta', 3);
renderizarPropiedades(propiedades_alquiler, 'propiedades-alquiler', 3);