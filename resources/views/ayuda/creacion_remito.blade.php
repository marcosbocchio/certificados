@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <div class="ayuda_enod">
        <ayuda-articulo entidad="creacion-remito" :rutas='@json(["listado" => route("RemitosTable")])'></ayuda-articulo>
    </div>
</div>

@endsection
