import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uutsf0bqv.css';
import '../../css/l/l06pu2pxr.css';
import '../../css/r/rawpi4e_e.css';
import '../../css/p/pgedf-b3b.css';
import '../../css/h/h5aasnoaq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="uutsf0bqv"/><path class="l06pu2pxr"/><path class="rawpi4e_e"/><path class="pgedf-b3b"/><path class="h5aasnoaq"/></g>`,
		"fallback": "kineticons:vibrate-off",
	});
}

export default Component;
