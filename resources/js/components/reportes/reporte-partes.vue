<template>
    <div class="row">
        <div class="col-md-3">
            <div class="box box-custom-enod">
                <div class="box-body box-profile">
                    <div v-if="cliente && cliente.path" style="text-align:center">
                        <img :src="'/' + cliente.path" alt="..." width="120">
                    </div>
                    <h4 v-if="cliente" class="profile-username text-center">
                        {{ cliente.nombre_fantasia }}
                    </h4>

                    <p v-if="ot" class="text-muted text-center">
                        {{ ot.proyecto }}
                    </p>

                    <ul class="list-group list-group-unbordered">
                        <li class="list-group-item pointer">
                            <div v-show="!selCliente">
                                <span class="titulo-li">Cliente</span>
                                <a @click="selCliente = !selCliente" class="pull-right">
                                    <div v-if="cliente">{{ cliente.nombre_fantasia }}</div>
                                    <div v-else><span class="seleccionar">Seleccionar</span></div>
                                </a>
                            </div>
                            <v-select v-show="selCliente" v-model="cliente" label="nombre_fantasia"
                                :options="clientesOperador" @input="CambioCliente()"></v-select>

                        </li>
                        <li class="list-group-item pointer">
                            <div v-show="!selOt">
                                <span class="titulo-li">OT</span>
                                <a @click="selOt = !selOt" class="pull-right">
                                    <div v-if="ot">{{ ot.numero }}</div>
                                    <div v-else><span class="seleccionar">Seleccionar</span></div>
                                </a>
                            </div>
                            <v-select v-show="selOt" v-model="ot" label="numero" :options="ots"
                                @input="CambioOt()"></v-select>
                        </li>
                        <li class="list-group-item pointer">
                            <div v-show="!selObra">
                                <span class="titulo-li">Obra</span>
                                <a @click="seleccionarObra()" class="pull-right">
                                    <div v-if="obra || ot.obra">
                                        {{ obra.obra }}
                                    </div>
                                    <div v-else>
                                        <span class="seleccionar">Seleccionar</span>
                                    </div>
                                </a>
                            </div>
                            <v-select v-show="selObra" v-model="obra" label="obra" :options="obras"
                                @input="CambioObra()"></v-select>
                        </li>
                        <li class="list-group-item pointer">
                            <div v-show="!selGenerador">
                                <span class="titulo-li">Generador</span>
                                <a @click="selGenerador = !selGenerador" class="pull-right">
                                    <div v-if="generador">{{ generador.name }}</div>
                                    <div v-else><span class="seleccionar">Seleccionar</span></div>
                                </a>
                            </div>
                            <v-select v-show="selGenerador" v-model="generador" label="name" :options="users_empresa"
                                @input="selGenerador = !selGenerador"></v-select>

                        </li>
                        <li class="list-group-item pointer">
                            <span class="titulo-li">Solo sin certificado</span> <input class="checkbox-right"
                                type="checkbox" v-model="filtrado">
                        </li>
                        <li class="list-fecha list-group-item pointer">
                            <div class="row">
                                <div class="col-sm-12 col-md-12 col-lg-6">
                                    <date-picker v-model="fecha_desde" value-type="YYYY-MM-DD" format="DD-MM-YYYY"
                                        placeholder="Desde"></date-picker>
                                </div>
                                <div class="col-sm-12 col-md-12 col-lg-6">
                                    <date-picker v-model="fecha_hasta" value-type="YYYY-MM-DD" format="DD-MM-YYYY"
                                        placeholder="Hasta"></date-picker>
                                </div>
                            </div>
                        </li>
                    </ul>

                    <a @click="Buscar(1, true)">
                        <button class="btn btn-enod  btn-block"><span class="fa fa-search"></span>
                            Buscar
                        </button>
                    </a>
                </div>
            </div>
        </div>
        <div class="col-md-9 reporte-partes-wrap">

            <tabs :options="{ useUrlFragment: false }">
                <tab name="Partes">
                    <div v-if="(tablaPartes.data && tablaPartes.data.length)">
                        <!-- Barra: seleccionar todos + exportar -->
                        <div class="partes-toolbar">
                            <label class="partes-chk-todos" title="Selecciona todos los resultados de la búsqueda, de todas las páginas">
                                <input type="checkbox" ref="chkTodos" :checked="todosSeleccionados"
                                    @change="toggleTodos($event.target.checked)">
                                Seleccionar todos ({{ tablaPartes.total }})
                            </label>
                            <span class="partes-contador">{{ seleccionados.length }} seleccionados</span>
                            <div class="partes-acciones">
                                <button class="btn btn-default btn-sm" @click="exportarPdf">
                                    <span class="fa fa-file-pdf-o"></span> Exportar PDF
                                </button>
                                <button class="btn btn-default btn-sm" @click="exportarExcel" :disabled="!seleccionados.length"
                                    :title="seleccionados.length ? '' : 'Seleccioná al menos un parte'">
                                    <span class="fa fa-file-excel-o"></span> Exportar Excel
                                </button>
                            </div>
                        </div>

                        <div class="box box-primary partes-box">
                            <div class="box-header with-border">
                                <h3 class="box-title">Detalle</h3>
                            </div>
                            <div class="box-body">
                                <div class="table-responsive">
                                    <table class="table table-striped table-condensed partes-tabla">
                                        <thead>
                                            <tr>
                                                <th class="col-chk"></th>
                                                <th class="col-fecha">Fecha</th>
                                                <th class="col-parte">Parte</th>
                                                <th class="col-cliente">Cliente</th>
                                                <th class="col-generador">Generador</th>
                                                <th class="col-obra">Obra</th>
                                                <th class="col-ot">Ot</th>
                                                <th class="col-cert">N°Certificado</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr v-for="(item, k) in tablaPartes.data" :key="k">
                                                <td class="col-chk">
                                                    <input type="checkbox" :checked="seleccionados.indexOf(item.numero) !== -1"
                                                        @change="toggleFila(item.numero, $event.target.checked)">
                                                </td>
                                                <td class="col-fecha">{{ item.fecha }}</td>
                                                <td class="col-parte">
                                                    <a :href="'/pdf/parte/' + item.numero + '/final'"
                                                        target="_blank" title="Ver parte">{{ item.numero_formateado }}</a>
                                                </td>
                                                <td class="col-cliente">{{ item.cliente }}</td>
                                                <td class="col-generador">{{ item.generador }}</td>
                                                <td class="col-obra">{{ item.obra }}</td>
                                                <td class="col-ot">{{ item.ot }}</td>
                                                <td class="col-cert">
                                                    <a :href="'/pdf/certificado/' + item.certificado + '/final'"
                                                        target="_blank" title="Ver certificado">{{ item.certificado_formateado }}</a>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                                <div class="partes-paginado">
                                    <pagination :data="tablaPartes" @pagination-change-page="Buscar" :limit="3">
                                        <span slot="prev-nav">&lt; Anterior</span>
                                        <span slot="next-nav">Siguiente &gt;</span>
                                    </pagination>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div v-else>
                        <h4>No hay datos para mostrar</h4>
                    </div>
                </tab>
            </tabs>
        </div>

        <loading :active.sync="isLoading" :loader="'bars'" :color="'red'">
        </loading>
    </div>
</template>

<script>
import moment from 'moment';
import { imgDataLogo } from './imagenes-reportes'
import Datepicker from 'vuejs-datepicker';
import { mapState } from 'vuex';
import { en, es } from 'vuejs-datepicker/dist/locale'
import Tabs from 'vue-tabs-component';
import Loading from 'vue-loading-overlay';
import ChartJsPluginDataLabels from 'chartjs-plugin-datalabels';
import DoughnutChart from '../chart.js/DoughnutChart.js'
import BarChart from '../chart.js/BarChart.js'
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import PieChart from '../chart.js/PieChart.js'
import html2canvas from 'html2canvas-render-offscreen';
import ExcelJS from 'exceljs';
export default {

    components: {

        Datepicker,
        Loading,
        DoughnutChart,
        BarChart,
        PieChart,
        ChartJsPluginDataLabels
    },

    props: {

        user: {
            type: Object,
            required: true,
        },

    },

    data() {
        return {

            en: en,
            es: es,
            cliente: '',
            generador: '',
            filtrado: false,
            ots: [],
            ot: '',
            obras: [],
            obra: '',
            fecha_desde: null,
            fecha_hasta: null,
            selCliente: false,
            selGenerador: false,
            selOt: false,
            selObra: false,
            selComponente: false,
            fecha_actual: moment(new Date()).format('DD-MM-YYYY'),
            users_empresa: [],
            /* Tabla PARTES */
            tablaPartes: {},

            /* Selección: claves (item.numero) de los partes elegidos, en todas las páginas */
            seleccionados: [],
            totalResultados: 0,
            totalClaves: 0, // cantidad de claves únicas cuando se seleccionó todo

            /* Tabla CERTIFICADOS */
            tablaCertificados: {},

        }

    },

    mounted() {

        this.$store.dispatch('loadClientesOperador', this.user.id);
        this.getUsersEmpresa();
    },

    computed: {

        ...mapState(['isLoading', 'clientesOperador', 'url']),
        filtrado_sn: function () {
            return (this.filtrado === true) ? 1 : 0
        },
        todosSeleccionados: function () {
            const total = this.totalClaves || this.totalResultados;
            return total > 0 && this.seleccionados.length >= total;
        },
    },

    watch: {
        // Estado indeterminate del encabezado cuando hay selección parcial
        seleccionados() {
            this.$nextTick(() => {
                if (this.$refs.chkTodos) {
                    this.$refs.chkTodos.indeterminate = this.seleccionados.length > 0 && !this.todosSeleccionados;
                }
            });
        },
    },

    methods: {

        urlPartes(paginado, page) {
            return 'reporte-partes' + '/cliente/' + (this.cliente ? this.cliente.id : 'null') + '/user/' + (this.generador ? this.generador.id : 'null') + '/ot/' + (this.ot ? this.ot.id : 'null') + '/obra/' + (this.obra ? this.obra.obra.replace('/', '--') : 'null') + '/fecha_desde/' + this.fecha_desde + '/fecha_hasta/' + this.fecha_hasta + '/filtrado/' + this.filtrado_sn + '/paginado_sn/' + paginado + '?' + (page ? 'page=' + page + '&' : '') + 'api_token=' + Laravel.user.api_token;
        },

        toggleFila(numero, marcado) {
            const idx = this.seleccionados.indexOf(numero);
            if (marcado && idx === -1) {
                this.seleccionados.push(numero);
            } else if (!marcado && idx !== -1) {
                this.seleccionados.splice(idx, 1);
            }
        },

        async toggleTodos(marcado) {
            if (!marcado) {
                this.seleccionados = [];
                return;
            }
            // Todos los resultados de la búsqueda, no solo la página visible
            this.$store.commit('loading', true);
            try {
                let res = await axios.get(this.urlPartes(0));
                this.seleccionados = res.data.map(i => i.numero).filter((n, i, a) => a.indexOf(n) === i);
                this.totalClaves = this.seleccionados.length;
            } catch (error) {
            } finally { this.$store.commit('loading', false); }
        },

        async exportarExcel() {
            if (!this.seleccionados.length) return;
            this.$store.commit('loading', true);
            try {
                let res = await axios.get(this.urlPartes(0));
                const filas = res.data.filter(i => this.seleccionados.indexOf(i.numero) !== -1);

                const amarillo = { style: 'medium', color: { argb: 'FFFFCC00' } };
                const fino = { style: 'thin', color: { argb: 'FF000000' } };
                const wb = new ExcelJS.Workbook();
                const ws = wb.addWorksheet('Partes');
                ws.columns = [
                    { width: 14 }, { width: 18 }, { width: 32 }, { width: 28 },
                    { width: 28 }, { width: 14 }, { width: 18 },
                ];

                // Encabezado: logo, título y fecha
                ws.getRow(1).height = 30;
                ws.mergeCells('C1:E1');
                ws.getCell('C1').value = 'Reporte Partes';
                ws.getCell('C1').font = { bold: true, size: 18 };
                ws.getCell('C1').alignment = { horizontal: 'center', vertical: 'middle' };
                ws.getCell('F1').value = 'FECHA:';
                ws.getCell('F1').font = { bold: true };
                ws.getCell('F1').alignment = { horizontal: 'right', vertical: 'middle' };
                ws.getCell('G1').value = this.fecha_actual;
                ws.getCell('G1').font = { italic: true };
                ws.getCell('G1').alignment = { vertical: 'middle' };
                const idLogo = wb.addImage({ base64: imgDataLogo.replace(/^data:image\/\w+;base64,/, ''), extension: 'jpeg' });
                ws.addImage(idLogo, { tl: { col: 0.1, row: 0.1 }, ext: { width: 130, height: 40 } });
                ws.getRow(1).height = 36;

                // Línea amarilla
                for (let c = 1; c <= 8; c++) ws.getCell(2, c).border = { top: amarillo };

                // Filtros (mismos valores que el PDF)
                const etiqueta = (celda, texto) => { ws.getCell(celda).value = texto; ws.getCell(celda).font = { bold: true }; };
                const valor = (celda, texto) => { ws.getCell(celda).value = texto; ws.getCell(celda).font = { italic: true }; };
                etiqueta('A3', 'Cliente:'); valor('B3', this.cliente ? this.cliente.nombre_fantasia : '');
                etiqueta('C3', 'OT Nº:'); valor('D3', this.ot ? this.ot.numero.toString() : '');
                etiqueta('E3', 'Desde:'); valor('F3', this.fecha_desde ? moment(this.fecha_desde).format('DD/MM/YYYY') : '');
                etiqueta('G3', 'Hasta:'); valor('H3', this.fecha_hasta ? moment(this.fecha_hasta).format('DD/MM/YYYY') : '');
                etiqueta('A4', 'Generador:'); valor('B4', this.generador ? this.generador.name : '');
                etiqueta('C4', 'Obra:'); valor('D4', this.obra ? this.obra.obra : '');
                etiqueta('E4', 'Solo sin certificado:'); valor('F4', this.filtrado_sn ? 'SI' : 'NO');
                ws.getColumn(8).width = 14;
                ws.getColumn(5).width = 28;
                for (let c = 1; c <= 8; c++) ws.getCell(5, c).border = { top: amarillo };

                // Tabla
                const cab = ws.getRow(6);
                ['Fecha', 'Parte', 'Cliente', 'Generador', 'Obra', 'Ot', 'N°Certificado'].forEach((t, i) => {
                    const cel = cab.getCell(i + 1);
                    cel.value = t;
                    cel.font = { bold: true };
                    cel.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE7E6E6' } };
                    cel.border = { top: fino, left: fino, bottom: fino, right: fino };
                    cel.alignment = { horizontal: 'center', vertical: 'middle' };
                });
                filas.forEach((f, n) => {
                    const fila = ws.getRow(7 + n);
                    [f.fecha, f.numero_formateado, f.cliente, f.generador, f.obra, f.ot, f.certificado_formateado].forEach((v, i) => {
                        const cel = fila.getCell(i + 1);
                        cel.value = v === null || v === undefined ? '' : v;
                        cel.border = { top: fino, left: fino, bottom: fino, right: fino };
                        cel.alignment = { horizontal: 'left', vertical: 'middle' };
                    });
                });

                const buffer = await wb.xlsx.writeBuffer();
                const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                const link = document.createElement('a');
                link.href = URL.createObjectURL(blob);
                link.download = 'reporte-partes-' + this.fecha_actual + '.xlsx';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                URL.revokeObjectURL(link.href);
            } catch (error) {
                console.error(error);
            } finally { this.$store.commit('loading', false); }
        },

        async exportarPdf() {
            console.log('entra')
            this.$store.commit('loading', true);
            let tablaPartesPdf = [];

            try {
                console.log('entra al try')
                let url8 = 'reporte-partes' + '/cliente/' + (this.cliente ? this.cliente.id : 'null') + '/user/' + (this.generador ? this.generador.id : 'null') + '/ot/' + (this.ot ? this.ot.id : 'null') + '/obra/' + (this.obra ? this.obra.obra.replace('/', '--') : 'null') + '/fecha_desde/' + this.fecha_desde + '/fecha_hasta/' + this.fecha_hasta + '/filtrado/' + this.filtrado_sn + '/paginado_sn/' + 0 + '?api_token=' + Laravel.user.api_token;;
                let res8 = await axios.get(url8);
                console.log(res8)
                tablaPartesPdf = res8.data;
                console.log(tablaPartesPdf)

            } catch (error) {

            } finally { this.$store.commit('loading', false); }

            const doc = new jsPDF("landscape", "mm", "a4");
            doc.setFont("serif");
            console.log(tablaPartesPdf)
            doc.setFontSize(20);
            doc.autoTable({
                startY: 45,
                body: tablaPartesPdf,
                columns: [
                    { header: 'Fecha', dataKey: 'fecha' },
                    { header: 'Parte', dataKey: 'numero_formateado' },
                    { header: 'Cliente', dataKey: 'cliente' },
                    { header: 'Generador', dataKey: 'generador' },
                    { header: 'Obra', dataKey: 'obra' },
                    { header: 'Ot', dataKey: 'ot' },
                    { header: 'N°Certificado', dataKey: 'certificado_formateado' },
                ],
                columnStyles: {
                    0: { cellWidth: 30, fontSize: 8, halign: 'left' },
                    1: { cellWidth: 40, fontSize: 8, halign: 'left' },
                    2: { cellWidth: 60, fontSize: 8, halign: 'left' },
                    3: { cellWidth: 40, fontSize: 8, halign: 'left' },
                    4: { cellWidth: 40, fontSize: 8, halign: 'left' },
                    5: { cellWidth: 30, fontSize: 8, halign: 'left' },
                    6: { cellWidth: 30, fontSize: 8, halign: 'left' },
                },
                margin: { top: 45 },
            })
            this.prepareHeaderPdf(doc);
            window.open(doc.output('bloburl'));
        },
        prepareHeaderPdf(doc) {
            var pageCount = doc.internal.getNumberOfPages();
            for (let i = 0; i < pageCount; i++) {
                doc.setPage(i);

                /* header logo */
                doc.setFontSize(16);
                doc.setFont("bold");
                doc.text("Reporte Partes", 125, 15)
                doc.setFontSize(8);
                doc.text("FECHA :", 245, 13)
                doc.text("PAGINA:", 245, 18);
                doc.setFont("normal");
                doc.text(this.fecha_actual, 267, 13)
                doc.text(doc.internal.getCurrentPageInfo().pageNumber + " de " + pageCount, 269, 18);
                doc.addImage(imgDataLogo, 'PNG', 13, 10, 39.12, 12);

                /* linea amarilla */

                doc.setLineWidth(0.8);
                doc.setDrawColor(255, 204, 0);
                doc.line(11, 25, 285, 25);

                /* header entre lineas */
                doc.setFontSize(10);
                doc.setFont("bold");

                doc.text("Cliente: ", 14, 30);
                doc.text("OT Nº:", 100, 30);
                doc.text("Desde:", 180, 30);
                doc.text("Hasta:", 245, 30);

                doc.text("Generador:", 14, 38);
                doc.text("Obra:", 100, 38);
                doc.text("Solo sin certificado:", 180, 38);

                /* Datos del header*/
                doc.setFont("normal");
                doc.setFont("italic");

                doc.text(this.ot ? this.ot.numero.toString() : '', 112, 30)
                doc.text((this.fecha_desde ? moment(this.fecha_desde).format("DD/MM/YYYY") : ' '), 192, 30)
                doc.text((this.fecha_hasta ? moment(this.fecha_hasta).format("DD/MM/YYYY") : ' '), 255, 30)
                doc.text(this.cliente ? this.cliente.nombre_fantasia : '', 32, 30)
                doc.text(this.generador ? this.generador.name : '', 32, 38)
                doc.text(this.obra ? this.obra.obra : '', 112, 38)
                doc.text(this.filtrado_sn ? 'SI' : 'NO', 210, 38)

                /* linea amarilla */

                doc.setLineWidth(0.8);
                doc.setDrawColor(255, 204, 0);
                doc.line(11, 42, 285, 42);
            }
        },
        async CambioCliente() {

            this.selCliente = !this.selCliente;
            this.ot = '';
            this.selOt = false;
            this.obra = '';
            this.selObra = false;
            this.componente = '';
            this.selComponente = false;
            this.fecha_desde = null;
            this.fecha_hasta = null;
            if (this.cliente) {

                this.$store.commit('loading', true);
                var urlRegistros = 'clientes/' + this.cliente.id + '/ots/' + '?api_token=' + Laravel.user.api_token;
                try {
                    let res = await axios.get(urlRegistros);
                    this.ots = res.data;
                } catch (error) {

                } finally { this.$store.commit('loading', false); }

            }
        },

        async CambioOt() {

            this.selOt = !this.selOt;
            this.obra = '';
            this.selObra = false;
            this.componente = '';
            this.selComponente = false;
            this.$store.commit('loading', true);
            var urlRegistros = 'ots/' + this.ot.id + '/obras/' + '?api_token=' + Laravel.user.api_token;
            try {
                let res = await axios.get(urlRegistros);
                this.obras = res.data;
            } catch (error) {

            } finally { this.$store.commit('loading', false); }

            if (this.ot.obra) {
                this.obra = { obra: this.ot.obra }
            }
        },

        async Buscar(page = 1, nueva = false) {
            this.$store.commit('loading', true);
            this.tablaPartes = {};
            if (nueva) {
                this.seleccionados = [];
                this.totalResultados = 0;
                this.totalClaves = 0;
            }

            try {
                let url4 = 'reporte-partes' + '/cliente/' + (this.cliente ? this.cliente.id : 'null') + '/user/' + (this.generador ? this.generador.id : 'null') + '/ot/' + (this.ot ? this.ot.id : 'null') + '/obra/' + (this.obra ? this.obra.obra.replace('/', '--') : 'null') + '/fecha_desde/' + this.fecha_desde + '/fecha_hasta/' + this.fecha_hasta + '/filtrado/' + this.filtrado_sn + '/paginado_sn/' + 1 + '?page=' + page + '&api_token=' + Laravel.user.api_token;
                let res4 = await axios.get(url4);
                this.tablaPartes = res4.data;
                this.totalResultados = res4.data.total || 0;

            } catch (error) {

            } finally { this.$store.commit('loading', false); }

        },

        getUsersEmpresa: function () {
            axios.defaults.baseURL = this.url;
            var urlRegistros = 'users/empresa' + '?api_token=' + Laravel.user.api_token;
            axios.get(urlRegistros).then(response => {
                this.users_empresa = response.data
            });
        },

        async seleccionarObra() {
            if (this.ot && !this.ot.obra) {
                this.selObra = !this.selObra;
            }
        },

        async CambioObra() {

            this.obra = this.obra == null ? '' : this.obra;
            this.selObra = !this.selObra;

        },


    }
}

</script>
<style scoped>
.checkbox-right {


    float: right;
    margin-right: 15px;
}

.partes-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 16px;
    margin-bottom: 10px;
}

.partes-chk-todos {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin: 0;
    font-weight: 600;
    cursor: pointer;
}

.partes-contador {
    color: #777;
}

.partes-acciones {
    margin-left: auto;
    display: flex;
    gap: 6px;
}

.partes-box {
    margin-bottom: 0;
}

/* Columnas: arrancan de un ancho mínimo fijo y crecen con la pantalla; debajo de eso, scroll horizontal */
.partes-tabla {
    min-width: 760px;
    margin-bottom: 0;
}

.partes-tabla th,
.partes-tabla td {
    vertical-align: middle;
}

.partes-tabla .col-chk { width: 36px; text-align: center; }
.partes-tabla .col-fecha { min-width: 90px; white-space: nowrap; }
.partes-tabla .col-parte { min-width: 90px; white-space: nowrap; text-align: center; }
.partes-tabla .col-cliente { min-width: 160px; }
.partes-tabla .col-generador { min-width: 140px; }
.partes-tabla .col-obra { min-width: 80px; text-align: center; }
.partes-tabla .col-ot { min-width: 60px; text-align: center; }
.partes-tabla .col-cert { min-width: 110px; white-space: nowrap; text-align: center; }

.partes-paginado {
    margin-top: 10px;
}

.partes-paginado .pagination {
    margin: 0;
}
</style>

<style>
/* Sin el margen superior grande que el componente tabs pone por defecto */
.reporte-partes-wrap .tabs-component-panels {
    padding: 1.2em 1.5em;
}
</style>
