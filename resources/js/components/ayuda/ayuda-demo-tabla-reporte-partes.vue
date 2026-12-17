<template>
    <div class="ayuda_demo_block">
        <div class="ayuda_demo_label">Ejemplo: detalle del reporte de partes con selección y exportación</div>
        <div class="ayuda_demo_box">
            <div class="ayuda_demo_box_header">
                <input type="checkbox" ref="chkTodos" :checked="todos" @change="toggleTodos($event.target.checked)"
                    title="Selecciona todos los resultados de la búsqueda" />
                <span class="ayuda_demo_box_title">Detalle</span>
                <small class="ayuda_demo_muted">{{ seleccionados.length }} de {{ filas.length }} seleccionados</small>
                <div class="ayuda_demo_tools">
                    <button class="ayuda_demo_btn" title="Exportar a PDF (todos los resultados)"><i class="fas fa-lg fa-file-pdf"></i></button>
                    <button class="ayuda_demo_btn" :disabled="!seleccionados.length"
                        :title="seleccionados.length ? 'Exportar a Excel' : 'Seleccioná al menos un parte'"><i class="fas fa-lg fa-file-excel"></i></button>
                </div>
            </div>
            <div class="ayuda_demo_box_body">
                <table class="ayuda_demo_table table table-striped table-condensed">
                    <thead>
                        <tr>
                            <th style="width:30px"></th>
                            <th>Fecha</th>
                            <th>Parte</th>
                            <th>Cliente</th>
                            <th>Generador</th>
                            <th>Obra</th>
                            <th>Ot</th>
                            <th>N°Certificado</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="row in filas" :key="row.parte">
                            <td><input type="checkbox" :checked="seleccionados.indexOf(row.parte) !== -1"
                                    @change="toggleFila(row.parte, $event.target.checked)" /></td>
                            <td>{{ row.fecha }}</td>
                            <td><span class="ayuda_demo_link">{{ row.parte }}</span></td>
                            <td>{{ row.cliente }}</td>
                            <td>{{ row.generador }}</td>
                            <td>{{ row.obra }}</td>
                            <td>{{ row.ot }}</td>
                            <td><span v-if="row.cert" class="ayuda_demo_link">{{ row.cert }}</span></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
        <ul class="ayuda_demo_pag">
            <li class="disabled"><span>&lt; Previous</span></li>
            <li class="active"><span>1</span></li>
            <li><span>2</span></li>
            <li><span>3</span></li>
            <li><span>Next &gt;</span></li>
        </ul>
        <div class="ayuda_demo_caption">
            Datos de ejemplo — probá tildar las casillas: la de arriba selecciona todos y el botón de Excel se habilita
            cuando hay al menos un parte elegido. El PDF exporta siempre todos los resultados. El paginado queda debajo del
            box y la selección se mantiene al cambiar de página.
        </div>
    </div>
</template>

<script>
export default {
    name: 'ayuda-demo-tabla-reporte-partes',
    data() {
        return {
            seleccionados: [],
            filas: [
                { fecha: '20/05/2026', parte: 'PD-00112', cliente: 'Cliente Demo SA', generador: 'Pérez, J.', obra: 'Gasoducto Norte', ot: '2026-001', cert: 'CE-00045' },
                { fecha: '19/05/2026', parte: 'PD-00110', cliente: 'Cliente Demo SA', generador: 'Gómez, L.', obra: 'Gasoducto Norte', ot: '2026-001', cert: 'CE-00045' },
                { fecha: '15/05/2026', parte: 'PD-00104', cliente: 'Cliente Demo SA', generador: 'Pérez, J.', obra: 'Planta Sur', ot: '2026-003', cert: '' },
                { fecha: '12/05/2026', parte: 'PD-00098', cliente: 'Cliente Demo SA', generador: 'Gómez, L.', obra: 'Planta Sur', ot: '2026-003', cert: '' },
            ],
        };
    },
    computed: {
        todos() {
            return this.filas.length > 0 && this.seleccionados.length >= this.filas.length;
        },
    },
    watch: {
        seleccionados() {
            this.$nextTick(() => {
                if (this.$refs.chkTodos) {
                    this.$refs.chkTodos.indeterminate = this.seleccionados.length > 0 && !this.todos;
                }
            });
        },
    },
    methods: {
        toggleFila(parte, marcado) {
            const idx = this.seleccionados.indexOf(parte);
            if (marcado && idx === -1) this.seleccionados.push(parte);
            else if (!marcado && idx !== -1) this.seleccionados.splice(idx, 1);
        },
        toggleTodos(marcado) {
            this.seleccionados = marcado ? this.filas.map(f => f.parte) : [];
        },
    },
};
</script>

<style scoped>
.ayuda_demo_block {
    margin: 12px 0 20px;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
}
.ayuda_demo_label {
    font-size: 12px;
    color: #6b7280;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    margin-bottom: 8px;
    font-weight: 600;
}
.ayuda_demo_box {
    min-width: 640px;
    background: #fff;
    border: 1px solid #e6eaf0;
    border-top: 3px solid #3c8dbc;
    border-radius: 3px;
}
.ayuda_demo_box_header {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px;
    border-bottom: 1px solid #f4f4f4;
}
.ayuda_demo_box_title {
    font-size: 18px;
}
.ayuda_demo_muted {
    color: #777;
}
.ayuda_demo_tools {
    margin-left: auto;
    display: flex;
    gap: 4px;
}
.ayuda_demo_btn {
    background: #f4f4f4;
    border: 1px solid #ddd;
    border-radius: 3px;
    color: #444;
    padding: 4px 9px;
}
.ayuda_demo_btn[disabled] {
    opacity: 0.5;
    cursor: not-allowed;
}
.ayuda_demo_box_body {
    padding: 10px;
}
.ayuda_demo_table {
    margin-bottom: 0;
}
.ayuda_demo_table th {
    background: #f8fafc;
    color: #4c5661;
    font-size: 13px;
    font-weight: 700;
}
.ayuda_demo_table td {
    font-size: 13px;
}
.ayuda_demo_link {
    color: #2e86c1;
    text-decoration: underline;
    cursor: not-allowed;
}
.ayuda_demo_pag {
    display: inline-flex;
    list-style: none;
    padding: 0;
    margin: 10px 0 0;
}
.ayuda_demo_pag li span {
    display: block;
    padding: 5px 10px;
    border: 1px solid #ddd;
    margin-left: -1px;
    font-size: 13px;
    color: #3c8dbc;
    background: #fff;
}
.ayuda_demo_pag li.active span {
    background: #3c8dbc;
    border-color: #3c8dbc;
    color: #fff;
}
.ayuda_demo_pag li.disabled span {
    color: #999;
}
.ayuda_demo_caption {
    margin-top: 6px;
    font-size: 11px;
    color: #9ca3af;
    font-style: italic;
}

@media (max-width: 600px) {
    .ayuda_demo_table th,
    .ayuda_demo_table td {
        font-size: 12px;
        padding: 6px 4px;
    }
}
</style>
