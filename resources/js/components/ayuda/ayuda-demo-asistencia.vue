<template>
    <div class="ayuda_demo_block">
        <!-- Carga de horas o de servicios -->
        <template v-if="esCarga">
            <div class="ayuda_demo_label">Ejemplo: carga de {{ vista === 'horas' ? 'horas' : 'servicios' }} extras (botón Nuevo)</div>
            <div class="box box-custom-enod ayuda_asis_box">
                <div class="box-body row">
                    <div class="col-sm-4"><label>Frente *</label><select class="form-control" disabled><option>FRENTE DEMO A</option></select></div>
                    <div class="col-sm-4">
                        <label>Fecha *</label>
                        <select v-if="vista === 'horas'" class="form-control" v-model="dia" aria-label="Fecha">
                            <option value="semana">15-01-2026 (jueves)</option>
                            <option value="sabado">17-01-2026 (sábado)</option>
                        </select>
                        <input v-else type="text" class="form-control" value="15-01-2026" disabled />
                    </div>
                </div>
            </div>
            <div class="box box-custom-enod ayuda_asis_box">
                <div class="box-body row">
                    <div v-for="c in campos" :key="c.label" class="col-sm-3 ayuda_asis_campo">
                        <label>{{ c.label }}</label>
                        <select v-if="c.lista" class="form-control" disabled><option>{{ c.valor }}</option></select>
                        <input v-else type="text" class="form-control" :value="c.valor" disabled />
                    </div>
                    <div class="col-sm-3 ayuda_asis_campo ayuda_asis_mas">
                        <label v-if="vista === 'horas'"><input type="checkbox" checked disabled /> {{ dia === 'semana' ? 'Pagar Hora Extra' : 'Pagar Sab. / Dom. / Feriado' }}</label>
                        <button type="button" disabled aria-label="Agregar a la tabla"><i class="fa fa-plus-circle"></i></button>
                    </div>
                </div>
            </div>
            <div class="box box-custom-enod ayuda_asis_box">
                <div class="box-body ayuda_asis_tabla">
                    <table class="table table-hover table-striped table-condensed">
                        <thead><tr><th v-for="c in columnasCarga" :key="c" class="text-center">{{ c }}</th></tr></thead>
                        <tbody>
                            <tr>
                                <td v-for="(v, i) in filaCarga" :key="i" class="text-center">{{ v }}</td>
                                <td v-if="vista === 'horas'" class="text-center"><input type="checkbox" checked disabled /></td>
                                <td class="text-center ayuda_asis_iconos"><i class="fa fa-comment-o"></i> <i class="fa fa-minus-circle"></i></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <div class="text-right"><button type="button" class="btn btn-enod" disabled>Guardar</button></div>
            <div class="ayuda_demo_caption">
                Datos de ejemplo.
                <template v-if="vista === 'horas'">Cambiá la Fecha para ver qué casilla de pago aparece en un día de semana y en un sábado.</template>
                <template v-else>El operador y el ayudante van en la misma fila, con el cliente y el número de parte.</template>
            </div>
        </template>

        <!-- Resúmenes -->
        <template v-else-if="esResumen">
            <div class="ayuda_demo_label">Ejemplo: Resumen {{ vista === 'resumen' ? 'Horas' : 'Servicios' }} Extras (primeros días del mes)</div>
            <div class="box box-custom-enod ayuda_asis_box">
                <div class="box-header"><button type="button" disabled>Exportar PDF</button></div>
                <div class="box-body ayuda_asis_tabla">
                    <table class="table table-hover table-striped table-condensed">
                        <thead>
                            <tr>
                                <th>Operador</th>
                                <th>Responsabilidad</th>
                                <th v-for="d in dias" :key="d.n" class="text-center" :class="'ayuda_asis_' + d.tipo">{{ d.n }}</th>
                                <th v-for="t in totales" :key="t" class="text-center">{{ t }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="f in filasResumen" :key="f.nombre">
                                <td class="ayuda_asis_nombre">{{ f.nombre }}</td>
                                <td>{{ f.resp }}</td>
                                <td v-for="(v, i) in f.dias" :key="i" class="text-center"><span :class="{ ayuda_asis_sub: v.pagar }">{{ v.t }}</span></td>
                                <td v-for="(t, i) in f.totales" :key="'t' + i" class="text-center">{{ t }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <div class="ayuda_demo_caption">
                Datos de ejemplo. El 1 es feriado, el 3 es sábado y el 4 es domingo.
                <template v-if="vista === 'resumen'">Lo subrayado se cargó para pagar: con 8 horas laborales, 9:30 suma 1:30 en E.</template>
                <template v-else>SE es la cantidad de servicios del mes.</template>
            </div>
        </template>

        <!-- Pagos -->
        <template v-else>
            <div class="ayuda_demo_label">Ejemplo: Pagar Horas Extras</div>
            <div class="box box-custom-enod ayuda_asis_box">
                <div class="box-header with-border ayuda_asis_persona">
                    <strong>Operador de ejemplo 1</strong>
                    <input type="checkbox" v-model="todos" @change="marcarTodos" aria-label="Pagar todo a esta persona" />
                </div>
                <div class="box-body ayuda_asis_tabla">
                    <table class="table table-hover table-striped table-condensed table-bordered">
                        <thead><tr><th v-for="c in columnasPagos" :key="c" class="text-center">{{ c }}</th></tr></thead>
                        <tbody>
                            <tr v-for="(p, i) in pagos" :key="i">
                                <td v-for="(v, j) in p.datos" :key="j" class="text-center">{{ v }}</td>
                                <td class="text-center"><input type="checkbox" v-model="p.pagar" @change="alPagar(p)" :aria-label="'Pagar el ' + p.datos[1]" /></td>
                                <td class="text-center"><input type="checkbox" v-model="p.noPagar" @change="alNoPagar(p)" :aria-label="'No pagar el ' + p.datos[1]" /></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <button type="button" class="btn btn-enod" disabled>Pagar</button>
            <div class="ayuda_demo_caption">Datos de ejemplo. Probá las casillas: al tildar Pagar se destilda No Pagar, y al revés. La que está junto al nombre marca todas las filas.</div>
        </template>
    </div>
</template>

<script>
const v = (t, pagar) => ({ t, pagar: !!pagar });

export default {
    name: 'ayuda-demo-asistencia',
    props: {
        // 'horas', 'servicios', 'resumen', 'resumen-servicios' o 'pagos'
        vista: { type: String, default: 'horas' },
    },
    data() {
        return {
            dia: 'semana',
            todos: false,
            dias: [
                { n: 1, tipo: 'feriado' }, { n: 2, tipo: 'semana' }, { n: 3, tipo: 'sabado' }, { n: 4, tipo: 'domingo' }, { n: 5, tipo: 'semana' },
            ],
            columnasPagos: ['Frente', 'Fecha', 'Responsabilidad', 'Entrada', 'Salida', 'Hora Extra', 'SDF', 'Pagar', 'No Pagar'],
            pagos: [
                { datos: ['FRENTE DEMO A', '2026-01-15', 'Operador', '08:00:00', '17:30:00', 'Pagar', 'No Pagar'], pagar: false, noPagar: false },
                { datos: ['FRENTE DEMO A', '2026-01-17', 'Operador', '08:00:00', '16:00:00', 'No Pagar', 'Pagar Sábado'], pagar: false, noPagar: false },
            ],
        };
    },
    computed: {
        esCarga() { return this.vista === 'horas' || this.vista === 'servicios'; },
        esResumen() { return this.vista.indexOf('resumen') === 0; },
        salida() { return this.vista === 'horas' && this.dia === 'semana' ? '17:30' : '16:00'; },
        campos() {
            const horario = [{ label: 'Entrada *', valor: '08:00' }, { label: 'Salida *', valor: this.salida }];
            if (this.vista === 'horas') return [{ label: 'Operador *', valor: 'Operador de ejemplo 2', lista: true }, ...horario];
            return [
                { label: 'Operador *', valor: 'Operador de ejemplo 2', lista: true },
                { label: 'Ayudante', valor: 'Ayudante de ejemplo 2', lista: true },
                ...horario,
                { label: 'Cliente *', valor: 'Cliente Demo SA', lista: true },
                { label: 'Parte *', valor: '1523' },
                { label: 'Técnica', valor: 'RI', lista: true },
            ];
        },
        columnasCarga() {
            return this.vista === 'horas'
                ? ['Operador', 'Responsabilidad', 'Entrada', 'Salida', this.dia === 'semana' ? 'Horas Extras' : 'Sab. Dom. Fer.', 'Acciones']
                : ['Operador', 'Ayudante', 'Entrada', 'Salida', 'Cliente', 'Parte', 'Técnica', 'Acciones'];
        },
        filaCarga() {
            return this.vista === 'horas'
                ? ['Operador de ejemplo 1', 'Operador', '08:00', this.salida]
                : ['Operador de ejemplo 1', 'Ayudante de ejemplo 1', '08:00', '16:00', 'Cliente Demo SA', '1522', 'RI'];
        },
        totales() { return this.vista === 'resumen' ? ['E', 'S', 'D/F'] : ['SE']; },
        filasResumen() {
            if (this.vista === 'resumen') {
                return [
                    { nombre: 'Ayudante de ejemplo 1', resp: 'ayudante', dias: [v('0'), v('8:00'), v('0'), v('0'), v('8:00')], totales: ['0:00', 0, 0] },
                    { nombre: 'Operador de ejemplo 1', resp: 'operador', dias: [v('1', true), v('9:30', true), v('1', true), v('0'), v('8:00')], totales: ['1:30', 1, 1] },
                ];
            }
            return [
                { nombre: 'Ayudante de ejemplo 1', resp: 'Ayudante', dias: [v('-'), v('1522'), v('-'), v('-'), v('-')], totales: [1] },
                { nombre: 'Operador de ejemplo 1', resp: 'Operador', dias: [v('-'), v('1522 | 1523'), v('-'), v('-'), v('1530')], totales: [3] },
            ];
        },
    },
    methods: {
        marcarTodos() { this.pagos.forEach(p => { p.pagar = this.todos; p.noPagar = false; }); },
        alPagar(p) { if (p.pagar) { p.noPagar = false; this.todos = false; } },
        alNoPagar(p) { if (p.noPagar) { p.pagar = false; this.todos = false; } },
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
.ayuda_asis_box { border: 1px solid #eef0f3; border-top: 3px solid #FFCC00; border-radius: 4px; box-shadow: none; margin-bottom: 10px; }
.ayuda_asis_box label { font-size: 12px; color: #4c5661; }
.ayuda_asis_box .form-control[disabled] { background: #fafbfc; color: #4c5661; }
.ayuda_asis_campo { margin-bottom: 10px; }
.ayuda_asis_mas { padding-top: 22px; }
.ayuda_asis_mas label { margin-right: 8px; }
.ayuda_asis_tabla { overflow-x: auto; }
.ayuda_asis_tabla .table { margin: 0; }
.ayuda_asis_tabla .table > tbody > tr > td { font-size: 13px; vertical-align: middle; white-space: nowrap; }
.ayuda_asis_iconos .fa { margin: 0 4px; }
.ayuda_asis_nombre { color: #3c8dbc; }
.ayuda_asis_sub { text-decoration: underline; }
/* Mismos colores que la pantalla real */
.ayuda_asis_semana { background: #6BB5D9; }
.ayuda_asis_sabado { background: #FFCC99; }
.ayuda_asis_domingo { background: #FFEB99; }
.ayuda_asis_feriado { background: #FF6666; }
.ayuda_asis_persona { display: flex; align-items: center; }
.ayuda_asis_persona strong { flex: 1; }
.ayuda_demo_caption { margin-top: 8px; font-size: 12px; color: #6b7280; font-style: italic; }
</style>
