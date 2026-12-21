<template>
    <div class="ayuda_demo_block">
        <div class="ayuda_demo_label">Pantalla Procedimientos en modo consulta</div>

        <div class="ayuda_vis_cuadro">
            <span class="ayuda_vis_cuadro_titulo">PROCEDIMIENTOS</span>
            <span class="ayuda_vis_cuadro_n">{{ procEnod.length }}</span>
        </div>

        <div class="box box-custom-enod">
            <div class="box-header with-border"><h3 class="ayuda_vis_title">Procedimientos Enod</h3></div>
            <div class="box-body">
                <table class="table table-hover table-striped table-condensed ayuda_vis_table">
                    <thead><tr>
                        <th>Tipo</th><th>Título</th><th>Descripción</th><th>Método</th><th colspan="3">&nbsp;</th>
                    </tr></thead>
                    <tbody>
                        <tr v-for="p in procEnod" :key="p.id">
                            <td>{{ p.tipo }}</td>
                            <td>{{ p.titulo }}</td>
                            <td>{{ p.descripcion }}</td>
                            <td>{{ p.metodo }}</td>
                            <td style="width:10px;"><span class="btn btn-default btn-sm" title="PDF"><i class="fa fa-file-pdf-o"></i></span></td>
                            <td style="width:10px;"><span class="btn btn-warning btn-sm ayuda_vis_off" title="Editar"><i class="fa fa-edit"></i></span></td>
                            <td style="width:10px;"><span class="btn btn-danger btn-sm ayuda_vis_off" title="Eliminar"><i class="fa fa-trash"></i></span></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <div class="box box-custom-enod">
            <div class="box-header with-border">
                <table class="table table-hover table-striped table-condensed ayuda_vis_table">
                    <thead><tr>
                        <th>Tipo Sol.</th><th>Obra</th><th>EPS</th><th>PQR</th><th>Proc. Reparación</th><th style="width:30px;">&nbsp;</th>
                    </tr></thead>
                    <tbody>
                        <tr v-for="p in procCliente" :key="p.id">
                            <td>{{ p.tipoSol }}</td>
                            <td>{{ p.obra }}</td>
                            <td>{{ p.eps }}</td>
                            <td>{{ p.pqr }}</td>
                            <td>{{ p.rep }}</td>
                            <td class="text-center"><i class="fa fa-minus-circle"></i></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <p class="ayuda_demo_caption">
            Sin el botón Nuevo, sin el formulario Procedimientos clientes y sin Actualizar. Editar y Eliminar se ven deshabilitados.
            La tabla de abajo, sin título, aparece solo si hay filas cargadas.
        </p>
    </div>
</template>

<script>
export default {
    name: 'ayuda-demo-visualizar-procedimientos',
    data() {
        return {
            procEnod: [
                { id: 1, tipo: 'PROCEDIMIENTO', titulo: 'PR-RI-001 (ejemplo)', descripcion: 'Procedimiento de ejemplo', metodo: 'RI' },
                { id: 2, tipo: 'PROCEDIMIENTO', titulo: 'PR-PM-001 (ejemplo)', descripcion: 'Procedimiento de ejemplo', metodo: 'PM' },
                { id: 3, tipo: 'PROCEDIMIENTO', titulo: 'PR-LP-001 (ejemplo)', descripcion: 'Procedimiento de ejemplo', metodo: 'LP' },
            ],
            procCliente: [
                { id: 1, tipoSol: 'LR', obra: '777', eps: 'EPS-001 (ejemplo)', pqr: 'PQR-001 (ejemplo)', rep: 'REP-001 (ejemplo)' },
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
.ayuda_vis_cuadro {
    display: flex; justify-content: space-between; align-items: center;
    background: #FFCC00; color: #1a1a1a; border-radius: 4px;
    padding: 10px 16px; margin-bottom: 14px;
    font-size: 13px; font-weight: 700; letter-spacing: 0.04em;
}
.ayuda_vis_cuadro_n { font-size: 20px; }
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
.ayuda_vis_off { opacity: 0.5; cursor: not-allowed; }
.ayuda_demo_caption {
    margin: 10px 0 0; font-size: 12px; color: #6b7280; font-style: italic;
}
</style>
