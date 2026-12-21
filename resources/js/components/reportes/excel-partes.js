import moment from 'moment';
import ExcelJS from 'exceljs';
import { imgDataLogo } from './imagenes-reportes'

/**
 * Genera y descarga el Excel de partes (mismo formato que el PDF del reporte de partes).
 * filtros: { cliente, ot, desde, hasta, generador, obra, sinCertificado } ya resueltos a texto
 * (desde/hasta en formato YYYY-MM-DD o vacío).
 * Opcionales (por defecto el formato del reporte de partes): titulo, hoja, soloClienteOt (el bloque de datos
 * muestra solo Cliente y OT) y columnas [{ titulo, campo, ancho }] para otra tabla.
 */
const COLUMNAS_PARTES = [
    { titulo: 'Fecha', campo: 'fecha' }, { titulo: 'Parte', campo: 'numero_formateado' },
    { titulo: 'Cliente', campo: 'cliente' }, { titulo: 'Generador', campo: 'generador' },
    { titulo: 'Obra', campo: 'obra' }, { titulo: 'Ot', campo: 'ot' },
    { titulo: 'N°Certificado', campo: 'certificado_formateado' },
];

export async function exportarExcelPartes({ filas, filtros, fechaActual, nombreArchivo, titulo = 'Reporte Partes', hoja = 'Partes', soloClienteOt = false, columnas = COLUMNAS_PARTES }) {
    const amarillo = { style: 'medium', color: { argb: 'FFFFCC00' } };
    const fino = { style: 'thin', color: { argb: 'FF000000' } };
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet(hoja);
    ws.columns = [
        { width: 14 }, { width: 18 }, { width: 32 }, { width: 28 },
        { width: 28 }, { width: 14 }, { width: 18 },
    ];

    // Encabezado: logo, título y fecha
    ws.getRow(1).height = 30;
    ws.mergeCells('C1:E1');
    ws.getCell('C1').value = titulo;
    ws.getCell('C1').font = { bold: true, size: 18 };
    ws.getCell('C1').alignment = { horizontal: 'center', vertical: 'middle' };
    ws.getCell('F1').value = 'FECHA:';
    ws.getCell('F1').font = { bold: true };
    ws.getCell('F1').alignment = { horizontal: 'right', vertical: 'middle' };
    ws.getCell('G1').value = fechaActual;
    ws.getCell('G1').font = { italic: true };
    ws.getCell('G1').alignment = { vertical: 'middle' };
    const idLogo = wb.addImage({ base64: imgDataLogo.replace(/^data:image\/\w+;base64,/, ''), extension: 'jpeg' });
    ws.addImage(idLogo, { tl: { col: 0.1, row: 0.1 }, ext: { width: 130, height: 40 } });
    ws.getRow(1).height = 36;

    // Línea amarilla
    for (let c = 1; c <= 8; c++) ws.getCell(2, c).border = { top: amarillo };

    // Filtros (mismos valores que el PDF)
    const etiqueta = (celda, texto) => { ws.getCell(celda).value = texto; ws.getCell(celda).font = { bold: true }; };
    const valor = (celda, texto) => { ws.getCell(celda).value = texto; ws.getCell(celda).font = { italic: true }; };
    etiqueta('A3', 'Cliente:'); valor('B3', filtros.cliente || '');
    etiqueta('C3', 'OT Nº:'); valor('D3', filtros.ot || '');
    if (!soloClienteOt) {
        etiqueta('E3', 'Desde:'); valor('F3', filtros.desde ? moment(filtros.desde).format('DD/MM/YYYY') : '');
        etiqueta('G3', 'Hasta:'); valor('H3', filtros.hasta ? moment(filtros.hasta).format('DD/MM/YYYY') : '');
        etiqueta('A4', 'Generador:'); valor('B4', filtros.generador || '');
        etiqueta('C4', 'Obra:'); valor('D4', filtros.obra || '');
        etiqueta('E4', 'Solo sin certificado:'); valor('F4', filtros.sinCertificado ? 'SI' : 'NO');
    }
    ws.getColumn(8).width = 14;
    ws.getColumn(5).width = 28;
    for (let c = 1; c <= 8; c++) ws.getCell(5, c).border = { top: amarillo };

    // Tabla
    const cab = ws.getRow(6);
    columnas.forEach((col, i) => {
        const t = col.titulo;
        if (col.ancho) ws.getColumn(i + 1).width = col.ancho;
        const cel = cab.getCell(i + 1);
        cel.value = t;
        cel.font = { bold: true };
        cel.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE7E6E6' } };
        cel.border = { top: fino, left: fino, bottom: fino, right: fino };
        cel.alignment = { horizontal: 'center', vertical: 'middle' };
    });
    filas.forEach((f, n) => {
        const fila = ws.getRow(7 + n);
        columnas.map(col => f[col.campo]).forEach((v, i) => {
            const cel = fila.getCell(i + 1);
            cel.value = v === null || v === undefined ? '' : v;
            cel.border = { top: fino, left: fino, bottom: fino, right: fino };
            cel.alignment = { horizontal: 'left', vertical: 'middle' };
        });
    });

    const buffer = await wb.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = nombreArchivo;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
}
