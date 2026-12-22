@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <div class="ayuda_enod">
        <ayuda-articulo entidad="asistencia" :rutas='@json(["horas" => route("asistencia-horas")])'></ayuda-articulo>
    </div>
</div>

@endsection
