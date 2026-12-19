import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/ht7k1bb5p.css';
import '../../css/c/clgfwkprc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ht7k1bb5p"/><path class="clgfwkprc"/></g>`,
		"fallback": "fmicon:diagram-outline",
	});
}

export default Component;
