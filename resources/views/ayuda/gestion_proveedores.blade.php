@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <div class="ayuda_enod">
        <ayuda-articulo entidad="proveedores" :rutas='@json(["pantalla" => route("proveedor")])'></ayuda-articulo>
    </div>
</div>

@endsection
