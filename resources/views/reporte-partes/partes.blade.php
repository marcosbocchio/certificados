@extends('layouts.enod.master')

@section('contenido')

    <div id="app">

    <enod-help-button url="{{ route('ayuda-reportes-partes') }}"></enod-help-button>

    <reporte-partes
            :user= "{{ $user }}"
    ></reporte-partes>

    </div>

@endsection
