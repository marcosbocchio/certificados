<template>
    <div class="ayuda_demo_block">
        <div class="ayuda_demo_label">Ejemplo: listado de certificados de una OT</div>

        <div class="row ayuda_demo_barra">
            <div class="col-xs-12">
                <a class="btn btn-enod pull-left"><span class="fa fa-plus-circle"></span> Nuevo</a>
            </div>
        </div>

        <div class="box box-custom-enod ayuda_demo_box">
            <div class="box-header with-border">
                <h3 class="box-title">Certificados asignados a la orden de trabajo</h3>
            </div>
            <div class="box-body">
                <div class="table-responsive">
                    <table class="table table-hover table-striped table-condensed">
                        <thead>
                            <tr>
                                <th>N°</th>
                                <th>Fecha</th>
                                <th>&nbsp;</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(c, i) in filas" :key="i">
                                <td>{{ c.numero }}</td>
                                <td>{{ c.fecha }}</td>
                                <td class="ayuda_demo_acciones">
                                    <span class="btn btn-warning btn-sm" title="Editar"><span class="fa fa-edit"></span></span>
                                    <span class="btn btn-default btn-sm" title="Certificado original"><span class="fa fa-file-pdf-o"></span></span>
                                    <span class="btn btn-default btn-sm" title="Opciones de Certificado"><span class="fa fa-file-pdf-o"></span></span>
                                    <span class="btn btn-default btn-sm" title="Certificados escaneados"><span class="fa fa-cloud-upload"></span></span>
                                    <span class="btn btn-default btn-sm" title="Exportar excel"><span class="fa fa-file-excel-o"></span></span>
                                    <span v-if="!c.firma" class="btn btn-default btn-sm" title="Firmar"><span class="glyphicon glyphicon-pencil"></span></span>
                                    <span v-else class="btn btn-default btn-sm" title="Firmado"><img width="16px" src="/img/firma.png" alt="Firmado"></span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <div class="ayuda_demo_caption">
            Datos de ejemplo — vista no funcional. De izquierda a derecha, los botones de cada fila son: Editar, Certificado original, el menú
            de PDF (Certificado y Certificado Agrupado), Certificados escaneados, Exportar Excel y Firmar (que pasa a mostrar la firma
            cuando el certificado ya está firmado).
        </div>
    </div>
</template>

<script>
export default {
    name: 'ayuda-demo-tabla-certificados',
    data() {
        return {
            filas: [
                { numero: '00000003', fecha: '31/01/2026', firma: false },
                { numero: '00000002', fecha: '20/01/2026', firma: true },
                { numero: '00000001', fecha: '10/01/2026', firma: true },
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
.ayuda_demo_barra { margin-bottom: 8px; overflow: hidden; }
.ayuda_demo_box { margin-bottom: 0; }
.ayuda_demo_acciones { white-space: nowrap; text-align: right; }
.ayuda_demo_acciones .btn { margin-left: 2px; cursor: default; }
.ayuda_demo_caption {
    margin-top: 8px;
    font-size: 12px;
    color: #6b7280;
    font-style: italic;
}
</style>
