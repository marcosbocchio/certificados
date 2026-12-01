<?php

    return [

        'time_cron_documentaciones' => env('APP_TIME_CRON_DOCUMENTACIONES',null),
        'time_cron_dosimetria' => env('APP_TIME_CRON_DOSIMETRIA',null),

        // Direccion que recibe una copia oculta (BCC) de cada resumen de vencimientos enviado. Vacio = sin copia.
        'mail_copia_vencimientos' => env('MAIL_COPIA_VENCIMIENTOS',null),

    ];
