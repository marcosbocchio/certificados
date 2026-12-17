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
                               <a @click="!Laravel.es_cliente && (selCliente = !selCliente)" class="pull-right">
                                   <div v-if="cliente">{{cliente.nombre_fantasia}}</div>
                                   <div v-else><span class="seleccionar">Seleccionar</span></div>
                               </a>
                           </div>
                           <v-select v-show="selCliente" v-model="cliente" label="nombre_fantasia" :options="clientesOperador" :disabled="Laravel.es_cliente" @input="CambioCliente()" ></v-select>

                       </li>
                       <li class="list-group-item pointer">
                           <div v-show="!selOt">
                               <span class="titulo-li">OT</span>
                               <a @click="selOt = !selOt" class="pull-right">
                                   <div v-if="ot">{{ot.numero}}</div>
                                   <div v-else><span class="seleccionar">Seleccionar</span></div>
                               </a>
                           </div>
                           <v-select v-show="selOt" v-model="ot" label="numero" :options="ots" @input="CambioOt" ></v-select>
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
                        <!-- Vista Estática -->
                        <div v-show="!selComponenteSeleccionado">
                            <span class="titulo-li">Componente</span>
                            <!-- Enlace que se activa solo si obra está seleccionada -->
                            <a @click="obra && obra.obra ? (CambioComponente(), getComponentes()) : null" class="pull-right">
                                <div v-if="componenteSeleccionado">{{ componenteSeleccionado.componente }}</div>
                                <div v-else><span class="seleccionar">Seleccionar</span></div>
                            </a>
                        </div>
                        <!-- Selector de Componente -->
                        <!-- Se muestra solo si se ha seleccionado una obra y selComponenteSeleccionado es verdadero -->
                        <v-select 
                            v-show="obra && obra.obra && selComponenteSeleccionado" 
                            v-model="componenteSeleccionado" 
                            label="componente" 
                            :options="componentesSeleccionado" 
                            @input="CambioComponente()">
                        </v-select>
                    </li>
                       <li class="list-group-item pointer">
                            <input type="text"  v-model="plano" class="form-control" id="plano" placeholder="Plano Isométrico" maxlength="20">
                       </li>
                       <li class="list-group-item pointer">
                            <input type="text"  v-model="elemento" class="form-control" id="elemento" placeholder="Elemento" maxlength="10">
                       </li>
                       <li class="list-fecha list-group-item pointer">
                           <div class="row">
                               <div class="col-sm-12 col-md-12 col-lg-6">
                                   <date-picker v-model="fecha_desde" value-type="YYYY-MM-DD" format="DD-MM-YYYY" placeholder="Desde" ></date-picker>
                               </div>
                               <div class="col-sm-12 col-md-12 col-lg-6">
                                   <date-picker v-model="fecha_hasta" value-type="YYYY-MM-DD" format="DD-MM-YYYY" placeholder="Hasta" ></date-picker>
                               </div>
                           </div>
                       </li>
                   </ul>

                   <a  @click="Buscar()">
                       <button class="btn btn-enod  btn-block" :disabled="!ot "><span class="fa fa-search"></span>
                           Buscar
                       </button>
                   </a>

               </div>
           </div>
       </div>

       <div class="col-md-9 reporte-tabs">
           <tabs :options="{ useUrlFragment: false }" @clicked="tabClicked" @changed="tabChanged">
               <tab name="Elementos/Plano Isom">
                   <div class="row">
                       <div class="col-lg-12">
                           <div  v-if="(TablaElementos.data && TablaElementos.data.length)">
                           <div class="box box-primary">
                               <div class="box-header with-border">
                                   <h3 class="box-title">Detalle</h3>
                                   <div class="box-tools pull-right">
                                       <download-excel
                                           :fetch  = "getElementosExcel"
                                           :fields = "elementos_json_fields"
                                           :title  = "excel_titulo"
                                           worksheet = "Elementos"
                                           name    = "elementos.xlsx">
                                           <button class="btn btn-sm btn-default" title="Exportar a Excel"><i class="fas fa-lg fa-file-excel"></i></button>
                                       </download-excel>
                                   </div>
                               </div>

                               <div class="box-body">
                               <div class="table-responsive">
                                   <table class="table table-striped table-condensed">
                                       <tbody>
                                           <tr>
                                               <th class="col-md-1">Fecha</th>
                                               <th class="col-md-2">Informe Nº	</th>
                                               <th class="col-md-2">Elemento</th>
                                               <th class="col-md-2">Línea</th>
                                               <th class="col-md-2">Detalle</th>
                                               <th class="col-md-1">CM</th>
                                               <th class="col-md-2">Plano Isométrico</th>
                                               <th class="col-md-1" style="text-align:center">Acept.</th>
                                           </tr>
                                           <tr v-for="(item,k) in TablaElementos.data" :key="k">
                                               <td>{{ item.fecha_formateada }}</td>
                                               <a :href="'/informes/ot/' + ot.id" @click="setInformeCookie(item.nro_informe_formateado)" target="_blank" title="Informe">
                                                    <span>{{ item.nro_informe_formateado }}</span>
                                                </a>
                                               <td>{{ item.pieza }}</td>
                                               <td>{{ item.linea }}</td>
                                               <td>{{ item.detalle }}</td>
                                               <td>{{ item.cm }}</td>
                                               <td>{{ item.plano_isom }}</td>
                                               <td style="text-align:center">
                                                   <div v-if="item.aceptable_sn">
                                                       SI
                                                   </div>
                                                   <div v-else>
                                                       NO
                                                   </div>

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
               <pagination :data="TablaElementos" @pagination-change-page="Buscar" :limit="3"><span slot="prev-nav">&lt; Previous</span>
               <span slot="next-nav">Next &gt;</span> </pagination>
       </div>

        <loading
           :active.sync="isLoading"
           :loader="'bars'"
           :color="'red'">
        </loading>
   </div>
</template>

<script>
import {mapState} from 'vuex';
import Loading from 'vue-loading-overlay';
import Tabs from 'vue-tabs-component';
import Vuetable from 'vuetable-2'
import DatePicker from 'vue2-datepicker';
import moment from 'moment';

export default {

   components: {
     Loading,
     Vuetable,
     DatePicker
   },

   props: {

     user : {
       type : Object,
       required : true,
     },
     ot_prop : {
       type : Object,
     },
   },
   data() { return {
           cliente:'',
           ots:[],
           ot:'',
           obras:[],
           obra:'',
           componente:'',
           soldador : '',
           selCliente:false,
           selOt:false,
           selObra:false,
           selComponente:false,
           soldadores:[],
           elemento:'',
           plano:'',
           TablaElementos:{},
           componentesSeleccionado: [],
           componenteSeleccionado: '',
           selComponenteSeleccionado: false,
           fecha_desde: null,
           fecha_hasta: null,
           excel_titulo: [],
           elementos_json_fields: {
               'Fecha'            : 'fecha_formateada',
               'Informe Nº'       : 'nro_informe_formateado',
               'Elemento'         : 'pieza',
               'Línea'            : 'linea',
               'Detalle'          : 'detalle',
               'CM'               : 'cm',
               'Plano Isométrico' : 'plano_isom',
               'Acept.'           : {
                   field: 'aceptable_sn',
                   callback: (value) => value ? 'SI' : 'NO'
               },
           },
       }
   },

  async mounted() {
       await this.$store.dispatch('loadClientesOperador', this.user.id);
       if(this.ot_prop){
           let index = this.clientesOperador.findIndex(e => e.id == this.ot_prop.cliente.id);
           this.cliente = this.clientesOperador[index]
           await this.CambioCliente();
           this.selCliente = !this.selCliente;
           console.log(this.ots)
           let indexOt = this.ots.findIndex(e => e.id == this.ot_prop.id);
           console.log(indexOt)
           this.ot = this.ots[indexOt]
           this.CambioOt();
           this.selOt = !this.selOt;
       } else if (this.Laravel.es_cliente) {
           let index = this.clientesOperador.findIndex(e => e.id == this.user.cliente_id);
           if (index !== -1) {
               this.cliente = this.clientesOperador[index];
               await this.CambioCliente();
               this.selCliente = !this.selCliente;
           }
       }
       console.log(this.cliente)
   },

  computed :{

   ...mapState(['isLoading','clientesOperador','url']),

 },

methods : {

    urlElementos() {
        return 'elementos/ot/' + this.ot.id +
               '/plano/' + (this.plano ? this.plano.replace('/','--') : 'null') +
               '/elemento/' + (this.elemento ? this.elemento.replace('/','--') : 'null') +
               '/obra/' + (this.obra && this.obra.obra ? this.obra.obra.replace('/','--') : 'null') +
               '/componente/' +
               ((this.componenteSeleccionado && this.componenteSeleccionado.componente)
                 ? this.componenteSeleccionado.componente.replace('/','--')
                 : 'null') +
               '?api_token=' + Laravel.user.api_token +
               (this.fecha_desde ? '&fecha_desde=' + this.fecha_desde : '') +
               (this.fecha_hasta ? '&fecha_hasta=' + this.fecha_hasta : '');
    },

    async getElementosExcel() {
        this.excel_titulo = [
            "Cliente: " + (this.cliente ? this.cliente.nombre_fantasia : '') + "&nbsp;&nbsp;&nbsp;&nbsp;" +
            "OT Nº: " + this.ot.numero + "&nbsp;&nbsp;&nbsp;&nbsp;" +
            "Obra Nº: " + (this.obra && this.obra.obra ? this.obra.obra : '-') + "&nbsp;&nbsp;&nbsp;&nbsp;" +
            "Componente: " + (this.componenteSeleccionado ? this.componenteSeleccionado.componente : '-'),
            "Desde: " + (this.fecha_desde ? moment(this.fecha_desde).format("DD/MM/YYYY") : '-'),
            "Hasta: " + (this.fecha_hasta ? moment(this.fecha_hasta).format("DD/MM/YYYY") : '-'),
        ];
        this.$store.commit('loading', true);
        try {
            let res = await axios.get(this.urlElementos() + '&todos=1');
            return res.data;
        } catch (error) {
            console.error('Error al exportar elementos:', error);
            return [];
        } finally {
            this.$store.commit('loading', false);
        }
    },

    async Buscar(page = 1) {
    this.$store.commit('loading', true);
    this.TablaElementos = {};

    try {
        let url = this.urlElementos() + '&page=' + page;

        let res = await axios.get(url);
        this.TablaElementos = res.data;

    } catch (error) {
        console.error('Error en la búsqueda:', error);
        
        if (error.response) {
            console.error('Detalles del error:', error.response.data);
        } else if (error.request) {
            console.error('No se recibió respuesta del servidor:', error.request);
        } else {
            console.error('Error al configurar la solicitud:', error.message);
        }
    } finally {
        this.$store.commit('loading', false);
    }
},
setInformeCookie(nroInformeFormateado) {
    var now = new Date();
    now.setTime(now.getTime() + 1 * 60 * 1000); // Agrega 1 minuto

    var expires = "expires=" + now.toUTCString();
    document.cookie = 'nroInformeFormateado=' + nroInformeFormateado + ';' + expires + ';path=/;';
},
   clienteProp: async function () {

   },
   async CambioCliente (){
       this.selCliente = !this.selCliente;
       this.ot = '';
       this.soldador = '';
       this.selOt =false;
       this.obra = '';
       this.selObra =false;
       this.obras=[]
       this.selComponente = false;
       this.TablaElementos = {};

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

   CambioOt: async function(){
       this.selOt = !this.selOt;
       this.obra = '';
       this.selObra = false;

       this.$store.commit('loading', true);
       var urlRegistros = 'ots/' + this.ot.id + '/obras/' +'?api_token=' + Laravel.user.api_token;
       try {
           let res = await axios.get(urlRegistros);
           this.obras = res.data;
           console.log(this.obras);
       }catch(error){

       }finally  {this.$store.commit('loading', false);}

       if(this.ot.obra){
           this.obra = { obra : this.ot.obra}
       }
       this.soldadores = [];
       let url = 'ot_soldadores/ot/' + this.ot.id + '?api_token=' + Laravel.user.api_token;
       let res = await axios.get(url);
       this.soldadores = res.data;
   },

   async seleccionarObra() {
   if (this.ot && !this.ot.obra) {
       this.selObra = !this.selObra;
   }
   // Llama a getComponentes solo si obra está definido
   if (this.obra && this.obra.obra) {
       await this.getComponentes();
   }
},
   async getComponentes() {
       this.$store.commit('loading', true);

       var urlRegistros = 'ots/' + this.ot.id + '/obra/' + this.obra.obra + '/componentes/' +'?api_token=' + Laravel.user.api_token;

       try {
           const res = await axios.get(urlRegistros);
           console.log(res.data)
           this.componentesSeleccionado = res.data;
       } catch (error) {
           console.log(error);
       } finally {
           this.$store.commit('loading', false);
       }
   },
   CambioComponente() {
     this.selComponenteSeleccionado = !this.selComponenteSeleccionado;
   },
   async CambioObra (){
       this.obra = this.obra == null ? '' : this.obra;
       this.selObra = !this.selObra;
   },

   tabClicked (selectedTab) {
       console.log('Current tab re-clicked:' + selectedTab.tab.name);
   },

   tabChanged (selectedTab) {
         console.log('Tab changed to:' + selectedTab.tab.name);
   },
}
}
</script>

<style>


</style>
