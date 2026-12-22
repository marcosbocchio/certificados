<template>
    <div class="ayuda_demo_block">
        <template v-if="vista === 'listado'">
            <div class="ayuda_demo_label">Ejemplo: listado de {{ conf.nombre }}</div>

            <div v-if="conf.porCliente" class="form-group ayuda_maestros_cliente">
                <label>SELECCIONE EL CLIENTE :</label>
                <select class="form-control" disabled><option>Cliente Demo SA</option></select>
            </div>

            <div class="ayuda_maestros_barra">
                <span class="btn btn-enod"><i class="fa fa-plus-circle"></i> Nuevo</span>
                <select v-if="esDoc" class="form-control ayuda_maestros_tipo" disabled><option>TODOS</option></select>
                <select v-if="conf.filtros" class="form-control ayuda_maestros_tipo ayuda_maestros_filtros" disabled><option>Filtros</option></select>
                <div v-if="conf.buscador" class="ayuda_maestros_buscar">
                    <label v-if="esDoc" class="ayuda_maestros_vencida">Documentación vencida <input type="checkbox" disabled /></label>
                    <div class="input-group">
                        <input type="text" class="form-control" placeholder="Buscar..." disabled />
                        <span class="input-group-addon ayuda_maestros_lupa"><i class="fa fa-search"></i></span>
                    </div>
                </div>
            </div>

            <div class="box box-custom-enod ayuda_maestros_box">
                <div class="box-body ayuda_maestros_tabla">
                    <button v-if="esDoc" type="button" class="btn btn-enod ayuda_maestros_descargar" :disabled="!tildados.length">Descargar</button>
                    <table class="table table-hover table-striped table-condensed">
                        <thead>
                            <tr>
                                <th v-if="esDoc"><input type="checkbox" :checked="tildados.length === conf.filas.length" @change="tildarTodos($event)" /></th>
                                <th v-for="c in conf.columnas" :key="c">{{ c }}</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(f, i) in conf.filas" :key="i">
                                <td v-if="esDoc"><input type="checkbox" :value="i" v-model="tildados" /></td>
                                <td v-for="(v, j) in f" :key="j">{{ v }}</td>
                                <td class="ayuda_maestros_acciones">
                                    <span v-if="conf.detalles" class="btn btn-warning btn-sm" :class="{ disabled: !conf.detalles[i] }" title="Ver Detalles"><i class="fa fa-list"></i></span>
                                    <span class="btn btn-warning btn-sm" title="Editar"><i class="fa fa-edit"></i></span>
                                    <span class="btn btn-danger btn-sm" title="Eliminar"><i class="fa fa-trash"></i></span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <div class="ayuda_demo_caption">Datos de ejemplo. {{ conf.notaListado }}</div>
        </template>

        <template v-else>
            <div class="ayuda_demo_label">Ejemplo: formulario de {{ conf.nombre }} (botón Nuevo)</div>
            <div class="box box-custom-enod ayuda_maestros_box ayuda_maestros_form">
                <div class="box-header with-border"><h4 class="ayuda_maestros_titulo">{{ conf.ventana || 'Crear' }}</h4></div>
                <div class="box-body">
                    <template v-if="esDoc">
                        <div class="text-right"><label>Visible <input type="checkbox" checked disabled /></label></div>
                        <div class="form-group">
                            <label>Tipo Documento *</label>
                            <select class="form-control" v-model="tipo" aria-label="Tipo Documento">
                                <option v-for="t in tipos" :key="t" :value="t">{{ t }}</option>
                            </select>
                        </div>
                    </template>
                    <h5 v-if="conf.subtitulo" class="ayuda_maestros_sub">{{ conf.subtitulo }}</h5>
                    <div class="row">
                        <div v-for="c in campos" :key="c.label" :class="'col-sm-' + (c.col || 12)">
                            <div class="form-group">
                                <label>{{ c.label }}</label>
                                <span v-if="c.casilla" class="pull-right ayuda_maestros_casilla">{{ c.casilla }} <input type="checkbox" :checked="c.tildada" disabled /></span>
                                <select v-if="c.lista" class="form-control" disabled><option>{{ c.valor }}</option></select>
                                <input v-else type="text" class="form-control" :value="c.valor" disabled />
                                <small v-if="c.ayuda" class="text-muted">{{ c.ayuda }}</small>
                            </div>
                        </div>
                    </div>

                    <template v-if="entidad === 'clientes'">
                        <h5 class="ayuda_maestros_sub">Contacto</h5>
                        <div class="row">
                            <div v-for="c in contacto" :key="c.clave" class="col-sm-6">
                                <div class="form-group">
                                    <label>{{ c.label }}</label>
                                    <input type="text" class="form-control" v-model="c.valor" :aria-label="c.label + ' del contacto'" />
                                </div>
                            </div>
                        </div>
                        <button type="button" class="ayuda_maestros_mas" title="Agregar Contacto" @click="agregarContacto"><i class="fa fa-plus-circle"></i></button>
                        <div class="ayuda_maestros_tabla">
                            <table class="table table-hover table-striped table-condensed">
                                <thead><tr><th>NOMBRE</th><th>CARGO</th><th>TELÉFONO</th><th>EMAIL</th><th></th></tr></thead>
                                <tbody>
                                    <tr v-for="(c, i) in contactos" :key="i">
                                        <td v-for="(v, j) in c" :key="j">{{ v }}</td>
                                        <td class="text-right"><button type="button" class="ayuda_maestros_menos" title="Quitar contacto" @click="contactos.splice(i, 1)"><i class="fa fa-minus-circle"></i></button></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </template>

                    <div class="enod-form-actions enod-form-actions--end">
                        <button v-if="conf.cancelarPrimero" type="button" class="btn btn-default" disabled>Cancelar</button>
                        <button type="button" class="btn btn-enod" disabled>Guardar</button>
                        <button v-if="!conf.cancelarPrimero" type="button" class="btn btn-default" disabled>Cancelar</button>
                    </div>
                </div>
            </div>
            <div class="ayuda_demo_caption">Datos de ejemplo. {{ conf.notaForm }}</div>
        </template>
    </div>
</template>

<script>
const CODIGO_NOMBRE = (codigo, nombre) => [
    { label: 'Código *', valor: codigo },
    { label: 'Nombre *', valor: nombre },
];

const NORMAS = (nombre, buscador) => ({
    nombre, buscador,
    columnas: ['Código', 'Descripción'],
    filas: [['DEMO-N1', 'Norma de ejemplo 1'], ['DEMO-N2', 'Norma de ejemplo 2']],
    campos: [{ label: 'Código *', valor: 'DEMO-N1' }, { label: 'Descripción', valor: 'Norma de ejemplo 1' }],
    notaListado: buscador ? 'El buscador filtra por código o descripción.' : 'Esta pantalla no tiene buscador.',
    notaForm: 'La descripción es opcional.',
});

// Cada entrada replica las columnas, los campos y el orden de la pantalla real.
const MAESTROS = {
    clientes: {
        nombre: 'clientes', buscador: true, subtitulo: 'Datos Cliente',
        columnas: ['Nombre', 'Razón social', 'Email', 'Localidad'],
        filas: [
            ['Cliente Demo', 'Cliente Demo SA', 'cliente@ejemplo.com', 'Localidad de ejemplo'],
            ['Empresa Demo', 'Empresa Demo SRL', 'empresa@ejemplo.com', 'Localidad de ejemplo'],
        ],
        campos: [
            { label: 'Código *', valor: 'DEMO-001', col: 6 },
            { label: 'Nombre *', valor: 'Cliente Demo', col: 6 },
            { label: 'Razón Social *', valor: 'Cliente Demo SA' },
            { label: 'Provincia *', valor: 'Provincia de ejemplo', lista: true, col: 6 },
            { label: 'Localidad *', valor: 'Localidad de ejemplo', lista: true, col: 6 },
            { label: 'Código Postal *', valor: '0000', col: 6 },
            { label: 'Dirección *', valor: 'Calle de ejemplo 123', col: 6 },
            { label: 'Teléfono *', valor: '0000-000-0000', col: 6 },
            { label: 'Email *', valor: 'cliente@ejemplo.com', col: 6 },
            { label: 'Logo', valor: 'Elegir archivo', ayuda: 'Formatos soportados: png, bmp, jpg' },
        ],
        notaListado: 'El buscador filtra por cualquiera de las cuatro columnas.',
        notaForm: 'Probá el botón + : el contacto pasa a la tabla. Solo se guardan los que están en la tabla.',
    },
    proveedores: {
        nombre: 'proveedores', ventana: 'Nuevo Proveedor', cancelarPrimero: true,
        columnas: ['Razón Social', 'CUIT', 'Email', 'Teléfono'],
        filas: [
            ['Proveedor Demo SA', '00-00000000-0', 'proveedor@ejemplo.com', '0000-000-0000'],
            ['Insumos Demo SRL', '00-00000000-0', 'insumos@ejemplo.com', '0000-000-0000'],
        ],
        campos: [
            { label: 'CUIT *', valor: '00-00000000-0' },
            { label: 'Razón Social *', valor: 'Proveedor Demo SA' },
            { label: 'Email *', valor: 'proveedor@ejemplo.com' },
            { label: 'Teléfono *', valor: '0000-000-0000' },
        ],
        notaListado: 'Esta pantalla no tiene buscador.',
        notaForm: 'Los cuatro campos son obligatorios.',
    },
    plantas: {
        nombre: 'plantas', porCliente: true,
        columnas: ['Código', 'Nombre'],
        filas: [['DEMO-P1', 'Planta de ejemplo 1'], ['DEMO-P2', 'Planta de ejemplo 2']],
        campos: CODIGO_NOMBRE('DEMO-P1', 'Planta de ejemplo 1'),
        notaListado: 'La tabla muestra solo las plantas del cliente elegido.',
        notaForm: 'La planta queda asociada al cliente elegido arriba de la tabla.',
    },
    soldadores: {
        nombre: 'soldadores', porCliente: true,
        columnas: ['Código', 'Nombre'],
        filas: [['DEMO-S1', 'Soldador de ejemplo 1'], ['DEMO-S2', 'Soldador de ejemplo 2']],
        campos: CODIGO_NOMBRE('DEMO-S1', 'Soldador de ejemplo 1'),
        notaListado: 'La tabla muestra solo los soldadores del cliente elegido.',
        notaForm: 'El soldador queda asociado al cliente elegido arriba de la tabla.',
    },
    vehiculos: {
        nombre: 'vehículos',
        columnas: ['N° INT.', 'Marca', 'Modelo', 'Patente', 'Tipo'],
        filas: [
            ['1', 'Marca demo', 'Modelo de ejemplo', 'AA000AA', 'Camioneta'],
            ['2', 'Marca demo', 'Modelo de ejemplo', 'AA000AB', 'Furgón'],
        ],
        campos: [
            { label: 'N° Interno *', valor: '1', casilla: 'ACTIVO', tildada: true, col: 6 },
            { label: 'Marca *', valor: 'Marca demo', col: 6 },
            { label: 'Modelo *', valor: 'Modelo de ejemplo' },
            { label: 'Patente *', valor: 'AA000AA', col: 6 },
            { label: 'Tipo *', valor: 'Camioneta', col: 6 },
            { label: 'Chasis *', valor: 'DEMO-CHASIS', col: 6 },
            { label: 'Motor *', valor: 'DEMO-MOTOR', col: 6 },
        ],
        notaListado: 'La tabla no muestra si el vehículo está activo: se ve al editarlo.',
        notaForm: 'La casilla ACTIVO viene tildada.',
    },
    documentaciones: {
        nombre: 'documentaciones', buscador: true,
        columnas: ['Tipo', 'Título', 'Descripción', 'Método', 'Usuario', 'INT. Nº', 'Caducidad', 'Baja Equipo'],
        filas: [
            ['EQUIPO', 'Doc. de ejemplo 1', 'Certificado de ejemplo', 'RI', 'Usuario de ejemplo', '100', '31/12/2030', ''],
            ['USUARIO', 'Doc. de ejemplo 2', '', 'PM', 'Usuario de ejemplo', '', '31/12/2030', ''],
            ['VEHICULO', 'Doc. de ejemplo 3', 'Seguro de ejemplo', '', '', '1', '31/12/2030', ''],
        ],
        notaListado: 'Tildá uno o más documentos para que se habilite Descargar.',
        notaForm: 'Cambiá el Tipo Documento para ver qué campos pide cada uno.',
    },
    'norma-ensayos': NORMAS('normas de ensayo', false),
    'norma-evaluaciones': NORMAS('normas de evaluación', false),
    'normas-fabricacion': NORMAS('normas de fabricación', true),
    medidas: {
        nombre: 'medidas',
        columnas: ['Código', 'Descripción', 'Unidad medida'],
        filas: [['10 x 24', 'Medida de ejemplo 1', 'Cm'], ['10 x 48', 'Medida de ejemplo 2', 'Cm']],
        campos: [
            { label: 'Código *', valor: '10 x 24' },
            { label: 'Descripción', valor: 'Medida de ejemplo 1' },
            { label: 'Unidad Medida *', valor: 'Cm', lista: true },
        ],
        notaListado: 'Esta pantalla no tiene buscador.',
        notaForm: 'La unidad define con qué productos se ofrece la medida.',
    },
    'unidades-medida': {
        nombre: 'unidades de medida',
        columnas: ['Código', 'Descripción'],
        filas: [['Cm', 'Unidad de ejemplo 1'], ['Metro', 'Unidad de ejemplo 2']],
        campos: [{ label: 'Código *', valor: 'Cm' }, { label: 'Descripción', valor: 'Unidad de ejemplo 1' }],
        notaListado: 'Esta pantalla no tiene buscador.',
        notaForm: 'La descripción es opcional.',
    },
    materiales: {
        nombre: 'materiales', buscador: true,
        columnas: ['Código', 'Descripción'],
        filas: [['DEMO-M2', 'Material de ejemplo 2'], ['DEMO-M1', 'Material de ejemplo 1']],
        campos: [{ label: 'Código *', valor: 'DEMO-M1' }, { label: 'Descripción *', valor: 'Material de ejemplo 1' }],
        notaListado: 'El buscador filtra por código o descripción.',
        notaForm: 'Los dos campos son obligatorios.',
    },
    productos: {
        // "detalles": por fila, si el producto lleva stock (habilita Ver Detalles).
        nombre: 'productos', buscador: true, filtros: true, detalles: [true, false],
        columnas: ['Código', 'Descripción', 'Unidad Medida', 'Visible OT', 'Stock'],
        filas: [
            ['DEMO-P1', 'Producto de ejemplo 1', 'Cm', 'SI', '120'],
            ['DEMO-P2', 'Producto de ejemplo 2', 'Metro', 'NO', '-'],
        ],
        campos: [
            { label: 'Opciones', valor: 'VISIBLE OT, STOCK', lista: true },
            { label: 'Código *', valor: 'DEMO-P1' },
            { label: 'Descripción', valor: 'Producto de ejemplo 1' },
            { label: 'Grupo', valor: 'Grupo de ejemplo', lista: true },
            { label: 'Metros Totales', valor: '10' },
            { label: 'Unidad Medida *', valor: 'Cm', lista: true },
        ],
        notaListado: 'El segundo producto no lleva stock: muestra un guion y Ver Detalles está en gris.',
        notaForm: 'Metros Totales también es obligatorio, aunque la pantalla no lo marque con asterisco.',
    },
    servicios: {
        nombre: 'servicios', buscador: true,
        columnas: ['Código', 'Descripción', 'Unidad Medida', 'Método ensayo'],
        filas: [['DM01', 'Servicio de ejemplo 1', 'Metro', 'RI'], ['DM02', 'Servicio de ejemplo 2', 'Dia', 'US']],
        campos: [
            { label: 'Código *', valor: 'DM01' },
            { label: 'Descripción', valor: 'Servicio de ejemplo 1' },
            { label: 'Unidad Medida *', valor: 'Metro', lista: true },
            { label: 'Método Ensayo *', valor: 'RI', lista: true },
        ],
        notaListado: 'El buscador filtra por código, descripción o método, no por unidad.',
        notaForm: 'La descripción es opcional, pero conviene cargarla: en la OT el servicio se elige por ella.',
    },
    fuentes: {
        nombre: 'fuentes',
        columnas: ['Código', 'Descripción'],
        filas: [['DEMO-F1', 'Fuente de ejemplo 1'], ['DEMO-F2', 'Fuente de ejemplo 2']],
        campos: [
            { label: 'Código *', valor: 'DEMO-F1' },
            { label: 'Descripción', valor: 'Fuente de ejemplo 1' },
            { label: 'T 1/2', valor: '74' },
        ],
        notaListado: 'El T 1/2 no se ve en la tabla. Esta pantalla no tiene buscador.',
        notaForm: 'T 1/2 también es obligatorio, aunque la pantalla no lo marque con asterisco.',
    },
    'interno-fuentes': {
        nombre: 'internos de fuente',
        columnas: ['N° Serie', 'Fuente', 'Actividad', 'Activo S/N'],
        filas: [['DEMO-0002', 'DEMO-F1', '50 Ci', 'SI'], ['DEMO-0001', 'DEMO-F2', '12.5 Ci', 'NO']],
        campos: [
            { label: 'N° Serie *', valor: 'DEMO-0002', casilla: 'ACTIVO', tildada: true },
            { label: 'Fecha Evaluación *', valor: '15-01-2026', col: 6 },
            { label: 'Actividad', valor: '100', col: 6 },
            { label: 'Foco *', valor: '2.5', col: 6 },
            { label: 'Fuente *', valor: 'DEMO-F1', lista: true },
        ],
        notaListado: 'La actividad es la calculada para hoy. Esta pantalla no tiene buscador.',
        notaForm: 'La Actividad es la que tenía la fuente en la Fecha Evaluación.',
    },
    'modelos-3d': {
        nombre: 'modelos 3D',
        columnas: ['Código', 'Descripción'],
        filas: [['DEMO-3D-2', 'Modelo de ejemplo 2'], ['DEMO-3D-1', 'Modelo de ejemplo 1']],
        campos: [
            { label: 'Nombre *', valor: 'DEMO-3D-1' },
            { label: 'Descripción', valor: 'Modelo de ejemplo 1' },
            { label: 'Archivo', valor: 'Elegir archivo', ayuda: 'Formatos: obj, json, stl, dae, ply, ctm, fbx, gltf' },
        ],
        notaListado: 'Esta pantalla no tiene buscador ni botón para abrir el visualizador.',
        notaForm: 'Cuando el archivo termina de subir, debajo aparecen el modelo y el botón Captura.',
    },
};

const METODO = { label: 'Método de Ensayo', valor: 'RI', lista: true };
const POR_TIPO = {
    EQUIPO: [
        { label: 'Equipo *', valor: '100', lista: true },
        { label: 'Tipo Equipamiento', valor: 'Se completa solo' },
        { label: 'Usuario asociado', valor: 'Usuario de ejemplo', lista: true },
    ],
    FUENTE: [{ label: 'Fuente', valor: 'DEMO-SERIE', lista: true }],
    VEHICULO: [{ label: 'Vehículo', valor: '1', lista: true }],
    USUARIO: [{ label: 'Usuario *', valor: 'Usuario de ejemplo', lista: true }, METODO],
    'PROCEDIMIENTO GENERAL': [METODO],
};

export default {
    name: 'ayuda-demo-maestros',
    props: {
        // Una de las claves de MAESTROS
        entidad: { type: String, required: true },
        // 'listado' o 'formulario'
        vista: { type: String, default: 'listado' },
    },
    data() {
        return {
            tipos: ['INSTITUCIONAL', 'OT', 'PROCEDIMIENTO GENERAL', 'USUARIO', 'EQUIPO', 'FUENTE', 'VEHICULO'],
            tipo: 'USUARIO',
            tildados: [],
            contacto: [
                { clave: 'nombre', label: 'Nombre', valor: 'Contacto de ejemplo 2' },
                { clave: 'cargo', label: 'Cargo', valor: 'Cargo de ejemplo' },
                { clave: 'tel', label: 'Teléfono', valor: '0000-000-0000' },
                { clave: 'email', label: 'Email', valor: '' },
            ],
            contactos: [['Contacto de ejemplo 1', 'Cargo de ejemplo', '0000-000-0000', 'contacto@ejemplo.com']],
        };
    },
    computed: {
        conf() { return MAESTROS[this.entidad]; },
        esDoc() { return this.entidad === 'documentaciones'; },
        campos() {
            if (!this.esDoc) return this.conf.campos;
            const titulo = { label: 'Título *', valor: 'Doc. de ejemplo' };
            if (this.tipo === 'EQUIPO') titulo.casilla = 'Certificado de verificación';
            return [
                ...(this.tipo === 'USUARIO' ? [{ label: 'Documento *', valor: 'Documento de ejemplo', lista: true }] : []),
                titulo,
                { label: 'Descripción', valor: '' },
                ...(POR_TIPO[this.tipo] || []),
                { label: 'Fecha caducidad *', valor: '31-12-2030' },
                { label: 'Archivo', valor: 'Elegir archivo', ayuda: 'Formatos soportados: jpg, bmp, pdf.' },
            ];
        },
    },
    methods: {
        tildarTodos(e) { this.tildados = e.target.checked ? this.conf.filas.map((f, i) => i) : []; },
        // Igual que la pantalla: nombre, cargo y teléfono son necesarios para pasar el contacto a la tabla.
        agregarContacto() {
            if (this.contacto.slice(0, 3).some(c => !c.valor)) return;
            this.contactos.push(this.contacto.map(c => c.valor));
            this.contacto.forEach(c => { c.valor = ''; });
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
.ayuda_maestros_cliente { max-width: 420px; margin: 0 auto 12px; }
.ayuda_maestros_barra { display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 10px; margin-bottom: 10px; }
.ayuda_maestros_barra .btn { pointer-events: none; }
.ayuda_maestros_tipo { width: 200px; max-width: 100%; }
.ayuda_maestros_filtros { margin-left: auto; }
.ayuda_maestros_buscar { width: 240px; max-width: 100%; }
.ayuda_maestros_vencida { display: block; text-align: right; font-size: 12px; color: #4c5661; }
.ayuda_maestros_lupa { background: #F9CA33; color: #1a1a1a; }
.ayuda_maestros_box { border: 1px solid #eef0f3; border-top: 3px solid #FFCC00; border-radius: 4px; box-shadow: none; margin-bottom: 0; }
.ayuda_maestros_form { max-width: 720px; }
.ayuda_maestros_box .form-control[disabled] { background: #fafbfc; color: #4c5661; }
.ayuda_maestros_box label, .ayuda_maestros_casilla { font-size: 12px; color: #4c5661; }
.ayuda_maestros_titulo { margin: 0; font-size: 14px; font-weight: 700; color: #1a1a1a; }
.ayuda_maestros_sub { margin: 4px 0 10px; font-weight: 700; color: #1a1a1a; }
.ayuda_maestros_tabla { overflow-x: auto; }
.ayuda_maestros_tabla .table { margin: 0; }
.ayuda_maestros_tabla .table > tbody > tr > td { font-size: 13px; vertical-align: middle; }
.ayuda_maestros_descargar { margin-bottom: 8px; }
.ayuda_maestros_acciones { white-space: nowrap; text-align: right; }
.ayuda_maestros_acciones .btn { pointer-events: none; }
.ayuda_maestros_mas { margin-bottom: 10px; }
.ayuda_maestros_menos { background: none; border: 0; padding: 0 4px; color: #1a1a1a; }
.ayuda_demo_caption { margin-top: 8px; font-size: 12px; color: #6b7280; font-style: italic; }
</style>
