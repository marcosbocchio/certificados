<template>
    <div class="ayuda_demo_block">
        <!-- Gestionar contenido: cada nivel aparece al elegir el anterior -->
        <template v-if="vista === 'gestion'">
            <div class="ayuda_demo_label">Ejemplo: Gestionar contenido</div>
            <div v-for="(n, i) in nivelesVisibles" :key="n.titulo" class="box box-custom-enod ayuda_multi_box">
                <div class="box-body">
                    <h4 class="ayuda_multi_titulo">{{ n.titulo }}</h4>
                    <div class="ayuda_multi_fila">
                        <select class="form-control" :value="elegidos[i]" :aria-label="n.titulo" @change="elegir(i, $event.target.value)">
                            <option value=""></option>
                            <option :value="n.opcion">{{ n.opcion }}</option>
                        </select>
                        <div class="ayuda_multi_botones">
                            <span v-if="elegidos[i]" class="btn btn-warning btn-sm" title="Editar"><i class="fa fa-edit"></i></span>
                            <span v-if="elegidos[i]" class="btn btn-danger btn-sm" title="Eliminar"><i class="fa fa-trash"></i></span>
                            <span class="btn btn-success btn-sm"><i class="fa fa-plus-circle"></i></span>
                        </div>
                    </div>
                    <template v-if="n.descripcion && elegidos[i]">
                        <label>Descripción</label>
                        <textarea class="form-control" rows="2" :value="n.descripcion" disabled></textarea>
                    </template>
                </div>
            </div>
            <div class="ayuda_demo_caption">Datos de ejemplo. Elegí una opción en cada lista: aparece el recuadro siguiente.</div>
        </template>

        <!-- Visualizar contenido -->
        <template v-else>
            <div class="ayuda_demo_label">Ejemplo: Visualizar contenido</div>
            <div class="ayuda_multi_franja"><span>Categoría de ejemplo</span><span>2</span></div>
            <div class="ayuda_multi_tarjetas">
                <i class="fa fa-chevron-left" aria-hidden="true"></i>
                <div v-for="s in [1, 2]" :key="s" class="ayuda_multi_tarjeta">
                    <h5>Subcategoría de ejemplo {{ s }}</h5>
                    <p>Descripción de ejemplo.</p>
                </div>
                <i class="fa fa-chevron-right" aria-hidden="true"></i>
            </div>

            <div class="ayuda_demo_label">Ejemplo: pantalla VIDEOS (al tocar una tarjeta)</div>
            <div class="row">
                <div class="col-sm-6">
                    <div v-for="(s, i) in secciones" :key="s.nombre" class="box box-custom-enod ayuda_multi_box">
                        <div class="box-header with-border">
                            <h3 class="box-title">{{ s.nombre }}</h3>
                            <div class="box-tools pull-right">
                                <button type="button" class="btn btn-box-tool" :aria-label="'Abrir ' + s.nombre" @click="abierta = abierta === i ? -1 : i"><i class="fa" :class="abierta === i ? 'fa-minus' : 'fa-plus'"></i></button>
                            </div>
                        </div>
                        <div v-if="abierta === i" class="box-body">
                            <div v-for="v in s.videos" :key="v.titulo" class="ayuda_multi_video">
                                <button type="button" class="ayuda_multi_enlace" @click="video = v"><i class="fa fa-play-circle-o"></i> {{ v.titulo }}</button>
                                <span v-if="v.pdf" class="btn btn-default btn-sm" title="pdf"><i class="fa fa-file-pdf-o"></i></span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-sm-6">
                    <div class="ayuda_multi_reproductor">
                        <template v-if="video"><i class="fa fa-youtube-play"></i><span>{{ video.titulo }}</span></template>
                    </div>
                    <label v-if="video">{{ video.descripcion }}</label>
                </div>
            </div>
            <div class="ayuda_demo_caption">Datos de ejemplo. Abrí una sección con el signo más y tocá un video: pasa al reproductor. El video no se reproduce en esta ayuda.</div>
        </template>
    </div>
</template>

<script>
export default {
    name: 'ayuda-demo-multimedia',
    props: {
        // 'gestion' o 'visualizacion'
        vista: { type: String, default: 'gestion' },
    },
    data() {
        return {
            niveles: [
                { titulo: 'Categoría', opcion: 'Categoría de ejemplo' },
                { titulo: 'Subcategorías', opcion: 'Subcategoría de ejemplo 1', descripcion: 'Descripción de ejemplo.' },
                { titulo: 'Secciones', opcion: 'Sección de ejemplo 1' },
                { titulo: 'Videos', opcion: 'Video de ejemplo 1', descripcion: 'Descripción del video de ejemplo 1.' },
            ],
            elegidos: ['Categoría de ejemplo', '', '', ''],
            secciones: [
                { nombre: 'Sección de ejemplo 1', videos: [
                    { titulo: 'Video de ejemplo 1', descripcion: 'Descripción del video de ejemplo 1.', pdf: true },
                    { titulo: 'Video de ejemplo 2', descripcion: 'Descripción del video de ejemplo 2.', pdf: false },
                ] },
                { nombre: 'Sección de ejemplo 2', videos: [
                    { titulo: 'Video de ejemplo 3', descripcion: 'Descripción del video de ejemplo 3.', pdf: false },
                ] },
            ],
            abierta: -1,
            video: null,
        };
    },
    computed: {
        nivelesVisibles() { return this.niveles.filter((n, i) => i === 0 || this.elegidos[i - 1]); },
    },
    methods: {
        // Igual que la pantalla: al cambiar un nivel se vacían los de abajo.
        elegir(i, valor) { this.elegidos = this.elegidos.map((e, j) => (j < i ? e : (j === i ? valor : ''))); },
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
.ayuda_multi_box { border: 1px solid #eef0f3; border-top: 3px solid #FFCC00; border-radius: 4px; box-shadow: none; margin-bottom: 10px; }
.ayuda_multi_box label { margin-top: 8px; font-size: 12px; color: #4c5661; }
.ayuda_multi_box .form-control[disabled] { background: #fafbfc; color: #4c5661; }
.ayuda_multi_box .box-title { font-size: 15px; }
.ayuda_multi_titulo { margin: 0 0 10px; font-size: 15px; color: #1a1a1a; }
.ayuda_multi_fila { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
.ayuda_multi_fila .form-control { max-width: 340px; }
.ayuda_multi_botones { white-space: nowrap; }
.ayuda_multi_botones .btn, .ayuda_multi_video .btn-sm { pointer-events: none; }
.ayuda_multi_franja { display: flex; justify-content: space-between; padding: 8px 14px; background: #1a1a1a; color: #fff; border-radius: 4px 4px 0 0; }
.ayuda_multi_tarjetas { display: flex; align-items: center; gap: 12px; padding: 14px; border: 1px solid #eef0f3; border-radius: 0 0 4px 4px; margin-bottom: 18px; }
.ayuda_multi_tarjeta { flex: 1; min-width: 0; padding: 10px 12px; border: 1px solid #eef0f3; border-radius: 4px; }
.ayuda_multi_tarjeta h5 { margin: 0 0 6px; font-weight: 700; color: #1a1a1a; }
.ayuda_multi_tarjeta p { margin: 0; font-size: 13px; color: #4c5661; }
.ayuda_multi_video { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
.ayuda_multi_enlace { background: none; border: 0; padding: 0; color: #1a1a1a; text-align: left; }
.ayuda_multi_reproductor { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; min-height: 170px; margin-bottom: 8px; background: #1a1a1a; color: #fff; border-radius: 4px; }
.ayuda_multi_reproductor .fa { font-size: 34px; }
.ayuda_demo_caption { margin-top: 8px; font-size: 12px; color: #6b7280; font-style: italic; }
</style>
