import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/ht7k1bb5p.css';
import '../../css/x/xkh4jmb1e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ht7k1bb5p"/><path class="xkh4jmb1e"/></g>`,
		"fallback": "fmicon:diagram-bold",
	});
}

export default Component;
