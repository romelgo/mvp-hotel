# Buenas Prácticas y Recomendaciones para Apps de Bienes Raíces (Next.js)

Este documento condensa las directrices, arquitecturas e ideas principales a seguir para desarrollar plataformas inmobiliarias robustas, rápidas y escalables.

## 1. Arquitectura y Rendimiento (Next.js Core)
*   **App Router & Server Components (RSC):** Priorizar el uso de Server Components por defecto. Esto reduce el *bundle size* en el cliente y mejora enormemente los tiempos de carga, ideal para mostrar abundantes listados de propiedades.
*   **Estrategia de Caché e ISR:** Utilizar *Incremental Static Regeneration* (ISR) para las páginas de detalles de las propiedades. Los datos de una casa no cambian cada segundo; cachear esta página en el servidor (CDN) asegura cargas instantáneas.
*   **Data Fetching en Servidor:** Realizar la paginación, filtrado y ordenamiento de propiedades del lado del servidor utilizando *Search Parameters* (`?precioMin=100&habitaciones=3`).
*   **Optimización Agresiva de Imágenes:** Es la regla de oro en bienes raíces. Usar el componente `next/image` de manera estricta con formatos web modernos (WebP), definiendo tamaños exactos y habilitando *lazy loading*.

## 2. Bases de Datos y Backend (Supabase / PostgreSQL)
*   **Diseño de Esquema Normalizado:** Separar lógicamente las entidades. Ej.: `Properties`, `Users` (clientes vs agentes), `Locations`, `Amenities` (relación muchos a muchos con propiedades) y `Media` (galerías).
*   **Búsqueda Geoespacial:** Considerar la extensión PostGIS en PostgreSQL para implementar búsquedas avanzadas por ubicación (ej. "propiedades a 5km de mi ubicación actual" o búsquedas por polígonos dibujados en un mapa).
*   **Row Level Security (RLS):** Asegurar Supabase configurando políticas donde solo los agentes dueños de un inmueble puedan editar o borrar registros de sus propiedades publicadas.

## 3. SEO y Visibilidad (Crítico para Inmobiliarias)
*   **Rutas Descriptivas con Slugs:** Utilizar la estructura de carpetas dinámica de Next.js (`app/propiedades/[slug]/page.tsx`) en lugar de IDs numéricos o UUIDs (ej. *no usar* `/propiedades/12345`). Una ruta totalmente semántica como `/propiedades/casa-baleares-3-recamaras-en-venta` mejora considerablemente el CTR en Google e indexa palabras clave del inmueble en el buscador.
*   **Metadatos Dinámicos (generateMetadata):** Utilizar la función integrada `generateMetadata` de Next.js dentro de `[slug]/page.tsx` para inyectar dinámicamente un `<title>`, `<meta description>` e imágenes *Open Graph* (OG) antes de que la página renderice. Indispensable para que las tarjetas de previsualización al compartir en WhatsApp o Redes Sociales muestren exactamente los datos de la propiedad visitada.
*   **Sitemaps Dinámicos e Indexación Rápida:** Generar dinámicamente el archivo `app/sitemap.ts` mapeando todas las propiedades activas desde Supabase a sus respectivos *slugs*, garantizando un rápido descubrimiento y rastreo por los motores de búsqueda y descartando automáticamente propiedades ya ocultas o vendidas.
*   **Datos Estructurados (Schema.org / JSON-LD):** Inyectar etiquetas script tipo JSON-LD de formato `RealEstateListing` o `Product/Offer` en los detalles de las propiedades. Esto habilita que Google analice la página y la posicione con resultados enriquecidos (*rich snippets*), destacando visualmente datos como precio, fotos y recámaras directo sobre los resultados de búsqueda.

## 4. Diseño y Experiencia de Usuario (UX/UI)
*   **Mobile-First Absoluto:** La enorme mayoría de compradores potenciales realizarán las búsquedas iniciales desde un dispositivo móvil. Las imágenes y botones táctiles deben ser fluidos y fáciles de presionar.
*   **Mapas Interactivos:** Integrar herramientas (Mapbox, Google Maps, Leaflet) sincronizando en tiempo real la lista de propiedades de la barra lateral con los pines que se visualizan en el mapa al hacer *pan* o *zoom*.
*   **Filtros Fluidos sin Recarga:** Actualizar los listados y la URL al utilizar filtros (precio, área, baños) utilizando `useRouter` y transiciones suaves, sin refrescar toda la aplicación.
*   **Carruseles Rápidos:** Los detalles de la propiedad deben contener un carrusel de imágenes *swipeable* e intuitivo.

## 5. Captación de Leads y Formularios (CRM)
*   **CTAs (Call To Action) Pegajosos:** Siempre debe haber un botón a la vista (por lo general fijo en la parte inferior en móvil o lateral derecho en desktop) para agendar visita o contactar al agente.
*   **Validación de Formularios (Zod + React Hook Form):** Validar en tiempo real los campos de contacto del cliente antes del envío de datos.
*   **Server Actions para Envíos Seguros:** Utilizar Next.js Server Actions para guardar la data de un Lead en la BD de Supabase o conectar a Webhooks/CRMs de forma privada, ocultando cualquier clave API del frontend.

## 6. Mantenimiento y Estructura de Código
*   **Modularidad de Componentes:** Seguir un esquema claro de carpetas agrupando por funcionalidades (`/home`, `/ui`, `/properties/layout`, etc.).
*   **Skeletons para Estados de Carga:** Usar los archivos `loading.tsx` introducidos en Next.js App Router para mostrar *Skeletons* de las tarjetas de propiedades, mejorando la métrica de UX (CLS/LCP).
*   **Tipado Estricto (TypeScript):** Generar los tipos completos a partir de la estructura real de Supabase (`supabase gen types typescript`) y consumirlos en toda la app para evitar errores de propiedades indefinidas en tiempos de ejecución.
