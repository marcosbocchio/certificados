@extends('layouts.enod.master')

@section('contenido')

<div id="app">
<enod-back-button fallback-url="/ayuda_general"></enod-back-button>

<div class="ayuda_enod">

    <div class="ayuda_hero">
        <h1>Certificados de una OT</h1>
        <p>
            Esta pantalla lista los certificados de una OT (orden de trabajo). Desde acá podés abrir sus PDF, editarlos, exportarlos a Excel,
            subir los certificados escaneados y firmarlos. También es el lugar desde donde se crean los certificados nuevos.
            No es el reporte de certificados del menú Reportes, que junta los certificados de todas las OT.
        </p>
    </div>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>¿Para qué sirve?</h2>
            <ul>
                <li>Ver los certificados de una OT, con su número y fecha.</li>
                <li>Crear un certificado nuevo con el botón <strong>Nuevo</strong>.</li>
                <li>Abrir el PDF de un certificado, en versión normal o agrupada.</li>
                <li>Exportar un certificado a un archivo de Excel.</li>
                <li>Subir o descargar los certificados escaneados.</li>
                <li>Firmar un certificado.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Antes de empezar</h2>
            <ul>
                <li>
                    Tiene que existir la OT y tu usuario tiene que tener acceso a ella. Si en el tablero no ves ninguna OT, puede que
                    todavía no estés asignado: pedí que te asignen.
                    <a href="{{ route('ayuda-crear-ot') }}">Ver cómo se crea una OT</a>.
                </li>
                <li>
                    Para cargar un certificado nuevo, mirá <a href="{{ route('ayuda-crear-certificados') }}">Creación de certificados</a>.
                </li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo entrar y quién puede verlo</h2>
            <p>
                Desde el menú lateral, entrá a <strong>TABLERO PRINCIPAL</strong>. Hacé clic en la fila de la OT que te interesa (queda resaltada) y
                después en el cuadro <strong>CERTIFICADOS</strong>. La pantalla se llama <strong>Certificados</strong> y, junto al título, muestra el
                cliente y el número de la OT.
            </p>
            <p>
                Si hacés clic en el cuadro sin haber elegido una OT, aparece el aviso «No tiene órdenes de trabajo asignadas. Solicite que lo
                asignen a una OT para acceder.».
            </p>
            <p>
                Pueden entrar al cuadro <strong>CERTIFICADOS</strong> las personas que tienen habilitados los certificados. Quienes además pueden
                modificar certificados ven activos los botones <strong>Nuevo</strong>, <strong>Editar</strong>, <strong>Certificado original</strong>,
                <strong>Certificados escaneados</strong> y <strong>Firmar</strong>. Quienes solo pueden consultar no ven <strong>Nuevo</strong> ni
                <strong>Certificado original</strong>, y ven grises <strong>Editar</strong>, <strong>Certificados escaneados</strong> y
                <strong>Firmar</strong>.
            </p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo usarlo paso a paso</h2>

            <h3>1. Ubicar el certificado</h3>
            <p>
                La tabla lista los certificados de la OT, del más nuevo al más antiguo, de a 10 filas; el paginado está debajo de la tabla. Esta pantalla
                no tiene buscador.
            </p>

            <ayuda-demo-tabla-certificados></ayuda-demo-tabla-certificados>

            <h3>2. Abrir el PDF de un certificado</h3>
            <ul>
                <li>
                    <strong>Certificado original</strong> (botón con ícono de PDF, solo para quienes pueden modificar certificados): abre un PDF del certificado en una pestaña nueva.
                </li>
                <li>
                    <strong>Opciones de Certificado</strong> (botón con ícono de PDF que despliega un menú): <strong>Certificado</strong> abre el PDF del certificado
                    y <strong>Certificado Agrupado</strong> abre el PDF con los partes juntados por fecha.
                </li>
            </ul>

            <h3>3. Editar un certificado</h3>
            <p>Hacé clic en el botón amarillo con un lápiz (<strong>Editar</strong>). Se abre el formulario del certificado para corregirlo.</p>

            <h3>4. Exportar a Excel</h3>
            <p>
                Hacé clic en el botón con el ícono de Excel (<strong>Exportar excel</strong>). El navegador descarga un archivo con el nombre
                <em>CERTIFICADO-</em> seguido del número de 8 dígitos y la extensión <em>.xlsx</em>.
            </p>

            <h3>5. Subir o descargar certificados escaneados</h3>
            <p>
                Hacé clic en el botón con una nube (<strong>Certificados escaneados</strong>). Se abre un listado con los documentos cargados
                para ese certificado (descripción, usuario y fecha), que se pueden descargar. Con el botón <strong>Nuevo</strong> de esa pantalla
                sumás otro documento.
            </p>

            <h3>6. Firmar un certificado</h3>
            <p>
                Hacé clic en el botón con un lápiz gris (<strong>Firmar</strong>). Aparece la pregunta «Está seguro de firmar el certificado N° …?».
                Elegí <strong>Continuar</strong> para firmar o <strong>Cancelar</strong> para dejarlo como estaba. Al firmar, aparece el aviso
                «El Certificado N° … fue firmado con éxito» y el botón se reemplaza por el ícono de firma.
            </p>

            <h3>7. Crear un certificado nuevo</h3>
            <p>Hacé clic en <strong>Nuevo</strong> (arriba a la izquierda de la tabla). Se abre el formulario para cargar el certificado de esta OT.</p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Cómo leer la pantalla</h2>
            <ul>
                <li><strong>N°:</strong> número del certificado, con 8 dígitos.</li>
                <li><strong>Fecha:</strong> fecha del certificado, en formato día/mes/año.</li>
                <li>
                    <strong>Botón Firmar o ícono de firma:</strong> si el certificado no está firmado se ve el botón <strong>Firmar</strong>; si ya está
                    firmado se ve el ícono de firma (al pasar el mouse dice <strong>Firmado</strong>).
                </li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Qué pasa al firmar</h2>
            <ul>
                <li>El certificado pasa a mostrarse con el ícono de firma en lugar del botón <strong>Firmar</strong>.</li>
                <li>No hay un botón para deshacer la firma desde esta pantalla.</li>
                <li>La firma no bloquea la edición: el botón <strong>Editar</strong> sigue disponible en los certificados firmados.</li>
                <li>
                    En <strong>Reportes &gt; Certificados</strong>, el estado de facturación solo se puede gestionar en los certificados firmados.
                    <a href="{{ route('ayuda-reportes-certificados') }}">Ver la ayuda de ese reporte</a>.
                </li>
            </ul>
            <ayuda-callout tipo="warning" titulo="Revisá antes de firmar">
                Como la firma no se puede deshacer desde esta pantalla, revisá el certificado antes de confirmar.
            </ayuda-callout>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Mensajes y errores frecuentes</h2>

            <h3>No tiene órdenes de trabajo asignadas. Solicite que lo asignen a una OT para acceder.</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> hiciste clic en el cuadro CERTIFICADOS sin elegir antes una OT en el tablero, o no tenés OT asignadas.</li>
                <li><strong>Qué hacer:</strong> volvé al tablero, hacé clic en la fila de una OT y después en CERTIFICADOS. Si no ves ninguna OT, pedí que te asignen a una.</li>
            </ul>

            <h3>Ocurrió un error al procesar la solicitud</h3>
            <ul>
                <li><strong>Por qué pasa:</strong> el sistema no pudo firmar el certificado.</li>
                <li><strong>Qué hacer:</strong> recargá la pantalla y revisá si el certificado quedó firmado. Si no, intentá de nuevo. Si se repite, avisá a quien administra el sistema.</li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Si no ves una opción</h2>
            <ul>
                <li>
                    <strong>No podés entrar al cuadro CERTIFICADOS del tablero, o la pantalla muestra «No tenés acceso a esta pantalla»:</strong> tu
                    usuario no tiene habilitados los certificados. Pedile a quien administra los accesos que lo revise.
                </li>
                <li>
                    <strong>No ves el botón Nuevo ni Certificado original:</strong> tu usuario puede consultar los certificados pero no modificarlos.
                </li>
                <li>
                    <strong>Los botones Editar, Certificados escaneados y Firmar están grises:</strong> es lo mismo. Podés ver, pero no modificar.
                </li>
            </ul>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Preguntas frecuentes</h2>

            <h3>¿Dónde veo los certificados de todas las OT juntas?</h3>
            <p>En el reporte de certificados, que los lista por cliente, OT, obra, generador y fechas. Está en <strong>Reportes &gt; Certificados</strong>.</p>

            <h3>¿Cuál es la diferencia entre Certificado y Certificado Agrupado?</h3>
            <p>Los dos abren el PDF del certificado. En el agrupado, los partes se juntan por fecha.</p>
        </div>
    </section>

    <section class="ayuda_section">
        <div class="ayuda_panel">
            <h2>Artículos relacionados</h2>
            <ul class="ayuda_links">
                <li><a href="{{ route('ayuda-crear-certificados') }}">Creación de certificados</a></li>
                <li><a href="{{ route('ayuda-visualizar-parte-diario') }}">Partes de una OT</a></li>
                <li><a href="{{ route('ayuda-reportes-certificados') }}">Reporte de certificados</a></li>
                <li><a href="{{ route('ayuda-general') }}">Volver al índice de ayuda</a></li>
            </ul>
        </div>
    </section>
</div>
</div>

@endsection
