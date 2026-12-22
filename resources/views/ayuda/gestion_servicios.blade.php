@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <div class="ayuda_enod">
        <ayuda-articulo entidad="servicios" :rutas='@json(["pantalla" => route("servicios")])'></ayuda-articulo>
    </div>
</div>

@endsection
