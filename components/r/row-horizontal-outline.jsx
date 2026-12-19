import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y3r06gtin.css';
import '../../css/u/upmmlibjz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="y3r06gtin"/><path class="upmmlibjz"/></g>`,
		"fallback": "fmicon:row-horizontal-outline",
	});
}

export default Component;
