import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yc12vib0p.css';
import '../../css/d/d5xqittvy.css';
import '../../css/e/ecuh0rbpp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="yc12vib0p"/><path class="yc12vib0p"/><path class="d5xqittvy"/><path class="ecuh0rbpp"/></g>`,
		"fallback": "kineticons:beef-duotone",
	});
}

export default Component;
