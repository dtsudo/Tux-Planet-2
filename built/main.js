const { app, BrowserWindow, Menu } = require('electron')
const path = require('path')

Menu.setApplicationMenu(null);

const createWindow = () => {
	let win = new BrowserWindow({
		width: 1000,
		height: 700,
		useContentSize: true,
		minWidth: 25,
		minHeight: 25,
		title: "Tux Planet 2",
		icon: path.join(__dirname, "icons", "32x32.png")
	});

	win.loadFile("TuxPlanet2.html");
};

app.whenReady().then(() => {
	createWindow();
});
