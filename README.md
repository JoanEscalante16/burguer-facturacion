# 🍔 Burger House - Sistema de Facturación

Login e interfaz de inicio del sistema de facturación de un negocio de hamburguesas. Proyecto desarrollado de forma colaborativa para la actividad **"Utilizando sistema de control de versiones"**, con el fin de evidenciar el uso de Git y GitHub.

## Equipo

| Integrante | Rama | Historias de usuario |
|---|---|---|
| Joan | `feature/joan-login-ui` | HU-01, HU-02 |
| Yineth | `feature/yineth-validacion` | HU-03 |
| Joaquin | `feature/joaquin-inicio` | HU-04, HU-05 |

## Historias de usuario

| ID | Descripción | Responsable |
|---|---|---|
| HU-01 | Formulario de login con usuario y contraseña | Joan |
| HU-02 | Diseño del login con identidad de la hamburguesería | Joan |
| HU-03 | Validación de credenciales | Yineth |
| HU-04 | Pantalla de inicio con menú | Joaquin |
| HU-05 | Saludo con nombre y cierre de sesión | Joaquin |

El detalle de cada historia y sus criterios de aceptación están en la pestaña **Issues** del repositorio.

## Tecnologías

- HTML5
- CSS3
- JavaScript (sin frameworks)
- Git y GitHub

## Estructura del proyecto

```
burger-facturacion/
├── login.html        # Pantalla de ingreso
├── inicio.html       # Pantalla de inicio con menú
├── css/
│   ├── login.css
│   └── inicio.css
├── js/
│   ├── login.js      # Validación de credenciales
│   └── inicio.js     # Saludo y cierre de sesión
├── .gitignore
└── README.md
```

## Cómo ejecutarlo

1. Clona el repositorio:
   ```bash
   git clone https://github.com/<usuario>/burger-facturacion.git
   cd burger-facturacion
   ```
2. Abre `login.html` en tu navegador (doble clic o con Live Server en VS Code).
3. Ingresa con un usuario de prueba:

| Usuario | Contraseña |
|---|---|
| `admin` | `1234` |
| `cajero` | `burger2026` |

> Estos usuarios son solo de demostración y están definidos en `js/login.js`.

## Flujo de trabajo con Git

Cada integrante trabaja en su propia rama y la integra a `main` mediante un Pull Request.

```bash
# 1. Clonar el repositorio
git clone https://github.com/<usuario>/burger-facturacion.git

# 2. Crear y cambiar a la rama propia
git checkout -b feature/<nombre>-<tema>

# 3. Revisar cambios, agregar y confirmar
git status
git add <archivos>
git commit -m "feat: descripción del cambio (HU-0X) #N"

# 4. Subir la rama
git push -u origin feature/<nombre>-<tema>

# 5. Consultar el historial
git log --oneline --graph --all
```

### Convención de commits

- `feat:` nueva funcionalidad
- `style:` cambios de estilos
- `chore:` tareas de configuración (por ejemplo, `.gitignore`)
- `fix:` corrección de errores

Se referencia el Issue correspondiente con `#N` para enlazar el commit con la historia de usuario.

## Comandos Git utilizados

`clone` · `remote` · `branch` · `checkout` · `status` · `add` · `commit` · `push` · `pull` · `log` · `.gitignore`

## Autores

- Joan
- Yineth
- Joaquin