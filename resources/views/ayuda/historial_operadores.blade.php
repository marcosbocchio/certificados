@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <div class="ayuda_enod">
        <ayuda-articulo entidad="historial-operadores" :rutas='@json(["pantalla" => route("historial-operadores")])'></ayuda-articulo>
    </div>
</div>

@endsection
