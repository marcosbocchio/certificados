<template>
    <div class="ayuda_demo_block">
        <div class="ayuda_demo_label">Tablero principal de las OT</div>
        <p class="ayuda_demo_intro">
            Arriba están las 8 tarjetas de la OT elegida. Cada una abre su pantalla. Los números de la derecha indican cuántos elementos hay cargados.
            Una tarjeta atenuada es una sección a la que tu usuario no tiene acceso.
        </p>

        <div class="ayuda_tab_grid">
            <div v-for="c in cards" :key="c.titulo" class="ayuda_tab_card" :class="[c.fondo, { 'ayuda_tab_off': c.sinAcceso }]">
                <div class="ayuda_tab_n">{{ c.cant }}</div>
                <div v-if="c.cant2 !== undefined" class="ayuda_tab_n2">{{ c.cant2 }}</div>
                <div class="ayuda_tab_icon"><i :class="'fa fa-' + c.icono"></i></div>
                <div class="ayuda_tab_titulo">
                    {{ c.titulo }}<span v-if="c.titulo2"> | <em>{{ c.titulo2 }}</em></span>
                </div>
            </div>
        </div>

        <div class="ayuda_tab_footer">
            <button class="btn btn-enod"><i class="fa fa-plus-circle"></i>&nbsp; Nueva OT</button>
            <div class="ayuda_tab_search">
                <input type="text" class="form-control" placeholder="Buscar..." />
                <button class="btn btn-enod"><i class="fa fa-search"></i></button>
            </div>
        </div>

        <div class="box box-custom-enod ayuda_tab_box">
            <div class="box-header with-border"><h3 class="ayuda_tab_box_titulo">Ordenes de trabajo</h3></div>
            <div class="box-body">
                <table class="table table-hover table-striped table-condensed ayuda_tab_tabla">
                    <thead><tr>
                        <th>OT N°</th><th>Cliente</th><th>Proyecto</th><th>Obra N°</th><th>Fecha</th><th>Estado</th><th>Acciones</th>
                    </tr></thead>
                    <tbody>
                        <tr v-for="(o, i) in ots" :key="o.numero" class="ayuda_tab_fila" :class="{ selected: elegida === i }" @click="elegida = i">
                            <td>{{ o.numero }}</td>
                            <td>{{ o.cliente }}</td>
                            <td>{{ o.proyecto }}</td>
                            <td>{{ o.obra }}</td>
                            <td>{{ o.fecha }}</td>
                            <td>{{ o.estado }}</td>
                            <td class="ayuda_tab_acciones">
                                <span class="btn btn-default btn-sm" title="Reportes"><i class="fa fa-bar-chart"></i></span>
                                <span class="btn btn-default btn-sm" title="Generar link de documentación"><i class="fa fa-cloud-upload"></i></span>
                                <span class="btn btn-warning btn-sm" title="Editar"><i class="fa fa-edit"></i></span>
                                <span class="btn btn-default btn-sm" title="PDF"><i class="fa fa-file-pdf-o"></i></span>
                                <span class="btn btn-default btn-sm" :title="o.estado === 'EDITANDO' ? 'Firmar' : 'Cerrar'"><i :class="'fa fa-' + (o.estado === 'EDITANDO' ? 'pencil' : 'arrow-right')"></i></span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <p class="ayuda_demo_caption">
            Tocá una fila para elegir la OT: queda resaltada y las tarjetas pasan a esa OT. <strong>Nueva OT</strong> abre el formulario en blanco.
            El buscador filtra entre las OT que tu usuario puede ver.
        </p>
    </div>
</template>

<script>
export default {
    name: 'ayuda-demo-tablero-ot',
    data() {
        return {
            cards: [
                { titulo: 'OPERADORES',     cant: 3, icono: 'users',         fondo: 'fondo-gris' },
                { titulo: 'EQUIPOS',         cant: 2, icono: 'cogs',          fondo: 'fondo-negro' },
                { titulo: 'PROCEDIMIENTOS', cant: 1, icono: 'shield',        fondo: 'fondo-amarillo' },
                { titulo: 'VEHÍCULOS', titulo2: 'DOC.', cant: 1, cant2: 2, icono: 'truck', fondo: 'fondo-gris-claro' },
                { titulo: 'CUÑOS', titulo2: 'USUARIOS', cant: 4, cant2: 1, icono: 'fire', fondo: 'fondo-gris-claro' },
                { titulo: 'INFORMES',        cant: 5, icono: 'file-text',     fondo: 'fondo-gris' },
                { titulo: 'PARTES',          cant: 2, icono: 'calendar-check-o', fondo: 'fondo-negro', sinAcceso: true },
                { titulo: 'CERTIFICADOS',    cant: 1, icono: 'certificate',   fondo: 'fondo-amarillo' },
            ],
            elegida: 0,
            ots: [
                { numero: '1001', cliente: 'Cliente de ejemplo', proyecto: 'Proyecto de ejemplo', obra: '777', fecha: '01/01/2026', estado: 'ACTIVA' },
                { numero: '1002', cliente: 'Cliente de ejemplo', proyecto: 'Proyecto de ejemplo 2', obra: '778', fecha: '15/01/2026', estado: 'EDITANDO' },
            ],
        };
    },
};
</script>

<style scoped>
.ayuda_demo_block { margin: 16px 0 20px; font-family: 'Montserrat', sans-serif; }
.ayuda_demo_label {
    font-size: 11px; color: #6b7280;
    text-transform: uppercase; letter-spacing: 0.06em;
    margin-bottom: 8px; font-weight: 700;
}
.ayuda_demo_intro { font-size: 13px; color: #4c5661; margin-bottom: 12px; }

.ayuda_tab_grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
    gap: 10px;
}

.ayuda_tab_card {
    position: relative;
    height: 120px;
    border-radius: 4px;
    padding: 12px 14px 14px;
    color: #fff;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
}
.ayuda_tab_card.fondo-gris        { background: #6b6b6b; }
.ayuda_tab_card.fondo-gris-claro  { background: #9b9b9b; }
.ayuda_tab_card.fondo-negro       { background: #1a1a1a; }
.ayuda_tab_card.fondo-amarillo    { background: #FFCC00; color: #1a1a1a; }

.ayuda_tab_n {
    position: absolute;
    top: 8px; right: 14px;
    font-size: 20px;
    font-weight: 700;
}
.ayuda_tab_n2 {
    position: absolute;
    bottom: 34px; right: 14px;
    font-size: 20px;
    font-weight: 700;
    color: #FFCC00;
}
.ayuda_tab_card.ayuda_tab_off { opacity: 0.5; cursor: not-allowed; }
.ayuda_tab_box { margin: 16px 0 0; border: 1px solid #eef0f3; border-top: 3px solid #FFCC00; border-radius: 4px; box-shadow: none; }
.ayuda_tab_box .box-header { border-bottom: 1px solid #eef0f3; padding: 10px 14px; }
.ayuda_tab_box_titulo { margin: 0; font-size: 13.5px; font-weight: 600; color: #d4a800; }
.ayuda_tab_box .box-body { padding: 0; overflow-x: auto; }
.ayuda_tab_tabla { margin: 0; }
.ayuda_tab_tabla thead th { border-bottom: 2px solid #FFCC00; background: #fafbfc; font-size: 13px; padding: 6px 10px; }
.ayuda_tab_tabla tbody td { padding: 6px 10px; font-size: 13px; vertical-align: middle; }
.ayuda_tab_fila { cursor: pointer; }
.ayuda_tab_fila.selected { background-color: #fdedb6 !important; }
.ayuda_tab_acciones { white-space: nowrap; }
.ayuda_tab_acciones .btn { margin-right: 2px; pointer-events: none; }
.ayuda_tab_icon {
    font-size: 38px;
    text-align: center;
    margin-top: 8px;
    opacity: 0.85;
}
.ayuda_tab_card.fondo-amarillo .ayuda_tab_icon { color: #fff; opacity: 0.95; }
.ayuda_tab_titulo {
    margin-top: auto;
    background: #1a1a1a;
    color: #fff;
    padding: 5px 10px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.04em;
    border-radius: 0 0 4px 4px;
    margin: 0 -14px -14px;
}
.ayuda_tab_card.fondo-amarillo .ayuda_tab_titulo { color: #FFCC00; }
.ayuda_tab_titulo em { color: #FFCC00; font-style: normal; }

.ayuda_tab_footer {
    margin-top: 18px;
    display: flex; justify-content: space-between; align-items: center;
    flex-wrap: wrap;
    gap: 12px;
}
.ayuda_tab_footer .btn-enod { padding: 7px 16px; font-weight: 700; }
.ayuda_tab_search {
    display: flex; gap: 0;
    width: 280px; max-width: 100%;
}
.ayuda_tab_search input.form-control { border-radius: 4px 0 0 4px; height: 34px; }
.ayuda_tab_search .btn { border-radius: 0 4px 4px 0; padding: 0 14px; }

.ayuda_demo_caption {
    margin: 10px 0 0; font-size: 12px; color: #6b7280; font-style: italic;
}
</style>
