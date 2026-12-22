<template>
    <div class="ayuda_demo_block">
        <div class="ayuda_demo_label">Ejemplo: buscador del tablero principal</div>

        <!-- Fila del buscador (arriba de la tabla, como en la app) -->
        <div class="ayuda_search_row">
            <div class="input-group ayuda_input_group">
                <input type="text" class="form-control" v-model="busqueda"
                       placeholder="Buscar..." @keyup.enter="buscar" />
                <span class="input-group-addon btn enod-action-addon" @click="buscar">
                    <i class="fa fa-search"></i>
                </span>
            </div>
        </div>

        <div class="box box-custom-enod ayuda_real_box">
            <div class="box-header with-border">
                <h3 class="box-title">Órdenes de trabajo</h3>
            </div>
            <div class="box-body">
                <div class="ayuda_table_wrap">
                    <table class="table table-hover table-striped table-condensed ayuda_real_table">
                        <thead>
                            <tr>
                                <th>OT N°</th><th>Cliente</th><th>Proyecto</th><th>Obra N°</th><th>Fecha</th><th>Estado</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="ot in filtradas" :key="ot.numero">
                                <td>{{ ot.numero }}</td>
                                <td>{{ ot.cliente }}</td>
                                <td>{{ ot.proyecto }}</td>
                                <td>{{ ot.obra }}</td>
                                <td>{{ ot.fecha }}</td>
                                <td>{{ ot.estado }}</td>
                            </tr>
                            <tr v-if="!filtradas.length">
                                <td colspan="6" class="text-center text-muted ayuda_empty">No hay órdenes de trabajo para mostrar.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
        <div class="ayuda_demo_caption">
            Datos de ejemplo. Escribí <strong>777</strong> o <strong>beta</strong> y tocá la lupa o Enter: la tabla se filtra.
            Si escribís <strong>ACTIVA</strong> no aparece nada, porque el tablero no busca por estado ni por fecha.
        </div>
    </div>
</template>

<script>
export default {
    name: 'ayuda-demo-buscador',
    data() {
        return {
            busqueda: '',
            aplicada: '',
            filas: [
                { numero: '1003', cliente: 'Cliente Demo Beta', proyecto: 'Proyecto de ejemplo 3', obra: '779', fecha: '20/01/2026', estado: 'ACTIVA' },
                { numero: '1002', cliente: 'Cliente Demo Alfa', proyecto: 'Proyecto de ejemplo 2', obra: '778', fecha: '15/01/2026', estado: 'EDITANDO' },
                { numero: '1001', cliente: 'Cliente Demo Alfa', proyecto: 'Proyecto de ejemplo 1', obra: '777', fecha: '05/01/2026', estado: 'CERRADA' },
            ],
        };
    },
    computed: {
        // Los mismos datos por los que filtra el tablero: número, cliente, proyecto y obra.
        filtradas() {
            const q = this.aplicada.trim().toLowerCase();
            if (!q) return this.filas;
            return this.filas.filter(f => [f.numero, f.cliente, f.proyecto, f.obra].some(v => v.toLowerCase().indexOf(q) !== -1));
        },
    },
    methods: {
        buscar() { this.aplicada = this.busqueda; },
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

.ayuda_search_row { margin-bottom: 10px; }
.ayuda_input_group { width: 260px; max-width: 100%; }
.ayuda_input_group .enod-action-addon {
    background: #FFCC00;
    border-color: #e6b800;
    color: #1a1a1a;
    cursor: pointer;
}
.ayuda_input_group .enod-action-addon:hover { background: #e6b800; }

.ayuda_real_box {
    border: 1px solid #eef0f3;
    border-top: 3px solid #FFCC00;
    border-radius: 4px;
    box-shadow: none;
}
.ayuda_real_box .box-header { border-bottom: 1px solid #eef0f3; padding: 10px 14px; }
.ayuda_real_box .box-title { font-size: 14px; font-weight: 700; color: #1a1a1a; margin: 0; }
.ayuda_real_box .box-body { padding: 14px; }

.ayuda_table_wrap { overflow-x: auto; }
.ayuda_real_table { background: #fff; margin-bottom: 0; }
.ayuda_real_table > thead > tr > th {
    background: #fafbfc;
    border-bottom: 2px solid #FFCC00;
    color: #4c5661;
    font-size: 11.5px;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    font-weight: 700;
    white-space: nowrap;
}
.ayuda_real_table > tbody > tr > td { font-size: 13px; vertical-align: middle; }

.ayuda_empty { padding: 16px !important; font-style: italic; }

.ayuda_demo_caption {
    margin-top: 8px;
    font-size: 12px;
    color: #6b7280;
    font-style: italic;
}
</style>
