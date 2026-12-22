@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <div class="ayuda_enod">
        <ayuda-articulo entidad="unidades-medida" :rutas='@json(["pantalla" => route("unidades-medidas")])'></ayuda-articulo>
    </div>
</div>

@endsection
