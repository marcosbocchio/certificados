@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <div class="ayuda_enod">
        <ayuda-articulo entidad="clientes" :rutas='@json(["pantalla" => route("clientes")])'></ayuda-articulo>
    </div>
</div>

@endsection
