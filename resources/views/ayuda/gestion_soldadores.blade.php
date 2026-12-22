@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <div class="ayuda_enod">
        <ayuda-articulo entidad="soldadores" :rutas='@json(["pantalla" => route("soldadores")])'></ayuda-articulo>
    </div>
</div>

@endsection
