<template>
    <div class="ayuda_demo_block">
        <div class="ayuda_demo_label">Pantalla Documentaciones en modo consulta</div>

        <div class="ayuda_vis_cuadro">
            <span class="ayuda_vis_cuadro_titulo">VEHÍCULO | DOC.</span>
            <span class="ayuda_vis_cuadro_n">{{ vehiculos.length }} | {{ docExt.length }}</span>
        </div>

        <div class="box box-custom-enod">
            <div class="box-header with-border"><h3 class="ayuda_vis_title">Vehículos asignados a la orden de trabajo</h3></div>
            <div class="box-body">
                <table class="table table-hover table-striped table-condensed ayuda_vis_table">
                    <thead><tr>
                        <th>N° INT.</th><th>Marca</th><th>Modelo</th><th>Patente</th><th>Tipo</th><th style="width:30px;">&nbsp;</th>
                    </tr></thead>
                    <tbody>
                        <tr v-for="v in vehiculos" :key="v.id" class="ayuda_vis_fila" :class="{ selected: seleccionado === v.id }" @click="seleccionado = v.id">
                            <td>{{ v.nro }}</td>
                            <td>{{ v.marca }}</td>
                            <td>{{ v.modelo }}</td>
                            <td>{{ v.patente }}</td>
                            <td>{{ v.tipo }}</td>
                            <td class="text-center"><i class="fa fa-minus-circle"></i></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <div class="box box-custom-enod">
            <div class="box-header with-border"><h3 class="ayuda_vis_title">Documentaciones del vehículo</h3></div>
            <div class="box-body">
                <table class="table table-hover table-striped table-condensed ayuda_vis_table">
                    <thead><tr>
                        <th>TÍTULO</th><th>DESCRIPCIÓN</th><th style="width:30px;">&nbsp;</th>
                    </tr></thead>
                    <tbody>
                        <tr v-for="d in docVeh" :key="d.id">
                            <td>{{ d.titulo }}</td>
                            <td>{{ d.descripcion }}</td>
                            <td class="text-center"><i class="fa fa-file-image-o" style="color:#d4a800;"></i></td>
                        </tr>
                        <tr v-if="!docVeh.length"><td colspan="3" class="ayuda_vis_vacio text-muted">Tocá un vehículo de la tabla de arriba para ver sus documentaciones.</td></tr>
                    </tbody>
                </table>
            </div>
        </div>

        <div class="box box-custom-enod">
            <div class="box-header with-border"><h3 class="ayuda_vis_title">Documentaciones asignadas a la orden de trabajo</h3></div>
            <div class="box-body">
                <table class="table table-hover table-striped table-condensed ayuda_vis_table">
                    <thead><tr>
                        <th>Título</th><th>Descripción</th><th colspan="2">&nbsp;</th>
                    </tr></thead>
                    <tbody>
                        <tr v-for="d in docExt" :key="d.id">
                            <td>{{ d.titulo }}</td>
                            <td>{{ d.descripcion }}</td>
                            <td style="width:30px;" class="text-center"><i class="fa fa-file-image-o" style="color:#d4a800;"></i></td>
                            <td style="width:30px;" class="text-center"><i class="fa fa-minus-circle"></i></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <p class="ayuda_demo_caption">
            Sin los selectores Vehículos y Documentaciones y sin el botón Actualizar. Probá tocar un vehículo: sus documentaciones aparecen en la segunda tabla.
            El ícono − se ve, pero sin Actualizar no se guarda nada.
        </p>
    </div>
</template>

<script>
export default {
    name: 'ayuda-demo-visualizar-vehiculos',
    data() {
        return {
            seleccionado: null,
            vehiculos: [
                { id: 1, nro: '001', marca: 'Marca A', modelo: 'Modelo 1', patente: 'AAA 001', tipo: 'Camioneta' },
                { id: 3, nro: '003', marca: 'Marca C', modelo: 'Modelo 3', patente: 'AAA 003', tipo: 'Camioneta' },
            ],
            docsPorVehiculo: {
                1: [{ id: 1, titulo: 'VTV (ejemplo)',    descripcion: 'Documento de ejemplo' },
                    { id: 2, titulo: 'Seguro (ejemplo)', descripcion: 'Documento de ejemplo' }],
                3: [{ id: 3, titulo: 'VTV (ejemplo)',    descripcion: 'Documento de ejemplo' }],
            },
            docExt: [
                { id: 1, titulo: 'Plan de seguridad (ejemplo)', descripcion: 'Documentación de ejemplo' },
            ],
        };
    },
    computed: {
        docVeh() { return this.docsPorVehiculo[this.seleccionado] || []; },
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
    background: #989d99; color: #1a1a1a; border-radius: 4px;
    padding: 10px 16px; margin-bottom: 14px;
    font-size: 13px; font-weight: 700; letter-spacing: 0.04em;
}
.ayuda_vis_cuadro_n { font-size: 20px; color: #fff; }
.box {
    border: 1px solid #eef0f3; border-top: 3px solid #FFCC00;
    border-radius: 4px; box-shadow: none; margin-bottom: 14px;
}
.box-body { padding: 0; }
.box-header { border-bottom: 1px solid #eef0f3; padding: 10px 14px; }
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
</style>
