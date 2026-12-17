@extends('layouts.enod.master')

@section('contenido')

    <div id="app">

    <enod-help-button url="{{ route('ayuda-reportes-certificados') }}"></enod-help-button>

    <reporte-certificados
            :user= "{{ $user }}"
    ></reporte-certificados>

    </div>

@endsection
