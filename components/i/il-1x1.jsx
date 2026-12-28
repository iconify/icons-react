import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/erzf03bmv.css';
import '../../css/j/j4quh3b5p.css';
import '../../css/t/ttqf6mgcf.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="erzf03bmv"/><path class="j4quh3b5p"/><path class="ttqf6mgcf"/>`,
		"fallback": "flag:il-1x1",
	});
}

export default Component;
