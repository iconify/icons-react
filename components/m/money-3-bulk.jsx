import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p6ru9_b2b.css';
import '../../css/p/pt6eikbjg.css';
import '../../css/s/su-wyqini.css';
import '../../css/p/p5ab766zn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p6ru9_b2b"/><path class="pt6eikbjg"/><path class="su-wyqini"/><path class="p5ab766zn"/></g>`,
		"fallback": "fmicon:money-3-bulk",
	});
}

export default Component;
