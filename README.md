# Portfolio personal · Manuel Flores Pérez

Portfolio web desarrollado con **Angular**, **TypeScript**, **HTML** y **SCSS** como proyecto de Desarrollo de Aplicaciones Web (DAW).

## Requisitos previos

- [Node.js](https://nodejs.org) 20.19 o superior (versión LTS recomendada)
- npm (se instala junto con Node.js)
- Angular CLI:

```bash
npm install -g @angular/cli
```

## Cómo arrancar el proyecto

1. Clona o descomprime el proyecto y abre una terminal en la carpeta raíz (donde está `angular.json`).
2. Instala las dependencias:

```bash
npm install
```

3. Arranca el servidor de desarrollo:

```bash
ng serve --open
```

La aplicación se abrirá en <http://localhost:4200>.

## Compilar para producción

```bash
ng build
```

Los ficheros resultantes se generan en la carpeta `dist/`.

## Estructura del proyecto

```
src/app/
├─ components/      Un componente por sección
│  ├─ navbar/
│  ├─ hero/
│  ├─ about/
│  ├─ technologies/
│  ├─ projects/
│  ├─ project-card/
│  ├─ contact/
│  └─ footer/
├─ data/            Contenido editable (portfolio.data.ts)
└─ shared/          Directiva de animación al hacer scroll
```

## Editar el contenido

Todo el contenido (datos personales, tecnologías, proyectos y enlaces de contacto) se modifica en un único archivo:

`src/app/data/portfolio.data.ts`

## Tecnologías utilizadas

HTML5, CSS3 (SCSS), JavaScript, TypeScript, Angular, Git y GitHub.

## Autor

**Manuel Flores Pérez** · Madrid, España