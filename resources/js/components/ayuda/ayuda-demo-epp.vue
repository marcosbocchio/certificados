<template>
    <div class="ayuda_demo_block">
        <!-- Listado previo a la carga -->
        <div class="ayuda_demo_label">Ejemplo: {{ esRemito ? 'EPP Remito' : 'EPP Operador' }}</div>
        <div class="box box-custom-enod ayuda_epp_box">
            <div class="box-body">
                <div class="ayuda_epp_cabecera">
                    <div>
                        <label>{{ esRemito ? 'Remito:' : 'Operador:' }}</label>
                        <input type="text" class="form-control" :value="esRemito ? '0001-00000125' : 'Operador de ejemplo 1'" disabled />
                    </div>
                    <button type="button" disabled aria-label="Nueva asignación"><i class="fa fa-plus-circle"></i></button>
                </div>
                <div class="ayuda_epp_tabla">
                    <table class="table table-hover table-striped table-condensed">
                        <thead v-if="esRemito"><tr><th>Operador</th><th class="text-right">Acciones</th></tr></thead>
                        <thead v-else><tr><th>Fecha</th><th>Remito</th><th>Asignó</th><th class="text-right">Acciones</th></tr></thead>
                        <tbody>
                            <tr v-for="(f, i) in filas" :key="i">
                                <td v-for="(v, j) in f.datos" :key="j">{{ v }}</td>
                                <td class="text-right">
                                    <span v-if="f.editable" class="btn btn-warning btn-sm"><i class="fa fa-edit"></i></span>
                                    <span v-else class="btn btn-sm"><i class="fa fa-eye"></i></span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- Carga -->
        <div class="ayuda_demo_label">Ejemplo: carga de la entrega (signo más)</div>
        <div class="box box-custom-enod ayuda_epp_box">
            <div class="box-body">
                <div class="row">
                    <div class="col-sm-4"><label>Operador *</label><select class="form-control" disabled><option>Operador de ejemplo 1</option></select></div>
                    <div v-if="esRemito" class="col-sm-4"><label>Remito *</label><select class="form-control" disabled><option>0001-00000125</option></select></div>
                </div>
                <div class="row ayuda_epp_fila">
                    <div class="col-sm-4">
                        <label>Producto *</label>
                        <select class="form-control" v-model="producto" aria-label="Producto">
                            <option value=""></option>
                            <option v-for="p in productos" :key="p.nombre" :value="p.nombre">{{ p.nombre }}</option>
                        </select>
                    </div>
                    <div class="col-sm-4">
                        <label>Cantidad *</label>
                        <input type="number" class="form-control" v-model.number="cantidad" min="0" aria-label="Cantidad" />
                        <small v-if="esRemito && producto" class="text-danger">Disponibles: {{ disponibles }}</small>
                    </div>
                    <div class="col-sm-2 ayuda_epp_mas">
                        <button type="button" @click="agregar" aria-label="Agregar producto"><i class="fa fa-plus-circle"></i></button>
                    </div>
                </div>
                <p v-if="aviso" class="text-danger ayuda_epp_aviso">{{ aviso }}</p>
                <div class="ayuda_epp_tabla">
                    <table class="table table-hover table-striped table-condensed">
                        <thead><tr><th>Producto</th><th>Cantidad</th><th class="text-center">Acciones</th></tr></thead>
                        <tbody>
                            <tr v-for="(d, i) in detalles" :key="d.nombre">
                                <td>{{ d.nombre }}</td>
                                <td>{{ d.cantidad }}</td>
                                <td class="text-center"><button type="button" class="ayuda_epp_menos" aria-label="Quitar producto" @click="detalles.splice(i, 1)"><i class="fa fa-minus-circle"></i></button></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <label>Observaciones</label>
                <textarea class="form-control" rows="2" placeholder="Observaciones" disabled></textarea>
                <button type="button" class="btn btn-enod ayuda_epp_guardar" disabled>Guardar</button>
            </div>
        </div>
        <div class="ayuda_demo_caption">Datos de ejemplo. Elegí un producto, poné la cantidad y tocá el signo más: pasa a la tabla.</div>
    </div>
</template>

<script>
export default {
    name: 'ayuda-demo-epp',
    props: {
        // 'remito' o 'manual'
        vista: { type: String, default: 'remito' },
    },
    data() {
        return {
            productos: [{ nombre: 'Casco de ejemplo', disponibles: 5 }, { nombre: 'Guantes de ejemplo', disponibles: 12 }],
            producto: '',
            cantidad: 0,
            aviso: '',
            detalles: [{ nombre: 'Casco de ejemplo', cantidad: 1 }],
        };
    },
    computed: {
        esRemito() { return this.vista === 'remito'; },
        disponibles() { return (this.productos.find(p => p.nombre === this.producto) || {}).disponibles; },
        filas() {
            return this.esRemito
                ? [{ datos: ['Operador de ejemplo 1'], editable: true }, { datos: ['Operador de ejemplo 2'], editable: true }]
                : [
                    { datos: ['2026-01-15', '0001-00000125', 'Usuario de ejemplo'], editable: true },
                    { datos: ['2026-01-10', 'no asignado', 'Usuario de ejemplo'], editable: false },
                ];
        },
    },
    methods: {
        // Mismos avisos que la pantalla real en cada caso.
        agregar() {
            this.aviso = '';
            if (this.esRemito && (!this.producto || !(this.cantidad > 0))) { this.aviso = 'Producto o cantidad no válidos'; return; }
            if (!this.producto) { this.aviso = 'Producto requerido'; return; }
            if (this.detalles.some(d => d.nombre === this.producto)) { this.aviso = 'El producto ya ha sido agregado'; return; }
            this.detalles.push({ nombre: this.producto, cantidad: this.cantidad });
            this.producto = '';
            this.cantidad = 0;
        },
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
.ayuda_epp_box { border: 1px solid #eef0f3; border-top: 3px solid #FFCC00; border-radius: 4px; box-shadow: none; margin-bottom: 14px; }
.ayuda_epp_box label { font-size: 12px; color: #4c5661; }
.ayuda_epp_box .form-control[disabled] { background: #fafbfc; color: #4c5661; }
.ayuda_epp_box .btn-sm { pointer-events: none; }
.ayuda_epp_cabecera { display: flex; justify-content: center; align-items: flex-end; gap: 10px; margin-bottom: 12px; }
.ayuda_epp_fila { margin: 12px -15px; }
.ayuda_epp_mas { padding-top: 26px; }
.ayuda_epp_aviso { font-size: 13px; }
.ayuda_epp_tabla { overflow-x: auto; }
.ayuda_epp_tabla .table > tbody > tr > td { font-size: 13px; vertical-align: middle; }
.ayuda_epp_menos { background: none; border: 0; padding: 0 4px; color: #1a1a1a; }
.ayuda_epp_guardar { margin-top: 12px; }
.ayuda_demo_caption { margin-top: 8px; font-size: 12px; color: #6b7280; font-style: italic; }
</style>
