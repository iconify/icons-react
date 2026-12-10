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
		"content": `<style>.goa_zu-uw {
  fill: currentColor;
  d: path("M5.75 15a.75.75 0 0 1 0 1.5H4.502v4.75a.75.75 0 0 1-1.5 0V16.5H1.75a.75.75 0 0 1 0-1.5zm3.249 0c.95 0 1.67.62 1.75.69c.31.28.34.75.06 1.06c-.27.31-.74.34-1.05.06c-.1-.09-.43-.31-.75-.31c-.28 0-.5.22-.5.5c0 .32.19.48.86.84c.65.36 1.64.89 1.64 2.16c0 1.1-.9 2-2 2h-.01c-.95 0-1.67-.62-1.75-.69a.746.746 0 0 1-.06-1.06c.27-.31.75-.34 1.06-.06c.1.08.43.31.75.31c.28 0 .5-.22.5-.5c0-.32-.19-.48-.86-.84c-.65-.36-1.64-.89-1.64-2.16c0-1.1.9-2 2-2M12 8a2 2 0 0 0 2 2h6v10a2 2 0 0 1-2 2h-6.774a2.98 2.98 0 0 0 .773-2c0-1.02-.43-1.71-.94-2.2a1.753 1.753 0 0 0 .36-2.86c-.18-.15-1.13-.94-2.42-.94c-.709 0-1.362.25-1.877.665A1.75 1.75 0 0 0 5.75 14H4V4a2 2 0 0 1 2-2h6zm7.5.5H14a.5.5 0 0 1-.5-.5V2.5z");
}
</style><path class="goa_zu-uw"/>`,
		"fallback": "fluent:document-ts-24-filled",
	});
}

export default Component;
