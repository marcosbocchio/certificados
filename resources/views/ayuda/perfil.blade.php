@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <div class="ayuda_enod">
        <ayuda-articulo entidad="perfil" :rutas='@json(["perfil" => route("perfil")])'></ayuda-articulo>
    </div>
</div>

@endsection
