-- Facturacion de certificados (reporte /area/enod/reportes/certificados)
-- Correr a mano en testing y produccion. Es idempotente: se puede ejecutar mas de una vez.
-- Crea: factura_estados, certificado_facturas, estados iniciales 'Total' y 'Parcial',
-- y reemplaza el procedimiento getCertificados.
-- "No" no es una fila: un certificado sin facturas esta "No" facturado.

CREATE TABLE IF NOT EXISTS factura_estados (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    nombre VARCHAR(50) NOT NULL,
    created_at TIMESTAMP NULL DEFAULT NULL,
    updated_at TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

INSERT INTO factura_estados (nombre, created_at, updated_at)
SELECT 'Total', NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM factura_estados WHERE nombre = 'Total');

INSERT INTO factura_estados (nombre, created_at, updated_at)
SELECT 'Parcial', NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM factura_estados WHERE nombre = 'Parcial');

CREATE TABLE IF NOT EXISTS certificado_facturas (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    certificado_id BIGINT UNSIGNED NOT NULL,
    factura_estado_id BIGINT UNSIGNED NOT NULL,
    numero_factura VARCHAR(14) NOT NULL,
    created_at TIMESTAMP NULL DEFAULT NULL,
    updated_at TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (id),
    KEY idx_cf_certificado (certificado_id),
    KEY idx_cf_estado (factura_estado_id),
    CONSTRAINT fk_cf_certificado FOREIGN KEY (certificado_id) REFERENCES certificados (id) ON DELETE CASCADE,
    CONSTRAINT fk_cf_estado FOREIGN KEY (factura_estado_id) REFERENCES factura_estados (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

DROP PROCEDURE IF EXISTS getCertificados;

DELIMITER $$
CREATE PROCEDURE getCertificados(
    pCliente_id BIGINT(40),
    pOt_id BIGINT(20),
    pObra VARCHAR(20),
    pFecha_desde DATETIME,
    pFecha_hasta DATETIME,
    pUser_id BIGINT(20)
)
BEGIN
    SELECT
        DATE_FORMAT(certificados.fecha,"%d/%m/%Y") AS fecha,
        certificados.id AS numero,
        LPAD(certificados.numero, 8, '0') AS numero_formateado,
        clientes.nombre_fantasia AS cliente,
        ots.obra AS obra,
        ots.numero AS ot,
        ots.presupuesto AS fst,
        IF(certificados.firma IS NULL, 0, 1) AS firmado,
        IF(certificados.firma IS NULL, '-', COALESCE(fe.nombre, 'No')) AS facturado,
        ucf.factura_estado_id AS factura_estado_id,
        COALESCE(cfa.facturas, '') AS facturas,
        certificados.user_id AS user_id
    FROM certificados
    INNER JOIN ots ON certificados.ot_id = ots.id
    INNER JOIN clientes ON ots.cliente_id = clientes.id
    LEFT JOIN (
        SELECT certificado_id,
               MAX(id) AS ultima_id,
               GROUP_CONCAT(numero_factura ORDER BY id SEPARATOR ', ') AS facturas
        FROM certificado_facturas
        GROUP BY certificado_id
    ) cfa ON cfa.certificado_id = certificados.id
    LEFT JOIN certificado_facturas ucf ON ucf.id = cfa.ultima_id
    LEFT JOIN factura_estados fe ON fe.id = ucf.factura_estado_id
    WHERE (pCliente_id = 0 OR ots.cliente_id = pCliente_id)
      AND (pOt_id = 0 OR ots.id = pOt_id)
      AND (pObra = '' OR ots.obra = pObra)
      AND (certificados.fecha >= pFecha_desde AND certificados.fecha <= pFecha_hasta)
      AND (pUser_id = 0 OR certificados.user_id = pUser_id)
    ORDER BY certificados.fecha DESC;
END$$
DELIMITER ;

-- Como verificar:
--   SHOW CREATE TABLE certificado_facturas;
--   SELECT * FROM factura_estados;                       -- Total y Parcial, sin duplicados
--   CALL getCertificados(0, 0, '', '2000-01-01', '2100-01-01', 0);
--     -> certificados sin firmar: firmado = 0 y facturado = '-'
--     -> firmados sin facturas:   firmado = 1 y facturado = 'No'
--     -> con facturas: facturado = estado de la ultima, facturas = numeros separados por ', '
--   Prueba rapida (reemplazar <ID> por un certificado firmado):
--     INSERT INTO certificado_facturas (certificado_id, factura_estado_id, numero_factura, created_at, updated_at)
--     VALUES (<ID>, 1, '00001-00012345', NOW(), NOW());
--     CALL getCertificados(0, 0, '', '2000-01-01', '2100-01-01', 0);
--     DELETE FROM certificado_facturas WHERE certificado_id = <ID>;
