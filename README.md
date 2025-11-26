# 📝 To-Do List App

Una aplicación moderna y elegante de lista de tareas construida con HTML, CSS y JavaScript vanilla. Incluye persistencia de datos con localStorage, edición en línea, estadísticas en tiempo real y diseño responsive.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## ✨ Características

### Funcionalidades principales
- ✅ **Añadir tareas** con validación de entrada
- 🗑️ **Eliminar tareas** individuales o completadas en lote
- ✏️ **Editar tareas** con modo de edición en línea
- ✓ **Marcar como completadas** con checkbox personalizado
- 📊 **Estadísticas en tiempo real** (total, pendientes, completadas)
- 💾 **Persistencia de datos** con localStorage
- 🎨 **Diseño moderno** con gradiente y animaciones suaves
- 📱 **Totalmente responsive** (móvil, tablet, desktop)
- ♿ **Accesible** con etiquetas ARIA

### Características técnicas
- Sin dependencias externas (JavaScript vanilla)
- Código limpio y bien comentado
- Arquitectura modular
- Variables CSS para fácil personalización
- Animaciones CSS fluidas
- Manejo robusto de errores

## 🚀 Inicio rápido

### Requisitos previos
- Un navegador web moderno (Chrome, Firefox, Safari, Edge)
- No se requiere servidor local

### Instalación

1. **Clona el repositorio**
```bash
git clone https://github.com/tu-usuario/todo-list-app.git
cd todo-list-app
```

2. **Abre el archivo**
```bash
# Opción 1: Abre directamente el archivo
open index.html

# Opción 2: Usa un servidor local (opcional)
npx serve
# o
python -m http.server 8000
```

3. **¡Listo!** 🎉
   - Abre tu navegador en `http://localhost:8000` (si usas servidor)
   - O simplemente haz doble clic en `index.html`

## 📂 Estructura del proyecto

```
ToDoList/
│
├── index.html          # Estructura HTML de la aplicación
├── styles.css          # Estilos CSS con variables y responsive
├── script.js           # Lógica JavaScript con localStorage
└── README.md           # Documentación del proyecto
```

## 🎯 Uso

### Añadir una tarea
1. Escribe tu tarea en el campo de texto
2. Presiona el botón "Añadir" o pulsa `Enter`
3. La tarea aparecerá en la lista

### Marcar como completada
- Haz clic en el checkbox a la izquierda de la tarea
- La tarea se tachará y cambiará de color

### Editar una tarea
1. Haz clic en el botón de editar (✏️)
2. Modifica el texto
3. Presiona el botón de guardar (✓) o `Enter`
4. Para cancelar, presiona (✕) o `Escape`

### Eliminar tareas
- **Individual**: Haz clic en el botón de eliminar (🗑️) de cada tarea
- **En lote**: Usa el botón "Limpiar completadas" al final

## 💻 Código destacado

### Persistencia con localStorage

```javascript
// Guardar tareas
function saveTasksToStorage() {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
}

// Cargar tareas al iniciar
function loadTasksFromStorage() {
    const storedTasks = localStorage.getItem('todoTasks');
    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
    }
}
```

### Sistema de estadísticas en tiempo real

```javascript
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;

    totalTasksEl.textContent = total;
    pendingTasksEl.textContent = pending;
    completedTasksEl.textContent = completed;
}
```

### Renderizado dinámico sin duplicados

```javascript
function renderTasks() {
    taskList.innerHTML = ''; // Limpiar lista
    tasks.forEach(task => {
        const taskItem = createTaskElement(task);
        taskList.appendChild(taskItem);
    });
}
```

## 🎨 Personalización

### Colores
Edita las variables CSS en `styles.css`:

```css
:root {
    --primary-color: #6366f1;     /* Color principal */
    --success-color: #10b981;     /* Color de éxito */
    --danger-color: #ef4444;      /* Color de peligro */
    /* ... más variables */
}
```

### Estilos responsive
El diseño se adapta a tres breakpoints:
- **Desktop**: > 768px
- **Tablet**: 481px - 768px
- **Mobile**: ≤ 480px

## 🐛 Solución de problemas

### Las tareas no se guardan
- Verifica que tu navegador permita localStorage
- Abre la consola del navegador (F12) para ver errores
- Comprueba que no estés en modo incógnito

### El diseño no se ve bien
- Asegúrate de que `styles.css` esté en la misma carpeta que `index.html`
- Verifica que no haya errores en la consola
- Limpia la caché del navegador (Ctrl+Shift+R o Cmd+Shift+R)

### JavaScript no funciona
- Verifica que `script.js` esté en la misma carpeta que `index.html`
- Abre la consola para ver mensajes de error
- Asegúrate de usar un navegador moderno (Chrome, Firefox, Safari, Edge)

## 🔄 Actualizaciones futuras

### En desarrollo
- [ ] Filtros (Todas / Activas / Completadas)
- [ ] Búsqueda de tareas
- [ ] Categorías o etiquetas
- [ ] Prioridades (alta, media, baja)
- [ ] Modo oscuro
- [ ] Drag & drop para reordenar
- [ ] Fechas de vencimiento
- [ ] Sincronización en la nube

## 🤝 Contribuir

Las contribuciones son bienvenidas. Para cambios importantes:

1. Fork el proyecto
2. Crea una rama para tu función (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add: nueva característica'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Puedes usar, modificar y distribuir este código libremente.

## 👨‍💻 Autor

**Mateo Garzón**
- GitHub: [@mateogarzon](https://github.com/mateogarzon)
- Email: mateo@example.com

## 🙏 Agradecimientos

- Inspiración de diseño: [Dribbble](https://dribbble.com)
- Iconos: Emojis nativos del sistema
- Fuentes: Fuentes del sistema operativo

## 📸 Capturas de pantalla

### Vista Desktop
- Lista de tareas con diseño limpio
- Estadísticas en tiempo real
- Modo de edición intuitivo

### Vista Mobile
- Diseño adaptativo responsive
- Optimizado para pantallas táctiles
- Interfaz simplificada

---

⭐ **Si este proyecto te fue útil, considera darle una estrella en GitHub!**

**Hecho con ❤️ y JavaScript vanilla**