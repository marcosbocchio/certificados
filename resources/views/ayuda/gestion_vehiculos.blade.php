@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <div class="ayuda_enod">
        <ayuda-articulo entidad="vehiculos" :rutas='@json(["pantalla" => route("vehiculos")])'></ayuda-articulo>
    </div>
</div>

@endsection
