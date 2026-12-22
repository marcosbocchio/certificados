@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <div class="ayuda_enod">
        <ayuda-articulo entidad="productos" :rutas='@json(["pantalla" => route("productos")])'></ayuda-articulo>
    </div>
</div>

@endsection
