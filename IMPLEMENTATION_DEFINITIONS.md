# Banco Aliado POC - Implementation Definitions

## Fuente y alcance

- Fuente de verdad: Figma `Banco aliado Prueba`, nodo `1:9700`, seccion `Propuesta ideal`.
- Proposito: flujo movil para apertura/retoma de cuenta Banco Aliado, con registro, verificacion de identidad, biometria, formularios regulatorios/laborales, producto, firma y estados finales.
- Frame raiz observado: `35160 x 4501`.
- Pantalla base: mobile `375px` de ancho.
- Alturas observadas: `812`, `846`, `884`, `948`, `1020`, `1083`, `1110`, `1122`, `1208`, `1302`, `1319`, `1330`, `1538`, `1592`, `1646`.
- Contenedor interno principal: `351px` con margen lateral `12px`.
- Variante compacta de CTA/contenido: `327px` con margen lateral `24px`.

## Pantallas detectadas

El nodo Figma contiene decenas de estados. Se detectaron estos grupos:

- Preparacion/bienvenida.
- Registro inicial.
- Confirmacion de correo.
- Retomar solicitud.
- Permiso para tratamiento de datos.
- Ingreso de documento y telefono.
- Selfie/biometria.
- Loading de identidad.
- Cliente existente.
- Confirmacion de datos OCR.
- Perfil, direccion, ingresos.
- CRS, FATCA, PEP.
- Datos laborales y direccion laboral.
- Oferta de producto.
- Contrato/firma.
- Sucursal.
- Declaracion del cliente.
- Revision de solicitud.
- Cuenta lista.
- Seleccion `Que quieres hacer hoy`.
- Error final.

La pantalla inicial implementada corresponde al nodo `1:10095` (`Paso 7`) y fue ajustada con la referencia visual provista por el usuario: fondo dark navy, logo Banco Aliado blanco, hero con persona usando celular, etiqueta `100% Digital`, titulo `Solicita tu cuenta en línea`, subtitulo y dos CTAs. El header representativo de navegador/dispositivo de Figma fue removido de la app real.

La pantalla `prep` corresponde al nodo `1:10275` (`Paso 0`) y fue corregida con la referencia visual provista por el usuario: fondo dark navy, logo Banco Aliado blanco, icono financiero blanco/rojo dentro de circulo, titulo `¡Todo listo para empezar!`, bullets cyan y CTA rojo. El intento de capturar nuevamente desde Figma MCP quedo bloqueado por limite de plan, por lo que la referencia local usada queda guardada en `output/reference/figma-prep-1-10275-reference.png`.

Capturas locales finales de la app implementada: `output/playwright/audit/*.png`. Estas capturas cubren las rutas `welcome`, `prep`, `resume`, `identity`, `selfie`, `confirm-data`, `profile`, `fatca`, `labor`, `choice`, `loading`, `existing-client` y `error`.

La implementacion inicial modela el sistema visual y pantallas representativas navegables. El resto queda extensible mediante datos de pantalla, sin redisenar componentes.

## Especificaciones visuales principales

| Elemento | Tipo | Posicion | Tamano | Padding | Gap | Alineacion | Observaciones |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Mobile frame | Frame | `0,0` | `375 x 812+` | `0` | `0` | absolute | Fondo `#F7F8FA` o `#243746`. |
| Stepper mobile | Progress header | `0,0` | `375 x 72` | `8 12` | `8` | horizontal center | Circulo `56px`, label derecho. |
| Brand header | Header | `0,0` | `375 x 63.64` | `12` | `10` | center | Variante clara y oscura. |
| Body | Layout | `0,63.64/72` | `375 x restante` | `0` | `0` | vertical | El header simulado del navegador se excluye. |
| Content form | Section | `0,0` | `375 x variable` | `32 12 24` | `24/40` | left/center | Formularios a la izquierda; pantallas con icono centradas. |
| Text block | Stack | `12,24/32` | `351 x 64/96/128` | `0` | `8/16` | left/center | H1 `24/32`, body `16/24`. |
| Form field | Component | vertical | `351 x 86` | input `16px` | `4` | left | Input `58px`, borde `#95ABB9`, radio `8`. |
| Phone field | Component | vertical | `351 x 86` | input `16px` | `4` | left | Radio `4`. |
| Radio field | Component | group | variable | `0` | `24` | left | Label `16/24`. |
| Card radio | Component | stack | `351 x 72` | `24` | stack `24` | center/left | Fondo white, radio `8`, sombra `0 2 4 #959DA533`. |
| CTA primary | Button | actions | `351 x 48` | `16 32` | `8` | center | Radio `800`, fondo `#E1251B`, texto `16/16`. |
| Actions | Footer band | bottom | `375 x 96/128/164` | `24 12` o `40 24` | `10/16/20` | center | Se ubica al final del body/frame. |
| Icon hero | Asset | centered | `120/150px` | `0` | n/a | center | PNG exportado cuando fue posible. |
| Loading | State | centered | `72 x 72` | n/a | text gap `40` | center | Spinner rojo. |
| Dark final | State | full frame | `375 x 812` | content `40 12 24` | `40` | center | Fondo `#243746`, texto white. |

## Tokens DTCG propuestos

```json
{
  "color": {
    "base": {
      "white": { "$type": "color", "$value": "#FFFFFF", "$description": "Surface/header/button text" },
      "black": { "$type": "color", "$value": "#000000", "$description": "iOS/chrome text/icons" },
      "redAliado": { "$type": "color", "$value": "#E1251B", "$description": "Primary action and step active" },
      "cyanAccent": { "$type": "color", "$value": "#2ACBD3", "$description": "Bullet accent observed on dark preparation screen; inferred from user-provided reference because Figma screenshot export was rate-limited." },
      "navy900": { "$type": "color", "$value": "#243746", "$description": "Dark backgrounds and main headings" },
      "navy800": { "$type": "color", "$value": "#2F4553", "$description": "Field labels/card text" },
      "gray700": { "$type": "color", "$value": "#4A4A4A", "$description": "Body text" },
      "blueMuted": { "$type": "color", "$value": "#4E738A", "$description": "Placeholder/helper text" },
      "borderBlue": { "$type": "color", "$value": "#95ABB9", "$description": "Input border" },
      "page": { "$type": "color", "$value": "#F7F8FA", "$description": "Primary light page background" },
      "softDanger": { "$type": "color", "$value": "#F9D4D2", "$description": "Stepper ring / subtle danger surface" },
      "success": { "$type": "color", "$value": "#05895C", "$description": "Success accents observed in flow annotations/states" }
    },
    "background": {
      "page": { "$type": "color", "$value": "{color.base.page}" },
      "surface": { "$type": "color", "$value": "{color.base.white}" },
      "inverse": { "$type": "color", "$value": "{color.base.navy900}" }
    },
    "text": {
      "primary": { "$type": "color", "$value": "{color.base.navy900}" },
      "secondary": { "$type": "color", "$value": "{color.base.gray700}" },
      "label": { "$type": "color", "$value": "{color.base.navy800}" },
      "inverse": { "$type": "color", "$value": "{color.base.white}" },
      "placeholder": { "$type": "color", "$value": "{color.base.blueMuted}" }
    },
    "border": {
      "input": { "$type": "color", "$value": "{color.base.borderBlue}" },
      "subtle": { "$type": "color", "$value": "#0000001A" },
      "card": { "$type": "color", "$value": "{color.base.page}" }
    },
    "action": {
      "primary": {
        "background": { "$type": "color", "$value": "{color.base.redAliado}" },
        "text": { "$type": "color", "$value": "{color.base.white}" }
      }
    },
    "feedback": {
      "info": { "$type": "color", "$value": "{color.base.cyanAccent}", "$description": "Accent for dark-screen informational bullets." }
    }
  },
  "spacing": {
    "xs": { "$type": "dimension", "$value": "4px" },
    "sm": { "$type": "dimension", "$value": "8px" },
    "pageX": { "$type": "dimension", "$value": "12px" },
    "md": { "$type": "dimension", "$value": "16px" },
    "lg": { "$type": "dimension", "$value": "24px" },
    "xl": { "$type": "dimension", "$value": "32px" },
    "section": { "$type": "dimension", "$value": "40px" }
  },
  "size": {
    "viewportWidth": { "$type": "dimension", "$value": "375px" },
    "viewportHeight": { "$type": "dimension", "$value": "812px" },
    "contentWidth": { "$type": "dimension", "$value": "351px" },
    "contentWidthCompact": { "$type": "dimension", "$value": "327px" },
    "brandHeaderHeight": { "$type": "dimension", "$value": "63.64px" },
    "stepperHeight": { "$type": "dimension", "$value": "72px" },
    "buttonHeight": { "$type": "dimension", "$value": "48px" },
    "inputHeight": { "$type": "dimension", "$value": "58px" },
    "fieldHeight": { "$type": "dimension", "$value": "86px" },
    "cardRadioHeight": { "$type": "dimension", "$value": "72px" },
    "iconLg": { "$type": "dimension", "$value": "150px" },
    "iconMd": { "$type": "dimension", "$value": "120px" }
  },
  "radius": {
    "none": { "$type": "dimension", "$value": "0px" },
    "sm": { "$type": "dimension", "$value": "4px" },
    "md": { "$type": "dimension", "$value": "8px" },
    "pill": { "$type": "dimension", "$value": "800px" },
    "circle": { "$type": "dimension", "$value": "100%" }
  },
  "shadow": {
    "card": {
      "$type": "shadow",
      "$value": { "color": "#959DA533", "offsetX": "0px", "offsetY": "2px", "blur": "4px", "spread": "0px" }
    },
    "focusRing": {
      "$type": "shadow",
      "$value": { "color": "#0D6EFD40", "offsetX": "0px", "offsetY": "0px", "blur": "0px", "spread": "4px" },
      "$description": "Observed focus ring; used for accessibility."
    }
  },
  "fontFamily": {
    "base": { "$type": "fontFamily", "$value": "Verdana" },
    "systemIos": { "$type": "fontFamily", "$value": "SF Pro Text", "$description": "Fallback to system-ui outside macOS." }
  },
  "fontSize": {
    "h1": { "$type": "dimension", "$value": "24px" },
    "h2": { "$type": "dimension", "$value": "20px" },
    "body": { "$type": "dimension", "$value": "16px" },
    "labelSm": { "$type": "dimension", "$value": "14px" },
    "caption": { "$type": "dimension", "$value": "13px" },
    "status": { "$type": "dimension", "$value": "15px" }
  },
  "lineHeight": {
    "h1": { "$type": "dimension", "$value": "32px" },
    "h2": { "$type": "dimension", "$value": "24px" },
    "body": { "$type": "dimension", "$value": "24px" },
    "button": { "$type": "dimension", "$value": "16px" },
    "labelSm": { "$type": "dimension", "$value": "21px" }
  }
}
```

## Tipografia

| Jerarquia | Familia | Size | Weight | Line-height | Letter | Uso |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| H1 | Verdana | `24px` | `400` | `32px` | `0` | Titulos principales. |
| H2 | Verdana | `20px` | `400` | `24px` | `0` | Titulos centrados secundarios. |
| Body | Verdana | `16px` | `400` | `24px` | `0` | Parrafos, labels y opciones. |
| Label strong | Verdana | `16px` | `700` | `24px` | `0` | Preguntas/leyendas fuertes. |
| Button | Verdana | `16px` | `400` | `16px` | `0` | CTA primario. |
| Step label | Verdana | `14px` | `400` | `21px` | `0` | Texto `1/5`. |
| Status time | SF Pro Text | `15px` | `600` | auto | `-0.17px` | Barra iOS simulada. |

## Componentes Angular propuestos

- `MobileShellComponent`: frame movil, header de la app, body y actions. No incluye browser/status del dispositivo.
- `BrandLogoComponent`: logo Banco Aliado como asset PNG transparente exacto provisto por el usuario, con variante white y light.
- `StepperMobileComponent`: progreso `1/5` y label.
- `PrimaryButtonComponent`: CTA pill.
- `TextBlockComponent`: bloque titulo + subtitulo con alineacion izquierda/centrada.
- `FormFieldComponent`: label + input/select/phone variants.
- `SelectFieldComponent`: select custom portado/adaptado desde `neges-backffice` (`shared/ui/select-field`) como componente standalone y `ControlValueAccessor`; se adapto para no depender de `@angular/cdk`, Bootstrap ni aliases internos del backoffice.
- `RadioOptionComponent`: radio inline.
- `CardRadioComponent`: tarjeta seleccionable.
- `HeroIconComponent`: icono PNG exportado o fallback CSS.
- `DigitalHeroComponent`: hero inicial con asset recortado desde referencia provista por el usuario.
- `LoadingStateComponent`: spinner y textos.
- `FlowPageComponent`: container con signals, reactive forms, metadata y navegacion.
- `MockFlowService`: datos locales del flujo.

Todos los componentes deben ser standalone, con `ChangeDetectionStrategy.OnPush`.

## Estados e interacciones

| Componente | Estado | Trigger | Resultado visual | Fidelidad |
| --- | --- | --- | --- | --- |
| Button | default | render | rojo `#E1251B`, texto white | exacto |
| Button | hover | pointer | rojo mas oscuro | inferido |
| Button | active | press | leve presion visual | inferido |
| Button | focus | keyboard | ring `#0D6EFD40` | inferido desde estilos detectados |
| Button | disabled/loading | validacion | opacidad y sin pointer | inferido |
| Input | default | render | white, border `#95ABB9` | exacto |
| Input | focus | focus | border/focus ring | inferido |
| Radio/Card | selected | click | radio red y card highlighted | inferido |
| Loading | loading | ruta/state | spinner rojo `72px` | flexible |
| Result | success/error | ruta/state | dark/light final | flexible |

## Responsive

- Diseno fuente solo desktop-canvas con pantallas mobile `375px`.
- Desktop/tablet: centrar el canvas `375px`; no estirar layout interno.
- Mobile <= `430px`: usar `width: min(100vw, 375px)`; mantener proporciones y permitir scroll vertical.
- No se inventa una version tablet/desktop expandida.

## Accesibilidad

- Usar `button` para acciones y `input/select` reales para campos.
- Labels visibles y asociados.
- `fieldset`/`legend` para grupos radio.
- Focus visible.
- Targets minimos `48px`.
- Alt text en iconos/imagenes.
- ARIA solo donde aporte semantica real.

## Angular, rendering y SEO

- Angular target: `21.2.16`.
- Motivo: `@angular/cli@latest` pide Node `24.15.0+`, pero el runtime disponible es Node `24.14.0`; `@angular/cli@21.2.16` soporta `>=24.0.0`.
- Rendering: SPA/CSR. El proyecto no requiere Angular SSR por decision de alcance.
- Browser/device chrome: excluido de la implementacion real. En Figma aparece un header representativo de `104px`; en la app se descuenta ese espacio del alto visual para que el layout no conserve un elemento que depende del navegador/dispositivo.
- DOM: no usar `window`, `document`, `localStorage` ni timers de startup.
- SEO: flujo bancario transaccional, por lo tanto todas las rutas son `noindex,nofollow`.
- Metadata: title y description por pantalla; robots `noindex,nofollow`.
- Structured data: no aplica.

## Riesgos y pendientes

Resuelto:

- El logo exacto fue integrado desde el PNG transparente provisto por el usuario. Se guardaron variantes white/light en `public/assets`.
- El hero inicial se reemplazo por un asset PNG derivado de la referencia visual provista por el usuario.

Pendiente o inferido:

- Assets secundarios que no fueron provistos ni exportados antes del limite MCP se mantienen como CSS/PNG aproximados.
- Fuentes SF Pro pueden variar fuera de macOS; fallback `system-ui`.
- Variantes de colores muy similares (`#F7F8FA`, `#F6F9FD`, `#F7F8FC`) no se consolidan salvo en page token.
- Algunos estados no visibles en Figma se implementan como inferidos: hover, focus, disabled, selected avanzado.
- Pantallas altas requieren scroll; el frame mobile debe mantener ancho y ritmo vertical.

## Plan de implementacion

1. Scaffold Angular 21.
2. Convertir a SPA/CSR por alcance del proyecto.
3. Crear tokens CSS globales.
4. Implementar shell movil, header de app, stepper y CTA.
5. Implementar componentes UI reutilizables.
6. Modelar pantallas representativas con datos locales y signals.
7. Aplicar metadata `noindex`.
8. Integrar assets PNG disponibles y logo exacto provisto por el usuario.
9. Ejecutar build/test y verificacion visual.
10. Registrar autoevaluacion final y diferencias restantes.
