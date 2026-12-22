@extends('layouts.enod.master')

@section('contenido')

<div id="app">
    <div class="ayuda_enod">
        <ayuda-articulo entidad="normas" :rutas='@json(["ensayo" => route("norma-ensayos"), "evaluacion" => route("norma-evaluaciones"), "fabricacion" => route("normas-fabricacion")])'></ayuda-articulo>
    </div>
</div>

@endsection
