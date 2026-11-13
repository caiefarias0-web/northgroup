export function renderNav() {
  return `
    <header class="north-nav-wrap" data-nav-wrap>
      <nav class="north-nav" data-nav aria-label="Navegação principal">
        <div class="north-nav__links">
          <a href="#diagnostico" data-nav-label="0">Diagnóstico</a>
          <a href="#direcao" data-nav-label="1">Serviços</a>
          <a href="#contacto" data-nav-label="2">Contacto</a>
        </div>
        <label class="north-language" aria-label="Escolher idioma">
          <span aria-hidden="true">N</span>
          <select data-language aria-label="Idioma">
            <option value="pt-BR">PT-BR</option>
            <option value="pt-PT">PT-PT</option>
            <option value="es-ES">ES</option>
          </select>
        </label>
      </nav>
    </header>
  `;
}
