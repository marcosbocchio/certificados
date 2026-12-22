@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <div class="ayuda_enod">
        <ayuda-articulo entidad="interno-fuentes" :rutas='@json(["pantalla" => route("Interno-fuentes")])'></ayuda-articulo>
    </div>
</div>

@endsection
