import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.bnfepfbxj {
  fill: currentColor;
  d: path("M5.75 15a.75.75 0 0 1 0 1.5H4.502v4.75a.75.75 0 0 1-1.5 0V16.5H1.75a.75.75 0 0 1 0-1.5zm3.249 0c.95 0 1.67.62 1.75.69c.31.28.34.75.06 1.06c-.27.31-.74.34-1.05.06c-.1-.09-.43-.31-.75-.31c-.28 0-.5.22-.5.5c0 .32.19.48.86.84c.65.36 1.64.89 1.64 2.16c0 1.1-.9 2-2 2h-.01c-.95 0-1.67-.62-1.75-.69a.746.746 0 0 1-.06-1.06c.27-.31.75-.34 1.06-.06c.1.08.43.31.75.31c.28 0 .5-.22.5-.5c0-.32-.19-.48-.86-.84c-.65-.36-1.64-.89-1.64-2.16c0-1.1.9-2 2-2m3.173-13c.53 0 1.04.21 1.415.586l5.827 5.827c.375.375.586.885.586 1.415V20a2 2 0 0 1-2 2h-6.769c.371-.413.631-.928.727-1.5H18a.5.5 0 0 0 .5-.5V10H14a2 2 0 0 1-2-2V3.5H6a.5.5 0 0 0-.5.5v10H4V4a2 2 0 0 1 2-2zM13.5 8a.5.5 0 0 0 .5.5h3.379L13.5 4.621z");
}
</style><path class="bnfepfbxj"/>`,
		"fallback": "fluent:document-ts-24-regular",
	});
}

export default Component;
