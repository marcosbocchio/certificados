<template>
    <div class="ayuda_demo_block">
        <!-- Ver notificaciones -->
        <template v-if="vista === 'ver'">
            <div class="ayuda_demo_label">Ejemplo: Ver notificaciones</div>
            <div class="box box-custom-enod ayuda_notif_box">
                <div class="box-header with-border ayuda_notif_cabecera">
                    <i class="fa fa-ellipsis-v" aria-hidden="true"></i> <span>Notificaciones</span>
                    <span class="ayuda_notif_campana"><i class="fa fa-bell-o"></i> <span class="label label-warning">{{ sinLeer }}</span></span>
                </div>
                <div class="box-body">
                    <p v-if="!avisos.length" class="text-center">No tienes notificaciones</p>
                    <ul v-else class="timeline">
                        <li v-for="(a, i) in avisos" :key="a.texto">
                            <i class="fa fa-bell-o bg-blue"></i>
                            <div class="timeline-item">
                                <span class="time"><i class="fa fa-clock-o"></i> {{ a.fecha }}</span>
                                <h3 class="timeline-header">{{ a.titulo }}</h3>
                                <div class="timeline-body" :class="{ ayuda_notif_leido: a.leido }">{{ a.texto }}</div>
                                <div class="timeline-footer">
                                    <button type="button" class="btn btn-enod btn-xs" @click="a.leido = !a.leido">{{ a.leido ? 'Desmarcar leído' : 'Marcar leído' }}</button>
                                    <button type="button" class="btn btn-danger btn-xs" @click="avisos.splice(i, 1)">Borrar</button>
                                </div>
                            </div>
                        </li>
                        <li><i class="fa fa-clock-o bg-gray"></i></li>
                    </ul>
                </div>
            </div>
            <div class="ayuda_demo_caption">Datos de ejemplo. Probá Marcar leído y Borrar: cambia el número de la campana, que en la pantalla real está arriba a la derecha.</div>
        </template>

        <!-- Alarmas -->
        <template v-else-if="vista === 'alarmas'">
            <div class="ayuda_demo_label">Ejemplo: Alarmas</div>
            <div class="box box-custom-enod ayuda_notif_box">
                <div class="box-header with-border"><h3 class="box-title">Alarmas de documentaciones</h3></div>
                <div class="box-body ayuda_notif_tabla">
                    <table class="table table-hover table-striped table-condensed">
                        <thead>
                            <tr>
                                <th>Tipo</th><th>Descripción</th>
                                <th class="text-center">Días 1.º aviso</th><th class="text-center">Días 2.º aviso</th><th class="text-center">Activo</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(a, i) in alarmas" :key="a.tipo" class="ayuda_notif_fila">
                                <td>{{ a.tipo }}</td>
                                <td v-for="c in ['descripcion', 'aviso1', 'aviso2']" :key="c" :class="{ 'text-center': c !== 'descripcion' }" @click="editando = i">
                                    <input v-if="editando === i" v-model="a[c]" :type="c === 'descripcion' ? 'text' : 'number'" min="0" :aria-label="c === 'descripcion' ? 'Descripción' : 'Días de aviso'" />
                                    <template v-else>{{ a[c] }}</template>
                                </td>
                                <td class="text-center"><input type="checkbox" v-model="a.activo" aria-label="Activo" /></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <div class="box box-custom-enod ayuda_notif_box">
                <div class="box-header with-border"><h3 class="box-title">Alarmas de dosimetría</h3></div>
                <div class="box-body">
                    <div class="text-right"><label>Activo <input type="checkbox" checked disabled /></label></div>
                    <div class="row">
                        <div class="col-sm-6"><label>Período notificación *</label><select class="form-control" disabled><option>2 semanas</option></select></div>
                        <div class="col-sm-6"><label>Días para el aviso *</label><input type="number" class="form-control" value="7" disabled /></div>
                    </div>
                </div>
            </div>
            <button type="button" class="btn btn-enod" disabled>Actualizar</button>
            <div class="ayuda_demo_caption">Datos de ejemplo. Tocá una descripción o un número de días: la fila se abre para escribir.</div>
        </template>

        <!-- Asignar Alarmas -->
        <template v-else>
            <div class="ayuda_demo_label">Ejemplo: Asignar Alarmas</div>
            <div class="row">
                <div class="col-sm-6">
                    <div class="box box-custom-enod ayuda_notif_box">
                        <div class="box-body">
                            <div class="form-group"><label>Alarmas</label><select class="form-control" disabled><option>VEHICULOS</option></select></div>
                            <div class="form-group">
                                <label>Receptor</label>
                                <div class="ayuda_notif_receptor">
                                    <select class="form-control" v-model="persona" aria-label="Receptor">
                                        <option value=""></option>
                                        <option v-for="p in personas" :key="p" :value="p">{{ p }}</option>
                                    </select>
                                    <button type="button" aria-label="Agregar receptor" @click="agregar"><i class="fa fa-plus-circle"></i></button>
                                </div>
                                <small v-if="aviso" class="text-danger">{{ aviso }}</small>
                            </div>
                            <button type="button" class="btn btn-enod" disabled>Actualizar</button>
                        </div>
                    </div>
                </div>
                <div class="col-sm-6">
                    <div class="box box-custom-enod ayuda_notif_box">
                        <div class="box-body ayuda_notif_tabla">
                            <table class="table table-hover table-striped table-condensed">
                                <thead><tr><th>NOMBRE</th><th></th></tr></thead>
                                <tbody>
                                    <tr v-for="(r, i) in receptores" :key="r">
                                        <td>{{ r }}</td>
                                        <td class="text-right"><button type="button" class="ayuda_notif_menos" aria-label="Quitar receptor" @click="receptores.splice(i, 1)"><i class="fa fa-minus-circle"></i></button></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
            <div class="ayuda_demo_caption">Datos de ejemplo. Elegí una persona y tocá el signo más: pasa a la tabla. En la pantalla real se guarda recién con Actualizar.</div>
        </template>
    </div>
</template>

<script>
export default {
    name: 'ayuda-demo-notificaciones',
    props: {
        // 'ver', 'alarmas' o 'asignar'
        vista: { type: String, default: 'ver' },
    },
    data() {
        return {
            avisos: [
                { fecha: '16/01/2030', leido: false, titulo: 'Vencimiento documentación de VEHICULO',
                  texto: 'Le informamos el vencimiento de la siguiente documentación del vehículo: Seguro de ejemplo, marca Marca demo, modelo Modelo de ejemplo, patente AA000AA con fecha de vencimiento al día 31-01-2030' },
                { fecha: '10/01/2030', leido: true, titulo: 'Aviso demora en carga de dosimetría',
                  texto: 'Le informamos que el usuario Usuario de ejemplo tiene demora en la carga de dosimetría en las siguientes fechas : 2030-01-02 , 2030-01-03' },
            ],
            alarmas: [
                { tipo: 'FUENTES', descripcion: 'Alarma de ejemplo 1', aviso1: 30, aviso2: 15, activo: true },
                { tipo: 'VEHICULOS', descripcion: 'Alarma de ejemplo 2', aviso1: 30, aviso2: 15, activo: false },
            ],
            editando: -1,
            personas: ['Usuario de ejemplo 1', 'Usuario de ejemplo 2', 'Usuario de ejemplo 3'],
            persona: '',
            receptores: ['Usuario de ejemplo 1'],
            aviso: '',
        };
    },
    computed: {
        sinLeer() { return this.avisos.filter(a => !a.leido).length; },
    },
    methods: {
        agregar() {
            this.aviso = '';
            if (!this.persona) return;
            if (this.receptores.indexOf(this.persona) !== -1) { this.aviso = 'El registro ya existe.'; return; }
            this.receptores.push(this.persona);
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
.ayuda_notif_box { border: 1px solid #eef0f3; border-top: 3px solid #FFCC00; border-radius: 4px; box-shadow: none; margin-bottom: 14px; }
.ayuda_notif_box label { font-size: 12px; color: #4c5661; }
.ayuda_notif_box .label { color: #fff; }
.ayuda_notif_box .form-control[disabled] { background: #fafbfc; color: #4c5661; }
.ayuda_notif_box .box-title { font-size: 15px; }
.ayuda_notif_cabecera { color: #6E6A6A; font-size: 16px; }
.ayuda_notif_cabecera > span { margin-left: 10px; }
.ayuda_notif_campana { float: right; font-size: 14px; }
.ayuda_notif_box .timeline { margin-bottom: 0; }
.ayuda_notif_leido { color: #BBBABA; }
.ayuda_notif_tabla { overflow-x: auto; }
.ayuda_notif_tabla .table { margin: 0; }
.ayuda_notif_tabla .table > tbody > tr > td { font-size: 13px; vertical-align: middle; }
.ayuda_notif_fila { cursor: pointer; }
.ayuda_notif_fila input[type="number"] { width: 70px; }
.ayuda_notif_receptor { display: flex; gap: 8px; align-items: center; }
.ayuda_notif_menos { background: none; border: 0; padding: 0 4px; color: #1a1a1a; }
.ayuda_demo_caption { margin-top: 8px; font-size: 12px; color: #6b7280; font-style: italic; }
</style>
