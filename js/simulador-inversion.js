jQuery(document).ready(function($) {
  const data = window.simuladorInversionData || {};
  const projects = data.projects || [];
  const calendarUrl = 'https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2hCKfJXCcz9sVYbdzPunhGc0DDkKbniH0OYfAtYWIsgRIOYrDaYqJb-gRvKY8cS8suIRAfr1d0';

  let proyectoSeleccionado = null;
  let valorUnidad = 0;
  let montoInversion = 0;
  let cantidadArpis = 0;

  function parseCurrencyToNumber(str) {
    if (typeof str === 'number') return str;
    if (!str) return 0;
    const cleaned = String(str).replace(/\$/g, '').replace(/\s/g, '').replace(/\./g, '').replace(/,/g, '.');
    const num = parseFloat(cleaned);
    return isNaN(num) ? 0 : num;
  }

  function formatCurrency(num) {
    return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(num);
  }

  function renderSimulador() {
    const $container = $('#simulador-inversion');
    $container.html(`
      <div class="simulador-titulo">Simulador</div>
      <form class="simulador-form" autocomplete="off">
        <div class="simulador-row simulador-row-3">
          <div class="simulador-input-wrapper">
            <select class="simulador-select" id="apto-select" required>
              <option value="">Proyecto</option>
              ${projects.map((p, i) => `<option value="${i}">${p.title}</option>`).join('')}
            </select>
            <label for="apto-select">Proyecto</label>
          </div>
          <div class="simulador-input-wrapper">
            <input type="text" class="simulador-input" id="valor-unidad" value="" readonly placeholder="Valor unidad">
            <label for="valor-unidad">Valor unidad</label>
            <div id="valor-amoblamiento" class="valor-amoblamiento" style="display:none;"></div>
          </div>
          <div class="simulador-input-wrapper">
            <input type="text" class="simulador-input" id="monto-inversion" required placeholder="Tu monto de inversión">
            <label for="monto-inversion">Tu monto de inversión</label>
          </div>
        </div>

        <div class="simulador-row simulador-row-3">
          <div class="simulador-input-wrapper">
            <input type="text" class="simulador-input" id="total-arpis" value="" readonly placeholder="Total de ARPIS">
            <label for="total-arpis">Total de ARPIS</label>
            <div class="simulador-note">* Número de inversión</div>
          </div>
          <div class="simulador-input-wrapper">
            <input type="text" class="simulador-input" id="porcentaje-rentabilidad" value="" readonly placeholder="Rentabilidad anual (%)">
            <label for="porcentaje-rentabilidad">Rentabilidad anual (%)</label>
          </div>
          <div class="simulador-input-wrapper">
            <input type="text" class="simulador-input" id="retorno-estimado" value="" readonly placeholder="Retorno estimado anual">
            <label for="retorno-estimado">Retorno estimado anual</label>
            <div class="simulador-politica">
              *Proyección estimada puede modificarse según el año y la fase del proyecto.
            </div>
          </div>
        </div>

        <div class="simulador-row" style="justify-content:center;">
          <button type="button" class="simulador-btn" id="btn-cotizar" disabled>Quiero Invertir</button>
        </div>
      </form>
    `);

    $('#apto-select').on('change', function() {
      const idx = $(this).val();
      if (idx !== "") {
        proyectoSeleccionado = projects[idx];
        valorUnidad = parseCurrencyToNumber(proyectoSeleccionado.valor_m2);
        $('#valor-unidad').val(proyectoSeleccionado.valor_m2);
        if(proyectoSeleccionado.nota_amob) {
          $('#valor-amoblamiento').text(proyectoSeleccionado.nota_amob).show();
        } else {
          $('#valor-amoblamiento').hide();
        }
        $('#monto-inversion').val('');
        $('#total-arpis').val('');
        $('#porcentaje-rentabilidad').val('');
        $('#retorno-estimado').val('');
        $('#btn-cotizar').prop('disabled', true);
      } else {
        proyectoSeleccionado = null;
        valorUnidad = 0;
        $('#valor-unidad').val('');
        $('#valor-amoblamiento').hide();
        $('#monto-inversion').val('');
        $('#total-arpis').val('');
        $('#porcentaje-rentabilidad').val('');
        $('#retorno-estimado').val('');
        $('#btn-cotizar').prop('disabled', true);
      }
    });

    $('#monto-inversion').on('input', function() {
      let rawValue = $(this).val().replace(/\D/g, "");
      montoInversion = parseInt(rawValue) || 0;

      if (montoInversion > 0) {
        $(this).val(formatCurrency(montoInversion));
      } else {
        $(this).val('');
      }

      if (proyectoSeleccionado && valorUnidad > 0 && montoInversion > 0) {
        cantidadArpis = montoInversion / valorUnidad;
        $('#total-arpis').val(cantidadArpis.toFixed(2));

        let rentabilidadStr = proyectoSeleccionado.rentabilidad.replace('%', '').trim();
        let rentabilidad = parseFloat(rentabilidadStr) / 100;
        $('#porcentaje-rentabilidad').val(proyectoSeleccionado.rentabilidad);

        let retorno = montoInversion * rentabilidad;
        $('#retorno-estimado').val(formatCurrency(retorno));

        $('#btn-cotizar').prop('disabled', false);
      } else {
        $('#total-arpis').val('');
        $('#porcentaje-rentabilidad').val('');
        $('#retorno-estimado').val('');
        $('#btn-cotizar').prop('disabled', true);
      }
    });

    $(document).on('click', '#btn-cotizar', function() {
      if (!$(this).prop('disabled')) {
        window.open(calendarUrl, '_blank', 'noopener');
      }
    });
  }

  renderSimulador();
});
