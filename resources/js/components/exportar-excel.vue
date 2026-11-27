<template>
    <div style="display:inline-block" @click="generar">
        <slot>Exportar Excel</slot>
    </div>
</template>

<script>
/*
 * Reemplazo de vue-json-excel con la misma API (data, fields, fetch, title, worksheet, name).
 * vue-json-excel genera HTML con extension .xls: Excel en Windows avisa que el formato no coincide
 * y en Mac se ve el codigo. Este componente genera un .xlsx real con SheetJS.
 */
import * as XLSX from 'xlsx';

export default {
    name: 'exportar-excel',

    props: {
        data: { type: Array, default: null },
        fields: { type: Object, default: null },
        exportFields: { type: Object, default: null },
        fetch: { type: Function },
        title: { default: null },
        footer: { default: null },
        worksheet: { type: String, default: 'Hoja1' },
        name: { type: String, default: 'datos.xlsx' },
        defaultValue: { type: String, default: '' },
        // Se aceptan por compatibilidad con vue-json-excel y no se usan
        meta: { default: () => [] },
        type: { type: String, default: 'xlsx' },
    },

    methods: {
        async generar() {
            let data = this.data;
            if (typeof this.fetch === 'function') {
                data = await this.fetch();
            }
            if (!data || !data.length) {
                return;
            }

            const campos = this.fields || this.exportFields || this.camposPorDefecto(data[0]);
            const encabezados = Object.keys(campos);

            const filas = [];
            this.lineas(this.title).forEach(t => filas.push([t]));
            if (filas.length) filas.push([]);
            const filaEncabezado = filas.length;
            filas.push(encabezados);
            data.forEach(item => {
                filas.push(encabezados.map(h => this.valor(item, campos[h])));
            });
            const pie = this.lineas(this.footer);
            if (pie.length) {
                filas.push([]);
                pie.forEach(t => filas.push([t]));
            }

            const hoja = XLSX.utils.aoa_to_sheet(filas);
            hoja['!cols'] = encabezados.map((h, i) => {
                let ancho = h.length;
                for (let f = filaEncabezado + 1; f < filaEncabezado + 1 + data.length; f++) {
                    const v = filas[f][i];
                    if (v !== null && v !== undefined) ancho = Math.max(ancho, String(v).length);
                }
                return { wch: Math.min(ancho + 2, 60) };
            });

            const libro = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(libro, hoja, this.nombreHoja());
            XLSX.writeFile(libro, this.nombreArchivo());
        },

        camposPorDefecto(item) {
            const campos = {};
            Object.keys(item || {}).forEach(k => { campos[k] = k; });
            return campos;
        },

        valor(item, campo) {
            let valor;
            if (campo && typeof campo === 'object') {
                const base = campo.field ? this.porRuta(item, campo.field) : item;
                valor = typeof campo.callback === 'function' ? campo.callback(base) : base;
            } else {
                valor = this.porRuta(item, campo);
            }
            if (valor === null || valor === undefined) return this.defaultValue;
            return valor;
        },

        porRuta(item, ruta) {
            return String(ruta).split('.').reduce((obj, k) => (obj === null || obj === undefined ? undefined : obj[k]), item);
        },

        lineas(texto) {
            if (texto === null || texto === undefined || texto === '') return [];
            const lista = Array.isArray(texto) ? texto : [texto];
            return lista.map(t => String(t).replace(/&nbsp;/g, ' ').replace(/<[^>]*>/g, '').replace(/ {2,}/g, '   ').trim());
        },

        nombreHoja() {
            return (this.worksheet || 'Hoja1').replace(/[\\\/\?\*\[\]:]/g, '-').substring(0, 31);
        },

        nombreArchivo() {
            return (this.name || 'datos').replace(/\.(xls|xlsx|csv)$/i, '') + '.xlsx';
        },
    },
};
</script>
