import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/p-sw33blr.css';
import '../../css/o/orcc3n9gi.css';
import '../../css/i/ir-llcbeb.css';
import '../../css/d/dm9erwber.css';
import '../../css/l/l66__849w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="p-sw33blr"/><path class="orcc3n9gi"/><path class="ir-llcbeb"/><path class="dm9erwber"/><path class="l66__849w"/></g>`,
		"fallback": "kineticons:mail-x-duotone",
	});
}

export default Component;
