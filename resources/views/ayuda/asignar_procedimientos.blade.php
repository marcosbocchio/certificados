@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <div class="ayuda_enod">
        <ayuda-articulo entidad="asignaciones" variante="procedimiento" :rutas='@json(["tablero" => route("dashboard")])'></ayuda-articulo>
    </div>
</div>

@endsection
