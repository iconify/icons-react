import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dp56pbc9k.css';
import '../../css/e/efwv9ne7k.css';
import '../../css/o/o075uwb5l.css';
import '../../css/m/mxt2hgb6p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dp56pbc9k"/><path class="efwv9ne7k"/><path class="o075uwb5l"/><path class="mxt2hgb6p"/></g>`,
		"fallback": "fmicon:car-bulk",
	});
}

export default Component;
