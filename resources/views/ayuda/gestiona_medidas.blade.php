@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <div class="ayuda_enod">
        <ayuda-articulo entidad="medidas" :rutas='@json(["pantalla" => route("medidas")])'></ayuda-articulo>
    </div>
</div>

@endsection
