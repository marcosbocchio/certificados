<template>
    <div class="ayuda_demo_block">
        <div class="ayuda_demo_label">Ejemplo: pantalla Perfil</div>
        <div class="box box-custom-enod ayuda_real_box">
            <div class="box-body">
                <div class="form-horizontal">
                    <div v-for="c in campos" :key="c.label" class="form-group">
                        <label class="col-sm-3 control-label">{{ c.label }}</label>
                        <div class="col-sm-9">
                            <input type="text" class="form-control" :value="c.valor" disabled />
                        </div>
                    </div>
                    <div class="ayuda_perfil_claves" :class="{ 'is-destacado': destacar_clave }">
                        <div v-for="c in claves" :key="c.label" class="form-group">
                            <label class="col-sm-3 control-label">{{ c.label }}</label>
                            <div class="col-sm-9">
                                <input type="password" class="form-control" :value="c.valor" disabled />
                            </div>
                        </div>
                    </div>
                    <div class="form-group">
                        <div class="col-sm-offset-3 col-sm-9">
                            <button type="button" class="btn btn-primary" disabled>Guardar</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="ayuda_demo_caption">
            Datos de ejemplo.
            <template v-if="destacar_clave">Los tres campos marcados son los que se usan para cambiar la contraseña.</template>
            <template v-else>Un usuario de cliente ve el campo Cliente en lugar de Film.</template>
        </div>
    </div>
</template>

<script>
export default {
    name: 'ayuda-demo-cambio-clave',
    props: {
        // Marca los tres campos de contraseña (ayuda "Cambiar contraseña").
        destacar_clave: { type: Boolean, default: false },
    },
    data() {
        return {
            campos: [
                { label: 'Nombre *', valor: 'Usuario de ejemplo' },
                { label: 'Email *',  valor: 'usuario@ejemplo.com' },
                { label: 'DNI *',    valor: '00000000' },
                { label: 'Film',     valor: '000' },
            ],
        };
    },
    computed: {
        claves() {
            const nueva = this.destacar_clave ? 'ejemplo-nueva' : '';
            return [
                { label: 'Contraseña *',       valor: 'ejemplo1' },
                { label: 'Nueva Contraseña',   valor: nueva },
                { label: 'Repetir contraseña', valor: nueva },
            ];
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
.ayuda_real_box {
    border: 1px solid #eef0f3;
    border-top: 3px solid #FFCC00;
    border-radius: 4px;
    box-shadow: none;
}
.ayuda_real_box .box-body { padding: 14px; }
.ayuda_real_box label { font-size: 12px; color: #4c5661; margin-bottom: 4px; }


.ayuda_demo_caption {
    margin-top: 8px;
    font-size: 12px;
    color: #6b7280;
    font-style: italic;
}
.ayuda_perfil_claves { border: 1px solid transparent; border-radius: 4px; padding-top: 10px; margin-bottom: 12px; }
.ayuda_perfil_claves.is-destacado { background: #fffdf5; border-color: #f0df9a; }
</style>
