# Auditoría angular local · Fuerza PC16

Muestreo automático de 132 ejercicios, 120 fases por ejercicio, ambos lados agregados.

## Método

El motor local `catalogo.scene` proporciona los puntos anatómicos. Se calculó flexión de codo, rodilla y cadera, inclinación de brazo, tobillo y tronco. Se clasificó como movimiento un rango mayor de 3°. Es una primera auditoría geométrica, no una validación clínica ni revisión visual.

## Resumen

| Medida | Fichas con rango > 3° |
|---|---:|
| Codo | 60 / 132 |
| Rodilla | 36 / 132 |
| Cadera | 57 / 132 |
| Brazo respecto a vertical | 77 / 132 |
| Tobillo | 46 / 132 |
| Tronco respecto a vertical | 34 / 132 |

La vista anterior solo presentaba codo y rodilla. Por eso omitía movimientos detectables de hombro/brazo (77 fichas), cadera (57), tobillo (46) y tronco (34).

**11 fichas quedaron sin ningún cambio > 3° en las seis medidas** y requieren inspección prioritaria porque pueden ser isométricas o tener una animación que no cambia.

- **D034 · Elevaciones laterales** (Hombros)
- **D036 · Elevaciones posteriores con tronco inclinado** (Hombros)
- **D039 · Elevación lateral en polea baja** (Hombros)
- **D045 · Elevación lateral en máquina** (Hombros)
- **D056 · Aperturas con mancuernas** (Pecho)
- **D081 · Encogimientos con barra** (Espalda)
- **D082 · Encogimientos con mancuernas** (Espalda)
- **D083 · Encogimientos en máquina** (Espalda)
- **C005 · Elevaciones laterales con botellas** (Hombros)
- **C007 · Presión isométrica entre las palmas** (Pecho)
- **C019 · Plancha sobre antebrazos** (Abdomen)

## Lectura y límites

Los valores angulares describen segmentos construidos por el maniquí. La medida “brazo respecto a vertical” no equivale por sí sola a una rotación anatómica tridimensional del hombro. La cadera y el tronco usan ángulos planos derivados de puntos. El umbral de 3° es operativo. El análisis no detecta muñeca, rotación axial, escápula ni todos los grados de libertad.

El JSON adjunto contiene mínimos, máximos, rangos y articulaciones clasificadas para cada ejercicio. Los ceros no prueban por sí solos un fallo: pueden reflejar estabilización o una articulación no representada. Los 11 casos sin movimiento medible son banderas de revisión, no correcciones automáticas.
