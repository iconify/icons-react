import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c7dyvgcfl.css';
import '../../css/v/vju3z1b-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c7dyvgcfl"/><path class="vju3z1b-j"/></g>`,
		"fallback": "fmicon:favorite-chart-bold",
	});
}

export default Component;
