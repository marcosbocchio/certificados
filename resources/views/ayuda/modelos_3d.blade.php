@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <div class="ayuda_enod">
        <ayuda-articulo entidad="modelos-3d" :rutas='@json(["pantalla" => route("modelos-3d")])'></ayuda-articulo>
    </div>
</div>

@endsection
