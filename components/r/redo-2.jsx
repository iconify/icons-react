import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/h/htgyhrc2c.css';
import '../../css/e/ed36hkrzr.css';
import '../../css/m/mo27jbbav.css';
import '../../css/z/zepm3hw6x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="htgyhrc2c wm-shadow"/><path class="ed36hkrzr wm-shadow"/><path class="mo27jbbav"/><path class="zepm3hw6x"/></g>`,
		"fallback": "withicons-brutal:redo-2",
	});
}

export default Component;
