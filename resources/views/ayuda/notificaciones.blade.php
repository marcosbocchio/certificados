@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <div class="ayuda_enod">
        <ayuda-articulo entidad="notificaciones" :rutas='@json(["notificaciones" => route("notificaciones")])'></ayuda-articulo>
    </div>
</div>

@endsection
