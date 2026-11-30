import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qtmbtl1in.css';
import '../../css/n/n0fbmmbbk.css';
import '../../css/j/jo7-3n6pk.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qtmbtl1in"/><path class="n0fbmmbbk"/><path class="jo7-3n6pk"/></g>`,
		"fallback": "kubai-duotone:sun",
	});
}

export default Component;
