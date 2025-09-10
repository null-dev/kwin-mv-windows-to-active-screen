function shouldMoveWindow(win) {
    return !win.specialWindow && win.moveableAcrossScreens;
}

function moveAllWindowsToScreen(screen) {
    for (const win of workspace.stackingOrder) {
        if(shouldMoveWindow(win))
            workspace.sendClientToScreen(win, screen);
    }
}

function moveAllWindowsToActiveScreen() {
    moveAllWindowsToScreen(workspace.activeScreen);
}
registerShortcut("Move All Windows To Active Screen", "Move All Windows To Active Screen", "Ctrl+Meta+Alt+Down", moveAllWindowsToActiveScreen);
