@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <div class="ayuda_enod">
        <ayuda-articulo entidad="crear-ot" :rutas='@json(["nueva_ot" => route("ots.create")])'></ayuda-articulo>
    </div>
</div>

@endsection
