<template>
 <div class="row">
      <back-dashboard></back-dashboard>
       <div class="col-lg-12">
          <cuadro-largo-enod
              :titulo = "'PARTES'"
              :class_color_titulo = "'color_3'"
              :class_color_sub_titulo = "'color_2'"
              :cantidad_1 ="CantPartes"
              :src_icono ="'/img/tablero/icono-enod-partes.svg'"
              :class_color_cuadro = "'bg-custom-7'"
              :class_color_cuadro_largo = "'bg-custom-5'"
              :habilitado_sn =" $can('T_partes_acceder') ?  true : false"
              :class_footer_img ="'footer-equipos-partes'"
          >
          </cuadro-largo-enod>
       </div>
       <div v-show="parte_esp == 1">


       <div class="clearfix"></div>

        <div class="col-md-12">
           <div v-show="$can('T_partes_edita')">
                <a :href="'/area/enod/ot/' + ot_id_data + '/parte-manual' " class="btn btn-enod pull-left"><span class="fa fa-plus-circle"></span> Nuevo</a>
           </div>
           <button type="button" class="btn btn-enod pull-right" v-if="tieneManuales" v-show="$can('T_partes_acceder')"
                :disabled="!puedeExportarManuales" @click="exportarExcelManuales"
                :title="puedeExportarManuales ? 'Exportar a Excel los partes manuales seleccionados' : 'Seleccioná al menos ' + minimoExportar + ' parte manual para exportar'">
                <app-icon img="file-excel-o" color="black" style="display:inline-block;"></app-icon> Exportar Excel
           </button>
        </div>
        <div class="col-md-12">
            <div class="box box-custom-enod top-buffer" :class="{'collapsed-box': !tieneManuales}">
                <div class="box-header with-border">
                    <input type="checkbox" v-if="tieneManuales" ref="chkTodosManuales" class="pull-left" style="margin: 5px 10px 0 0;"
                        :checked="todosManualesSeleccionados" @change="toggleTodosManuales($event.target.checked)"
                        title="Seleccionar todos los partes manuales de la OT">
                    <h3 class="box-title">Parte manual</h3>
                    <div class="box-tools pull-right" v-if="tieneManuales">
                        <button type="button" class="btn btn-box-tool" data-widget="collapse">
                            <i class="fa fa-minus"></i>
                        </button>
                    </div>
                </div>
                <div class="box-body" v-if="tieneManuales">
                    <div class="table-responsive">
                        <table class="table table-hover table-striped table-condensed">
                            <thead>
                                <tr>
                                    <th width="10px">&nbsp;</th>
                                    <th class="col-sm-4">Numero</th>
                                    <th class="col-lg-4">Usuario alta</th>
                                    <th class="col-sm-4">Fecha</th>
                                    <th class="col-sm-2">&nbsp;</th> <!-- Columna para botón de editar -->
                                </tr>
                            </thead>
                            <tbody>
                                <!-- Aquí iterarás sobre los datos para mostrar las filas -->
                                <tr v-for="(parte, index) in partes.data" :key="index">
                                    <td>
                                        <input type="checkbox" :checked="seleccionadosManuales.indexOf(Number(parte.id)) !== -1"
                                            @change="toggleFilaManual(Number(parte.id), $event.target.checked)">
                                    </td>
                                    <td>{{ parte.numero_formateado }}</td>
                                    <td>{{ parte.nombre_usuario }}</td>
                                    <td>{{ parte.fecha_formateada }}</td>
                                    <td width="10px">
                                        <!-- Botón de editar -->
                                        <button @click="editParteManual(parte.id)" class="btn btn-warning btn-sm">
                                            <span class="fa fa-edit"></span>
                                        </button>
                                    </td>
                                    <td width="10px">
                                        <button @click="informesEscaneadosManual(parte.id)" class="btn btn-default btn-sm" title="Informes escaneados"><span class="fa fa-cloud-upload"></span></button>
                                    </td>
                                    <td width="10px">
                                        <!-- Botón de PDF -->
                                        <button @click="generatePDFManual(parte.id)" class="btn btn-default btn-sm">
                                            <span class="fa fa-file-pdf-o"></span>
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <pagination
                        :data="partes"
                        @pagination-change-page="fetchPartesPaginadas"
                        :limit="3">
                        <span slot="prev-nav">&lt; Previous</span>
                        <span slot="next-nav">Next &gt;</span>
                    </pagination>
                </div>
            </div>
        </div>
    </div>
        <div class="col-md-12">
            <div class="row">
                <div class="col-md-3">
                    <div v-show="$can('T_partes_edita')">
                        <a :href="'/area/enod/ot/' + ot_id_data + '/parte'" class="btn btn-enod pull-left">
                            <span class="fa fa-plus-circle"></span> Nuevo
                        </a>
                    </div>
                </div>
                <div class="col-md-6">
                    </div>
                <div class="col-md-3">
                    <div class="input-group">
                        <span class="input-group-btn" style="padding-right: 8px;" v-show="$can('T_partes_acceder')">
                            <button type="button" class="btn btn-enod" :disabled="!puedeExportar" @click="exportarExcel"
                                :title="puedeExportar ? 'Exportar a Excel los partes seleccionados' : 'Seleccioná al menos ' + minimoExportar + ' parte para exportar'">
                                <app-icon img="file-excel-o" color="black" style="display:inline-block;"></app-icon> Exportar Excel
                            </button>
                        </span>
                        <input type="text" v-model="search" class="form-control" @keyup.enter="getResults(1)" placeholder="Buscar...">
                        <span class="input-group-addon btn" @click="getResults(1)" style="background-color: rgb(255, 204, 0); cursor: pointer; border: none;">
                            <i class="fa fa-search"></i>
                        </span>
                    </div>
                </div>
            </div>
        </div>
        <div class="clearfix"></div>
        <div class="col-md-12">
            <div class="box box-custom-enod top-buffer">
                <div class="box-header with-border">
                    <input type="checkbox" ref="chkTodos" class="pull-left" style="margin: 5px 10px 0 0;"
                        :checked="todosSeleccionados" @change="toggleTodos($event.target.checked)"
                        title="Seleccionar todos los partes de la OT">
                    <h3 class="box-title">Partes asignados a la orden de trabajo</h3>

                    <div class="box-tools pull-right">
                        <button type="button" class="btn btn-box-tool" data-widget="collapse"><i class="fa fa-minus"></i>
                        </button>
                    </div>
                </div>
                <div class="box-body">
                    <div class="table-responsive">
                        <table class="table table-hover table-striped table-condensed">
                            <thead>
                                <tr>
                                    <th width="10px">&nbsp;</th>
                                    <th class="col-sm-4">N°</th>
                                    <th class="col-sm-3">Tipo Servicio</th>
                                    <th class="col-lg-3">Usuario alta</th>
                                    <th class="col-sm-2">Fecha</th>
                                    <th>&nbsp;</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(ot_parte,k) in ot_partes.data" :key="k">
                                    <td>
                                        <input type="checkbox" :checked="seleccionados.indexOf(Number(ot_parte.id)) !== -1"
                                            @change="toggleFila(Number(ot_parte.id), $event.target.checked)">
                                    </td>
                                    <td> {{ot_parte.numero_formateado}}</td>
                                    <td> {{ot_parte.tipo_servicio}} </td>
                                    <td>{{ ot_parte.name }}</td>
                                    <td> {{ot_parte.fecha}}</td>
                                    <td width="10px">
                                        <button @click.prevent="editParte(ot_parte.id)" class="btn btn-warning btn-sm" title="Editar" :disabled="!$can('T_partes_edita')"><span class="fa fa-edit"></span></button>
                                    </td>

                                    <td width="10px" v-show="$can('T_partes_edita')">
                                        <a :href="'/pdf/parte/' + ot_parte.id + '/original' " target="_blank"  class="btn btn-default btn-sm" title="Informe original"><span class="fa fa-file-pdf-o"></span></a>
                                    </td>

                                    <td width="10px">
                                        <a :href="'/pdf/parte/' + ot_parte.id + '/final' " target="_blank"  class="btn btn-default btn-sm" title="Informe"><span class="fa fa-file-pdf-o"></span></a>
                                    </td>
                                    <td width="10px">
                                        <button @click="informesEscaneados(ot_parte.id)" :disabled="!$can('T_partes_edita')" class="btn btn-default btn-sm" title="Informes escaneados"><span class="fa fa-cloud-upload"></span></button>
                                    </td>
                                    <td v-if="!ot_parte.firma" width="10px">
                                        <button @click="confirmarfirma(k)" class="btn btn-default btn-sm" title="Firmar" :disabled="!$can('T_partes_edita')"><span class="glyphicon glyphicon-pencil"></span></button>
                                   </td>
                                   <td v-else><a class="btn btn-default btn-sm" title="Firmado"><img width="16px" :src="'/img/firma.png'"></a></td>

                               </tr>
                            </tbody>
                        </table>
                    </div>
                    <pagination
                        :data="ot_partes" @pagination-change-page="getResults" :limit="3" >
                        <span slot="prev-nav">&lt; Previous</span>
                        <span slot="next-nav">Next &gt;</span>
                    </pagination>
                </div>
                <div v-if="loading_table" class="overlay">
                      <loading-spin></loading-spin>
                </div>
            </div>
        </div>
        <div class="clearfix"></div>
    <confirmar-modal></confirmar-modal>
 </div>
</template>
<script>
import { eventModal } from '../../event-bus';
import {mapState} from 'vuex'
import moment from 'moment';
import { exportarExcelPartes } from '../../reportes/excel-partes';
export default {
    props :{

     ot_id_data : '',
     ot_data:{},
     parte_esp:'',

  },

  data () { return {

      ot_partes :{},
      index_parte:0,
      loading_table : false,
      partes: [],
        search: '',
      /* Selección para exportar: ids de partes elegidos (persiste al paginar/buscar) */
      seleccionados: [],
      totalClaves: 0, // cantidad de partes de la OT cuando se seleccionó todo
      busquedaAplicada: '', // texto de la última búsqueda ejecutada (la usa "seleccionar todos")
      /* Selección de partes manuales (independiente de la de partes normales) */
      seleccionadosManuales: [],
      totalManuales: 0, // cantidad de partes manuales de la OT cuando se seleccionó todo
      minimoExportar: 1, // el botón Exportar Excel se habilita con esta cantidad o más
    }
  },
  created : function() {
    this.getResults();
    this.fetchPartesPaginadas();
    this.$store.dispatch('loadContarPartes',this.ot_id_data);

    eventModal.$on('confirmar_accion',function(accion) {

        switch (accion) {
            case 'firmar':
                this.firmar();
                break;
            default:
                break;
        }

    }.bind(this));

  },

  computed :{

       ...mapState(['url','CantPartes']),
       puedeExportar() {
           return this.seleccionados.length >= this.minimoExportar;
       },
       tieneManuales() {
           return !!(this.partes && this.partes.data && this.partes.data.length > 0);
       },
       puedeExportarManuales() {
           return this.seleccionadosManuales.length >= this.minimoExportar;
       },
       todosManualesSeleccionados() {
           const total = this.totalManuales || this.partes.total || 0;
           return total > 0 && this.seleccionadosManuales.length >= total;
       },
       todosSeleccionados() {
           const total = this.totalClaves || this.ot_partes.total || 0;
           return total > 0 && this.seleccionados.length >= total;
       },
     },
  watch: {
      // Estado indeterminate del check general cuando hay selección parcial
      seleccionados() {
          this.$nextTick(() => {
              if (this.$refs.chkTodos) {
                  this.$refs.chkTodos.indeterminate = this.seleccionados.length > 0 && !this.todosSeleccionados;
              }
          });
      },
      seleccionadosManuales() {
          this.$nextTick(() => {
              if (this.$refs.chkTodosManuales) {
                  this.$refs.chkTodosManuales.indeterminate = this.seleccionadosManuales.length > 0 && !this.todosManualesSeleccionados;
              }
          });
      },
      ot_id_data() {
          this.seleccionados = [];
          this.totalClaves = 0;
          this.seleccionadosManuales = [];
          this.totalManuales = 0;
      },
  },

    methods : {
        urlPartesOt() {
            return 'reporte-partes/cliente/' + this.ot_data.cliente_id + '/user/null/ot/' + this.ot_id_data + '/obra/null/fecha_desde/null/fecha_hasta/null/filtrado/0/paginado_sn/0?api_token=' + Laravel.user.api_token;
        },
        toggleFila(id, marcado) {
            const idx = this.seleccionados.indexOf(id);
            if (marcado && idx === -1) {
                this.seleccionados.push(id);
            } else if (!marcado && idx !== -1) {
                this.seleccionados.splice(idx, 1);
            }
        },
        async toggleTodos(marcado) {
            if (!marcado) {
                this.seleccionados = [];
                return;
            }
            // Todos los partes que coinciden con la búsqueda aplicada, no solo los de la página visible
            this.loading_table = true;
            try {
                axios.defaults.baseURL = this.url;
                const res = await axios.get('partes/ot/' + this.ot_id_data + '/paginate', { params: { sin_paginar: 1, search: this.busquedaAplicada } });
                this.seleccionados = res.data.map(i => Number(i.id)).filter((n, i, a) => a.indexOf(n) === i);
                this.totalClaves = this.seleccionados.length;
            } catch (error) {
                toastr.error('Ocurrió un error al procesar la solicitud');
            } finally { this.loading_table = false; }
        },
        async exportarExcel() {
            if (!this.puedeExportar) return;
            this.loading_table = true;
            try {
                axios.defaults.baseURL = this.url;
                const res = await axios.get(this.urlPartesOt());
                const filas = res.data.filter(i => this.seleccionados.indexOf(Number(i.numero)) !== -1);
                const fechaActual = moment(new Date()).format('DD-MM-YYYY');
                await exportarExcelPartes({
                    filas,
                    fechaActual,
                    nombreArchivo: 'partes-ot-' + this.ot_data.numero + '-' + fechaActual + '.xlsx',
                    filtros: {
                        cliente: this.ot_data.cliente ? this.ot_data.cliente.nombre_fantasia : '',
                        ot: this.ot_data.numero.toString(),
                        desde: null,
                        hasta: null,
                        generador: '',
                        obra: '',
                        sinCertificado: 0,
                    },
                });
            } catch (error) {
                console.error(error);
                toastr.error('Ocurrió un error al exportar el Excel');
            } finally { this.loading_table = false; }
        },
        toggleFilaManual(id, marcado) {
            const idx = this.seleccionadosManuales.indexOf(id);
            if (marcado && idx === -1) {
                this.seleccionadosManuales.push(id);
            } else if (!marcado && idx !== -1) {
                this.seleccionadosManuales.splice(idx, 1);
            }
        },
        async toggleTodosManuales(marcado) {
            if (!marcado) {
                this.seleccionadosManuales = [];
                return;
            }
            // Todos los partes manuales de la OT, no solo los de la página visible
            this.loading_table = true;
            try {
                axios.defaults.baseURL = this.url;
                const res = await axios.get('partes-manuales/paginate', { params: { ot_id: this.ot_data.id, sin_paginar: 1 } });
                this.seleccionadosManuales = res.data.map(i => Number(i.id));
                this.totalManuales = this.seleccionadosManuales.length;
            } catch (error) {
                toastr.error('Ocurrió un error al procesar la solicitud');
            } finally { this.loading_table = false; }
        },
        async exportarExcelManuales() {
            if (!this.puedeExportarManuales) return;
            this.loading_table = true;
            try {
                axios.defaults.baseURL = this.url;
                const res = await axios.get('partes-manuales/paginate', { params: { ot_id: this.ot_data.id, sin_paginar: 1 } });
                const filas = res.data
                    .filter(i => this.seleccionadosManuales.indexOf(Number(i.id)) !== -1)
                    .map(i => ({
                        fecha: i.fecha_formateada,
                        numero_formateado: i.numero_formateado,
                        usuario: i.nombre_usuario,
                        obra: i.obra,
                        ot: this.ot_data.numero,
                    }));
                const fechaActual = moment(new Date()).format('DD-MM-YYYY');
                await exportarExcelPartes({
                    filas,
                    fechaActual,
                    titulo: 'Partes manuales',
                    hoja: 'Partes manuales',
                    soloClienteOt: true,
                    columnas: [
                        { titulo: 'Fecha', campo: 'fecha' }, { titulo: 'Parte', campo: 'numero_formateado' },
                        { titulo: 'Usuario alta', campo: 'usuario', ancho: 32 }, { titulo: 'Obra', campo: 'obra' },
                        { titulo: 'Ot', campo: 'ot' },
                    ],
                    nombreArchivo: 'partes-manuales-ot-' + this.ot_data.numero + '-' + fechaActual + '.xlsx',
                    filtros: {
                        cliente: this.ot_data.cliente ? this.ot_data.cliente.nombre_fantasia : '',
                        ot: this.ot_data.numero.toString(),
                    },
                });
            } catch (error) {
                console.error(error);
                toastr.error('Ocurrió un error al exportar el Excel');
            } finally { this.loading_table = false; }
        },
        fetchPartesPaginadas(page = 1) {
        axios.get(`partes-manuales/paginate?ot_id=${this.ot_data.id}&page=${page}`)
        .then(response => {
            this.partes = response.data;  // Asegúrate de que la respuesta contiene los datos de paginación esperados
            console.log(this.partes); // Esto te ayudará a verificar que la paginación funciona correctamente
        })
        .catch(error => {
            if (error.response) {
                console.error('Error al obtener partes manuales:', error.response.status);
            } else if (error.request) {
                console.error('Error al realizar la solicitud:', error.request);
            } else {
                console.error('Error:', error.message);
            }
        });
        },
        getResults: function(page = 1) {
            axios.defaults.baseURL = this.url;
            // Al cambiar la búsqueda, la selección se limpia
            if (this.search !== this.busquedaAplicada) {
                this.busquedaAplicada = this.search;
                this.seleccionados = [];
                this.totalClaves = 0;
            }
            // Añadimos el parámetro &search= a la URL
            var urlRegistros = `partes/ot/${this.ot_id_data}/paginate?page=${page}&search=${this.search}`;

            axios.get(urlRegistros).then(response => {
                this.ot_partes = response.data;
            });
        },
        editParteManual(id) {
            // Método para redireccionar a la página de edición del parte con el ID proporcionado
            window.location.href = '/partes-manuales/' + id + '/edit'; // Modifiqué la ruta para editar
        },
        generatePDFManual(id) {
            console.log(id);
            window.open('/pdf-partemanual/' + id, '_blank'); // Modifiqué la ruta para el PDF
        },
        editParte : function(id){

            window.location.href =  '/area/enod/ot/' + this.ot_id_data + '/parte/' + id +'/edit'
        },

        confirmarfirma : function(k){
            this.index_parte = k;
            eventModal.$emit('abrir_confirmar_accion','Está seguro de firmar el parte N° ' + this.ot_partes.data[this.index_parte].numero_formateado + ' ?','firmar' );

        },

        firmar : function(){

            this.loading_table = true;
            axios.defaults.baseURL = this.url ;
            var urlRegistros = 'partes/' + this.ot_partes.data[this.index_parte].id + '/firmar';
            axios.put(urlRegistros).then(response => {
            console.log(response.data);
            this.ot_partes.data[this.index_parte].firma = response.data.firma;
            toastr.success('El Parte N° ' + this.ot_partes.data[this.index_parte].numero_formateado + ' fue firmado con éxito');

            }).catch(error => {
                this.errors = error.response.data.errors;
                $.each( this.errors, function( key, value ) {
                    toastr.error(value);
                    console.log( key + ": " + value );
                });

                    if((typeof(this.errors)=='undefined') && (error)){

                    toastr.error("Ocurrió un error al procesar la solicitud");

            }
             }).finally(()=> { this.loading_table = false;});

        },

        informesEscaneados(id){

            window.location.href =  '/documentos-escaneados/ot/' + this.ot_id_data + '/partemanual/' + id ;

        },
        informesEscaneadosManual(id){

            window.location.href =  '/documentos-escaneados/ot/' + this.ot_id_data + '/partemanual/' + id ;

        }
    },
}
</script>
