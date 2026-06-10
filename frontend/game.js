"use strict";
/// <reference types="minigame-api-typings" />
const DISPLAY_TEXT = 'penguin-go';
function render() {
    const { windowWidth, windowHeight } = wx.getSystemInfoSync();
    const canvas = wx.createCanvas();
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, windowWidth, windowHeight);
    ctx.fillStyle = '#ffffff';
    ctx.font = '24px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(DISPLAY_TEXT, windowWidth / 2, windowHeight / 2);
}
render();
wx.onShow(() => {
    render();
});
