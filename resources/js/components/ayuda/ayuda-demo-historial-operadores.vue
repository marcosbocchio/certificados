<template>
    <div class="ayuda_demo_block">
        <div class="ayuda_demo_label">Ejemplo: Historial Operadores (primeros días del mes)</div>
        <div class="box box-custom-enod ayuda_hist_box">
            <div class="box-body row">
                <div class="col-sm-6">
                    <label>Operador</label>
                    <select class="form-control" v-model="operador" aria-label="Operador">
                        <option value=""></option>
                        <option v-for="f in filas" :key="f.film" :value="f.film">{{ f.nombre }}</option>
                    </select>
                </div>
                <div class="col-sm-3"><label>Año</label><select class="form-control" disabled><option>2026</option></select></div>
                <div class="col-sm-3"><label>Mes</label><select class="form-control" disabled><option>1</option></select></div>
            </div>
        </div>
        <div class="box box-custom-enod ayuda_hist_box">
            <div class="box-body">
                <button type="button" class="ayuda_hist_pdf" disabled>Exportar PDF</button>
                <div class="ayuda_hist_tabla">
                    <table class="table table-hover table-striped table-condensed table-bordered">
                        <thead>
                            <tr>
                                <th class="text-center">OPERADOR</th><th class="text-center">DNI</th><th class="text-center">FILM</th>
                                <th v-for="d in 7" :key="d" class="text-center">{{ d }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="f in visibles" :key="f.film">
                                <td class="text-center ayuda_hist_nombre" :class="{ 'is-arn': f.arn }">{{ f.nombre }}</td>
                                <td class="text-center">00000000</td>
                                <td class="text-center">{{ f.film }}</td>
                                <td v-for="(v, i) in f.dias" :key="i" class="text-center">{{ v }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
        <div class="ayuda_demo_caption">Datos de ejemplo. Elegí un operador para filtrar la tabla. En amarillo, quien tiene tildado Habilitado Arn.</div>
    </div>
</template>

<script>
export default {
    name: 'ayuda-demo-historial-operadores',
    data() {
        return {
            operador: '',
            filas: [
                { nombre: 'Operador de ejemplo 1', film: '901', arn: true,  dias: ['', '2', '', '', '3', '1', ''] },
                { nombre: 'Operador de ejemplo 2', film: '902', arn: false, dias: ['', '1', '', '', '', '2', '1'] },
            ],
        };
    },
    computed: {
        visibles() { return this.operador ? this.filas.filter(f => f.film === this.operador) : this.filas; },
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
.ayuda_hist_box { border: 1px solid #eef0f3; border-top: 3px solid #FFCC00; border-radius: 4px; box-shadow: none; margin-bottom: 10px; }
.ayuda_hist_box label { font-size: 12px; color: #4c5661; }
.ayuda_hist_box .form-control[disabled] { background: #fafbfc; color: #4c5661; }
.ayuda_hist_pdf { margin-bottom: 10px; }
.ayuda_hist_tabla { overflow-x: auto; }
.ayuda_hist_tabla .table { margin: 0; }
.ayuda_hist_tabla .table > tbody > tr > td { font-size: 13px; vertical-align: middle; }
/* Igual que la pantalla: fondo negro, amarillo o blanco según Habilitado Arn */
.ayuda_hist_tabla .table > tbody > tr > td.ayuda_hist_nombre { background: #000; color: #fff; white-space: nowrap; }
.ayuda_hist_tabla .table > tbody > tr > td.ayuda_hist_nombre.is-arn { color: #FFCC00; }
.ayuda_demo_caption { margin-top: 8px; font-size: 12px; color: #6b7280; font-style: italic; }
</style>
