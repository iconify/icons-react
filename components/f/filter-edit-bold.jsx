import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rk9lfqbdp.css';
import '../../css/g/g-k6ndbor.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rk9lfqbdp"/><path class="g-k6ndbor"/></g>`,
		"fallback": "fmicon:filter-edit-bold",
	});
}

export default Component;
