import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gpzbf5b3c.css';
import '../../css/m/mj1mlbc0x.css';
import '../../css/l/lclwr5uxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gpzbf5b3c"/><path class="mj1mlbc0x"/><path class="lclwr5uxp"/></g>`,
		"fallback": "fmicon:bluetooth-circle-bold",
	});
}

export default Component;
