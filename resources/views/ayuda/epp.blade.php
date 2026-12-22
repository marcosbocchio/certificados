@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <div class="ayuda_enod">
        <ayuda-articulo entidad="epp" :rutas='@json(["remitos" => route("RemitosTable")])'></ayuda-articulo>
    </div>
</div>

@endsection
