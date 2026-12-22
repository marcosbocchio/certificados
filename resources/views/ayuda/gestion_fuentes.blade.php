@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <div class="ayuda_enod">
        <ayuda-articulo entidad="fuentes" :rutas='@json(["pantalla" => route("fuentes")])'></ayuda-articulo>
    </div>
</div>

@endsection
