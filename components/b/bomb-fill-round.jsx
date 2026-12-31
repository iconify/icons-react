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
		"content": `<style>.tfn5ei_8l {
  fill: currentColor;
  d: path("M18 4.586V4a2 2 0 0 1 2-2h1a1 1 0 0 1 0 2h-1v.586A2 2 0 0 1 19.414 6l-1.5 1.5l.793.793a1 1 0 0 1 0 1.414l-1.515 1.516a7.71 7.71 0 1 1-4.415-4.415l1.516-1.515a1 1 0 0 1 1.414 0l.793.793ZM6 14a1 1 0 0 0 2 0c0-.533.207-1.039.586-1.414A1.98 1.98 0 0 1 10 12a1 1 0 0 0 0-2a3.98 3.98 0 0 0-2.828 1.172A3.98 3.98 0 0 0 6 14");
}
</style><path class="tfn5ei_8l"/>`,
		"fallback": "coolicons:bomb-fill-round",
	});
}

export default Component;
