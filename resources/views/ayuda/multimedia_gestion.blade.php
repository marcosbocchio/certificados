@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <div class="ayuda_enod">
        <ayuda-articulo entidad="multimedia-gestion" :rutas='@json(["pantalla" => route("crear-contenido")])'></ayuda-articulo>
    </div>
</div>

@endsection
