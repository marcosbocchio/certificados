<template>
    <div class="ayuda_demo_block">
        <div class="ayuda_demo_label">Pantalla Operadores en modo consulta</div>

        <div class="ayuda_vis_cuadro">
            <span class="ayuda_vis_cuadro_titulo">OPERADORES</span>
            <span class="ayuda_vis_cuadro_n">{{ operadores.length + ayudantes.length }}</span>
        </div>

        <div class="ayuda_vis_grid">
            <div class="box box-custom-enod">
                <div class="box-header with-border"><h3 class="ayuda_vis_title">Operadores asignados a la orden de trabajo</h3></div>
                <div class="box-body">
                    <table class="table table-hover table-striped table-condensed ayuda_vis_table">
                        <thead><tr><th>Nombre</th><th style="width:30px;"></th></tr></thead>
                        <tbody>
                            <tr v-for="o in operadores" :key="o.id" class="ayuda_vis_fila" :class="{ selected: seleccionado === o.id }" @click="seleccionado = o.id">
                                <td>{{ o.nombre }}</td>
                                <td class="text-center"><i class="fa fa-minus-circle"></i></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div class="box box-custom-enod">
                <div class="box-header with-border"><h3 class="ayuda_vis_title">Ayudantes asignados a la orden de trabajo</h3></div>
                <div class="box-body">
                    <table class="table table-hover table-striped table-condensed ayuda_vis_table">
                        <thead><tr><th>Nombre</th><th style="width:30px;"></th></tr></thead>
                        <tbody>
                            <tr v-for="a in ayudantes" :key="a.id" class="ayuda_vis_fila" :class="{ selected: seleccionado === a.id }" @click="seleccionado = a.id">
                                <td>{{ a.nombre }}</td>
                                <td class="text-center"><i class="fa fa-minus-circle"></i></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <div class="box box-custom-enod ayuda_vis_full">
            <div class="box-header with-border"><h3 class="ayuda_vis_title">Documentación</h3></div>
            <div class="box-body">
                <table class="table table-hover table-striped table-condensed ayuda_vis_table">
                    <thead>
                        <tr><th>Título</th><th>Descripción</th><th>PDF</th></tr>
                    </thead>
                    <tbody>
                        <tr v-for="d in docs" :key="d.id">
                            <td>{{ d.titulo }}</td>
                            <td>{{ d.descripcion }}</td>
                            <td style="width:40px;"><span class="btn btn-default btn-sm" title="PDF"><i class="fa fa-file-pdf-o"></i></span></td>
                        </tr>
                        <tr v-if="!docs.length"><td colspan="3" class="ayuda_vis_vacio text-muted">Tocá un nombre de las tablas de arriba para ver su documentación.</td></tr>
                    </tbody>
                </table>
            </div>
        </div>

        <p class="ayuda_demo_caption">
            Sin los selectores Operador y Ayudante y sin el botón Actualizar. Probá tocar un nombre: la documentación aparece abajo.
            El ícono − se ve, pero sin Actualizar no se guarda nada.
        </p>
    </div>
</template>

<script>
export default {
    name: 'ayuda-demo-visualizar-operadores',
    data() {
        return {
            seleccionado: null,
            operadores: [
                { id: 1, nombre: 'OPERADOR UNO (EJEMPLO)' },
                { id: 2, nombre: 'OPERADOR DOS (EJEMPLO)' },
                { id: 3, nombre: 'OPERADOR TRES (EJEMPLO)' },
            ],
            ayudantes: [
                { id: 4, nombre: 'AYUDANTE UNO (EJEMPLO)' },
            ],
            docsPorPersona: {
                1: [{ id: 11, titulo: 'Certificación (ejemplo)', descripcion: 'Documento de ejemplo' },
                    { id: 12, titulo: 'Capacitación (ejemplo)',  descripcion: 'Documento de ejemplo' }],
                2: [{ id: 21, titulo: 'Seguro (ejemplo)',        descripcion: 'Documento de ejemplo' }],
                4: [{ id: 41, titulo: 'Capacitación (ejemplo)',  descripcion: 'Documento de ejemplo' }],
            },
        };
    },
    computed: {
        docs() { return this.docsPorPersona[this.seleccionado] || []; },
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
.ayuda_vis_cuadro {
    display: flex; justify-content: space-between; align-items: center;
    background: #535353; color: #fff; border-radius: 4px;
    padding: 10px 16px; margin-bottom: 14px;
    font-size: 13px; font-weight: 700; letter-spacing: 0.04em;
}
.ayuda_vis_cuadro_n { font-size: 20px; color: #FFCC00; }
.ayuda_vis_grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
    margin-bottom: 14px;
}
.ayuda_vis_grid .box,
.ayuda_vis_full {
    border: 1px solid #eef0f3; border-top: 3px solid #FFCC00;
    border-radius: 4px; box-shadow: none; margin-bottom: 0;
}
.ayuda_vis_grid .box-body,
.ayuda_vis_full .box-body { padding: 0; }
.ayuda_vis_grid .box-header,
.ayuda_vis_full .box-header { border-bottom: 1px solid #eef0f3; padding: 10px 14px; }
.ayuda_vis_title { margin: 0; font-size: 13.5px; font-weight: 600; color: #d4a800; }

.ayuda_vis_table { margin: 0; }
.ayuda_vis_table thead th {
    border-bottom: 2px solid #FFCC00; background: #fafbfc;
    color: #1a1a1a; font-size: 13px; font-weight: 700; padding: 6px 10px;
}
.ayuda_vis_table tbody td { padding: 8px 10px; font-size: 13px; vertical-align: middle; }
.ayuda_vis_fila { cursor: pointer; }
.ayuda_vis_fila.selected { background-color: #fdedb6 !important; }
.ayuda_vis_vacio { font-style: italic; text-align: center; padding: 14px 10px !important; }

.ayuda_demo_caption {
    margin: 10px 0 0; font-size: 12px; color: #6b7280; font-style: italic;
}

@media (max-width: 760px) { .ayuda_vis_grid { grid-template-columns: 1fr; } }
</style>
