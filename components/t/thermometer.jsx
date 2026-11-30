import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fiq9hxbmk.css';
import '../../css/x/x60auxbqb.css';
import '../../css/q/qg4w420ma.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fiq9hxbmk"/><path class="x60auxbqb"/><path class="qg4w420ma"/></g>`,
		"fallback": "kubai-duotone:thermometer",
	});
}

export default Component;
