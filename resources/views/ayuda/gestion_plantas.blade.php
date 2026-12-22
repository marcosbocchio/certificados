@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <div class="ayuda_enod">
        <ayuda-articulo entidad="plantas" :rutas='@json(["pantalla" => route("plantas")])'></ayuda-articulo>
    </div>
</div>

@endsection
