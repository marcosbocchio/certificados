
<template>
    <div class="row">
        <div class="col-md-3">
            <div class="box box-custom-enod">
                <div class="box-body box-profile">
                    <div v-if="cliente && cliente.path" style="text-align:center">
                        <img :src="'/' + cliente.path" alt="..." width="120">
                    </div>
                    <h4 v-if="cliente" class="profile-username text-center">
                        {{cliente.nombre_fantasia}}
                    </h4>

                    <p v-if="ot" class="text-muted text-center">
                        {{ot.proyecto}}
                    </p>

                    <ul class="list-group list-group-unbordered">
                        <li class="list-group-item pointer">
                            <div v-show="!selCliente">
                                <span class="titulo-li">Cliente</span>
                                <a @click="selCliente = !selCliente" class="pull-right">
                                    <div v-if="cliente">{{cliente.nombre_fantasia}}</div>
                                    <div v-else><span class="seleccionar">Seleccionar</span></div>
                                </a>
                            </div>
                            <v-select v-show="selCliente" v-model="cliente" label="nombre_fantasia" :options="clientesOperador" @input="CambioCliente()" ></v-select>
                        </li>

                        <li class="list-group-item pointer">
                            <div v-show="!selOt">
                                <span class="titulo-li">OT</span>
                                <a @click="selOt = !selOt" class="pull-right">
                                    <div v-if="ot">{{ot.numero}}</div>
                                    <div v-else><span class="seleccionar">Seleccionar</span></div>
                                </a>
                            </div>
                            <v-select v-show="selOt" v-model="ot" label="numero" :options="ots" @input="CambioOt()" ></v-select>
                        </li>

                        <li class="list-group-item pointer">
                            <div v-show="!selObra">
                                <span class="titulo-li">Obra</span>
                                <a @click="seleccionarObra()" class="pull-right">
                                    <div v-if="obra || ot.obra">{{obra.obra}}</div>
                                    <div v-else><span class="seleccionar">Seleccionar</span></div>
                                </a>
                            </div>
                            <v-select v-show="selObra" v-model="obra" label="obra" :options="obras" @input="CambioObra()"></v-select>
                        </li>

                        <li class="list-group-item pointer">
                            <div v-show="!selGenerador">
                                <span class="titulo-li">Generador</span>
                                <a @click="selGenerador = !selGenerador" class="pull-right">
                                    <div v-if="generador_selected">{{generador_selected.name}}</div>
                                    <div v-else><span class="seleccionar">Seleccionar</span></div>
                                </a>
                            </div>
                            <v-select v-show="selGenerador" v-model="generador_selected" label="name" :options="users_empresa" @input="selGenerador = !selGenerador"></v-select>
                        </li>

                        <li class="list-fecha list-group-item pointer">
                            <div class="row">
                                <div class="col-sm-12 col-md-12 col-lg-6">
                                    <DatePicker v-model="fecha_desde" value-type="YYYY-MM-DD" format="DD-MM-YYYY" placeholder="Desde" ></DatePicker>
                                </div>
                                <div class="col-sm-12 col-md-12 col-lg-6">
                                    <DatePicker v-model="fecha_hasta" value-type="YYYY-MM-DD" format="DD-MM-YYYY" placeholder="Hasta" ></DatePicker>
                                </div>
                            </div>
                        </li>
                    </ul>

                    <a @click="Buscar()">
                        <button class="btn btn-enod btn-block"><span class="fa fa-search"></span> Buscar</button>
                    </a>
                </div>
            </div>
        </div>
        <div class="col-md-9 reporte-tabs">

            <tabs :options="{ useUrlFragment: false }">
                <tab name="Certificados">
                <div class="row">
                    <div class="col-lg-12">
                    <div v-if="(tablaCertificados.data && tablaCertificados.data.length)">
                            <div class="box box-primary">
                                <div class="box-header with-border">
                                    <h3 class="box-title">Detalle</h3>
                                </div>
                                <div class="box-body">
                                <div class="table-responsive">
                            <table class="table table-striped table-condensed">
                              <tbody>
                                  <tr>
                                      <th class="col-md-1">Fecha</th>
                                      <th  style="text-align:center" class="col-md-1">Certicado</th>
                                      <th style="text-align:center" class="col-md-2">Cliente</th>
                                      <th style="text-align:center" class="col-md-1">Obra</th>
                                      <th style="text-align:center" class="col-md-1">Ot</th>
                                      <th style="text-align:center" class="col-md-1">Fst</th>
                                      <th style="text-align:center" class="col-md-2">Facturado</th>
                                  </tr>
                                  <tr v-for="(item,k) in tablaCertificados.data" :key="k">
                                      <td> {{ item.fecha}}</td>
                                      <td style="text-align:center">
                                        <a :href="'/pdf/certificado/' + item.numero + '/final/normal' " target="_blank" title="Informe"><span>{{ item.numero_formateado }}</span></a>
                                      </td>
                                      <td style="text-align:center"> {{ item.cliente}}</td>
                                      <td style="text-align:center"> {{ item.obra}}</td>
                                      <td style="text-align:center"> {{ item.ot}}</td>
                                      <td style="text-align:center"> {{ item.fst}}</td>
                                      <td style="text-align:center">
                                        <div v-if="item.firmado && puedeEditar" class="facturado-select" :title="item.facturas">
                                            <v-select :key="'fac-' + k + '-' + (item.vsKey || 0)"
                                                :value="valorFacturado(item)"
                                                label="nombre"
                                                :options="opcionesFacturado"
                                                :clearable="false"
                                                :searchable="false"
                                                @input="CambioFacturado(item, $event)"></v-select>
                                        </div>
                                        <span v-else>{{ item.facturado }}</span>
                                        <div v-if="item.facturas" class="facturas-numeros text-muted" :title="item.facturas"><small>{{ item.facturas }}</small></div>
                                      </td>
                                  </tr>
                              </tbody>
                            </table>
                          </div>
                                </div>
                            </div>
                        </div>

                    <div v-else>
                        <h4>No hay datos para mostrar</h4>
                    </div>
                    </div>
                </div>
                </tab>
            </tabs>
            <pagination :data="tablaCertificados" @pagination-change-page="Buscar" :limit="3"><span slot="prev-nav">&lt; Previous</span>
            <span slot="next-nav">Next &gt;</span> </pagination>
        </div>

        <confirmar-modal></confirmar-modal>

        <div class="modal fade" id="modal-factura" tabindex="-1" role="dialog" data-backdrop="static">
            <div class="modal-dialog" role="document">
                <div class="modal-content">
                    <div class="modal-header">
                        <button type="button" class="close" data-dismiss="modal">&times;</button>
                        <h4 class="modal-title">
                            Factura del certificado {{ certificadoFactura ? certificadoFactura.numero_formateado : '' }}
                        </h4>
                    </div>
                    <div class="modal-body">
                        <div class="form-group">
                            <label>Estado</label>
                            <div>{{ estadoFactura ? estadoFactura.nombre : '' }}</div>
                        </div>
                        <div class="form-group">
                            <label for="numero_factura">Número de factura</label>
                            <input type="text" id="numero_factura" class="form-control" maxlength="14"
                                v-model="numeroFactura" @keyup.enter="guardarFactura()" placeholder="00001-00012345">
                        </div>

                        <div v-if="facturasCertificado.length">
                            <label>Facturas cargadas</label>
                            <table class="table table-striped table-condensed">
                                <thead>
                                    <tr>
                                        <th>Número</th>
                                        <th>Estado</th>
                                        <th>Fecha</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="f in facturasCertificado" :key="f.id">
                                        <td>{{ f.numero_factura }}</td>
                                        <td>{{ f.estado }}</td>
                                        <td>{{ f.fecha }}</td>
                                        <td>
                                            <button class="btn btn-sm btn-default" title="Borrar factura" @click="borrarFactura(f)"><i class="fa fa-trash"></i></button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-default pull-left" data-dismiss="modal">Cancelar</button>
                        <button type="button" class="btn btn-enod" :disabled="!numeroFactura.trim()" @click="guardarFactura()">Guardar</button>
                    </div>
                </div>
            </div>
        </div>

         <loading
            :active.sync="isLoading"
            :loader="'bars'"
            :color="'red'">
         </loading>
    </div>
</template>

<script>
import moment from 'moment';
import DatePicker from 'vue2-datepicker';
import {mapState} from 'vuex';
import {en, es} from 'vuejs-datepicker/dist/locale'
import Tabs from 'vue-tabs-component';
import Loading from 'vue-loading-overlay';
import ChartJsPluginDataLabels from 'chartjs-plugin-datalabels';
import DoughnutChart from '../chart.js/DoughnutChart.js'
import BarChart from '../chart.js/BarChart.js'
import PieChart from '../chart.js/PieChart.js'
import html2canvas from 'html2canvas-render-offscreen';
import { eventModal } from '../event-bus';
export default {

    components: {

      DatePicker,
      Loading,
      DoughnutChart,
      BarChart,
      PieChart,
      ChartJsPluginDataLabels
    },

    props: {

      user : {
        type : Object,
        required : true,
      },

    },

    data() { return {

        en: en,
        es: es,
        cliente:'',
        filtrado: false,
        ots:[],
        ot:'',
        obras:[],
        obra:'',
        fecha_desde:null,
        fecha_hasta:null,
        selCliente:false,
        selOt:false,
        selObra:false,
        selComponente:false,
        selGenerador: false,
        users_empresa: [],
        generador_selected:'',
        fecha_actual: moment(new Date()).format('DD-MM-YYYY'),

        /* Tabla PARTES */
        tablaPartes:{},

        /* Tabla CERTIFICADOS */
        tablaCertificados:{},

        /* Facturacion */
        estadosFactura: [],
        certificadoFactura: null,
        estadoFactura: null,
        numeroFactura: '',
        facturasCertificado: [],
        confirmadoQuitar: false,

     }

    },

    mounted() {

        this.$store.dispatch('loadClientesOperador',this.user.id);
        this.getUsersEmpresa();
        this.getEstadosFactura();

        eventModal.$on('confirmar_accion', (accion) => {
            if (accion === 'quitar_facturas') {
                this.confirmadoQuitar = true;
                this.quitarFacturas();
            }
        });

        $('#modal-factura').on('hidden.bs.modal', () => {
            this.cerrarModalFactura();
        });
    },

    computed :{

        ...mapState(['isLoading','clientesOperador','url']),
        partes_filter : function(){
        return (this.filtrado === true) ? this.tablaPartes.data.filter(e => !e.certificado) : this.tablaPartes.data;
        },
        puedeEditar : function(){
            return this.$can('T_certif_edita');
        },
        opcionesFacturado : function(){
            return [{ id: 0, nombre: 'No' }].concat(this.estadosFactura);
        },
        mostrar_tabla : function(){
            return (this.tablaCertificados.lenght) ? (this.tablaCertificados.data.lenght > 0 ? true : false) : false;
        },
    },

methods :{

    async CambioCliente (){

        this.selCliente = !this.selCliente;
        this.ot = '';
        this.selOt =false;
        this.obra = '';
        this.selObra =false;
        this.componente = '';
        this.selComponente = false;
        this.fecha_desde = null;
        this.fecha_hasta = null;
        if(this.cliente){

            this.$store.commit('loading', true);
            var urlRegistros = 'clientes/' + this.cliente.id + '/ots/' +'?api_token=' + Laravel.user.api_token;
            try {
                let res = await axios.get(urlRegistros);
                this.ots = res.data;
            }catch(error){

            }finally {this.$store.commit('loading', false);}

        }
    },

    async CambioOt (){

        this.selOt = !this.selOt;
        this.obra = '';
        this.selObra = false;
        this.componente = '';
        this.selComponente = false;
        this.$store.commit('loading', true);
        var urlRegistros = 'ots/' + this.ot.id + '/obras/' +'?api_token=' + Laravel.user.api_token;
        try {
            let res = await axios.get(urlRegistros);
            this.obras = res.data;
        }catch(error){

        }finally  {this.$store.commit('loading', false);}

        if(this.ot.obra){
            this.obra = { obra : this.ot.obra}
        }
    },

    async Buscar(page = 1) {
    this.$store.commit('loading', true);
    this.tablaCertificados = {};

    try {
        let url3 = 'reporte-certificados' + 
                   '/cliente/' + (this.cliente ? this.cliente.id : 'null')  + 
                   '/ot/' + (this.ot ? this.ot.id : 'null' )  + 
                   '/obra/' + (this.obra ? this.obra.obra.replace('/','--') : 'null' ) + 
                   '/fecha_desde/' + this.fecha_desde + 
                   '/fecha_hasta/' + this.fecha_hasta + 
                   '/user/' + (this.generador_selected ? this.generador_selected.id : 'null' ) +
                   '?page=' + page + '&api_token=' + Laravel.user.api_token;
        let res3 = await axios.get(url3);
        this.tablaCertificados = res3.data;
    } catch (error) {
        console.error(error);
    } finally {
        this.$store.commit('loading', false);
    }
},

   async seleccionarObra() {
        if(this.ot && !this.ot.obra){
            this.selObra = !this.selObra;
        }
    },

    async CambioObra (){

        this.obra = this.obra == null ? '' : this.obra;
        this.selObra = !this.selObra;

    },
    async getEstadosFactura() {
        try {
            let res = await axios.get('reporte-certificados/estados-factura?api_token=' + Laravel.user.api_token);
            this.estadosFactura = res.data;
        } catch (error) {
            console.error(error);
        }
    },

    valorFacturado(item) {
        return this.opcionesFacturado.find(o => o.id === (item.factura_estado_id || 0)) || this.opcionesFacturado[0];
    },

    /* Refresca la vista del select de la fila (vuelve al valor guardado) */
    refrescarSelect(item) {
        this.$set(item, 'vsKey', (item.vsKey || 0) + 1);
    },

    aplicarResumen(item, resumen) {
        item.facturado = resumen.facturado;
        item.factura_estado_id = resumen.factura_estado_id;
        item.facturas = resumen.facturas;
        this.facturasCertificado = resumen.lista;
        this.refrescarSelect(item);
    },

    CambioFacturado(item, opcion) {
        if (!opcion || opcion.id === (item.factura_estado_id || 0)) {
            this.refrescarSelect(item);
            return;
        }
        this.certificadoFactura = item;
        this.confirmadoQuitar = false;
        if (opcion.id === 0) {
            eventModal.$emit('abrir_confirmar_accion', 'Está seguro de quitar todas las facturas del certificado N° ' + item.numero_formateado + ' ?', 'quitar_facturas');
            $('#confirm').one('hidden.bs.modal', () => {
                if (!this.confirmadoQuitar) {
                    this.refrescarSelect(item);
                }
            });
            return;
        }
        this.estadoFactura = opcion;
        this.numeroFactura = '';
        this.facturasCertificado = [];
        this.getFacturas(item);
        $('#modal-factura').modal('show');
    },

    async getFacturas(item) {
        try {
            let res = await axios.get('reporte-certificados/' + item.numero + '/facturas?api_token=' + Laravel.user.api_token);
            this.facturasCertificado = res.data.lista;
        } catch (error) {
            console.error(error);
        }
    },

    cerrarModalFactura() {
        if (this.certificadoFactura) {
            this.refrescarSelect(this.certificadoFactura);
        }
        this.numeroFactura = '';
    },

    async guardarFactura() {
        if (!this.numeroFactura.trim() || !this.certificadoFactura) {
            return;
        }
        let item = this.certificadoFactura;
        try {
            let res = await axios.post('reporte-certificados/' + item.numero + '/facturas?api_token=' + Laravel.user.api_token, {
                factura_estado_id: this.estadoFactura.id,
                numero_factura: this.numeroFactura.trim(),
            });
            this.aplicarResumen(item, res.data);
            this.$showMessages('success', ['Factura guardada']);
            $('#modal-factura').modal('hide');
        } catch (error) {
            this.mostrarErrorFactura(error);
        }
    },

    async borrarFactura(factura) {
        let item = this.certificadoFactura;
        try {
            let res = await axios.delete('reporte-certificados/facturas/' + factura.id + '?api_token=' + Laravel.user.api_token);
            this.aplicarResumen(item, res.data);
        } catch (error) {
            this.mostrarErrorFactura(error);
        }
    },

    async quitarFacturas() {
        let item = this.certificadoFactura;
        try {
            let res = await axios.delete('reporte-certificados/' + item.numero + '/facturas?api_token=' + Laravel.user.api_token);
            this.aplicarResumen(item, res.data);
        } catch (error) {
            this.refrescarSelect(item);
            this.mostrarErrorFactura(error);
        }
    },

    mostrarErrorFactura(error) {
        let r = error.response;
        let msg = 'No se pudo guardar la facturación';
        if (r && r.data) {
            if (r.data.errors) {
                msg = Object.keys(r.data.errors).map(k => r.data.errors[k][0]).join(' ');
            } else if (r.data.message) {
                msg = r.data.message;
            }
        }
        this.$showMessages('error', [msg]);
    },

    getUsersEmpresa : function(){
        axios.defaults.baseURL = this.url ;
        var urlRegistros = 'users/empresa' + '?api_token=' + Laravel.user.api_token;
        axios.get(urlRegistros).then(response =>{
        this.users_empresa = response.data
        });
    },


}}

</script>
<style scoped>

 .facturado-select {
    min-width: 120px;
    text-align: left;
  }

 .checkbox-right {


    float: right ;
    margin-right: 15px;
  }
</style>
