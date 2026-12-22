@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <div class="ayuda_enod">
        <ayuda-articulo entidad="multimedia-visualizacion" :rutas='@json(["pantalla" => route("multimedia")])'></ayuda-articulo>
    </div>
</div>

@endsection
