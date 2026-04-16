# AI103 Game Checker

Una aplicación web moderna para verificar la compatibilidad de tu hardware con los requisitos de tus juegos favoritos. Construida con React y Vite, te ayuda a determinar si tu PC puede ejecutar juegos como Cyberpunk 2077, Valorant, Elden Ring y más.

## 🚀 Características

- **Verificación de compatibilidad**: Compara tu CPU, GPU, RAM, almacenamiento y tipo de disco con los requisitos mínimos de cada juego.
- **Interfaz moderna**: Diseño oscuro y responsivo con animaciones suaves.
- **Búsqueda de juegos**: Filtra juegos por nombre, plataforma y género.
- **Requisitos detallados**: Muestra no solo CPU/GPU/RAM, sino también espacio en disco y recomendación de SSD/HDD.
- **Actualización en tiempo real**: Cambia tu configuración de hardware y ve la compatibilidad al instante.

## 🛠️ Tecnologías utilizadas

- **Frontend**: React 18 con hooks
- **Build tool**: Vite
- **Estilos**: CSS personalizado con variables CSS
- **Control de versiones**: Git
- **Lenguaje**: JavaScript (ES6+)

## 📋 Requisitos previos

- Node.js (versión 16 o superior)
- npm o yarn

## 🔧 Instalación y ejecución

1. **Clona el repositorio**:
   ```bash
   git clone https://github.com/tu-usuario/ai103-game-checker.git
   cd ai103-game-checker
   ```

2. **Instala las dependencias**:
   ```bash
   npm install
   ```

3. **Ejecuta el servidor de desarrollo**:
   ```bash
   npm run dev
   ```

4. **Abre tu navegador** y ve a `http://localhost:5173`

## 📖 Cómo usar

1. **Configura tu hardware**: En el panel izquierdo, selecciona tu CPU, GPU y RAM.
2. **Busca un juego**: Usa la barra de búsqueda o filtra por plataforma y género.
3. **Selecciona un juego**: Haz clic en una tarjeta de juego para ver su compatibilidad.
4. **Revisa los requisitos**: Cada juego muestra requisitos mínimos y recomendados, incluyendo espacio y tipo de disco.

## 🏗️ Estructura del proyecto

```
ai103-game-checker/
├── public/
├── src/
│   ├── components/
│   │   ├── GameCard.jsx          # Tarjeta individual de juego
│   │   ├── GameSearchPanel.jsx   # Panel de búsqueda y filtros
│   │   └── HardwarePanel.jsx     # Panel de configuración de hardware
│   ├── pages/
│   │   └── GamePage.jsx          # Página principal
│   ├── services/
│   │   └── gameApi.js            # API simulada de juegos
│   ├── styles/
│   │   └── App.css               # Estilos globales
│   ├── App.jsx                   # Componente raíz
│   └── main.jsx                  # Punto de entrada
├── .gitignore
├── package.json
├── vite.config.js
└── README.md
```

## 🎮 Juegos incluidos

- Cyberpunk 2077
- Horizon Zero Dawn
- Resident Evil Village
- Forza Horizon 5
- Valorant
- Elden Ring
- Doom Eternal
- Assassin's Creed Valhalla
- Fortnite

## 🤝 Contribuir

1. Haz un fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

**JosueAlfaro** - [hijin2006ja@gmail.com](mailto:hijin2006ja@gmail.com)

---

¡Disfruta verificando si tu PC está lista para los juegos más exigentes! 🎮</content>
<parameter name="filePath">c:\Users\hijin\Desktop\CURSOS\CURSO_IA\AI103\README.md