import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bn15e9_9z.css';
import '../../css/t/tznr45bjm.css';
import '../../css/x/x0tz-fz6a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bn15e9_9z"/><path class="tznr45bjm"/><path class="x0tz-fz6a"/></g>`,
		"fallback": "fmicon:path-bulk",
	});
}

export default Component;
