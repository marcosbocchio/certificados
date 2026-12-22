@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <div class="ayuda_enod">
        <ayuda-articulo entidad="gestion-usuarios" :rutas='@json(["usuarios" => route("usuarios")])'></ayuda-articulo>
    </div>
</div>

@endsection
